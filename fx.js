/* Overripe: charm scenes in the jar (v1.75). A scene belongs to one charm (and its fusions) and plays in the jar itself, so a charm can be seen working
   even though its header slot is small: ambient while its condition holds (High Wire's acrobat on the gold line, Full House's marquee bulbs, Limelight's spotlight),
   or a moment when it scores or grows (Old Oak's tree, Tiki Bar's totem, Snowball rolling along the rim).
   All pixel art: sprites are letter grids in FXD (palette FXP = PXP plus a few), procedural parts are drawn cell by cell on a grid of P px (about 3 px), motion is stepped at 6 to 12 fps.
   makeGame (Rogue only) owns one fxNew(): tick(dt,g,lv) with the live state of each charm (lv[id] = {p: held, on: condition holds, ...}), back(c,g) behind the fruit,
   front(c,g) over them, hit(id,o) when a charm scores on a merge, ev(name,o) for drops and jar starts. g = jar geometry from the engine.
   fxlab.html plays every scene on a mock jar. Reduced motion (RMO) holds the loops still. */
const FXP=Object.assign({},PXP,{f:'#f6c79b',F:'#d98f5c',l:'#b6e36a',h:'#fff6b8',q:'#ff6b6b',z:'#6d1424',e:'#9b6b3f',E:'#c48a52',i:'#e3f3ff',j:'#a8cfe8',x:'#3d2a52',A:'#ffa940',O:'#c25400',H:'#1f5a1c'});
const FXD={
acS:`
...kkkk...
..kNNNNk..
.kNNNNffk.
.kNNNfkfk.
.kNNffffk.
..kNFffk..
...kffk...
..kmwmwmk.
..kmwmwmk.
..kmwmwmk.
..kYyyyYk.
..kwwwwwk.
..kwwkwwk.
..kwwkwwk.
..kwwkwwk.
..kyykyyk.`,
acW:`
...kkkk...
..kNNNNk..
.kNNNNffk.
.kNNNfkfk.
.kNNffffk.
..kNFffk..
...kffk...
..kmwmwmk.
..kmwmwmk.
..kmwmwmk.
..kYyyyYk.
..kwwwwwk.
..kwwkwwk.
.kwwk.kwwk
.kwk...kwk
.kyk...kyk`,
acP:`
...kkkk...
..kNNNNk..
.kNNNNffk.
.kNNNfkfk.
.kNNffffk.
..kNFffk..
...kffk...
..kmwmwmk.
..kmwmwmk.
..kmwmwmk.
..kYyyyYk.
..kwwwwwk.
...kwwwk..
...kwwwk..
...kwkwk..
...kykyk..`,
warn:`
.....k.....
....kyk....
...kyyyk...
...kykyk...
..kyykyyk..
..kyykyyk..
.kyyykyyyk.
.kyyyyyyyk.
kyyyykyyyyk
kkkkkkkkkkk`,
lamp:`
..kkkk......
.kDDDDkk....
kDddDDDDkk..
kDdDDDDDDDk.
kDDDDDDDDhhk
.kDDDDDDhwwk
..kkDDDDhwhk
....kkkkhhk.
........kk..`,
b0:`
....kkkk........
...kNNNNk.......
..kNNNNNNk......
..kNwkNNNNk.....
yykNNNNNNNNk....
.kyooNNNNNNNk...
..kooooNNNNNNk..
..koooooNnNNNNkk
..koooooonNNNNNk
...kowwwwnNNkkk.
....kkkkkkkk....
.....kk..kk.....`,
bB:`
....kkkk........
...kNNNNk.......
..kNNNNNNk......
..kNkkNNNNk.....
yykNNNNNNNNk....
.kyooNNNNNNNk...
..kooooNNNNNNk..
..koooooNnNNNNkk
..koooooonNNNNNk
...kowwwwnNNkkk.
....kkkkkkkk....
.....kk..kk.....`,
bS:`
....kkkk........
y..kNNNNk.......
.ykNNNNNNk......
..kNwkNNNNk.....
..kNNNNNNNNk....
yyyooNNNNNNNk...
..kooooNNNNNNk..
..koooooNnNNNNkk
..koooooonNNNNNk
...kowwwwnNNkkk.
....kkkkkkkk....
.....kk..kk.....`,
bF0:`
......kk........
.....kNNk.......
....kNnNk.......
...kNNnNNk......
..kkNNNNNkk.....
.kNNNNNNNNNk....
yyNwkNNNNNNNkk..
.kooooNNNNNNNNk.
..koooooNNNkkk..
...kowwwwkk.....
....kkkkk.......
................`,
bF1:`
................
................
....kkkk........
...kNNNNk.......
..kNwkNNNk......
yykNNNNNNNkkk...
.kooooNNNNNNNk..
..kooonNNNNNNNk.
..kooonnNNkkkk..
...kownNNk......
....kNNNk.......
.....kkk........`,
nt:`
...kk..
...kyk.
...kkyk
...k.kk
...k...
.kkk...
kyyyk..
kyyyk..
.kkk...`,
nt2:`
...kk..
...ktk.
...kktk
...k.kk
...k...
.kkk...
kttttk.
kttttk.
.kkkk..`,
rose:`
..kkk..
.kmrmk.
kmrRrmk
kRmrmRk
.kRRRk.
..kGk..
.kGGk..
..kGk..`,
hd:`
.kkk.......
kfffk......
kffffk.....
kfFfffk....
.kffffFk...
.kfFfffffk.
..kffffffk.
..kffffkffk
...kfffkffk
...kfffffk.
....kffffk.
....kwwwk..
....kwwwk..
....kkkkk..`,
hg:`
...kkkk....
..kwwwwk...
.kwwwwwwk..
.kwswswwk..
.kwswswwk..
.kwswswwkk.
.kwwwwwwkwk
.kswwwwwkwk
.kswwwwwwwk
..kswwwwwk.
...kkkkkk..
...kssssk..
...kkkkkk..`,
hdu:`
.kkk..
kfffk.
kfffk.
kFffk.
kfffk.
kFffk.
kfffk.
kffffk
kffffk
.kfffk
..kffk
..kwwk
..kwwk
..kkkk`,
mp0:`
....kkkk........
...kxxxxk.......
..kxwkxxxk......
DDkxxxxxxxk.....
..kwwwxxBBxk....
..kwwwwxBbBxk...
..kwwwwwxBBxkkk.
...kwwwwxxxxxxxk
....kwwwxxkkkxxk
.....kkkkkk..kkk
......k..k......`,
mpP:`
................
....kkkk........
...kxxxxk.......
..kxwkxxxk......
.kxxxxxxxBk.....
DDkwwwxxBbBk....
..kwwwwxBBBxkkk.
...kwwwwxxxxxxxk
....kwwwxxkkkxxk
.....kkkkkk..kkk
......k..k......`,
mpF0:`
......kk........
.....kBBk.......
....kBbBk.......
...kxBBxk.......
..kxwkxxxk......
DDkxxxxxxxk.....
..kwwwxxxxxkkk..
..kwwwwxxxxxxxxk
...kwwwxxxkkkxxk
....kkkkkk...kkk`,
mpF1:`
................
....kkkk........
...kxxxxk.......
..kxwkxxxk......
DDkxxxxxxxkkkk..
..kwwwxxxxxxxxxk
..kwwwwxBBkkkxxk
...kwwwkBbBk.kkk
....kkkkBBk.....
.......kkk......`,
log:`
.kkkkkk.
kEnnnnNk
kNnNnnNk
knnnNnnk
.kkkkkk.`,
loga:`
.kkkkkk.
ksdsddDk
kdDdsdDk
kdsDddsk
.kkkkkk.`,
acn:`
.kk.
kNNk
knEk
knnk
.kk.`,
tk0:`
kkkkkkkkkkk
kNEEEEEEENk
kNkkkNkkkNk
kEwwkEkwwEk
kEwkkEkkwEk
kEEEEyEEEEk
kNkkkkkkkNk
kNwkwkwkwNk
kkkkkkkkkkk`,
tk1:`
kkkkkkkkkkk
kNtttEtttNk
kNEEEEEEENk
kEkwkEkwkEk
kErEEEEErEk
kEEEkykEEEk
kNEkkkkkENk
kNEkwwwkENk
kkkkkkkkkkk`,
tk2:`
kkkkkkkkkkk
kNEEEEEEENk
kNwwkEkwwNk
kEwkkEkkwEk
kEEEEEEEEEk
kEtkEEEktEk
kNkkkkkkkNk
kNkrrrrrkNk
kkkkkkkkkkk`};
const FXI={},fxI=k=>FXI[k]||(FXD[k]?FXI[k]=fxGrid(FXD[k]):null);
function fxGrid(s,pal=FXP){const rows=s.replace(/^\n/,'').split('\n'),h=rows.length,w=Math.max(...rows.map(r=>r.length)),cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');rows.forEach((r,y)=>{for(let x=0;x<r.length;x++){const k=pal[r[x]];if(k){c.fillStyle=k;c.fillRect(x,y,1,1);}}});return cv;}
const fq=(v,P)=>Math.round(v/P)*P,fst=(t,f)=>RMO?0:Math.floor(t*f),fxA=(v,to,s)=>v<to?Math.min(to,v+s):Math.max(to,v-s),fhs=(a,b=0)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s);};
const FBY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]; /* 4x4 Bayer matrix for dithered fades */
/* sprite k with its anchor (ax, ay: 0..1 of its size, default bottom centre) at x, y; r = quarter turns, fl = mirrored, a = alpha */
function fxS(c,k,x,y,P,o={}){const im=fxI(k);if(!im)return;const w=im.width*P,h=im.height*P,ax=o.ax==null?.5:o.ax,ay=o.ay==null?1:o.ay;c.save();c.imageSmoothingEnabled=false;if(o.a!=null)c.globalAlpha*=o.a;c.translate(fq(x,P),fq(y,P));if(o.r)c.rotate(o.r*Math.PI/2);if(o.fl)c.scale(-1,1);c.drawImage(im,-fq(w*ax,P),-fq(h*ay,P),w,h);c.restore();}
function fxLn(c,x0,y0,x1,y1,P,col){x0=Math.round(x0/P);y0=Math.round(y0/P);x1=Math.round(x1/P);y1=Math.round(y1/P);const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy;c.fillStyle=col;for(let n=0;n<600;n++){c.fillRect(x0*P,y0*P,P,P);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx;}if(e2<=dx){e+=dx;y0+=sy;}}}
function fxR(c,x,y,P,col,w=1,h=1){const f=FXP[col]||(col[0]==='#'?col:0);if(!f)return;c.fillStyle=f;c.fillRect(fq(x,P),fq(y,P),w*P,h*P);}
/* a twinkle: n = 0 (a dot) to 3 (long arms) */
function fxStar(c,x,y,P,n,col='h'){x=fq(x,P);y=fq(y,P);c.fillStyle=FXP.w;c.fillRect(x,y,P,P);if(n<1)return;c.fillStyle=FXP[col];for(let k=1;k<=n;k++){c.fillRect(x+k*P,y,P,P);c.fillRect(x-k*P,y,P,P);c.fillRect(x,y+k*P,P,P);c.fillRect(x,y-k*P,P,P);}if(n>=3){c.fillStyle=FXP.w;for(const[a,b]of[[1,1],[-1,1],[1,-1],[-1,-1]])c.fillRect(x+a*P,y+b*P,P,P);}}
/* particles: k 'sq' (a square of col, s cells), 'spr' (sprite sp, spin = quarter turns a second), 'fn' (q.d draws it); ly 0 = behind the fruit, 1 = over them */
function fxPP(c,g,pp,t,ly){const P=g.P;for(const q of pp){if((q.ly==null?1:q.ly)!==ly||(q.dl&&q.t<q.dl))continue;const u=q.t/q.T,fa=q.fa==null?.6:q.fa,a=u<fa?1:Math.max(0,Math.ceil((1-(u-fa)/(1-fa))*3)/3);c.save();c.globalAlpha*=a;const x=q.x+(q.sw?Math.sin(q.t*(q.sf||3)+(q.ph||0))*q.sw:0);
 if(q.k==='sq'){c.fillStyle=FXP[q.col]||q.col;const s=(q.s||1)*P;c.fillRect(fq(x,P),fq(q.y,P),s,s);}else if(q.k==='spr')fxS(c,q.sp,x,q.y,q.P||P,{ay:.5,r:q.spin?Math.floor(q.t*q.spin)%4:q.r||0,fl:q.fl});else if(q.k==='star')fxStar(c,x,q.y,P,[0,1,2,3,2,1,0][Math.min(6,Math.floor(u*7))],q.col);else if(q.d)q.d(c,q,g,t,x);c.restore();}}
const FXBD0=2.7,FXBD={ice:3.3,thief:3.1,stone:3.2,queen:3,miser:3,melon:2.9,mirror:3.2,wilt:3.6,collect:5,glut:3.7,hour:3.7,twins:3.3,storm:3.7,reaper:3.4,clock:3,tax:3.1,audit:3.3}; /* v1.107, the user's ask: how long each boss's defeat plays (s.dnt), measured in the game: the arena fades over 2.6 s, these run longer (The Collector's moths, The Glutton's fall...). A new or reworked boss with a longer defeat needs an entry */
function fxNew(){const S={},pp=[];let t=0;
 const A={pp,S,g:null,F:[],SD:{},rim:{},bk:{},fr:0,hf:{},fq:[],pops:[],get t(){return t},
  add(q){q.t=0;q.vx=q.vx||0;q.vy=q.vy||0;q.ly=q.ly==null?1:q.ly;pp.push(q);return q;},
  burst(x,y,cols,n,o={}){for(let k=0;k<n;k++){const a=Math.random()*Math.PI*2,v=(o.v||120)*(.4+Math.random()*.8);A.add({k:'sq',x:x+(Math.random()-.5)*(o.w||0),y,vx:Math.cos(a)*v+(o.vx||0),vy:Math.sin(a)*v+(o.vy||0),g:o.g==null?300:o.g,T:o.T||(.5+Math.random()*.4),col:cols[k%cols.length],s:o.s||1,ly:o.ly,dr:o.dr});}},
  tick(dt,g,lv){A.g=g;A.F=lv._f||[];A.SD=lv._sd||{};if(A.aqs&&A.aqs.length){for(const q of A.aqs)fxAura(A,q.o.x,q.o.y,q.o.r||20,q.ids,q.o.f);A.aqs=[];A.aq=null;}t+=dt;FXC=A;A.fr++;if(A.fq.length){const q0=A.fq;A.fq=[];for(const q of q0){if(A.hf[q.id]!=null&&A.hf[q.id]>=q.t)continue;const p=q.at?q.at(q.id):{x:g.W/2,y:g.top-60};fxPop(A,q.id,p.x,p.y);}}for(const id in FXS){const sc=FXS[id],s=S[id]||(S[id]={p:0,o:0,on:false,ton:9}),l=lv[id]||{},on=!!(l.p&&l.on);s.l=l;if(on!==s.on){s.on=on;s.ton=0;}else s.ton+=dt;s.p=fxA(s.p,l.p?1:0,dt*4);s.o=fxA(s.o,on?1:0,dt*(on?5:3));if(sc.tick&&(s.p>0||l.p)){const a=PERF&&performance.now();sc.tick(s,g,dt,A);if(PERF)fxPT(id,a);}}fxRimSolve(A,g,dt);fxBkSolve(A,g,dt);
   for(let i=pp.length-1;i>=0;i--){const q=pp[i];q.t+=dt;if(q.dl&&q.t<q.dl)continue;if(q.t>=q.T){pp.splice(i,1);if(q.end)q.end(A,g,q);continue;}const d=dt;q.vy+=(q.g||0)*d;q.x+=q.vx*d;q.y+=q.vy*d;if(q.dr){q.vx*=1-q.dr*d;q.vy*=1-q.dr*d;}if(q.fy!=null&&q.y>q.fy){q.y=q.fy;q.vy=-q.vy*(q.bo||0);q.vx*=.6;}}},
  arena(c,g){FXC=A;const id=fxArPick(S),b0=[],b1=[];for(const k in FXS){const s=S[k];if(s&&s.p>0){if(FXS[k].bg0)b0.push(k);if(FXS[k].bg)b1.push(k);}}if(!id&&!b0.length&&!b1.length)return;
   const dr=x=>{if(id)fxArena(x,g,A,id,S[id],t);for(const h of['bg0','bg'])for(const k of(h==='bg0'?b0:b1)){const a=PERF&&performance.now();FXS[k][h](x,g,S[k],t,A);if(PERF)fxPT(k,a);}};if(FXLC)fxLC(A,c,'ar',t,[id+':'+b0+':'+b1],x=>dr(x));else dr(c);}, /* v1.143: the arena and every scene's bg0 and bg (only bosses have them) as one 15 fps cached layer */ /* bg (v1.92): a scene's part behind the jar (The Blackout's beast) */
  jsh(){if(!(A.jsT>0)||RMO)return null;const a=A.jsA*A.jsT/.5,k=Math.floor(t*30);A.jsT-=1/60;return[Math.round((fhs(k,1)-.5)*2*a),Math.round((fhs(k,2)-.5)*2*a*.6)];},shakeJar(a,d=.5){A.jsA=A.jsT>0?Math.max(A.jsA||0,a):a;A.jsT=d;},
  back(c,g){FXC=A;{const aid=fxArPick(S);if(aid)fxArJar(c,g,A,aid,S[aid],t);}orLay(A,g,1/60);orDio(c,g,A,t); /* v1.133 the Orchard diorama, behind every other scene */fxPass(A,c,g,'back','b',t);fxPP(c,g,pp,t,0);},
  front(c,g){FXC=A;fxPass(A,c,g,'front','f',t);fxPP(c,g,pp,t,1);},
  top(c,g){FXC=A;fxPass(A,c,g,'top','t',t);}, /* over the HUD (The Fog hides the Next box) */
  hit(id,o={}){FXC=A;A.hf[id]=t;if(S.shoe&&S.shoe.p>0&&FXCHN.has(id))S.shoe.gl=.6;if(id==='marathon'){if(S.early&&S.early.st==='sit')A.hit('early',o);if(S.clutch&&S.clutch.on)A.hit('clutch',o);return;}const ks=[].concat(FXH[id]||id),q=Object.assign({src:id},o);if(!ks.some(k=>FXS[k])){if(FXJFX.has(id)||o.x==null)return;if(FXQ.has(id)){const k2=Math.round(o.x)+','+Math.round(o.y);if(!A.aq||A.aq.t!==t||A.aq.k!==k2){A.aq={t,k:k2,ids:[],o};A.aqs=(A.aqs||[]);A.aqs.push(A.aq);}A.aq.ids.push(id);return;}fxPop(A,id,o.x,o.y-(o.r||0)*.4);return;}for(const k of ks){const s=S[k];if(s&&s.p>0&&FXS[k]&&FXS[k].hit&&A.g)FXS[k].hit(s,q,A,A.g);}},
  tok(k,x,y,id){if(A.tkc&&A.tkc[id]&&t-A.tkc[id]<.25)return;(A.tkc=A.tkc||{})[id]=t;if(A.g)fxToks(A,[k],x,y);},
  fire(ids,at){for(const id of ids)if(id&&!FXSKIP.has(id)&&!FXH[id]&&!FXS[id]&&!FXJFX.has(id)&&!FXQ.has(id)&&id!=='marathon')A.fq.push({id,at,t});},
  bdn(){for(const id in S){const s=S[id];if(id.slice(0,2)==='B_'&&s&&s.dnt!=null&&s.dnt<(FXBD[id.slice(2)]||FXBD0))return false;}return true;}, /* v1.107: every beaten boss has played its defeat out (the engine holds Jar cleared until then) */
  ev(n,o={}){jaEv(n,o);if(n==='jar')A.jn=(A.jn||0)+1;if(!A.g)return;FXC=A;for(const id in FXS){const s=S[id];if(s&&FXS[id].ev)FXS[id].ev(s,n,o,A,A.g);}}};
 return A;}
/* which scenes a charm's merge plays: fusions play both halves' scenes, each scene checks o.src to play only when its half applies */
/* rim layout (v1.81): everything that stands on the jar rim books a spot, fxRX(id, pref, w, g, fix) = the centre x it gets (pref = share of the jar, w = width at K 1).
   fxRimSolve packs the spots left to right so no two overlap (a fusion plays two scenes, a boss joins the charms), each staying as near its own place as there is room for;
   fix = never moves (Centre Stage's lamps). A spot not booked for a frame is freed; when spots change, the others slide over. FXC = the fx instance drawing now. */
let FXC=null;
function fxRX(id,pref,w,g,fix){const A=FXC,x0=g.L+(g.R-g.L)*pref;if(!A)return x0;const o=A.rim[id]||(A.rim[id]={nw:1});o.pref=pref;o.w=w*(g.K||1);o.fix=fix;o.f=A.fr;return o.x==null?x0:o.x;}
function fxRimSolve(A,g,dt){const R=A.rim,L0=g.L+2,R0=g.R-2,it=[];for(const id in R){const o=R[id];if(o.f<A.fr-8){delete R[id];continue;}o.tx=g.L+(g.R-g.L)*o.pref;it.push(o);}if(!it.length)return;it.sort((a,b)=>a.tx-b.tx);
 for(let n=0;n<30;n++){for(let i=1;i<it.length;i++){const a=it[i-1],b=it[i],need=(a.w+b.w)/2+3-(b.tx-a.tx);if(need>0&&!(a.fix&&b.fix)){const ka=a.fix?0:b.fix?1:.5;a.tx-=need*ka;b.tx+=need*(1-ka);}}for(const o of it)if(!o.fix)o.tx=Math.max(L0+o.w/2,Math.min(R0-o.w/2,o.tx));}
 for(const o of it){if(o.nw||o.x==null){o.x=o.tx;o.nw=0;}else{const d=o.tx-o.x;o.x+=Math.sign(d)*Math.min(Math.abs(d),dt*140);}}}
const FXH={ivy:['wire','wall'],still:['tidy','low'],encore:'enc',headline:'enc',bonfire:'bon',cresc:'comic',chain:'comic',gfin:'comic',knock:'comic',wildfire:['hot','comic'],smoothie:'juicer',frenzy:'fry',zoo:'bowl',feast:['wfed','dbag'],hfund:'cint',mania:'heavy',allin:'dnoth',amph:['cstage','fshow'],hunter:'magpie'};
/* the rope of High Wire: the gold line, sagging under the walker, slack with nobody on it, twanging after a flip */
function fxWIvy(c,g,s,hq,m){const P=g.P;for(let x=g.L,i=0;x<g.R;x+=P,i++){const ry=m?fq(fxRope(s,g,x),P):hq,sv=Math.sin(i*.45),vy=ry+(sv>.35?-2:sv<-.35?3:sv>0?-1:2)*P;if(!m){fxR(c,x,vy,P,'G');if(i%7===3){fxR(c,x,vy-P,P,'g');fxR(c,x+P,vy-P,P,'l');fxR(c,x+P,vy-2*P,P,'g');}}else if(i%19===9){const op=s.o>.5,fy=vy+(sv>0?-2:2)*P;for(const[a,b]of[[0,-1],[0,1],[-1,0],[1,0]])fxR(c,x+a*P,fy+b*P,P,op?'m':'G');if(op){for(const[a,b]of[[0,-2],[0,2],[-2,0],[2,0],[-1,-1],[1,1],[-1,1],[1,-1]])fxR(c,x+a*P,fy+b*P,P,'k');fxR(c,x,fy,P,'y');}else fxR(c,x,fy,P,'p');}}} /* v1.139: Climbing Ivy's vine along the high wire, straight at the rope's resting height, m 0 the vine and leaves (cached by High Wire's back), m 1 the flowers, drawn live on the sagging rope */
function fxRope(s,g,x){const P=g.P,sp=g.R-g.L,w=s.wx;let y=g.hy;if(s.onR)y+=2*P*(x<w?(x-g.L)/(w-g.L):(g.R-x)/(g.R-w));else y+=1.5*P*Math.sin(Math.PI*(x-g.L)/sp);if(s.tw>0)y+=Math.sin((x-g.L)/sp*Math.PI*5-s.tw*70)*s.tw/.5*1.5*P;return y;}
/* Full House's marquee bulbs, on the jar frame, clockwise from the top left */
function fxPer(g){const o=[],sg=(x0,y0,x1,y1)=>{const d=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.round(d/27));for(let i=0;i<n;i++)o.push([x0+(x1-x0)*i/n,y0+(y1-y0)*i/n]);};const a=g.L+8,b=g.R-8,u=g.top-5,v=g.bot+3,lx=g.L-3,rx=g.R+3;sg(a,u,b,u);sg(rx,g.top+10,rx,g.bot-6);sg(b,v,a,v);sg(lx,g.bot-6,lx,g.top+10);return o;}
function fxBulb(c,x,y,B,lit){x=fq(x,B);y=fq(y,B);const R=(a,b,col,w=1,h=1)=>{c.fillStyle=FXP[col];c.fillRect(x+a*B,y+b*B,w*B,h*B);};
 if(lit){const a=c.globalAlpha;c.globalAlpha=a*.5;for(const[p,q]of[[3,0],[-3,0],[0,3],[0,-3],[2,2],[-2,2],[2,-2],[-2,-2]])R(p,q,lit>1?'w':'y');c.globalAlpha=a*.3;for(const[p,q]of[[4,0],[-4,0],[0,4],[0,-4]])R(p,q,'o');c.globalAlpha=a;}
 R(-1,-2,'k',3);R(-1,2,'k',3);R(-2,-1,'k',1,3);R(2,-1,'k',1,3);R(-1,-1,lit>1?'w':lit?'y':'D',3,3);R(0,0,lit>1?'w':lit?'h':'d');if(lit)R(-1,-1,'w');}
/* Old Oak: one tree per stage, built once per stage and sway (crown a cell over), in cells; it stands on the jar rim */
const OAKS=[{h:4,w:1,b:[[0,-6,2.4],[-2,-5,1.6],[2,-5,1.6]]},{h:8,w:2,b:[[0,-12,4],[-4,-10,3],[4,-10,3],[0,-15,3]]},{h:12,w:2,b:[[0,-19,6],[-6,-16,5],[6,-16,5],[-2,-24,4.5],[3,-23,4.5]]},{h:15,w:3,b:[[0,-25,8],[-8,-21,6],[8,-21,6],[-4,-31,6],[4,-30,6],[-12,-25,4],[12,-25,4]]}],OKC={};
function oakCv(sg,sw){const key=sg+'_'+sw;if(OKC[key])return OKC[key];const T=OAKS[sg],bl=T.b.map(([x,y,r])=>[x+sw,y,r]);let x0=-T.w-3,x1=T.w+3,y0=0;for(const[x,y,r]of bl){x0=Math.min(x0,Math.floor(x-r-1));x1=Math.max(x1,Math.ceil(x+r+1));y0=Math.min(y0,Math.floor(y-r-1));}const W=x1-x0+1,H=-y0+2,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d'),ox=-x0,oy=H-1;
 const put=(x,y,col)=>{c.fillStyle=FXP[col];c.fillRect(x+ox,y+oy,1,1);};
 const tw=T.w;for(let y=0;y>=-T.h-2;y--){const fl=sg>=2&&y>-2?(y===0?2:1):0,a=-Math.ceil(tw/2)-fl,b=Math.floor((tw-1)/2)+fl;for(let x=a-1;x<=b+1;x++)put(x,y,x===a-1||x===b+1?'k':x<0?'E':(x*3+y)%4===0?'N':'n');}
 if(sg>=2)for(const d of[-1,1])for(let k=1;k<3+sg;k++){put(d*(Math.ceil(tw/2)+k),-T.h+1-k,'N');put(d*(Math.ceil(tw/2)+k),-T.h-k,'k');}
 const ins=(x,y)=>{for(let i=bl.length-1;i>=0;i--){const[bx,by,r]=bl[i];if((x-bx)**2+(y-by)**2<=r*r+r*.5)return i;}return -1;};
 for(let y=y0;y<=0;y++)for(let x=x0;x<=x1;x++){const i=ins(x,y);if(i<0)continue;if(ins(x+1,y)<0||ins(x-1,y)<0||ins(x,y+1)<0||ins(x,y-1)<0){put(x,y,'k');continue;}const[bx,by,r]=bl[i],lt=-((x-bx)*.6+(y-by)*.8)/r;let col=lt>.4?'l':lt<-.3?'G':'g';
  for(let j=0;j<bl.length;j++){if(j===i)continue;const[cx,cy,cr]=bl[j];if(j<i&&Math.abs(Math.hypot(x-cx,y-cy)-cr)<.7){col='G';break;}}
  const n=fhs(x,y);if(n<.1)col=col==='l'?'g':'G';else if(n>.92&&col==='g')col='l';put(x,y,col);}
 if(sg===3)for(const[x,y]of[[-5,-21],[4,-27],[8,-18],[-10,-25],[1,-33]]){put(x+sw,y,'N');put(x+sw,y+1,'E');}
 return OKC[key]={cv,ox,oy};}
/* Stage Fright: a tied-back curtain hanging from the top of the jar on one side; s.o = how far it is tied back */
function fxDrape(c,g,s,t,side){const P=g.P,jh=Math.floor((g.bot-g.top)/P),ty=Math.round(jh*.36),m=Math.round(s.o*4)/4,sw=s.on?fst(t,6):0,rp=s.fh>0?s.fh/.5:0,tl=ty+13;
 for(let j=0;j<=tl;j++){const op=j<=ty?3+13*Math.pow(1-j/ty,1.4):3+Math.min(5,(j-ty)*.7),ls=6;let w=Math.round(ls+(op-ls)*m);if(s.on&&j>4)w+=Math.round(Math.sin(sw*.9+j*.2)*.7);if(rp)w+=Math.round(Math.sin(j*.45-(1-rp)*28)*2*rp);if(j>tl-4)w=Math.max(2,w-(j-tl+4));
  for(let i=0;i<w;i++){const x=side<0?g.L+i*P:g.R-(i+1)*P,f=(i*2+Math.round(Math.sin(j*.13)*1.5)+70)%8;let col=i===w-1?'k':['z','R','R','r','r','q','r','R'][f];if(j===tl)col=i%2?'y':'Y';if(m>0&&(j===ty||j===ty+1))col=i===w-1?'k':j===ty?'y':'Y';fxR(c,x,g.top+j*P,P,col);}
  if(m>0&&j===ty+1){const x=side<0?g.L+(w-1)*P:g.R-w*P;fxR(c,x,g.top+(j+1)*P,P,'Y',1,3);fxR(c,x-P,g.top+(j+4)*P,P,'y',3,1);fxR(c,x-P,g.top+(j+5)*P,P,'Y',3,1);}}}
function fxHB(t){const u=(RMO?0:t)%.9;return u<.08?1:u<.16?.45:u<.26?.85:.3;} /* a heartbeat: lub-dub every 0.9 s */
const fxRim=g=>g.top-10; /* the top of the jar frame: the sky scenes stand on it */
/* v1.160 (the user, 9 Dec): Melon Fever, Melon Mania and Snowball stand on the rim and grow a step each time they grow, with no size limit. fxGrR: radius in cells for n growths; fxGrid2: a cell grid with a dark outline, one pixel a cell, drawn scaled by P (cached by fxGSp, so a big one costs one drawImage) */
function fxGrR(n){return Math.round(4+2.6*Math.sqrt(Math.max(0,n)));}
function fxGrid2(w,h,f){const m=[];for(let y=0;y<h;y++){const r=[];for(let x=0;x<w;x++)r.push(f(x,y)||0);m.push(r);}const cv=document.createElement('canvas');cv.width=w+2;cv.height=h+2;const c=cv.getContext('2d'),on=(x,y)=>y>=0&&y<h&&x>=0&&x<w&&m[y][x];
 for(let y=-1;y<=h;y++)for(let x=-1;x<=w;x++){const col=on(x,y)?m[y][x]:on(x-1,y)||on(x+1,y)||on(x,y-1)||on(x,y+1)?'k':0;if(col){c.fillStyle=FXP[col]||col;c.fillRect(x+1,y+1,1,1);}}return cv;}
const FXGS={},FXSB={
 mel(r){const ry=Math.max(3,Math.round(r*.8)),nS=Math.max(2,Math.round(r/3)),ck=new Set(); /* a whole watermelon lying down: wavy dark stripes on light, lit from the top left; from radius 16 the rind cracks (two cracks from 26) */
  if(r>=16)for(let q=0;q<(r>=26?2:1);q++){const dx=q?-Math.round(r*.4):Math.round(r*.22),dr=q?-1:1;let x=r+dx,y=Math.ceil(ry*(1-Math.sqrt(Math.max(0,1-(dx/r)**2))))+1;const n=Math.round(ry*.6);for(let k=0;k<n;k++){ck.add(x+','+y);y++;if(k%3===1)x+=dr;if(k%4===3)x-=2*dr;}}
  return fxGrid2(2*r+1,2*ry+1,(x,y)=>{const u=(x-r)/(r+.5),v=(y-ry)/(ry+.5),d=u*u+v*v;if(d>1)return 0;if(ck.has(x+','+y))return 'k';if(ck.has((x-1)+','+y))return 'R';const hx=u+.42,hy=v+.5;if(hx*hx+hy*hy<.035)return(x+y)%2?'#e8f7c4':'l';
   const th=Math.asin(Math.max(-1,Math.min(1,u/Math.sqrt(Math.max(.05,1-v*v))))),sp=(th/Math.PI+.5)*nS*2+Math.sin(y*1.1)*.3,l=-(u*.55+v*.85)+(1-d)*.2;return Math.floor(sp)%2===0?(l>.45?'G':l<-.35?'#16481a':'#24711c'):(l>.4?'l':l<-.4?'#5aa83a':'g');});},
 slice(r){const h=Math.round(r*1.45),sk=Math.max(1,Math.round(r/7)),cw=Math.max(1,Math.round(r/6)),f0=sk+1+cw,sd={},hw=y=>r*(1-Math.pow(y/h,1.7)),sp=Math.max(3,Math.round(r/3)); /* Melon Mania's slice, as its icon: skin and rind along the top, the flesh a wedge to a point, two rows of seeds */
  [.3,.56].forEach((f,q)=>{const y=f0+Math.round((h-f0)*f),w=hw(y+1)-2;for(let i=-Math.floor(w)+(q?Math.floor(sp/2):0);i<=w-1;i+=sp){const x=r+i;sd[x+','+y]=r>=12?'D':'k';sd[x+','+(y+1)]='k';if(r>=8)sd[(x+1)+','+(y+1)]='k';if(r>=14)sd[x+','+(y+2)]='k';}});
  return fxGrid2(2*r+1,h,(x,y)=>{const i=x-r,w=hw(y);if(Math.abs(i)>w+.3)return 0;if(y<sk)return Math.floor((x+y)/3)%2?'#24711c':'G';if(y===sk)return 'g';if(y<f0)return y===f0-1&&x%2?'#ffd6d6':'c';const q=sd[x+','+y];if(q)return q;
   if(w-Math.abs(i)<1.2)return 'R';const l=-(i/r)*.6-(y/h)*.9+.45;return l>.3?'q':l<-.3?'R':'r';});},
 snow(r){const R2=r*r+r*.6;return fxGrid2(2*r+1,2*r+1,(x,y)=>{const i=x-r,j=y-r;if(i*i+j*j>R2)return 0;const l=(i*.6+j*.8)/r;if(((x*7919)^(y*104729))%19===0&&l<.6)return 'j';return l>.75?'#7fa6c4':l>.42?'j':l>.05?'i':'w';});}};
function fxGSp(k,r){const id=k+r;if(FXGS[id])return FXGS[id];if(Object.keys(FXGS).length>48)for(const q in FXGS)delete FXGS[q];return FXGS[id]=FXSB[k](r);}
function fxImg(c,cv,x,y,P){c.imageSmoothingEnabled=false;c.drawImage(cv,x,y,cv.width*P,cv.height*P);}
/* cells with a dark outline around them, [x,y,col] relative to R (fxPt) */
function fxCells(R,a){const k=new Set(a.map(q=>q[0]+','+q[1]));for(const[x,y]of a)for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]])if(!k.has((x+i)+','+(y+j)))R(x+i,y+j,'k');for(const[x,y,col]of a)R(x,y,col);}
const FXS={
 /* High Wire (and Climbing Ivy): a golden rope is the gold line. While the pile reaches it an acrobat walks it with a balance pole, otherwise waits on a platform. A merge it scores on: a flip */
 wire:{tick(s,g,dt){const P=g.P,pl=g.L+5*P,pr=g.R-5*P;if(s.wx==null){s.wx=pl;s.wd=1;}s.mv=0;
   if(s.on){s.wx+=s.wd*30*g.K*dt;s.mv=1;if(s.wx>pr-6*P)s.wd=-1;else if(s.wx<pl+6*P)s.wd=1;}
   else{const tx=s.wx-pl<pr-s.wx?pl:pr,d=tx-s.wx;if(Math.abs(d)>1.5){s.wd=Math.sign(d);s.wx+=s.wd*Math.min(Math.abs(d),42*g.K*dt);s.mv=1;}else s.wd=tx===pl?1:-1;}
   s.onR=s.wx>g.L+8*P&&s.wx<g.R-8*P;if(s.fl>0)s.fl-=dt;if(s.tw>0)s.tw-=dt;},
  back(c,g,s,t){const P=g.P,hq=fq(g.hy,P),X0=g.L-P,W=g.R-g.L+4*P;c.save();c.imageSmoothingEnabled=false;
   const rp=fxDCv(c,'wrope',X0,hq-P,W,4*P,c=>{for(let x=g.L;x<g.R;x+=P){const y=hq,i=Math.round(x/P);fxR(c,x,y-P,P,'k');fxR(c,x,y,P,i%3?'y':'h');fxR(c,x,y+P,P,i%3===2?'N':'Y');fxR(c,x,y+2*P,P,'k');}}),
    iv=s.l.ivy&&fxDCv(c,'wivy',X0,hq-7*P,W,16*P,c=>{fxWIvy(c,g,s,hq,0);}),sc=rp.sx,runs=[];
   for(let x=g.L;x<g.R;x+=P){const dy=fq(fxRope(s,g,x),P)-hq,x0=fq(x,P),r=runs[runs.length-1];if(r&&r.dy===dy&&Math.abs(r.x1-x0)<P/2)r.x1=x0+P;else runs.push({x0,x1:x0+P,dy});}
   const blit=(cv,y0,h)=>{for(const r of runs)c.drawImage(cv,(r.x0-X0)*sc,0,(r.x1-r.x0)*sc,h*sc,r.x0,y0+r.dy,r.x1-r.x0,h);};
   c.globalAlpha=s.p*(.5+.5*s.o);blit(rp,hq-P,4*P);c.globalAlpha=s.p;if(iv){blit(iv,hq-7*P,16*P);fxWIvy(c,g,s,hq,1);} /* v1.139: the rope and its ivy are drawn once as straight strips (fxDCv) and laid along the sag in runs of columns: cell by cell they cost about 2.9 ms a frame */

   for(const d of[-1,1]){const x0=d<0?g.L:g.R-8*P;fxR(c,x0,g.hy,P,'k',8);fxR(c,x0,g.hy+P,P,'E',8);fxR(c,x0,g.hy+2*P,P,'N',8);fxR(c,x0,g.hy+3*P,P,'k',8);for(let k=0;k<5;k++)fxR(c,d<0?g.L+k*P:g.R-(k+1)*P,g.hy+(8-k)*P,P,'N');}c.restore();},
  front(c,g,s,t){const P=g.P;c.save();c.globalAlpha=s.p;let x=s.wx,y=s.onR?fxRope(s,g,x)-P:g.hy,fr='acS',rot=0,pole=1,a=0,py=0;
   if(s.mv)fr=['acW','acP','acW','acP'][fst(t,7)%4];
   if(s.on&&s.onR){const u=fst(t,8)/8;a=Math.round((Math.sin(u*2.1)*.16+Math.sin(u*5.3)*.06)/.05)*.05;}else if(!s.mv)py=fst(t,1.4)%2?-P:0;
   if(s.fl>0){const u=1-s.fl/.7;y-=Math.sin(u*Math.PI)*14*P;rot=(Math.min(3,Math.floor(u*4.6)))%4*(s.wd>0?1:-1);pole=!rot;fr='acS';}
   if(rot)fxS(c,fr,x,y-8*P,P,{ay:.5,r:rot,fl:s.wd<0});else fxS(c,fr,x,y,P,{fl:s.wd<0});
   if(pole){const hy=y-8*P+py,ca=Math.cos(a),sa=Math.sin(a),dx=ca*14*P,dy=sa*14*P;for(const k of[-1,1]){fxLn(c,x+k*2*P,y-9*P,x+k*ca*5*P,hy+k*sa*5*P,P,FXP.F);}fxLn(c,x-dx,hy-dy,x+dx,hy+dy,P,FXP.N);for(const k of[-1,1]){fxR(c,x+k*ca*5*P,hy+k*sa*5*P,P,'f');fxR(c,x+k*dx-P,hy+k*dy-P,P,'k',3,3);fxR(c,x+k*dx,hy+k*dy,P,'y');}}
   c.restore();},
  hit(s,o,A,g){if(s.fl>0||(o.src==='ivy'&&!s.on))return;s.fl=.7;s.tw=.5;const P=g.P;for(let k=0;k<6;k++)A.add({k:'star',x:s.wx+(Math.random()-.5)*20*P,y:g.hy-16*P-Math.random()*8*P,T:.55,dl:.15+k*.06,col:k%2?'o':'y'});}},
 /* Brinkmanship: while the pile is over the line, the line becomes hazard tape, warning signs bob at its ends and a red glow beats at the top of the jar. A merge it scores on: the tape flashes and throws sparks */
 brink:{tick(s,g,dt){if(s.fh>0)s.fh-=dt;},
  front(c,g,s,t){if(s.o<=0)return;const P=g.P,hb=fxHB(t),t0=fq(g.top,P);c.save();c.fillStyle=FXP.r;for(let j=0;j<24;j++){const d=Math.pow(1-j/24,1.3)*hb*s.o,y=t0+j*P;for(let x=g.L;x<g.R;x+=P){const i=Math.round(x/P),e=Math.min(1,d+(Math.min(i-g.L/P,g.R/P-i)<6?.25*hb:0));if(FBY[(i&3)*4+(j&3)]/16<e){c.globalAlpha=.42;c.fillRect(fq(x,P),y,P,P);}}}
   c.globalAlpha=Math.ceil(s.o*3)/3;const sc=fst(t,12),fl=s.fh>0&&fst(s.fh,20)%2===0;for(let x=g.L;x<g.R;x+=P){const i=Math.round(x/P),dy=Math.round(1.5*Math.sin(Math.PI*(x-g.L)/(g.R-g.L))),y0=t0-2*P+dy*P;for(let r=0;r<5;r++){const yy=Math.round(y0/P)+r;let col=r===0||r===4?'k':((i+yy+sc)%6<3?'y':'k');if(fl)col=r===0||r===4?'s':'w';fxR(c,x,yy*P,P,col);}}
   const b=fst(t,3)%2;fxS(c,'warn',g.L+6*P,t0-2*P-b*P,P);fxS(c,'warn',g.R-6*P,t0-2*P-(1-b)*P,P);c.restore();},
  hit(s,o,A,g){s.fh=.25;const P=g.P;A.burst(o.x,o.y,['r','y','o','w'],12,{v:220,vy:-90,T:.5,s:1});for(const x of[g.L+6*P,g.R-6*P])A.burst(x,g.top,['y','w','o'],8,{v:170,vy:-70,T:.45});}},
 /* Clean Plate (and Still Water): while the jar is nearly empty the floor is a willow-pattern plate, twinkles sit on the glass and a shine sweeps across it. A merge it scores on: a squeaky-clean twinkle */
 tidy:{spot(q,g){const P=g.P;q.x=g.L+(3+Math.random()*((g.R-g.L)/P-6))*P;q.y=g.top+(4+Math.random()*((g.bot-g.top)/P-12))*P;q.ph=-Math.random()*1.6;q.T=.8+Math.random()*.5;return q;},
  tick(s,g,dt){s.sp=s.sp||[];s.sw=(s.sw||0)+dt;if(s.on)while(s.sp.length<7)s.sp.push(FXS.tidy.spot({},g));for(const q of s.sp){q.ph+=dt;if(q.ph>=q.T){if(s.on)FXS.tidy.spot(q,g);else q.dead=1;}}s.sp=s.sp.filter(q=>!q.dead);},
  back(c,g,s,t){const P=g.P,b=fq(g.bot,P);c.save();c.globalAlpha=Math.ceil(s.o*3)/3;for(let x=g.L+P;x<g.R-P;x+=P){const i=Math.round(x/P),e=x<g.L+3*P||x>g.R-4*P;fxR(c,x,b-5*P,P,e?'.':'k');fxR(c,x,b-4*P,P,e?'k':'w');fxR(c,x,b-3*P,P,i%6<3?'B':'b');fxR(c,x,b-2*P,P,(i%6===1||i%6===4)?'B':'i');fxR(c,x,b-P,P,'j');}
   for(const q of s.sp)if(q.ph>0)fxStar(c,q.x,q.y,P,[0,1,2,3,2,1,0][Math.min(6,Math.floor(q.ph/q.T*7))],'b');c.restore();},
  front(c,g,s,t){const P=g.P,cy=3,u=(RMO?.5:(s.sw%cy))/.7;if(u>=1||s.o<=0)return;c.save();c.beginPath();c.rect(g.L,g.top,g.R-g.L,g.bot-g.top);c.clip();const H=g.bot-g.top,pos=g.L-H*.6+u*(g.R-g.L+H*.6+14*P);
   for(let y=g.top;y<g.bot;y+=P){const x=fq(pos+(g.top-y)*.6,P);c.globalAlpha=.5*s.o;c.fillStyle='#d6f1ff';c.fillRect(x,fq(y,P),5*P,P);c.globalAlpha=.75*s.o;c.fillStyle=FXP.w;c.fillRect(x+P,fq(y,P),2*P,P);c.globalAlpha=.45*s.o;c.fillStyle='#d6f1ff';c.fillRect(x+7*P,fq(y,P),P,P);}c.restore();},
  hit(s,o,A,g){if(o.src==='still'&&!s.on)return;const P=g.P;A.add({k:'star',x:o.x+(Math.random()-.5)*8*P,y:o.y-5*P,T:.55,col:'b'});A.add({k:'star',x:o.x+7*P,y:o.y+2*P,T:.45,dl:.12,col:'t'});A.add({k:'star',x:o.x-6*P,y:o.y+P,T:.4,dl:.2,col:'b'});}},
 /* Full House: while every charm slot is filled, marquee bulbs around the jar frame chase each other, lighting up one after another when it starts. A merge it scores on: every bulb flashes */
 crew:{tick(s,g,dt){if(s.fh>0)s.fh-=dt;},
  front(c,g,s,t){const pts=fxPer(g),n=pts.length,ch=fst(t,7),pw=Math.min(1,s.ton/.6);c.save();c.globalAlpha=s.p;pts.forEach(([x,y],i)=>{let lit=0;if(s.on)lit=s.ton<.6?(i<n*pw?1:0):((i+ch)%3===0?1:0);if(s.fh>0)lit=fst(s.fh,12)%2?2:1;fxBulb(c,x,y,3,lit);});c.restore();},
  hit(s){s.fh=.42;}},
 /* Stage Fright: velvet curtains frame the jar. While every tool is full they are tied back and footlights shine up the jar. A merge it scores on: the curtains ripple and the footlights flare */
 fright:{tick(s,g,dt){if(s.fh>0)s.fh-=dt;},
  front(c,g,s,t){const P=g.P;c.save();c.globalAlpha=s.p;const n=Math.max(3,Math.round((g.R-g.L)/64)),fl=s.fh>0?1+s.fh/.5*.7:1;
   for(let k=0;k<n;k++){const x=fq(g.L+(g.R-g.L)*(k+.5)/n,P);if(s.o>0){const H=Math.round(24*fl);for(let j=1;j<H;j++){const w=Math.round(1+j*.42),y=g.bot-j*P;for(let i=-w;i<=w;i++){const cx=Math.round(x/P)+i;if(FBY[(cx&3)*4+(j&3)]/16<(1-j/H)*.9){c.globalAlpha=s.p*Math.ceil(s.o*3)/3*(s.fh>0?.55:.35);c.fillStyle=FXP.y;c.fillRect(cx*P,fq(y,P),P,P);}}}c.globalAlpha=s.p;}
    const on=s.o>.5;fxR(c,x-3*P,g.bot,P,'k',7,2);fxR(c,x-2*P,g.bot-P,P,'k',5,1);fxR(c,x-P,g.bot-P,P,on?'h':'D',3,1);fxR(c,x-2*P,g.bot,P,on?'Y':'D',5,1);if(on)fxR(c,x,g.bot-P,P,'w');}
   fxDrape(c,g,s,t,-1);fxDrape(c,g,s,t,1);
   for(let x=g.L;x<g.R;x+=P){const i=Math.round((x-g.L)/P),d=1+Math.round(2.2*Math.sin(Math.PI*((i%10)+.5)/10));fxR(c,x,g.top,P,'k');fxR(c,x,g.top+P,P,'Y');for(let r=2;r<=3+d;r++)fxR(c,x,g.top+r*P,P,r===3+d?'y':(i%5<2?'R':i%5===4?'q':'r'));fxR(c,x,g.top+(4+d)*P,P,i%2?'Y':'k');if(i%10===0){fxR(c,x,g.top+(4+d)*P,P,'Y',1,2);fxR(c,x-P,g.top+(6+d)*P,P,'y',3,1);}}
   c.restore();},
  hit(s){s.fh=.5;}},
 /* Limelight: while its merges last the jar dims and a spotlight on the left wall follows the fruit you just dropped. A merge under it: the beam flares */
 lime:{tick(s,g,dt){const l=s.l;if(l.tx!=null&&!(s.mt>0)){if(s.tx==null||s.ton<.05){s.tx=l.tx;s.ty=l.ty;}s.tx+=(l.tx-s.tx)*Math.min(1,dt*9);s.ty+=(l.ty-s.ty)*Math.min(1,dt*9);s.tr=l.tr||20;}if(s.mt>0)s.mt-=dt;if(s.fh>0)s.fh-=dt;
   s.mo=s.mo||Array.from({length:16},()=>({x:Math.random(),y:Math.random(),v:.02+Math.random()*.04,p:Math.random()*6}));for(const m of s.mo){m.y-=m.v*dt;if(m.y<0)m.y+=1;}},
  front(c,g,s,t){if(s.o<=0||s.tx==null)return;const P=g.P,cw=Math.ceil((g.R-g.L)/P),ch=Math.ceil((g.bot-g.top)/P);if(!s.cv||s.cv.width!==cw||s.cv.height!==ch){s.cv=document.createElement('canvas');s.cv.width=cw;s.cv.height=ch;s.cx=s.cv.getContext('2d');s.im=s.cx.createImageData(cw,ch);}
   const st=s.on?s.ton:9,bOn=s.o>0&&(st>=.46||(st<.07)||(st>.15&&st<.22)||(st>.3&&st<.36)),dim=Math.ceil(Math.min(1,s.on?st/.25:1)*s.o*3)/3,lx=10.5,ly=13.5,tx=(s.tx-g.L)/P,ty=Math.max(2,(s.ty-g.top)/P),rr=Math.max(2,(s.tr*1.3+(s.fh>0?s.fh/.35*14:0))/P)*Math.min(1,s.o*1.5),dx=tx-lx,dy=ty-ly,dist=Math.max(1,Math.hypot(dx,dy)),ux=dx/dist,uy=dy/dist,tn=rr/dist,d=s.im.data;
   for(let j=0;j<ch;j++)for(let i=0;i<cw;i++){const px=i+.5-lx,py=j+.5-ly,al=px*ux+py*uy,pe=Math.abs(px*uy-py*ux),cd=Math.hypot(i+.5-tx,j+.5-ty);let k=0;if(bOn){if((al>0&&al<dist&&pe<al*tn+.6)||cd<rr)k=2;else if((al>0&&al<dist+rr&&pe<al*tn+2)||cd<rr+1.4)k=(i+j)&1?2:0;}const o=(j*cw+i)*4;if(k){const pool=cd<rr;d[o]=255;d[o+1]=pool?226:236;d[o+2]=pool?120:170;d[o+3]=(pool?60:34)*dim;}else{d[o]=18;d[o+1]=10;d[o+2]=30;d[o+3]=118*dim;}}
   s.cx.putImageData(s.im,0,0);c.save();c.imageSmoothingEnabled=false;c.drawImage(s.cv,g.L,g.top,cw*P,ch*P);
   if(bOn)for(const m of s.mo){const i=Math.floor(m.x*cw),j=Math.floor(m.y*ch),px=i+.5-lx,py=j+.5-ly,al=px*ux+py*uy,pe=Math.abs(px*uy-py*ux);if((al>0&&al<dist&&pe<al*tn)||Math.hypot(i-tx,j-ty)<rr){c.globalAlpha=.6+.35*Math.sin(t*3+m.p);c.fillStyle=FXP.w;c.fillRect(g.L+(i+Math.round(Math.sin(t+m.p)))*P,g.top+j*P,P,P);}}
   c.globalAlpha=s.o;fxR(c,g.L,g.top+7*P,P,'k',4,1);fxR(c,g.L,g.top+8*P,P,'D',4,1);fxR(c,g.L,g.top+9*P,P,'k',4,1);fxR(c,g.L+3*P,g.top+8*P,P,'k',1,3);fxS(c,'lamp',g.L+8*P,g.top+16*P,P);if(bOn){c.globalAlpha=s.o*.6;fxR(c,g.L+12*P,g.top+12*P,P,'h');}c.restore();},
  hit(s,o,A,g){s.fh=.35;s.mt=.5;s.tx=o.x;s.ty=o.y;for(let k=0;k<5;k++){const a=k*Math.PI*2/5+.6;A.add({k:'star',x:o.x+Math.cos(a)*(s.tr||20)*1.5,y:o.y+Math.sin(a)*(s.tr||20)*1.5,T:.5,dl:k*.05,col:'y'});}}},
 /* Early Bird (and Marathon): a robin perches on the jar rim for the first drops, hops and turns to each fruit you drop, sings when it scores, and flies off when its drops are over */
 early:{tick(s,g,dt,A){const P=g.P,mar=s.l.mar,cs=A&&A.S.clutch,py=mar?fxRim(g)-32*P:fxRim(g);s.st=s.st||'gone';const px=mar?fq(((cs&&cs.cx)||g.L+(g.R-g.L)*.745)+9*P,P):s.on||s.st==='sit'||s.st==='in'?fxRX('early',.7,50,g):s.bx||g.R;s.ft=(s.ft||0)+dt;
   if(s.on&&(s.st==='gone'||s.st==='out')){s.st='in';s.ft=0;s.x0=fxSE(g)+30;s.y0=py-170;}if(!s.on&&(s.st==='sit'||s.st==='in')){s.st='out';s.ft=0;s.x0=s.bx;s.y0=s.by;}
   if(s.st==='in'){const u=Math.min(1,s.ft/1),e=1-(1-u)*(1-u);s.bx=s.x0+(px-s.x0)*e;s.by=s.y0+(py-s.y0)*e-Math.sin(u*Math.PI)*24;if(u>=1){s.st='sit';s.hop=.25;}}
   else if(s.st==='out'){const u=Math.min(1,s.ft/1.2);s.bx=s.x0-u*g.W*.8;s.by=s.y0-u*u*320-Math.sin(u*Math.PI)*20;if(u>=1)s.st='gone';}
   else if(s.st==='sit'){s.bx=px;s.by=py;}for(const k of['hop','sg'])if(s[k]>0)s[k]-=dt;},
  front(c,g,s,t){if(!s.st||s.st==='gone')return;const P=g.P;let fr='b0',y=s.by,fl=0;if(s.st!=='sit')fr=fst(t,12)%2?'bF0':'bF1';else{if(s.sg>0)fr=fst(s.sg,8)%2?'bS':'b0';else if((RMO?1:t%2.8)<.12)fr='bB';if(s.hop>0)y-=(s.hop>.12?2:1)*P;fl=s.lk&&s.hop>0?1:0;}c.save();c.globalAlpha=s.p;fxS(c,fr,s.bx,y,P,{fl});c.restore();},
  ev(s,n,o){if(n==='drop'&&s.st==='sit'){s.hop=.25;s.lk=o.x>s.bx;}},
  hit(s,o,A,g){if(s.st!=='sit')return;s.sg=.6;const P=g.P;for(let k=0;k<3;k++)A.add({k:'spr',sp:k%2?'nt2':'nt',x:s.bx-7*P,y:s.by-10*P,vx:-16-k*12,vy:-50,T:1.2,dl:k*.18,sw:6,sf:6,ph:k,fa:.55});}},
 /* Photo Finish (and Marathon): for the last drops a chequered flag runs up a pole on the rim and the bottom of the frame turns into a finish line. A merge it scores on: a camera flash, a viewfinder and a photo of the fruit */
 clutch:{tick(s,g,dt){if(s.fh>0)s.fh-=dt;s.cx=fxRX('clutch',.745,64,g);},
  back(c,g,s,t){if(s.o<=0)return;c.save();c.globalAlpha=Math.ceil(s.o*3)/3;const B=3;for(let x=g.L-6;x<g.R+6;x+=B)for(let r=0;r<3;r++)fxR(c,x,g.bot-B+r*B,B,((Math.round(x/B)+r)&1)?'k':'w');c.restore();},
  front(c,g,s,t){const P=g.P,px=fq((s.cx||g.L+(g.R-g.L)*.745)+9*P,P),base=fxRim(g),ph=30;c.save();c.globalAlpha=s.p;fxR(c,px-2*P,base-P,P,'k',5,1);fxR(c,px-P,base-2*P,P,'D',3,1);for(let j=2;j<ph;j++){fxR(c,px-P,base-(j+1)*P,P,'k');fxR(c,px,base-(j+1)*P,P,j%6===0?'s':'d');fxR(c,px+P,base-(j+1)*P,P,'k');}fxR(c,px-P,base-(ph+2)*P,P,'k',3,3);fxR(c,px,base-(ph+1)*P,P,'y');
   const fh=11,fw=16,fy=base-ph*P+Math.round((1-s.o)*(ph-fh-3))*P,wv=fst(t,8);for(let ci=0;ci<fw;ci++){const amp=(ci/(fw-1))*1.3+.2,dy=Math.round(Math.sin(ci*.6-wv*.9)*amp),dn=Math.round(Math.sin((ci+1)*.6-wv*.9)*((ci+1)/(fw-1)*1.3+.2)),sh=dn>dy;for(let rj=-1;rj<=fh;rj++){const x=px-(ci+2)*P,y=fy+(rj+dy)*P;if(rj<0||rj===fh||ci===fw-1){fxR(c,x,y,P,'k');continue;}const b=((ci>>1)+(rj>>1))&1;fxR(c,x,y,P,b?(sh?'x':'k'):(sh?'s':'w'));}}c.restore();
   if(s.fh>0){c.save();c.globalAlpha=s.fh>.09?.55:.22;c.fillStyle='#fff';c.fillRect(-g.W,-400,3*g.W,g.H+420);c.restore();}},
  hit(s,o,A,g){s.fh=.16;const P=g.P,r=Math.max(16,o.r||20);A.add({k:'fn',x:o.x,y:o.y,T:.5,fa:.7,d:(c,q,g)=>{const z=r*(1.8-.6*Math.min(1,Math.floor(q.t/.06)/3)),Ln=5*P;for(const[col,o2]of[['k',P],['w',0]]){c.fillStyle=FXP[col];for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const x=fq(q.x+a*z,P)+o2,y=fq(q.y+b*z,P)+o2;c.fillRect(a<0?x:x-Ln+P,y,Ln,P);c.fillRect(x,b<0?y:y-Ln+P,P,Ln);}}}});
   A.add({k:'fn',x:o.x,y:o.y,vx:-40,vy:-90,dr:1.4,T:1.4,dl:.2,fa:.6,d:(c,q,g,t,x)=>{const B=3,w=14*B,h=17*B,x0=fq(x-w/2,B),y0=fq(q.y-h/2,B);c.fillStyle=FXP.k;c.fillRect(x0-B,y0-B,w+2*B,h+2*B);c.fillStyle=FXP.w;c.fillRect(x0,y0,w,h);c.fillStyle=FXP.x;c.fillRect(x0+2*B,y0+2*B,w-4*B,w-4*B);if(o.l!=null&&typeof drawFruit==='function')drawFruit(c,x0+w/2,y0+2*B+(w-4*B)/2,(w-4*B)*.36,o.l);c.fillStyle=FXP.s;c.fillRect(x0+3*B,y0+h-3*B,w-6*B,B);}});}},
 /* Encore (and Headliner): after a tool use, a pair of hands claps up from each bottom corner. The merge it scores on: roses are thrown onto the fruit and the hands burst into applause */
 enc:{tick(s,g,dt){if(s.ap>0)s.ap-=dt;s.h=fxA(s.h||0,(s.on||s.ap>0)?1:0,dt*5);},
  front(c,g,s,t){if(!(s.h>0))return;const P=g.P,fast=s.ap>0,u=(RMO?.5:t)%.9,ph=fast?fst(t,14)%3:(u<.06?2:u<.12?1:(u>.2&&u<.26)?2:(u>.26&&u<.32)?1:0),gap=[6,3,0][ph],y=g.bot+5+Math.round((1-s.h)*12)*P;c.save();c.globalAlpha=s.p;
   for(const cx of[g.L+14*P,g.R-14*P]){const gp=[6,2,-2][ph],ly=ph===2?-P:0; /* white gloves, palms facing, thumbs on the inside (like a helping hand): they meet palm to palm, overlapping a cell on the clap */fxS(c,'hg',cx-gp/2*P,y+ly,P,{ax:1});fxS(c,'hg',cx+gp/2*P,y+ly,P,{ax:1,fl:1});if(ph===2)for(const[a,b]of[[-6,-15],[-3,-17],[2,-17],[5,-15]]){fxR(c,cx+a*P,y+b*P,P,'k');fxR(c,cx+a*P,y+(b-1)*P,P,'y');}}c.restore();},
  hit(s,o,A,g){s.ap=1.1;const P=g.P;for(const x0 of[g.L+14*P,g.R-14*P])for(let k=0;k<3;k++){const T=.5+k*.07,x=x0,y=g.bot-12*P,tx=o.x+(k-1)*5*P,ty=o.y,gr=900;A.add({k:'spr',sp:'rose',x,y,vx:(tx-x)/T,vy:(ty-y-.5*gr*T*T)/T,g:gr,T,dl:k*.08,spin:10,fa:.95,end:(A)=>{A.burst(tx,ty,['p','m','r','q'],6,{v:120,vy:-60,T:.55,g:250});}});}}},
 /* Bonfire: while its merges last, flames burn along the jar floor and three logs sit on the frame, one burning to ash with each merge it scores on */
 bon:{tick(s,g,dt,A){const n=Math.min(3,s.l.n||0);s.r=fxA(s.r||0,[0,.7,1.15,1.7][n],dt*2.5);s.n=n;if(n>0&&!RMO&&Math.random()<dt*n*5)A.add({k:'sq',x:g.L+Math.random()*(g.R-g.L),y:g.bot-10,vx:(Math.random()-.5)*20,vy:-60-Math.random()*60,T:1.4+Math.random(),col:Math.random()<.5?'o':'y',sw:4,sf:4,ph:Math.random()*6,fa:.4});},
  front(c,g,s,t){if((s.r||0)<.03)return;const P=g.P;c.save();c.globalAlpha=s.p;flm(c,g.L,g.bot,g.R-g.L,s.r,t,P,1.25);const cx=(g.L+g.R)/2;for(let k=0;k<3;k++)fxS(c,k<s.n?'log':'loga',cx+(k-1)*9*P,g.bot+7,P);c.restore();},
  hit(s,o,A,g){A.burst(o.x,o.y,['o','y','r','h'],16,{v:160,vy:-120,g:-140,T:.65});A.burst((g.L+g.R)/2+((s.n||1)-2)*9*g.P,g.bot,['d','s','D'],7,{v:40,vy:-60,g:-30,T:.8,s:2});}},
 /* Old Oak: an oak on the jar rim grows in four stages as the charm grows. Every size 7+ it scores: the tree rustles and leaves and an acorn fall into the jar. A new stage: it bursts into the bigger tree */
 oak:{tick(s,g,dt,A){const v=s.l.v||0,sg=v<.12?0:v<.3?1:v<.6?2:3;if(s.sg==null)s.sg=sg;if(sg>s.sg){s.gw=.5;s.sg=sg;FXS.oak.leaf(s,g,A,10);}else if(sg<s.sg)s.sg=sg;for(const k of['gw','rs'])if(s[k]>0)s[k]-=dt;s.lt=(s.lt==null?2:s.lt)-dt;if(s.lt<=0&&s.p>.5&&!RMO){s.lt=3+Math.random()*4;FXS.oak.leaf(s,g,A,1);}},
  x0(g){return fq(fxRX('oak',.13,70,g),g.P);},
  pos(s,g){const P=g.P,b=OAKS[s.sg||0].b[0];return[FXS.oak.x0(g)+b[0]*P,fxRim(g)+b[1]*P,b[2]*P];},
  leaf(s,g,A,n){const[x,y,r]=FXS.oak.pos(s,g);for(let k=0;k<n;k++)A.add({k:'sq',x:x+(Math.random()-.5)*r*1.8,y:y+(Math.random()-.3)*r,vx:(Math.random()-.5)*30+12,vy:22+Math.random()*25,T:3+Math.random()*1.5,col:['g','l','G','Y'][k%4],sw:9,sf:2+Math.random(),ph:Math.random()*6,fa:.75});},
  front(c,g,s,t){const P=g.P,sw=fst(t,1.3)%2,sk=s.rs>0?(fst(t,16)%2?1:-1):0,o=oakCv(s.sg||0,sw),x0=FXS.oak.x0(g),dx=fq(x0+sk*P-o.ox*P,P),dy=fq(fxRim(g)-o.oy*P,P),w=o.cv.width*P,h=o.cv.height*P;c.save();c.imageSmoothingEnabled=false;c.globalAlpha=s.p;c.drawImage(o.cv,dx,dy,w,h);if(s.gw>0&&fst(s.gw,14)%2){c.globalCompositeOperation='lighter';c.drawImage(o.cv,dx,dy,w,h);c.drawImage(o.cv,dx,dy,w,h);}c.restore();},
  ev(s,n,o,A,g){if(n==='grow'&&o.id==='oak'&&s.p>0)FXS.oak.grow(s,o,A,g);},
  grow(s,o,A,g){s.rs=.42;FXS.oak.leaf(s,g,A,5);const[x,y,r]=FXS.oak.pos(s,g);A.add({k:'spr',sp:'acn',x:x+(Math.random()-.5)*r,y:y+r*.4,vx:20,vy:-80,g:700,T:1.5,fa:.75});}},
 /* Tiki Bar: a totem on the jar rim with one carved face for every Pineapple merge it has grown on, torches lit on top. A new face drops onto the stack with a puff of dust */
 tiki:{tick(s,g,dt,A){const n=Math.round((s.l.v||0)/.25);if(s.n==null)s.n=n;if(n>s.n){s.dr=.45;s.n=n;}else if(n<s.n)s.n=n;if(s.dr>0){s.dr-=dt;if(s.dr<=0){A.burst(FXS.tiki.x0(g),FXS.tiki.ty(s,g)+9*g.P,['E','s','c','n'],12,{v:100,vy:-30,g:260,T:.5,w:30});s.fl=.6;}}if(s.fl>0)s.fl-=dt;},
  x0(g){return fq(fxRX('tiki',.87,40,g),g.P);},
  cap(g){return Math.max(1,Math.floor((fxRim(g)-110)/(9*g.P)));},
  ty(s,g){return fxRim(g)-2*g.P-Math.min(s.n||0,FXS.tiki.cap(g))*9*g.P;},
  front(c,g,s,t){const P=g.P,x0=FXS.tiki.x0(g),rim=fxRim(g),k=Math.min(s.n||0,FXS.tiki.cap(g)),drop=s.dr>0?Math.round(Math.pow(s.dr/.45,2)*34)*P:0;c.save();c.globalAlpha=s.p;fxR(c,x0-7*P,rim-2*P,P,'k',13,2);fxR(c,x0-6*P,rim-2*P,P,'e',11,1);
   for(let i=0;i<k;i++){let y=rim-2*P-i*9*P;if(i===k-1)y-=drop;fxS(c,'tk'+(i%3),x0,y,P);}
   const ty=rim-2*P-k*9*P-(k?drop:0),fb=s.fl>0?2:0;for(const d of[-5,3]){ /* the faces span cells -6..4 of x0 (an odd width rounds left), so the torches sit at their centre -1 ± 4 */fxR(c,x0+(d-1)*P,ty-6*P,P,'k',3,6);fxR(c,x0+d*P,ty-6*P,P,'E',1,6);fxR(c,x0+(d-1)*P,ty-7*P,P,'k',3,1);if(k>0){const f=fst(t,7+Math.abs(d)/2),h=4+fb+(f%3===1?1:0),sw=f%4===1?1:f%4===3?-1:0;for(let j=0;j<h;j++){const y=ty-(8+j)*P;if(j<h-2){const dx=j>=h-3?sw:0;fxR(c,x0+(d-1+dx)*P,y,P,j===0?'r':'o');fxR(c,x0+(d+dx)*P,y,P,j===0?'o':'y');fxR(c,x0+(d+1+dx)*P,y,P,j===0?'r':'o');}else fxR(c,x0+(d+sw)*P,y,P,j===h-1?'h':'y');}if(f%5===0)fxR(c,x0+(d+(f%10?1:-1))*P,ty-(10+h)*P,P,'y');}}c.restore();},
  ev(s,n,o){if(n==='grow'&&o.id==='tiki')s.fl=.5;}},
 /* Snowball (v1.160, the user's ask): the snowball sits on the rim, as big as the charm has grown, with no size limit. At the start of a jar after it grew it swells a step at a time, throwing off snow, and snow falls in the jar */
 snow:{tick(s,g,dt,A){const n=Math.round((s.l.v||0)/.04),tg=fxGrR(n);s.n=n;if(s.sn==null)s.sn=n;if(s.rd==null||s.rd>tg)s.rd=tg;
   if(s.gw){s.ac=(s.ac||0)+dt;if(s.ac>=.11){s.ac=0;if(s.rd<tg){s.rd++;if(!RMO&&s.o)for(let k=0;k<8;k++){const a=Math.random()*Math.PI*2,r=s.rd*g.P;A.add({k:'sq',x:s.o.x+Math.cos(a)*r,y:s.o.y+Math.sin(a)*r,vx:Math.cos(a)*80,vy:Math.sin(a)*80-40,g:240,T:.6,col:k%2?'w':'j',fa:.5});}}else s.gw=0;}}
   if(s.fall>0){s.fall-=dt;if(Math.random()<dt*16)A.add({k:'sq',x:g.L+Math.random()*(g.R-g.L),y:fxRim(g)-80*Math.random(),vy:30+Math.random()*20,T:4,col:Math.random()<.6?'w':'j',sw:7,sf:1.5+Math.random(),ph:Math.random()*6,fa:.8});}s.gl=(s.gl||0)+dt;},
  roll(s){s.gw=1;s.ac=0;s.fall=2.8;},
  front(c,g,s,t){const P=g.P,r=Math.max(2,s.rd|0),cv=fxGSp('snow',r),cx=fq(fxRX('snow',.37,cv.width*P/(g.K||1),g),P),x=cx-Math.floor(cv.width/2)*P,y=fq(fxRim(g),P)-(cv.height-1)*P;c.save();c.globalAlpha=s.p;fxImg(c,cv,x,y,P);s.o={x:x+cv.width*P/2,y:y+cv.height*P/2};
   if(!RMO&&(s.gl%3.5)<.45)fxStar(c,x+Math.round(r*.55+1)*P,y+Math.round(r*.45+1)*P,P,[0,1,2,1][Math.min(3,Math.floor((s.gl%3.5)/.45*4))],'b');c.restore();},
  ev(s,n,o){if(n==='grow'&&o.id==='snow'){FXS.snow.roll(s);return;}if(n==='jar'&&s.l&&s.l.p){const m=Math.round((s.l.v||0)/.04);if(s.sn!=null&&m>s.sn)FXS.snow.roll(s);s.sn=m;}},
  }};
/* ---------- batch 2 (v1.76): scenes that take over the jar, and merges that look different ---------- */
/* a word in the score pop-up font (PXF, strokes thickened like the pop-ups), filled fc with a black outline and drop shadow, one cell per font pixel */
function fxWord(s,fc){const g=[...s].map(ch=>PXF[ch]||PXF[' ']),W=g.length*7+3,H=10,m=Array.from({length:H},()=>new Array(W).fill(0));g.forEach((gl,i)=>{const bd=PXFB&&PXFB[s[i]],rows=(bd||gl).split('/');rows.forEach((r,y)=>{for(let x=0;x<r.length;x++)if(r[x]==='#'){m[y+1][i*7+x+1]=1;if(!bd)m[y+1][i*7+x+2]=1;}});});
 const cv=document.createElement('canvas');cv.width=W+1;cv.height=H+1;const c=cv.getContext('2d'),on=(x,y)=>y>=0&&y<H&&x>=0&&x<W&&m[y][x];c.fillStyle=FXP.k;for(let y=0;y<=H;y++)for(let x=0;x<=W;x++){if(on(x,y))continue;let n=0;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)if(on(x+a,y+b)||on(x+a-1,y+b-1))n=1;if(n)c.fillRect(x,y,1,1);}c.fillStyle=FXP[fc];for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(m[y][x])c.fillRect(x,y,1,1);return cv;}
/* hard pixel edges: alpha snapped to 0 or 255 after anti-aliased drawing (rotated words, polygons) */
function fxHard(cv){const c=cv.getContext('2d'),im=c.getImageData(0,0,cv.width,cv.height),d=im.data;for(let i=3;i<d.length;i+=4)d[i]=d[i]>110?255:0;c.putImageData(im,0,0);return cv;}
/* a comic burst: jagged star in a loud colour, black outline, a lighter core with halftone dots, the word slapped across it at an angle */
const FXCB=[['r','q'],['o','y'],['y','h'],['g','l'],['b','i'],['m','p'],['P','i']];
function fxBurst(word,R,ang,seed,ws=2){const pr=FXCB[seed%FXCB.length],wc=fxWord(word,pr[0]==='y'||pr[0]==='l'?'w':'y'),S=Math.ceil(Math.max(2*R+6,wc.width*ws*1.15+8)),cv=document.createElement('canvas');cv.width=cv.height=S;const c=cv.getContext('2d'),o=S/2,n=13,pts=[];for(let i=0;i<n*2;i++){const a=i*Math.PI/n+seed*.37,r=i%2?R*(.55+.12*fhs(seed,i)):R*(.85+.3*fhs(i,seed));pts.push([Math.cos(a)*r,Math.sin(a)*r]);}
 const poly=(k,col)=>{c.fillStyle=FXP[col];c.beginPath();pts.forEach(([x,y],i)=>c[i?'lineTo':'moveTo'](o+x*k,o+y*k));c.closePath();c.fill();};poly(1.12,'k');poly(1,pr[0]);poly(.62,pr[1]);fxHard(cv);
 c.fillStyle=FXP[pr[0]];for(let y=0;y<S;y+=3)for(let x=(y/3)%2?1:0;x<S;x+=3){const d=Math.hypot(x-o,y-o);if(d<R*.5&&d>R*.18)c.fillRect(x,y,1,1);}
 c.save();c.translate(o,o);c.rotate(ang);c.imageSmoothingEnabled=false;c.drawImage(wc,-wc.width*ws/2,-wc.height*ws/2,wc.width*ws,wc.height*ws);c.restore();return fxHard(cv);}
const FXW=[['POW!','BAM!','ZOK!','SOK!','ZAP!'],['WHAM!','BLAM!','BIFF!','SOCK!'],['KAPOW!','KABAM!','THWAK!']];
function fxBub(c,q,g){const P=g.P;if(q.y<q.sy)return;fxR(c,q.x-P,q.y,P,'b');fxR(c,q.x+P,q.y,P,'b');fxR(c,q.x,q.y-P,P,'b');fxR(c,q.x,q.y+P,P,'b');fxR(c,q.x,q.y,P,'w');}
function fxDie(c,x,y,P,f,r){x=fq(x,P);y=fq(y,P);c.save();c.translate(x,y);c.rotate(r*Math.PI/2);const R=(a,b,col,w=1,h=1)=>{c.fillStyle=FXP[col];c.fillRect(a*P,b*P,w*P,h*P);};R(-5,-6,'k',10,12);R(-6,-5,'k',12,10);R(-5,-5,'w',10,10);R(-5,3,'s',10,2);R(3,-5,'s',2,10);R(-5,-5,'w',8,8);R(4,4,'d');const pp={1:[[0,0]],2:[[-3,-3],[3,3]],3:[[-3,-3],[0,0],[3,3]],4:[[-3,-3],[3,-3],[-3,3],[3,3]],5:[[-3,-3],[3,-3],[0,0],[-3,3],[3,3]],6:[[-3,-3],[3,-3],[-3,0],[3,0],[-3,3],[3,3]]}[f];for(const[a,b]of pp)R(a-1,b-1,f===1?'r':'k',2,2);c.restore();}
function fxCoin(c,x,y,P,w,tl,h=7){x=fq(x,P);y=fq(y,P);for(let j=-h;j<=h;j++){const hw=Math.max(0,Math.round(w*Math.sqrt(1-(j/(h+.5))**2)));for(let i=-hw;i<=hw;i++){const e=Math.abs(i)===hw||Math.abs(j)===h||(Math.abs(i)===hw-1&&Math.abs(j)>=h-1),rim=Math.abs(i)>=hw-1||Math.abs(j)>=h-1,st=w>=5&&((i===0&&Math.abs(j)<=3)||(j===0&&Math.abs(i)<=3)||(Math.abs(i)===1&&Math.abs(j)===1));fxR(c,x+i*P,y+j*P,P,e?'k':tl?(st?'D':rim?'d':'s'):(st?'Y':rim?'Y':(i<0&&j<0?'h':'y')));}}}
Object.assign(FXS,{
 /* Low Tide: the bottom third of the jar is under water: a rippling surface, a blue tint, bubbles rising. A merge it scores on (down there): bubbles burst up and the surface ripples */
 low:{surf(g){return g.bot-(g.bot-g.top)/3;},
  tick(s,g,dt,A){const sy=FXS.low.surf(g);s.rp=(s.rp||[]).filter(r=>(r.t+=dt)<1);s.cl=fxA(s.cl||0,s.l.st&&s.l.calm?1:0,dt*2);if(!RMO&&s.p>0&&Math.random()<dt*(s.l.st?.7:2.5))A.add({k:'fn',x:g.L+Math.random()*(g.R-g.L),y:g.bot-6,vy:-30-Math.random()*25,T:(g.bot-sy)/30,sy,sw:3,sf:3,ph:Math.random()*6,fa:.95,d:fxBub});},
  front(c,g,s,t){const P=g.P,sy=fq(FXS.low.surf(g),P),wv=fst(t,8);c.save();c.globalAlpha=.17*s.p;c.fillStyle=FXP.b;c.fillRect(g.L,sy,g.R-g.L,g.bot-sy);
   for(let x=g.L;x<g.R;x+=P){const i=Math.round(x/P);let dy=Math.sin(i*.28+wv*.7)*(s.l.st?0:.9);for(const r of s.rp)dy+=Math.sin((x-r.x)*.12-r.t*18)*2.4*(1-r.t)*Math.exp(-Math.abs(x-r.x)/70);dy=Math.round(dy);c.globalAlpha=s.p;fxR(c,x,sy+dy*P-P,P,(i+wv)%9===0?'w':'b');c.globalAlpha=s.p*.85;fxR(c,x,sy+dy*P,P,'B');c.globalAlpha=s.p*.35;for(let j=1;j<5;j++)if(FBY[(i&3)*4+(j&3)]/16<.6-j*.12)fxR(c,x,sy+(dy+j)*P,P,'B');}
   if(s.l.st){c.globalAlpha=s.p;const sh=fst(t,6)%40;for(let k=0;k<4;k++)fxR(c,g.L+(sh*3+k)*P,sy-P,P,'w');for(const[f0,ph]of[[.2,0],[.55,2],[.84,4]]){const px=fq(g.L+(g.R-g.L)*f0+Math.round(Math.sin(t*.35+ph)*2)*P,P),m=new Map();for(let i=-3;i<=3;i++){m.set(i+',0',Math.abs(i)===3?'G':'g');if(Math.abs(i)<3&&i!==0)m.set(i+',-1',i>0?'G':'g');}const cl=s.cl||0;if(cl>.6){m.set('0,-2','y');m.set('-1,-2','p');m.set('1,-2','p');m.set('0,-3','p');m.set('-1,-3','m');m.set('1,-3','m');m.set('-2,-2','m');m.set('2,-2','m');}else if(cl>.15){m.set('0,-2','p');m.set('0,-3','m');}fxBlob(c,px,sy-P,P,m);}}c.restore();},
  hit(s,o,A,g){const sy=FXS.low.surf(g);if(o.src==='still'&&o.y<sy)return;s.rp.push({x:o.x,t:0});for(let k=0;k<7;k++)A.add({k:'fn',x:o.x+(Math.random()-.5)*(o.r||20),y:o.y,vy:-60-Math.random()*40,T:Math.max(.3,(o.y-sy)/70),sy,sw:4,sf:5,ph:k,fa:.95,d:fxBub});}},
 /* Floor Show: a light-up dance floor along the bottom and mirror-ball spots sweeping the glass. A merge on the floor: the tiles under it flash */
 fshow:{tick(s,g,dt){if(s.fh>0)s.fh-=dt;if(s.dm>0)s.dm-=dt;},
  back(c,g,s,t){const P=g.P,cols=['m','y','t','P','b','o'],dm=s.dm>0?Math.min(1,s.dm/.3,(1.4-s.dm)/.2):0;c.save();c.beginPath();c.rect(g.L,g.top,g.R-g.L,g.bot-g.top);c.clip();if(dm>0){c.globalAlpha=.32*dm;c.fillStyle=FXP.x;c.fillRect(g.L,g.top,g.R-g.L,g.bot-g.top);}const sp=dm>0?2.2:.5,n=dm>0?22:12;for(let k=0;k<n;k++){const a=(RMO?0:t)*sp+k*.53,x=(g.L+g.R)/2+Math.cos(a+k)*(g.R-g.L)*.45*fhs(k,1)+Math.sin(a*1.7)*20,y=g.top+(g.bot-g.top)*(.15+.6*fhs(k,2))+Math.sin(a*1.3+k)*30;c.globalAlpha=s.p*(dm>0?.9:.6);const z=dm>0?3:2;fxR(c,x,y-P,P,cols[k%6],z,1);fxR(c,x-P,y,P,cols[k%6],z+2,z-1);fxR(c,x,y+(z-1)*P,P,cols[k%6],z,1);}c.restore();
   const bx=fq(g.L+(g.R-g.L)*.8,P),by=fq(g.top+9*P,P),f=fst(t,6);c.save();c.globalAlpha=s.p;fxR(c,bx,g.top,P,'D',1,4);for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const d=i*i+j*j;if(d>18)continue;const e=d>12,fc=(i+j+f)%3;fxR(c,bx+i*P,by+j*P,P,e?'k':fc===0?'w':fc===1?'s':(i<0&&j<0?'b':'d'));}c.restore();},
  front(c,g,s,t){const P=g.P,b=fq(g.bot,P),cols=['m','y','t','P'],st=fst(t,4),tw=6;c.save();c.globalAlpha=s.p;for(let x=g.L,ti=0;x<g.R;x+=tw*P,ti++){const w=Math.min(tw,Math.round((g.R-x)/P)),near=s.fh>0&&Math.abs(x+tw*P/2-s.fx)<tw*P*1.5,lit=(ti+st)%2,col=near?(fst(s.fh,14)%2?'w':'h'):lit?cols[(ti+(st>>1))%4]:'x';fxR(c,x,b-3*P,P,'k',w,1);fxR(c,x,b-2*P,P,col,w,2);fxR(c,x,b-2*P,P,'k',1,2);if(lit||near)fxR(c,x+P,b-2*P,P,'w');}c.restore();},
  hit(s,o,A,g){if(o.src==='amph'&&o.y+(o.r||0)<g.bot-6)return;s.fh=.4;s.fx=o.x;s.dm=1.4;}},
 /* Hot Streak: the jar heats up with every merge this jar: a warm glow rises from the floor, the air shimmers, then embers fly. Every merge: a puff of heat */
 hot:{tick(s,g,dt,A){const n=s.l.v||0,st=n<5?0:n<10?1:n<15?2:3;if(s.st!=null&&st>s.st)s.fl=.45;s.st=st;s.h=fxA(s.h||0,[0,.24,.44,.64][st],dt*.8);if(s.fl>0)s.fl-=dt;if(st>=3&&!RMO&&Math.random()<dt*8)A.add({k:'sq',x:g.L+Math.random()*(g.R-g.L),y:g.bot-4,vx:(Math.random()-.5)*20,vy:-70-Math.random()*60,T:1.6,col:Math.random()<.5?'o':'y',sw:5,sf:4,ph:Math.random()*6,fa:.4});},
  front(c,g,s,t){if(!(s.h>0))return;const P=g.P,H=(g.bot-g.top)*s.h,rows=Math.ceil(H/P),fl=s.fl>0?.25:0,yb=fq(g.bot,P);c.save();c.globalAlpha=s.p*.24; /* v1.138: the glow is drawn once per height into a cached image (it cost about 3 ms a frame cell by cell) */
   fxDC(c,'hot'+rows+'|'+fl,g.L,yb-rows*P,g.R-g.L,rows*P,x2=>{for(let j=0;j<rows;j++){const y=yb-(j+1)*P,d=Math.pow(1-j/rows,1.4)*.75+fl;for(let x=g.L;x<g.R;x+=P){const i=Math.round(x/P);if(FBY[(i&3)*4+(j&3)]/16<d)fxR(x2,x,y,P,j<rows*.35?'r':'o');}}});
   if(s.st>=2){c.globalAlpha=s.p*.3;for(let k=0;k<6;k++){const x0=g.L+(g.R-g.L)*(k+.5)/6;for(let j=0;j<rows*.8;j+=2){const y=fq(g.bot,P)-j*P,dx=Math.round(Math.sin(j*.35+fst(t,8)*.9+k*2)*1.5);fxR(c,x0+dx*P,y,P,'o');}}}c.restore();},
  hit(s,o,A){if((s.l.v||0)<3)return;A.burst(o.x,o.y,['o','y'],3,{v:60,vy:-70,g:-60,T:.5});}},
 /* Slow Cook: while you hold a fruit, steam rises off it and a glow builds under it, up to the most it can give (4 seconds), then a ding. Merges it scored on puff steam */
 slow:{tick(s,g,dt,A){const l=s.l,w=l.w||0,k=s.on?Math.max(0,Math.min(1,(w-.4)/3.6)):0;s.k=k;if(k<1)s.dg=0;else if(!s.dg){s.dg=1;for(let i=0;i<6;i++){const a=i*Math.PI/3;A.add({k:'star',x:l.hx+Math.cos(a)*l.hr*1.6,y:l.hy+Math.sin(a)*l.hr*1.6,T:.5,dl:i*.04,col:'o'});}}
   if(k>0&&!RMO&&Math.random()<dt*(2+k*7))FXS.slow.wisp(A,l.hx+(Math.random()-.5)*l.hr,l.hy-l.hr*.8,1);},
  wisp(A,x,y,sc){A.add({k:'fn',x,y,vy:-26*sc-Math.random()*14,T:1.3,ph:Math.random()*6,fa:.35,d:(c,q,g,t)=>{const P=g.P;for(let j=0;j<6;j++){const dx=Math.round(Math.sin(q.t*3+q.ph+j*.8)*1.6);fxR(c,q.x+dx*P-P,q.y-j*P,P,'d');fxR(c,q.x+dx*P,q.y-j*P,P,'w',1,1);fxR(c,q.x+dx*P+P,q.y-j*P,P,'d');}}});},
  front(c,g,s,t){if(!(s.k>0))return;const l=s.l,P=g.P,r=l.hr+3*P;c.save();for(let j=-2;j<=2;j++)for(let i=-Math.round(r/P);i<=Math.round(r/P);i++){const d=1-Math.abs(i*P)/r;if(FBY[((i+40)&3)*4+((j+4)&3)]/16<d*s.k*.9){c.globalAlpha=.5;fxR(c,l.hx+i*P,l.hy+l.hr+(j+3)*P,P,j<0?'y':'o');}}c.restore();},
  hit(s,o,A){for(let i=0;i<4;i++)FXS.slow.wisp(A,o.x+(i-1.5)*8,o.y-(o.r||16)*.6,1.4);}},
 /* Centre Stage: the middle third of the jar is a stage: a warm column of light from two lamps on the rim and floorboards beneath. A merge it scores on: the light flares and confetti pops */
 cstage:{tick(s,g,dt){if(s.fh>0)s.fh-=dt;fxRX('cstL',1/3,16,g,1);fxRX('cstR',2/3,16,g,1);},
  front(c,g,s,t){const P=g.P,x0=fq(g.L+(g.R-g.L)/3,P),x1=fq(g.L+2*(g.R-g.L)/3,P),fl=s.fh>0?1:0;c.save();c.globalAlpha=s.p*(fl?.32:.17); /* v1.138: the light column drawn once into a cached image (about 3 ms a frame cell by cell) */
   fxDC(c,'cst'+fl+(s.l.am?'a':''),x0-2*P,g.top,x1-x0+4*P,g.bot-2*P-g.top+P,x2=>{for(let y=g.top,j=0;y<g.bot-2*P;y+=P,j++)for(let x=x0-2*P,i=-2;x<x1+2*P;x+=P,i++){const e=Math.min(i+2,Math.round((x1-x)/P)+2),d=(e<2?.25:e<4?.5:.75)*(fl?1:.55);const ci=Math.round(x/P);if(FBY[(ci&3)*4+(j&3)]/16<d)fxR(x2,x,y,P,s.l.am?'o':'y');}});
   c.globalAlpha=s.p;const b=fq(g.bot,P),am=s.l.am;for(let x=x0;x<x1;x+=P){const i=Math.round((x-x0)/P);fxR(c,x,b-3*P,P,'k');fxR(c,x,b-2*P,P,i%7===0?(am?'d':'N'):(am?'w':'E'));fxR(c,x,b-P,P,i%7===0?(am?'D':'N'):(am?'s':'n'));}
   if(s.l.am&&FXS.famph.old)for(const x of[x0,x1]){ /* v1.138: the Amphitheatre set piece (famph) has its own columns */ const Q=fxBP(g),y=fq(fxRim(g),Q),m=new Map();for(let i=-2;i<=2;i++){m.set(i+',0','d');m.set(i+',-9','s');m.set(i+',-10','N');}for(let j=1;j<=8;j++)for(let i=-1;i<=1;i++)m.set(i+','+(-j),i<0?'w':i>0?'d':'s');for(let i=-1;i<=1;i++)m.set(i+',-11','N');fxBlob(c,x,y,Q,m);const f=fst(t+(x>x0?.3:0),10)%3,hh=fl?6:4+(f>1?1:0);for(let j=0;j<hh;j++){const w=j<hh-2?1:0;for(let i=-w;i<=w;i++)fxR(c,x+(i+(j===hh-1&&f===1?1:0))*Q,y-(12+j)*Q,Q,j===0?'r':j>=hh-1?'y':'o');}}
   else if(!s.l.am)for(const x of[x0,x1]){const y=fxRim(g);fxR(c,x-2*P,y-4*P,P,'k',4,4);fxR(c,x-P,y-3*P,P,'D',2,2);fxR(c,x-P,y-P,P,fl?'w':'h',2,1);}c.restore();},
  hit(s,o,A,g){const w=g.R-g.L;if(o.src==='amph'&&(o.x<g.L+w/3||o.x>g.L+2*w/3))return;s.fh=.4;A.burst(o.x,o.y-(o.r||16),['m','y','t','b','g','P'],14,{v:170,vy:-160,g:420,T:.9,dr:1.2});}},
 /* Wallflower: flowering vines climb both walls of the jar. A merge touching a wall: the flowers on that side bloom and throw petals at it */
 wall:{tick(s,g,dt){if(s.bl&&(s.bl.t-=dt)<=0)s.bl=null;},
  front(c,g,s,t){const P=g.P,sw=fst(t,2)%2;c.save();c.globalAlpha=s.p;c.imageSmoothingEnabled=false;for(const sd of[-1,1]){const bk=s.bl&&s.bl.sd===sd?Math.round(s.bl.y):'',x0=sd<0?g.L-P:g.R-10*P;fxDC(c,'wall'+sd+sw+'|'+bk,x0,g.top,11*P,g.bot-g.top+2*P,c=>{const wx=sd<0?g.L:g.R-P;let k=0;for(let y=g.bot-P;y>g.top+6*P;y-=P,k++){const dx=Math.round(Math.sin(k*.18+(sd>0?2:0))*1)+1,x=wx-sd*dx*P;fxR(c,x,y,P,'G');if(k%6===3){fxR(c,x-sd*P,y,P,'g');fxR(c,x-sd*2*P,y-P,P,'g');}
     if(k%11===5){const big=s.bl&&s.bl.sd===sd&&Math.abs(s.bl.y-y)<70,fx=x-sd*3*P,fy=y-(sw&&!big?P:0),pc=k%22===5?'p':'m';for(const[a,b]of[[0,-2],[0,2],[-2,0],[2,0],[-1,-1],[1,1],[-1,1],[1,-1]])fxR(c,fx+a*P,fy+b*P,P,'k');fxR(c,fx,fy-P,P,pc);fxR(c,fx,fy+P,P,pc);fxR(c,fx-P,fy,P,pc);fxR(c,fx+P,fy,P,pc);if(big){fxR(c,fx-P,fy-P,P,pc);fxR(c,fx+P,fy+P,P,pc);fxR(c,fx-P,fy+P,P,pc);fxR(c,fx+P,fy-P,P,pc);fxR(c,fx,fy-2*P,P,pc);fxR(c,fx,fy+2*P,P,pc);fxR(c,fx-2*P,fy,P,pc);fxR(c,fx+2*P,fy,P,pc);}fxR(c,fx,fy,P,'y');}}});}c.restore();}, /* v1.139: each wall's vine is drawn once per sway frame as an image (fxDC): cell by cell it cost about 3.4 ms a frame */
  hit(s,o,A,g){if(o.src==='ivy'&&o.x-(o.r||0)>g.L+8&&o.x+(o.r||0)<g.R-8)return;const sd=o.x<(g.L+g.R)/2?-1:1,wx=sd<0?g.L+4*g.P:g.R-4*g.P;s.bl={sd,y:o.y,t:.7};for(let k=0;k<9;k++){const T=.45+Math.random()*.2;A.add({k:'sq',x:wx,y:o.y+(Math.random()-.5)*60,vx:(o.x-wx)/T*(.7+Math.random()*.5),vy:-40-Math.random()*60,g:200,T,col:k%2?'p':'m',dr:.4});}}},
 /* Crescendo and Chain Reaction: every combo merge they score on lands a comic-book hit: a loud starburst and a word, bigger the longer the combo runs, then it breaks apart */
 comic:{hit(s,o,A,g){if(o.src==='wildfire'&&!(o.cb>=1))return;const now=A.t;if(s.lt&&now-s.lt<.05)return;s.lt=now;const ko=o.src==='knock',fi=o.src==='wildfire',cb=Math.max(ko?3:1,o.cb||1),tier=cb<3?0:cb<5?1:2,wl=ko?['K.O.!','KAPOW!','WHAM!']:fi?['FWOOM!','WHOOSH!','BLAZE!']:FXW[tier],w=wl[Math.floor(Math.random()*wl.length)],R=Math.min(30,(ko?24:18)+cb*2),seed=fi?[0,1][Math.floor(Math.random()*2)]:ko?0:Math.floor(Math.random()*99),ang=(Math.random()<.5?-1:1)*(.15+Math.random()*.2),cv=fxBurst(w,R,ang,seed,1),pr=FXCB[seed%FXCB.length],P=2,x=Math.max(g.L+cv.width*P*.3,Math.min(g.R-cv.width*P*.3,o.x)),y=o.y-(o.r||16)*.4;
   if(ko)for(let k=0;k<14;k++){const a=k*Math.PI/7+Math.random()*.2;A.add({k:'fn',x:o.x,y:o.y,T:.25,fa:.4,a,d:(c,q,g)=>{const P=g.P,r0=(o.r||20)*1.3+q.t*300,r1=r0+18+q.t*60;fxLn(c,q.x+Math.cos(q.a)*r0,q.y+Math.sin(q.a)*r0,q.x+Math.cos(q.a)*r1,q.y+Math.sin(q.a)*r1,P,FXP.k);}});}
   A.add({k:'fn',x,y,T:.62,fa:.85,d:(c,q,g)=>{const P=2,f=Math.floor(q.t/.05),sc=f===0?.55:f===1?1.18:1,u=q.t>.44?1:0,w=cv.width*P*sc;if(u&&!q.br){q.br=1;A.burst(q.x,q.y,[pr[0],pr[1],'k'],12,{v:220,T:.45,s:2,g:300,w:40});}if(u)return;c.save();c.globalAlpha*=.72;c.imageSmoothingEnabled=false; /* v1.144.11: the user asked for smaller and see-through */c.drawImage(cv,fq(q.x-w/2,P),fq(q.y-w/2,P),w,w);c.restore();}});
   if(fi){const rr=cv.width*P*.42;for(let k=0;k<10;k++){const a=k/10*Math.PI*2+.13;A.add({k:'fn',x,y,T:.5,fa:.6,d:(c,q,g2)=>{const F=Math.round(g2.P*1.6),f=Math.floor(q.t/.05),sc=f===0?.55:f===1?1.18:1,fx=q.x+Math.cos(a)*rr*sc,fy=q.y+Math.sin(a)*rr*sc,h=4+(fst(q.t+k*.07,12)+k)%3,lean=fst(q.t+k,8)%2,m=new Map();for(let j=0;j<h;j++){const w=j<2?1:j<h-1?(j<h-2?1:0):0,dx=j>=h-2?lean:0;for(let ii=-w;ii<=w;ii++)m.set((ii+dx)+','+(-j),j===0?'r':j>=h-1?'h':Math.abs(ii)===1?(j<2?'r':'o'):(j<h-2?'y':'o'));}fxBlob(c,fq(fx,F),fq(fy,F),F,m);}});}
    for(let k=0;k<9;k++)A.add({k:'sq',x:x+(Math.random()-.5)*rr*1.6,y:y+rr*.3,vx:(Math.random()-.5)*30,vy:-80-Math.random()*70,g:-30,T:.8+Math.random()*.5,col:k%3?'o':'y',sw:5,sf:4,ph:k,dl:.12});}}},
 /* Juicer: every merge squirts juice in the fruit's colour; drops that reach the glass splat and run down it */
 /* v1.84 batch 1, rim objects that count for you (the Early Bird formula: you can see what it is counting and how far it has got).
    Pet Bowl (and Menagerie): a red dog bowl on the rim; every fruit your pets eat this jar drops a kibble into it, so the heap is its +Mult; it hops and pops kibble when it scores. Empties at each new jar */
 bowl:{x(g){return fq(fxRX('bowl',.2,56,g),fxBP(g));},tick(s,g,dt,A){const n=s.l.ml||0;if(s.n==null||n<s.n){s.n=n;s.sh=n;}if(n>s.n){const P=fxBP(g),x=FXS.bowl.x(g),ty=fxRim(g)-6*P;for(let k=s.n;k<n;k++)fxAd(A,{k:'fn',x,y:ty-90*g.K,T:.4,dl:(k-s.n)*.15,fa:1,d:(c,q,g2)=>{const u=Math.max(0,(q.t-q.dl)/.4),yy=q.y+(ty-q.y)*u*u;fxBlob(c,fq(x,P),fq(yy,P),P,new Map([['0,0','E'],['1,0','n'],['0,1','n'],['1,1','N']]));},end:()=>{s.sh=Math.min(s.n,s.sh+1);s.wb=.25;A.add({k:'star',x:x+3*P,y:ty-2*P,T:.3,col:'y'});}});s.n=n;}if(s.wb>0)s.wb-=dt;if(s.hb>0)s.hb-=dt;},
  hit(s,o,A,g){s.hb=.35;const P=fxBP(g),x=FXS.bowl.x(g),y=fxRim(g)-6*P;for(let k=0;k<2;k++)A.add({k:'fn',x:x+(k?2:-2)*P,y,vx:(k?40:-40),vy:-150,g:700,T:.5,fa:.7,d:(c,q,g2)=>{const Q=fxBP(g2);fxBlob(c,fq(q.x,Q),fq(q.y,Q),Q,new Map([['0,0','E'],['1,0','n'],['0,1','n'],['1,1','N']]));}});},
  front(c,g,s,t){if(s.p<=0)return;const P=fxBP(g),x=FXS.bowl.x(g),y=fxRim(g)-(s.hb>0&&s.hb>.18?P:0),dx=s.wb>0?(fst(s.wb,24)%2?P:-P):0,cs=new Map(),HP=[[-1,-5],[1,-5],[-3,-5],[3,-5],[0,-7],[-2,-7],[2,-7],[-1,-9],[1,-9],[0,-11]],sh=Math.min(HP.length,s.sh||0);
   for(let k=0;k<sh;k++){const[i,j]=HP[k];cs.set(i+','+j,'E');cs.set((i+1)+','+j,'n');cs.set(i+','+(j+1),'n');cs.set((i+1)+','+(j+1),'N');}for(let i=-5;i<=5;i++)cs.set(i+',-3',Math.abs(i)===5?'R':'r');for(let i=-4;i<=4;i++)cs.set(i+',-2',i>2?'R':'r');for(let i=-4;i<=4;i++)cs.set(i+',-1',i>1?'R':'r');for(let i=-3;i<=3;i++)cs.set(i+',0','R');cs.set('-1,-2','w');cs.set('1,-2','w');cs.set('0,-2','w');cs.set('-2,-2','w');cs.set('2,-2','w');cs.set('-2,-1','w');cs.set('2,-1','w');cs.set('-4,-3','p');
   c.save();c.globalAlpha=s.p;fxBlob(c,x+dx,fq(y,P),P,cs);c.restore();}},
 /* Doggy Bag (and Feast): a paper takeaway bag on the rim; every meal drops a bone in and the bag fills out; it rustles and a bone peeks out when it scores */
 dbag:{x(g){return fq(fxFe()?fxRX('feast',.5,124,g)-10*fxBP(g):fxRX('dbag',.34,44,g),fxBP(g));},tick(s,g,dt,A){const n=s.l.ml||0;if(s.n==null||n<s.n){s.n=n;s.sh=n;}if(n>s.n){const P=fxBP(g),x=FXS.dbag.x(g),ty=(fxRim(g)-fxFeL(g))-12*P;for(let k=s.n;k<n;k++)fxAd(A,{k:'fn',x,y:ty-80*g.K,T:.4,dl:(k-s.n)*.15,fa:1,d:(c,q,g2)=>{const u=Math.max(0,(q.t-q.dl)/.4);fxBone(c,x,q.y+(ty-q.y)*u*u,P);},end:()=>{s.sh=Math.min(s.n,s.sh+1);s.wb=.25;}});s.n=n;}if(s.wb>0)s.wb-=dt;if(s.pk>0)s.pk-=dt;},
  hit(s){s.pk=.5;s.wb=.2;},
  front(c,g,s,t){if(s.p<=0)return;if(fxFe())fxTable(c,g,s,t);const P=fxBP(g),x=FXS.dbag.x(g),y=fq((fxRim(g)-fxFeL(g)),P),f=Math.min(2,Math.floor((s.sh||0)/2)),w=3+f,h=9,dx=s.wb>0?(fst(s.wb,24)%2?P:-P):0;
   if(s.pk>0)fxBone(c,x+dx+P,y-(h+2+Math.round(Math.sin(Math.min(1,(.5-s.pk)/.2)*Math.PI*.5)*2))*P,P);
   const mk=()=>{const cs=new Map();for(let j=0;j<h;j++){const ww=j<2?w-1:w;for(let i=-ww;i<=ww;i++)cs.set(i+','+(-j),i>=ww-1?'N':i<=-ww+1&&j>1?'E':'n');}for(let i=-w+1;i<=w-1;i++)cs.set(i+','+(-h),(i&1)?'E':'n');for(let i=-w+1;i<=w-1;i++)if(!(i&1))cs.set(i+','+(-h-1),'E');for(const[i,j]of[[0,-3],[-1,-3],[1,-3],[0,-4],[-1,-4],[1,-4],[-2,-5],[2,-5],[-1,-6],[1,-6]])cs.set(i+','+j,'R');return cs;};
   c.save();c.globalAlpha=s.p;fzC(c,'dbag'+f,x+dx,y,P,mk);c.restore();}}, /* v1.139: the bag is drawn once per fill as an image (fzC): built cell by cell it cost about 1.9 ms a frame */
 /* Well Fed (and Feast): a covered plate on the rim with three meal marks; each meal fills one, and at the third the cover lifts off a hot meal that steams for the rest of the jar (that is the ×Mult switching on); a merge it scores puffs the steam. Feast serves a roast */
 wfed:{x(g){return fq(fxFe()?fxRX('feast',.5,124,g)+6*fxBP(g):fxRX('wfed',.66,70,g),fxBP(g));},tick(s,g,dt,A){const n=s.l.ml||0;if(s.n==null||n<s.n){s.n=n;s.lf=n>=3?1:0;s.rt=0;}if(n>s.n){s.rt=.3;s.n=n;}if(s.n>=3&&s.lf<1)s.lf=Math.min(1,s.lf+dt/.7);if(s.rt>0)s.rt-=dt;if(s.lf>=1){s.st=(s.st||0)+dt;if(s.st>.45){s.st=0;const P=fxBP(g),x=FXS.wfed.x(g)+(Math.random()-.5)*6*P;fxSteam(A,x,(fxRim(g)-fxFeL(g))-8*P,0);}}},
  hit(s,o,A,g){if((s.n||0)<3)return;const P=fxBP(g),x=FXS.wfed.x(g);for(let k=-1;k<=1;k++)fxSteam(A,x+k*3*P,(fxRim(g)-fxFeL(g))-8*P,1);A.add({k:'star',x:x+7*P,y:(fxRim(g)-fxFeL(g))-5*P,T:.35,col:'y'});},
  front(c,g,s,t){if(s.p<=0)return;const P=fxBP(g),x=FXS.wfed.x(g),y=fq((fxRim(g)-fxFeL(g)),P),fe=!!s.l.f,n=Math.min(3,s.n||0),lf=s.lf||0,cs=new Map();c.save();c.globalAlpha=s.p;
   for(let i=-8;i<=8;i++){cs.set(i+',-1',Math.abs(i)>6?'s':'w');}for(let i=-6;i<=6;i++)cs.set(i+',0','s');for(let k=0;k<3;k++){const i=-4+k*4;cs.set(i+',-1',k<n?'o':'d');cs.set((i+1)+',-1',k<n?'Y':'s');}
   if(lf>0){if(fe){for(let j=2;j<=5;j++){const w=j===5?2:j===2?3:4;for(let i=-w;i<=w;i++)cs.set(i+','+(-j),i>w-2||j===2?'N':i<-w+2&&j>3?'E':'n');}cs.set('-5,-4','w');cs.set('5,-4','w');cs.set('-6,-5','w');cs.set('6,-5','w');}else{for(let j=2;j<=6;j++)for(let i=-5;i<=0;i++){const e=((i+2.5)/3)**2+((j-4)/2.3)**2;if(e<=1)cs.set(i+','+(-j),e>.55&&(i>-2||j<4)?'N':i<-3&&j>3?'E':'n');}cs.set('-3,-5','E');cs.set('-4,-4','E');for(const[i,j,col]of[[1,-4,'w'],[2,-4,'w'],[3,-4,'w'],[4,-5,'w'],[4,-3,'w'],[5,-5,'s'],[5,-3,'s'],[4,-4,'s']])cs.set(i+','+j,col);}}
   fxBlob(c,x,y,P,cs);
   if(lf<1){const up=Math.round(lf*lf*18),rx=s.rt>0?(fst(s.rt,24)%2?P:-P):0,cl=new Map();for(let j=3;j<=8;j++){const w=Math.round(Math.sqrt(Math.max(0,1-((j-3)/6)**2))*7);for(let i=-w;i<=w;i++)cl.set(i+','+(-j),i<-w+2&&j<7?'w':i>w-2?'d':'s');}cl.set('0,-9','d');cl.set('0,-10','s');if(lf>0)c.globalAlpha=s.p*Math.max(0,1-lf*1.2);fxBlob(c,x+rx,y-up*P,P,cl);}
   c.restore();}},
 /* Hallmark: a gold merge brings a steel punch down on the gold fruit and stamps a hallmark on it; a wooden board on the rim keeps one stamped shield per gold merge this jar, four of them is its ×3 */
 hall:{x(g){return fq(fxRX('hall',.82,80,g),fxBP(g));},tick(s,g,dt,A){const n=s.l.gm||0;if(s.lg==null||n<s.lg){s.lg=n;s.sh=n;}if(n>s.lg){s.lg=n;const o=s.hp;if(o&&A.t-o.t<.3)fxPunch(A,o.x,o.y,o.r,()=>{s.sh=n;s.gl=.4;});else{s.sh=n;s.gl=.4;}}if(s.gl>0)s.gl-=dt;},
  hit(s,o,A){s.hp={x:o.x,y:o.y,r:o.r||16,t:A.t};},
  front(c,g,s,t){if(s.p<=0)return;const P=fxBP(g),x=FXS.hall.x(g),y=fq(fxRim(g),P),sh=Math.min(4,s.sh||0),cs=new Map();c.save();c.globalAlpha=s.p;for(let j=0;j<7;j++)for(let i=-9;i<=9;i++)cs.set(i+','+(-j),j===0||j===6?'N':Math.abs(i)===9?'N':'n');
   for(let k=0;k<4;k++){const i0=-6+k*4,on=k<sh,F=on?'y':'E',D=on?'Y':'N';for(const[i,j]of[[-1,-5],[0,-5],[1,-5],[-1,-4],[0,-4],[1,-4],[-1,-3],[0,-3],[1,-3],[0,-2]])cs.set((i0+i)+','+j,(i===1||j===-2)?D:F);if(on){cs.set(i0+',-5','r');cs.set((i0-1)+',-5','h');}}
   fxBlob(c,x,y,P,cs);if(s.gl>0&&sh>0)fxStar(c,x+(-6+(sh-1)*4)*P+2*P,y-6*P,P,fst(s.gl,10)%3,'w');c.restore();}},
 /* v1.85 batch 2.
    Compound Interest (and Hedge Fund): a chart on an easel on the rim; its five bars grow as your interest builds up over the run (all five full is the +Mult cap), new interest grows in at the start of a jar, and a merge it scores on sends a green arrow up. Hedge Fund grows a hedge in front of it, and on every 8th merge a coin pops out of the hedge */
 cint:{x(g){return fq(fxRX('cint',.12,(FXC&&FXC.S.cint&&FXC.S.cint.l&&FXC.S.cint.l.hf)?104:62,g),fxBP(g));},
  tick(s,g,dt,A){const cap=s.l.hf?87.5:100,v=Math.min(1,(A.SD.ic||0)/cap);if(s.v==null)s.v=v;if(v>s.v+.001&&!s.gr){s.gr=1;s.v0=s.v;s.gt=0;}if(s.gr){s.gt+=dt;const u=Math.min(1,s.gt/1.2);s.v=s.v0+(v-s.v0)*u*u*(3-2*u);if(u>=1){s.gr=0;s.gl=.5;}}else if(v<s.v)s.v=v;for(const k of['ar','rs','gl'])if(s[k]>0)s[k]-=dt;},
  hit(s){s.ar=.7;},
  ev(s,n,o,A,g){if(n!=='hcoin'||!s.l.hf||s.p<=0)return;s.rs=.4;const Q=fxBP(g),x=FXS.cint.x(g),y=fxRim(g)-3*Q;A.add({k:'fn',x,y,vx:(Math.random()<.5?-1:1)*30,vy:-210,g:520,T:.9,fa:.7,d:(c,q,g2)=>{fxSpD(c,q.x,q.y,g2.P,FXSP.coin);}});A.add({k:'star',x:x+4*Q,y:y-4*Q,T:.35,col:'y'});},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.cint.x(g),y=fq(fxRim(g),Q),v=s.v||0,cs=new Map(),H=[2,3,4,6,8];c.save();c.globalAlpha=s.p;
   for(let j=0;j<=4;j++){cs.set((-5+(j>>1))+','+(-j),'N');cs.set((5-(j>>1))+','+(-j),'N');}for(let j=5;j<=16;j++)for(let i=-7;i<=7;i++)cs.set(i+','+(-j),(j===5||j===16||Math.abs(i)===7)?'N':'c');
   for(let k=0;k<5;k++){const f=Math.max(0,Math.min(1,v*5-k)),h=Math.round(H[k]*f),i0=-5+k*2;for(let j=0;j<H[k];j++){const yj=-(6+j);if(j<h){cs.set(i0+','+yj,j===h-1&&f<1?'l':'g');cs.set((i0+1)+','+yj,'G');}else if(j===H[k]-1){cs.set(i0+','+yj,'s');cs.set((i0+1)+','+yj,'s');}}}
   if(s.l.hf){cs.clear();for(let i=-12;i<=12;i++){cs.set(i+',0','N');cs.set(i+',-1','n');cs.set(i+',-2','E');}const HB=[4,6,9,12,15];for(let k=0;k<5;k++){const f=Math.max(0,Math.min(1,v*5-k)),h=Math.max(1,Math.round(HB[k]*f)),i0=-10+k*5;for(let j=0;j<h;j++)for(let d=-1;d<=1;d++){const bump=0;cs.set((i0+d+(bump?d:0))+','+(-3-j),j===h-1&&d===0?'l':(d+j+k)%3===0?'G':'g');}if(f>=1){cs.set(i0+','+(-4-h),'y');cs.set((i0+1)+','+(-4-h),'Y');}else{cs.set(i0+','+(-3-h),'s');}}
   }else if(0){for(let i=-8;i<=8;i++){const top=-(1+((i*7+40)%3===0?1:0));for(let j=0;j>=top;j--)cs.set(i+','+j,j===top?'g':(i+j)&1?'G':'g');}const rx=s.rs>0?(fst(s.rs,24)%2?1:-1):0;if(rx)for(let i=-8;i<=8;i++)if(i%3===0)cs.set((i+rx)+',-3','l');}
   fxBlob(c,x,y,Q,cs);if(s.ar>0){const u=1-s.ar/.7,ay=y-Math.round((s.l.hf?18:10)+u*10)*Q,ax=x+5*Q;fxBlob(c,ax,ay,Q,new Map([['0,-2','l'],['-1,-1','g'],['0,-1','g'],['1,-1','g'],['-2,0','g'],['0,0','G'],['2,0','g'],['0,1','G'],['0,2','G']]));}
   if(s.gl>0)fxStar(c,x+5*Q,y-12*Q,Q,fst(s.gl,10)%3,'w');c.restore();}},
 /* Gold Standard: a pyramid of gold bars on the rim, one bar for every 5 coins gold fruit have paid you this run (ten bars is its +5 cap); a new bar slides on with a clink, and a merge it scores on sends a glint across the stack */
 gstd:{x(g){return fq(fxRX('gstd',.9,64,g),fxBP(g));},
  tick(s,g,dt,A){const n=Math.min(10,Math.floor((A.SD.gc||0)/5));if(s.n==null||n<s.n){s.n=n;s.sh=n;}if(n>s.sh&&!(s.sl>0)){s.sl=.35;}if(s.sl>0){s.sl-=dt;if(s.sl<=0){s.sh++;s.ck=.25;}}if(s.ck>0)s.ck-=dt;if(s.gl>0)s.gl-=dt;s.n=n;},
  hit(s){s.gl=.6;},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.gstd.x(g),y=fq(fxRim(g),Q),sh=Math.min(10,s.sh||0),POS=[],cs=new Map();for(const[row,cnt]of[[0,4],[1,3],[2,2],[3,1]])for(let k=0;k<cnt;k++)POS.push([(-(cnt-1)*5/2+k*5),row]);
   const bar=(ix,jy,on)=>{for(let i=0;i<4;i++){cs.set((ix+i)+','+(jy-1),on?(i===0?'h':'y'):'s');cs.set((ix+i)+','+jy,on?'Y':'d');}};
   for(let k=0;k<sh;k++){const[ix,row]=POS[k];bar(Math.round(ix-2),-row*2,1);}
   c.save();c.globalAlpha=s.p;if(cs.size)fxBlob(c,x,y-Q,Q,cs);
   if(s.sl>0&&sh<10){const[ix,row]=POS[sh],u=1-s.sl/.35,m=new Map();for(let i=0;i<4;i++){m.set(i+',-1',i===0?'h':'y');m.set(i+',0','Y');}fxBlob(c,x+Math.round(ix-2)*Q,y-Q-row*2*Q-Math.round((1-u)*(1-u)*16)*Q,Q,m);}
   if(s.gl>0){const u=1-s.gl/.6,gx=Math.round(-12+u*24);for(let k=0;k<sh;k++){const[ix,row]=POS[k],bx=Math.round(ix-2);for(let i=0;i<4;i++)if(bx+i-row===gx||bx+i-row===gx+1)fxR(c,x+(bx+i)*Q,y-Q-(row*2+1)*Q,Q,'w');}}
   if(s.ck>0&&sh>0){const[ix,row]=POS[sh-1];fxStar(c,x+(Math.round(ix-2)+4)*Q,y-(row*2+3)*Q,Q,fst(s.ck,12)%3,'y');}
   if(!sh){fxR(c,x-9*Q,y-Q,Q,'d',19,1);}c.restore();}},
 /* Big Spender: a shopping bag on the rim, as full as you spent in the last shop: a thing sticks out of it for every 4 coins and a receipt hangs out, a line for every 2 (twenty coins is its ×2); a merge it scores on: the bag bounces and the receipt flutters */
 spender:{x(g){return fq(fxRX('spender',.64,40,g),fxBP(g));},
  tick(s,g,dt){if(s.hb>0)s.hb-=dt;},
  hit(s){s.hb=.5;},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.spender.x(g),sp=Math.min(20,(FXC&&FXC.SD.sp)||0),y=fq(fxRim(g),Q)-(s.hb>.3?Q:0),it=Math.min(5,Math.ceil(sp/4)),ln=Math.min(10,Math.floor(sp/2)),cs=new Map();c.save();c.globalAlpha=s.p;
   const IT=[[[-3,-9,'E'],[-3,-10,'E'],[-3,-11,'E'],[-2,-12,'E'],[-2,-11,'n'],[-2,-10,'E']],[[2,-9,'G'],[2,-10,'G'],[2,-11,'w'],[2,-12,'G'],[2,-13,'k']],[[0,-9,'r'],[-1,-9,'r'],[0,-10,'r'],[-1,-10,'R'],[0,-11,'G']],[[-1,-9,'g'],[-1,-10,'g'],[-1,-11,'l'],[-1,-12,'l'],[-2,-13,'l'],[0,-13,'l']],[[3,-9,'y'],[4,-9,'y'],[3,-10,'y'],[4,-10,'Y']]];
   for(let k=0;k<it;k++)for(const[i,j,col]of IT[k])cs.set(i+','+j,col);
   for(let j=0;j<8;j++)for(let i=-4;i<=4;i++)cs.set(i+','+(-j),i>=3?'m':i<=-3&&j>1?'p':'m');for(let i=-4;i<=4;i++)cs.set(i+',-8','p');for(const[i,j]of[[-3,-9],[-3,-10],[-2,-11],[-1,-11],[3,-9],[3,-10],[2,-11],[1,-11]])if(!cs.has(i+','+j))cs.set(i+','+j,'k');
   cs.set('0,-4','y');cs.set('-1,-4','Y');cs.set('1,-4','Y');cs.set('0,-5','Y');cs.set('0,-3','Y');
   fxBlob(c,x,y,Q,cs);
   if(ln){const rc=new Map(),fl=s.hb>0?fst(s.hb,12)%2:0;for(let j=0;j<ln;j++){const dx=5+(fl&&j>ln/2?1:0)+(j>ln-3?Math.round(Math.sin(t*3+j))*0:0);rc.set(dx+','+(-7+j),'w');rc.set((dx+1)+','+(-7+j),j%2?'s':'w');}rc.set((5+(fl?1:0))+','+(-7+ln),'s');fxBlob(c,x,y,Q,rc);}
   if(sp>=20)fxStar(c,x-5*Q,y-9*Q,Q,fst(t,3)%2?1:2,'y');c.restore();}},
 /* v1.147 Truant's Note: a folded note on the rim and a pile of torn teal skip stubs beside it, one for every jar skipped this run (its ×Mult, up to 10 drawn). The first jar after a skip, the new stub flutters down onto the pile; a merge it scores on lights the stubs one after another */
 tnote:{x(g){return fq(fxRX('tnote',.22,120,g),fxBP(g));},
  SL:[[-12,0],[-6,0],[0,0],[6,0],[-9,-3],[-3,-3],[3,-3],[-6,-6],[0,-6],[-3,-9]],JX:[0,1,-1,0,1,0,-1,1,0,0],
  tick(s,g,dt){const n=Math.min(10,Math.round(((s.l&&s.l.v)||0)/CH.tnote.g));if(s.n==null||n<s.n){s.n=n;s.sh=n;}if(n>s.n){s.n=n;s.fl=1.1;}if(s.fl>0){s.fl-=dt;if(s.fl<=0)s.sh=s.n;}if(s.hb>0)s.hb-=dt;},
  hit(s){s.hb=.7;},
  stub(m,i0,j0,lit){for(let i=0;i<6;i++){const e=i===0;m.set((i0+i)+','+(j0-2),lit?(e?'h':'y'):e?'c':'b');m.set((i0+i)+','+(j0-1),lit?(e?'h':i===3?'w':'y'):e?'s':i===3?'y':'t');m.set((i0+i)+','+j0,lit?(e?'y':'Y'):e?'s':'B');}},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),F=FXS.tnote,x=F.x(g),y=fq(fxRim(g),Q),n=s.sh||0,lk=s.hb>0?Math.floor((.7-s.hb)/.7*(n+1)):-9;c.save();c.globalAlpha=s.p;
   const m=new Map();for(let j=0;j<=8;j++)for(let i=-19;i<=-14;i++){if(i>=-15&&j>=7&&i-j>=-22)continue;m.set(i+','+(-j),i===-14||j===0?'s':(j===2||j===4||j===6)&&i>-19&&i<-14?(j===6&&i>-17?'r':'d'):'c');}m.set('-15,-7','s');m.set('-14,-6','s');m.set('-18,-8','w');
   for(let k=0;k<n;k++){const[i,j]=F.SL[k];F.stub(m,i+F.JX[k],j,k===lk);}fxBlob(c,x,y,Q,m);
   if(s.fl>0&&s.n>s.sh){const k=Math.min(9,s.sh),[i,j]=F.SL[k],u=s.fl/1.1,fm=new Map();F.stub(fm,i+F.JX[k],j,0);fxBlob(c,x+Math.round(Math.sin(u*10)*3*u)*Q,y-Math.round(u*u*24)*Q,Q,fm);}
   if(s.hb>0&&n)fxStar(c,x,y-(n>7?13:n>4?10:7)*Q,Q,fst(s.hb,10)%3,'y');c.restore();}},
 /* v1.147 Hall Pass: a post on the rim with a hall pass hanging from its arm on a red cord, swinging a little; one hole is punched in it for every jar skipped this run (8 drawn). The first jar after a skip, the pass jolts, the new hole is punched and the paper dot falls out */
 hpass:{x(g){return fq(fxRX('hpass',.8,52,g),fxBP(g));},
  tick(s,g,dt,A){const n=(A.SD&&A.SD.skn)||0;if(s.n==null||n<s.n)s.n=n;if(n>s.n){s.n=n;s.pu=.9;s.pz=1;}if(s.pu>0){s.pu-=dt;if(s.pz&&s.pu<.55){s.pz=0;const Q=fxBP(g),x=FXS.hpass.x(g),h=Math.min(7,s.n-1);A.burst(x+(4+(h%4)*2)*Q,fxRim(g)-(h<4?8:6)*Q,['c','w'],4,{v:30,vy:20,g:200,T:.6});}}},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.hpass.x(g),y=fq(fxRim(g),Q),n=s.n||0,pz=s.pu>.55,pn=pz?n-1:n,a=RMO?0:Math.sin(t*1.7)*.12+(s.pu>0?Math.sin(s.pu*22)*.2*s.pu:0),dx=Math.round(Math.sin(a)*4),jo=pz&&fst(s.pu,12)%2?1:0;c.save();c.globalAlpha=s.p;
   const pm=new Map();for(let j=0;j<=17;j++)pm.set('0,'+(-j),j>15?'N':'n');pm.set('-1,0','N');pm.set('1,0','N');for(let i=1;i<=7;i++)pm.set(i+',-17',i===7?'N':'n');pm.set('7,-16','d');fxBlob(c,x,y,Q,pm);
   for(let k=1;k<=2;k++)fxR(c,x+(7+Math.round(dx*k/3))*Q,y+(-16+k)*Q,Q,k===2?'R':'r');
   const i0=3+dx,cm=new Map();for(let jj=0;jj<=10;jj++)for(let i=0;i<=8;i++){const j=-13+jj;cm.set((i0+i)+','+j,jj===0?'b':jj<3?(i===8?'B':'t'):i===8||jj===10?'s':'c');}
   cm.set((i0+4)+',-13','k');cm.set((i0+4)+',-12','y');
   for(let h=0;h<8;h++){const i=i0+1+(h%4)*2,j=h<4?-8:-6;cm.set(i+','+j,h<pn?'k':h===pn&&pz?(fst(s.pu,12)%2?'r':'k'):'d');}
   for(let i=1;i<=4;i++)cm.set((i0+i)+',-4','d');if(n>0){cm.set((i0+6)+',-4','r');cm.set((i0+7)+',-4','R');}
   fxBlob(c,x,y+jo*Q,Q,cm);if(n>8)fxStar(c,x+(i0+8)*Q,y-13*Q,Q,fst(t,3)%3,'y');c.restore();}},
 /* Rabbit's Foot: a lucky rabbit's foot hangs from a hook on the rim beside a slate; every miss of a chance charm this jar swings it and chalks a tally mark (its +Mult), and a merge it scores on makes it glint */
 foot:{x(g){return fq(fxRX('foot',.3,96,g),fxBP(g));},
  tick(s,g,dt,A){const n=A.SD.ms||0;if(s.n==null||n<s.n){s.n=n;s.sh=n;}if(n>s.n){s.sw=1.4;s.n=n;s.ch=.35;}if(s.ch>0){s.ch-=dt;if(s.ch<=0){s.sh=s.n;const Q=fxBP(g),x=FXS.foot.x(g);A.burst(x+5*Q,fxRim(g)-6*Q,['w','s'],5,{v:40,vy:-20,g:120,T:.4});}}if(s.sw>0)s.sw-=dt;if(s.gl>0)s.gl-=dt;},
  hit(s){s.gl=.5;},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.foot.x(g),y=fq(fxRim(g),Q),hx=x-5*Q,top=y-16*Q,amp=s.sw>0?.6*(s.sw/1.4):.08,a=RMO?0:Math.sin(t*(s.sw>0?7:2.2))*amp,L=7,fx2=hx+Math.round(Math.sin(a)*L)*Q,fy=top+Math.round(Math.cos(a)*L)*Q;c.save();c.globalAlpha=s.p;
   const ps=new Map();for(let j=0;j<=16;j++)ps.set('-5,'+(-j),j>14?'N':'n');ps.set('-4,-16','n');ps.set('-3,-16','n');ps.set('-6,0','N');ps.set('-4,0','N');fxBlob(c,x,y,Q,ps);
   for(let k=1;k<L;k++)fxR(c,hx+Math.round(Math.sin(a)*k)*Q,top+Math.round(Math.cos(a)*k)*Q,Q,k%2?'s':'d');
   {const m=new Map([['-1,0','y'],['0,0','Y'],['1,0','Y']]);for(let j=1;j<=4;j++)for(let i=-2;i<=2;i++)m.set(i+','+j,i===2||(j===4&&i===1)?'s':'c');m.set('-1,1','w');m.set('-1,2','w');m.set('-3,2','c');m.set('3,3','s');for(const[i,col]of[[-2,'p'],[-1,'c'],[0,'p'],[1,'s'],[2,'p']])m.set(i+',5',col);fxBlob(c,fx2,fy,Q,m);}
   if(s.gl>0)fxStar(c,fx2+2*Q,fy+Q,Q,fst(s.gl,10)%3,'w');
   const sl=new Map();for(let j=1;j<=7;j++)for(let i=1;i<=19;i++)sl.set(i+','+(-j),(j===1||j===7||i===1||i===19)?'N':'D');fxBlob(c,x,y,Q,sl);
   const sh=Math.min(10,s.sh||0);for(let k=0;k<sh;k++){const gx=x+(3+Math.floor(k/5)*8)*Q,m=k%5;if(m<4)for(let j=3;j<=5;j++)fxR(c,gx+2*m*Q,y-j*Q,Q,'w');else for(let d=0;d<9;d++)fxR(c,gx-Q+d*Q,y-(3+Math.floor(d*3/9))*Q,Q,'s');}
   c.restore();}},
 /* v1.86 batch 3.
    Compost: a slatted compost bin on the rim; the heap inside grows with the Mult it has gained, every fruit destroyed throws a scrap in (a worm pokes up), and a merge it scores on steams */
 compost:{x(g){return fq(fxRX('compost',.08,44,g),fxBP(g));},
  tick(s,g,dt){for(const k of['wm','st'])if(s[k]>0)s[k]-=dt;},
  ev(s,n,o,A,g){if(n!=='kill'||s.p<=0)return;const Q=fxBP(g),x=FXS.compost.x(g),ty=fxRim(g)-8*Q,k=Math.min(4,o.n||1);for(let i=0;i<k;i++){const x0=g.L+(g.R-g.L)*(.3+Math.random()*.5),y0=g.bot-40-Math.random()*(g.bot-g.top)*.4,col=['g','n','o','r','y'][i%5];fxAd(A,{k:'fn',x:x0,y:y0,T:.6,dl:i*.08,fa:1,d:(c,q,g2)=>{const u=(q.t-q.dl)/.6,e=u*u,bx=x0+(x-x0)*e,by=y0+(ty-y0)*e-Math.sin(u*Math.PI)*60*g2.K;fxBlob(c,fq(bx,Q),fq(by,Q),Q,new Map([['0,0',col],['1,0',col],['0,1','N']]));},end:()=>{s.wm=.7;}});}},
  hit(s){s.st=.8;},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.compost.x(g),y=fq(fxRim(g),Q),v=(s.l.v||0),h=Math.min(7,1+Math.floor(v/.2)),m=new Map();c.save();c.globalAlpha=s.p;
   for(let j=0;j<h;j++){const w=Math.max(1,5-Math.max(0,j-h+3));for(let i=-w;i<=w;i++)m.set(i+','+(-1-j),((i*3+j*5)&7)===0?'g':((i+j)&3)===0?'N':'n');}if(h>2){m.set('-2,'+(-h),'g');m.set('3,'+(-h+1),'o');}
   if(s.wm>0){const wy=-h-1-(s.wm>.35?1:0);m.set('1,'+wy,'p');m.set('1,'+(wy-1),'p');m.set('2,'+(wy-1),'k');}
   for(let j=0;j<=5;j++)for(const i of[-6,6])m.set(i+','+(-j),'N');for(let i=-5;i<=5;i++){m.set(i+',0','N');m.set(i+',-1','E');if(!m.has(i+',-4')||Math.abs(i)>4)m.set(i+',-4','E');}fxBlob(c,x,y,Q,m);
   if(s.st>0)for(let k=-1;k<=1;k++){const u=1-s.st/.8,yy=y-(10+u*10)*Q;fxR(c,x+(k*3+Math.round(Math.sin(u*9+k)*1))*Q,fq(yy,Q),Q,k?'u':'s');fxR(c,x+(k*3+Math.round(Math.sin(u*9+k+1)*1))*Q,fq(yy,Q)-Q,Q,'s');}
   c.restore();}},
 /* Volcano (Fireworks + Compost): a big volcano stands in the background behind everything else on the rim, smoking all the time (more as its Mult grows); lava rivers run further down its sides as the next Boom fruit comes round (every 5th drop), and it erupts when a Boom goes off */
 volcano:{x(g){return fxBX('volcano',.56,37,g);},
  tick(s,g,dt,A){if(s.er>0)s.er-=dt;if(s.p<=0||RMO)return;const Q=fxBP(g),x=FXS.volcano.x(g),top=fxRim(g)-17*Q;
   if(Math.random()<dt*(2+Math.min(4,(s.l.v||0)*3)))A.add({k:'fn',ly:0,x:x+(Math.random()-.5)*3*Q,y:top-2*Q,vy:-24,vx:6,T:2.2,fa:.45,ph:Math.random()*6,d:(c,q,g2)=>{const P=fxBP(g2),u=q.t/2.2,r=1+Math.floor(u*3.6),cx=q.x+Math.sin(q.ph+u*3)*8;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r&&FBY[((i+8)&3)*4+((j+8)&3)]/16<.8-u*.6)fxR(c,cx+i*P,q.y+j*P,P,u<.2?'x':j<0?'s':'d');}});
   if(Math.random()<dt*2)A.add({k:'sq',ly:0,x:x+(Math.random()-.5)*3*Q,y:top,vx:(Math.random()-.5)*30,vy:-50-Math.random()*40,g:30,T:1.1,col:Math.random()<.5?'o':'y'});},
  ev(s,n,o,A,g){if(n!=='boom'||s.p<=0)return;s.er=1.1;const Q=fxBP(g),x=FXS.volcano.x(g),y=fxRim(g)-17*Q;for(let k=0;k<18;k++){const a=-Math.PI/2+(Math.random()-.5)*1.3,v=240+Math.random()*220;A.add({k:'fn',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:640,T:1.3,dl:k*.02,fa:.7,col:k%3?'o':k%2?'r':'y',d:(c,q,g2)=>{const P=fxBP(g2);fxBlob(c,fq(q.x,P),fq(q.y,P),P,new Map([['0,0',q.col],['1,0','r'],['0,1','r'],['1,1',q.col==='y'?'o':'r']]));}});}},
  hit(s,o,A,g){const Q=fxBP(g),x=FXS.volcano.x(g);s.hg=.4;A.add({k:'star',x:x+3*Q,y:fxRim(g)-18*Q,T:.35,col:'o'});},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.volcano.x(g),y=fq(fxRim(g),Q),H=17,sq=s.l.sq||0,lv=((sq%5)+5)%5/4,er=s.er>0,m=new Map(),W0=j=>Math.round(18-j*.95);c.save();c.globalAlpha=s.p;
   for(let j=0;j<=H;j++){const w=W0(j);for(let i=-w;i<=w;i++){const cr=j>=H-1&&Math.abs(i)<=2;m.set(i+','+(-j),cr?(er||fst(t,4)%2?'y':'o'):i<-w+3&&j<H-2?'d':i>w-3?'x':(((i*5+j*3+40)&7)===0?'x':((i*3+j*7+40)%11===0?'d':'D')));}}
   const LN=Math.round(lv*(H-2))+(er?H:0);for(const[i0,sd]of[[-2,-1],[2,1],[0,1]]){for(let k=0;k<Math.min(H-1,LN);k++){const j=H-1-k,i=i0+sd*Math.round(k*(i0?.75:.35))+((k>>1)%2?sd:0);if(Math.abs(i)>W0(j)-1)break;m.set(i+','+(-j),k%5===0?'y':'o');if(!m.get((i+sd)+','+(-j))||m.get((i+sd)+','+(-j))!=='o')m.set((i+sd)+','+(-j),'r');}}
   fxBlob(c,x,y,Q,m);if(er||s.hg>0){const cy=y-(H+1)*Q;c.globalAlpha=s.p*.5;for(let j=-3;j<=1;j++)for(let i=-4;i<=4;i++)if(i*i+j*j*2<=18&&FBY[((i+8)&3)*4+((j+8)&3)]/16<.5)fxR(c,x+i*Q,cy+j*Q,Q,'y');}if(s.hg>0)s.hg-=1/60;
   if(er){c.globalAlpha=s.p;const h=Math.round(Math.min(1,(1.1-s.er)*6)*6)+(fst(t,10)%2);for(let j=0;j<h;j++)for(let i=-1;i<=1;i++)fxR(c,x+i*Q,y-(H+1+j)*Q,Q,i===0&&j<h-1?'y':j===h-1?'y':'o');}
   c.restore();}},
 /* Pip Collector: a glass jar of pips on the rim, one pip for every small fruit it has counted (its Mult); a merge that makes a size 3 or smaller pops a pip out of the fruit and into the jar */
 pip:{x(g){return fq(fxRX('pip',.2,36,g),fxBP(g));},
  tick(s,g,dt){if(s.gl>0)s.gl-=dt;},
  hit(s,o,A,g){if(o.l==null||o.l>2||o.src==='keep')return;const Q=fxBP(g),x=FXS.pip.x(g),ty=fxRim(g)-7*Q,x0=o.x,y0=o.y-(o.r||14)*.6;A.add({k:'fn',x:x0,y:y0,T:.55,fa:1,d:(c,q,g2)=>{const u=q.t/.55,e=u*u,bx=x0+(x-x0)*e,by=y0+(ty-y0)*e-Math.sin(u*Math.PI)*70*g2.K;fxBlob(c,fq(bx,Q),fq(by,Q),Q,new Map([['0,0','N'],['0,1','N'],['1,1','n'],['0,-1','k']]));},end:()=>{s.gl=.4;}});},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.pip.x(g),y=fq(fxRim(g),Q),n=Math.min(28,Math.round((s.l.v||0)/.03)),m=new Map();c.save();c.globalAlpha=s.p;
   for(let j=0;j<=9;j++)for(let i=-4;i<=4;i++){const e=Math.abs(i)===4||j===0;m.set(i+','+(-j),e?'j':'i');}for(let i=-3;i<=3;i++){m.set(i+',-10','j');m.set(i+',-11','n');m.set(i+',-12',Math.abs(i)<3?'E':'n');}
   let k=0;for(let j=1;j<=8&&k<n;j++)for(let i=-3;i<=3&&k<n;i++,k++)m.set(i+','+(-j),((i+j)&1)?'N':((i*7+j)%5===0?'E':'n'));m.set('-3,-8','w');m.set('-3,-7','w');fxBlob(c,x,y,Q,m);if(s.gl>0)fxStar(c,x+5*Q,y-11*Q,Q,fst(s.gl,10)%3,'w');c.restore();}},
 /* Crumbs: a plate on the rim gathers a crumb for every small merge this jar (each one adds 2 points to every merge); a merge that makes a size 4 or smaller cracks a biscuit over the fruit and sends a crumb to the plate */
 crumbs:{x(g){return fq(fxRX('crumbs',.7,48,g),fxBP(g));},
  tick(s,g,dt,A){const n=A.SD.sm||0;if(s.n==null||n<s.n)s.sh=n;s.n=n;if(s.gl>0)s.gl-=dt;},
  hit(s,o,A,g){if(o.l==null||o.l>3){s.gl=.3;return;}const Q=fxBP(g),P=g.P,x0=o.x,y0=o.y-(o.r||16)-6*g.K,x=FXS.crumbs.x(g),ty=fxRim(g)-3*Q;
   A.add({k:'fn',x:x0,y:y0,T:.55,fa:.7,d:(c,q,g2)=>{const P2=g2.P,t=q.t,sp=t<.18?0:Math.round((t-.18)*30),m=new Map();for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){if(i*i+j*j>11)continue;const qx=i<0?-1:1,qy=j<0?-1:1,col=(i===-1&&j===-1)||(i===1&&j===1)||(i===2&&j===-2)?'N':(i+j)%3===0?'E':'n';m.set((i+qx*sp)+','+(j+qy*sp+(sp?sp>>1:0)),col);}const pop=t<.05?.6:t<.1?1.15:1;if(pop!==1){c.save();c.translate(x0,y0);c.scale(pop,pop);c.translate(-x0,-y0);}fxBlob(c,fq(x0,P2),fq(y0,P2),P2,m);if(pop!==1)c.restore();}});
   for(let k=0;k<6;k++)A.add({k:'sq',x:x0+(Math.random()-.5)*20,y:y0,vx:(Math.random()-.5)*120,vy:-60-Math.random()*60,g:600,T:.6,col:k%2?'E':'n',dl:.18,fy:o.y,bo:.3});
   fxAd(A,{k:'fn',x:x0,y:y0,T:.5,dl:.2,fa:1,d:(c,q,g2)=>{const u=(q.t-q.dl)/.5,e=u*u,bx=x0+(x-x0)*e,by=y0+(ty-y0)*e-Math.sin(u*Math.PI)*60*g2.K;fxR(c,fq(bx,P)-P,fq(by,P)-P,P,'k',3,3);fxR(c,fq(bx,P),fq(by,P),P,'E');},end:()=>{s.sh=s.n;s.gl=.3;}});},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.crumbs.x(g),y=fq(fxRim(g),Q),n=Math.min(18,s.sh||0),m=new Map();c.save();c.globalAlpha=s.p;for(let i=-6;i<=6;i++)m.set(i+',-1',Math.abs(i)>4?'s':'w');for(let i=-4;i<=4;i++)m.set(i+',0','s');
   const PS=[[0,-2],[-1,-2],[1,-2],[-2,-2],[2,-2],[-3,-2],[3,-2],[0,-3],[-1,-3],[1,-3],[-2,-3],[2,-3],[0,-4],[-1,-4],[1,-4],[0,-5],[-4,-2],[4,-2]];for(let k=0;k<n;k++){const[i,j]=PS[k];m.set(i+','+j,(k*3)%4?'E':'n');}fxBlob(c,x,y,Q,m);if(s.gl>0&&n)fxStar(c,x+4*Q,y-4*Q,Q,fst(s.gl,10)%3,'y');c.restore();}},
 /* Bite Size: an open lunchbox on the rim holding the only sizes you will be dropped (Cherry, Strawberry, Grape); every merge it scores on, a little set of teeth takes a bite out of the air over the fruit */
 bite:{x(g){return fq(fxRX('bite',.38,44,g),fxBP(g));},
  hit(s,o,A,g){if(o.src==='snack'&&!(o.l<=2))return;const x0=o.x,y0=o.y-(o.r||16)*.2;A.add({k:'fn',x:x0,y:y0,T:.38,fa:.75,d:(c,q,g2)=>{const P=g2.P,t=q.t,gap=t<.12?4-Math.round(t/.12*4):t<.2?0:Math.min(2,Math.round((t-.2)*12)),m=new Map();for(let i=-4;i<=4;i++){m.set(i+','+(-gap-2),'p');m.set(i+','+(gap+2),'p');if(i%2===0){m.set(i+','+(-gap-1),'w');m.set(i+','+(gap+1),'w');}}fxBlob(c,fq(x0,P),fq(y0,P),P,m);}});if(o.l!=null)A.burst(x0,y0,['E','n',(typeof FRUIT!=='undefined'&&FRUIT[o.l]?FRUIT[o.l][0]:'r')],5,{v:90,vy:-40,T:.4,dr:1});},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.bite.x(g),y=fq(fxRim(g),Q),m=new Map();c.save();c.globalAlpha=s.p;for(let j=0;j<=3;j++)for(let i=-6;i<=6;i++)m.set(i+','+(-j),j===0||Math.abs(i)===6?'R':j===3?'r':'w');for(let j=4;j<=9;j++){const i=-6+(j-4);m.set(i+','+(-j),'r');m.set((i+1)+','+(-j),'R');}
   const fc=l=>(typeof FRUIT!=='undefined'&&FRUIT[l]?FRUIT[l][0]:'#e63946');[[-3,0],[0,1],[3,2]].forEach(([i,l])=>{m.set(i+',-2',fc(l));m.set((i+1)+',-2',fc(l));m.set(i+',-1',fc(l));m.set((i+1)+',-1',fc(l));m.set(i+',-3','g');});fxBlob(c,x,y,Q,m);c.restore();}},
 /* Zen Garden (Gargoyle + Rock Garden): raked sand ripples spread round every rock in the jar (its Mult), and a stone lantern on the rim lights a window for each drop towards the next rock (every 6th fruit); a merge it scores on: the ripples glow */
 zen:{x(g){return fq(fxRX('zen',.86,80,g),fxBP(g));},
  tick(s,g,dt){if(s.gl>0)s.gl-=dt;},hit(s){s.gl=.6;},
  front0(c,g,s,t){if(s.p<=0||!FXC)return;const P=g.P,rk=FXC.F.filter(f=>f.s==='stone');c.save();for(const f of rk){const R=Math.round(f.r/P)+1,N=Math.round(R*6);c.globalAlpha=s.p*.85;for(let a=0;a<N;a++){if(a%2)continue;const an=a/N*Math.PI*2+fst(t,2)*.15;fxR(c,f.x+Math.round(Math.cos(an)*R)*P,f.y+Math.round(Math.sin(an)*R)*P,P,'s');}if(s.gl>0){const u=1-s.gl/.6,R2=R+Math.round(u*8);c.globalAlpha=s.p*(1-u);for(let a=0;a<R2*6;a++){if(a%2)continue;const an=a/(R2*6)*Math.PI*2;fxR(c,f.x+Math.round(Math.cos(an)*R2)*P,f.y+Math.round(Math.sin(an)*R2)*P,P,'y');}}}c.restore();},
  front(c,g,s,t){if(s.p<=0)return;FXS.zen.front0(c,g,s,t);const Q=fxBP(g),x=FXS.zen.x(g),y=fq(fxRim(g),Q),sq=s.l.sq||0,lit=((sq%6)+6)%6,m=new Map();c.save();c.globalAlpha=s.p;
   for(let i=-4;i<=4;i++)m.set(i+',0','D');for(let i=-3;i<=3;i++)m.set(i+',-1','d');for(let j=2;j<=5;j++){m.set('0,'+(-j),'s');m.set('-1,'+(-j),'w');m.set('1,'+(-j),'d');}for(let i=-3;i<=3;i++)m.set(i+',-6','d');
   for(let j=7;j<=11;j++)for(let i=-3;i<=3;i++)m.set(i+','+(-j),Math.abs(i)===3?'d':'D');const W=[[-1,-8],[1,-8],[-1,-9],[1,-9],[-1,-10],[1,-10]];for(let k=0;k<6;k++){const[i,j]=W[6-1-k]||W[k];m.set(i+','+j,k<lit?(lit>=5?'y':'o'):'x');}
   for(let i=-6;i<=6;i++)m.set(i+',-12',Math.abs(i)>4?'D':'d');m.set('-7,-13','D');m.set('7,-13','D');for(let i=-4;i<=4;i++)m.set(i+',-13','D');for(let i=-2;i<=2;i++)m.set(i+',-14','D');m.set('0,-15','D');m.set('0,-16',lit>=5?'y':'D');
   const bx=9,bon=[[bx-2,0,'N'],[bx-1,0,'n'],[bx,0,'n'],[bx+1,0,'n'],[bx+2,0,'N'],[bx-1,-1,'N'],[bx,-1,'N'],[bx+1,-1,'N'],[bx,-2,'n'],[bx-1,-3,'n'],[bx-1,-4,'n'],[bx,-5,'n']];for(const[i,j,col]of bon)m.set(i+','+j,col);for(const[i,j,w]of[[bx-2,-5,2],[bx+1,-6,2],[bx-1,-7,2]])for(let d=-w;d<=w;d++)m.set((i+d)+','+j,d<0?'g':'G');
   for(const[i,j,col]of[[-9,0,'d'],[-8,0,'d'],[-7,0,'s'],[-9,-1,'s'],[-8,-1,'d'],[-8,-2,'g'],[-9,-2,'G'],[-7,-1,'g']])m.set(i+','+j,col);
   fxBlob(c,x,y,Q,m);if(lit>=5){c.globalAlpha=s.p*.35;for(let j=6;j<=12;j++)for(let i=-5;i<=5;i++)if(Math.abs(i)>3&&FBY[((i+8)&3)*4+((j+8)&3)]/16<.5)fxR(c,x+i*Q,y-j*Q,Q,'y');}c.restore();}},
 /* Family Tree: a little tree on the rim hangs each family pair (Citrus, Berries, Pome, Melons); a pair lights up while either of its sizes holds a seed (they share it); a merge it scores on grows a vine from the fruit to its family's other size in the jar */
 ftree:{x(g){return fq(fxRX('ftree',.6,56,g),fxBP(g));},
  tick(s,g,dt){if(s.gl>0)s.gl-=dt;},
  hit(s,o,A,g){if(o.l==null||!FXC)return;const sb=typeof RG!=='undefined'&&RG.sib?RG.sib(o.l):-1;s.gl=.6;s.gp=o.l;if(sb<0)return;const tg=FXC.F.filter(f=>f.l===sb).sort((a,b)=>Math.hypot(a.x-o.x,a.y-o.y)-Math.hypot(b.x-o.x,b.y-o.y))[0];if(!tg)return;const x0=o.x,y0=o.y,x1=tg.x,y1=tg.y,mx=(x0+x1)/2,my=Math.min(y0,y1)-50*g.K;
   A.add({k:'fn',x:x0,y:y0,T:1.1,fa:.75,d:(c,q,g2)=>{const P=g2.P,u=Math.min(1,q.t/.45),N=24;const N2=Math.max(16,Math.round(Math.hypot(x1-x0,y1-y0)/P*1.3));for(let k=0;k<=N2*u;k++){const v=k/N2,bx=(1-v)*(1-v)*x0+2*v*(1-v)*mx+v*v*x1,by=(1-v)*(1-v)*y0+2*v*(1-v)*my+v*v*y1;fxR(c,bx,by-P,P,'k');fxR(c,bx,by+P,P,'k');fxR(c,bx,by,P,'G');if(k%7===3){const sd=(k/7|0)%2?1:-1;fxBlob(c,fq(bx,P),fq(by+sd*2*P,P),P,new Map([['0,0','g'],['1,0','l'],['-1,0','g'],['0,'+sd,'G']]));}}if(u>=1){fxStar(c,x1,y1-tg.r*.6,P,fst(q.t,10)%3,'y');fxStar(c,x0,y0-o.r*.6,P,fst(q.t+.3,10)%3,'y');}}});},
  front(c,g,s,t){if(s.p<=0||!FXC)return;const Q=fxBP(g),x=FXS.ftree.x(g),y=fq(fxRim(g),Q),sd=FXC.SD.sd||[],m=new Map();c.save();c.globalAlpha=s.p;for(let j=0;j<=9;j++){m.set('0,'+(-j),'N');if(j<7)m.set('1,'+(-j),j<2?'N':'n');}m.set('-1,0','N');m.set('2,0','N');for(let j=10;j<=20;j++){const w=j<12?6:j<15?8:j<18?7:j<20?5:3;for(let i=-w;i<=w;i++)m.set(i+','+(-j),((i+j)%4===0)?'G':(i<-w+2&&j>13?'l':'g'));}
   const PR=[[3,4,-6,-12],[1,2,5,-12],[5,6,-4,-16],[9,10,3,-17]];for(const[a,b,i,j]of PR){const on=(sd[a]||0)+(sd[b]||0)>0,c1=fxFC(a),c2=fxFC(b),lit=s.gl>0&&(s.gp===a||s.gp===b);m.set(i+','+j,on?c1:'d');m.set((i+1)+','+j,on?c2:'d');if(lit){m.set(i+','+(j-1),'y');m.set((i+1)+','+(j-1),'y');}}fxBlob(c,x,y,Q,m);c.restore();}},
 /* Orchardist: a little orchard grows in the background behind the rim, one tree for every Orchard item you hold (its Mult), each a different size and kind (apple, pear, plum, cherry); a merge it scores on shakes fruit out of every tree */
 orch:{T:[[.15,17,0],[.36,11,1],[.8,21,2],[.66,13,3],[.27,15,2],[.92,10,0]],
  tr(k,g){const t=FXS.orch.T[k];return{x:fq(g.L+(g.R-g.L)*t[0],fxBP(g)),h:t[1],kind:t[2]};},
  hit(s,o,A,g){const Q=fxBP(g),n=Math.min(6,(FXC&&FXC.SD.or)||0);for(let k=0;k<n;k++){const tr=FXS.orch.tr(k,g),col=['r','y','V','r'][tr.kind];A.add({k:'fn',x:tr.x+(k%2?2:-2)*Q,y:fxRim(g)-(tr.h-3)*Q,vx:(k%2?24:-24),vy:-30,g:520,T:1,dl:k*.07,fy:fxRim(g)-Q,bo:.35,fa:.7,d:(c,q,g2)=>{const P=fxBP(g2);fxBlob(c,fq(q.x,P),fq(q.y,P),P,new Map([['0,0',col],['0,-1','G']]));}});}},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),n=Math.min(6,(FXC&&FXC.SD.or)||0),y=fq(fxRim(g),Q),sw=RMO?0:fst(t,1.5)%2;c.save();c.globalAlpha=s.p;
   for(let k=0;k<n;k++){const{x,h,kind}=FXS.orch.tr(k,g),th=Math.round(h*.4),m=new Map(),rx=kind===1?2:kind===2?6:4,ry=Math.round((h-th)/2),cy=th+ry,FC=['r','y','V','r'][kind];for(let j=0;j<=th;j++){m.set('0,'+(-j),'N');if(j<th-1)m.set('-1,'+(-j),j<2?'N':'n');}m.set('1,0','N');m.set('-2,0','N');
    for(let j=-ry;j<=ry;j++)for(let i=-rx-1;i<=rx+1;i++){const e=(i*i)/((rx+.5)*(rx+.5))+(j*j)/((ry+.5)*(ry+.5));if(e>1+((i*7+j*13+k*5+40)%5===0?.25:0))continue;const sx=i+(j<-ry/2&&sw?1:0);m.set(sx+','+(-(cy+j)),i<-rx/2&&j>0?'l':(i>rx/3||j<-ry/2)?'G':'g');}
    const ft=kind===1?[[0,-(cy+1)],[1,-(cy-2)],[-1,-(cy+3)]]:[[-2,-(cy+1)],[2,-(cy-1)],[0,-(cy+2)],[3,-(cy+2)],[-3,-(cy-2)]];for(const[i,j]of ft)if(Math.abs(i)<=rx){m.set(i+','+j,FC);if(kind===3)m.set(i+','+(j-1),'G');}fxBlob(c,x,y,Q,m);}
   c.restore();}},
 /* Grafter: a grafted tree on the rim with a branch for every fusion you hold, each bound with tape and flowering in its own colour (its Mult); a merge it scores on: the blossoms throw petals */
 graft:{x(g){return fq(fxRX('graft',.78,52,g),fxBP(g));},
  hit(s,o,A,g){const Q=fxBP(g),n=Math.min(6,(FXC&&FXC.SD.nfu)||0),x=FXS.graft.x(g),y=fxRim(g),C=['m','w','y','P','o','b'];for(let k=0;k<n;k++){const[bx,by]=FXS.graft.bp(k);A.burst(x+bx*Q,y+by*Q,[C[k],C[k],'w'],4,{v:60,vy:-30,g:120,T:.6,dr:.6});}},
  bp(k){return[[-6,-12],[6,-12],[-7,-7],[7,-7],[-4,-16],[4,-16]][k];},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),n=Math.min(6,(FXC&&FXC.SD.nfu)||0),x=FXS.graft.x(g),y=fq(fxRim(g),Q),C=['m','w','y','P','o','b'],m=new Map();c.save();c.globalAlpha=s.p;for(let j=0;j<=15;j++)m.set('0,'+(-j),j>13?'n':'N');m.set('1,0','N');m.set('-1,0','N');
   for(let k=0;k<n;k++){const[bx,by]=FXS.graft.bp(k),sx=Math.sign(bx);for(let d=1;d<=Math.abs(bx)-1;d++)m.set((sx*d)+','+(by+Math.round(d*.5)),'n');m.set((sx*2)+','+(by+1),'w');m.set((bx)+','+by,C[k]);m.set((bx-1)+','+by,C[k]);m.set((bx+1)+','+by,C[k]);m.set(bx+','+(by-1),C[k]);m.set(bx+','+(by+1),C[k]);m.set(bx+','+by,'y');}
   if(!n){m.set('-1,-10','g');m.set('1,-10','g');}fxBlob(c,x,y,Q,m);c.restore();}},
 /* Small Fry and Feeding Frenzy (v1.83.1): its merges are the small ones (size 4 or less); little fish hop out of the fruit it made, fall straight through the pile to the bottom of the jar and flop about on their side like fish out of water, then vanish in a puff. Frenzy sends 3, one of them a goldfish. Drawn over the fruit, they touch nothing */
 fry:{hit(s,o,A,g){const n=o.src==='frenzy'?3:2,R=o.r||16,K=g.K;for(let k=0;k<n;k++){const sd=k===2?0:(k%2?-1:1),a=-Math.PI/2+sd*(.35+Math.random()*.3),v=(230+Math.random()*50)*K,gold=o.src==='frenzy'&&k===1;
   A.add({k:'fn',x:o.x+sd*R*.25,y:o.y-R*.55,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:900*K,T:5,dl:k*.08,fa:.97,fl:0,dd:sd||1,ft:0,d:(c,q,g2)=>{const P=g2.P,fy=g2.bot-3*P;if(q.x<g2.L+7*P){q.x=g2.L+7*P;q.vx=Math.abs(q.vx);}if(q.x>g2.R-7*P){q.x=g2.R-7*P;q.vx=-Math.abs(q.vx);}
    if(q.pf)return;if(q.vy>0&&q.y>=fy){q.y=fy;q.fl++;if(!q.ft)q.ft=q.t;q.dd=Math.random()<.65?-q.dd:q.dd;if(q.fl<6){q.vy=-(110+Math.random()*60)*K;q.vx=q.dd*(25+Math.random()*35)*K;}else{q.vy=0;q.vx=0;q.g=0;}}
    if(q.ft&&q.t>q.ft+1.9&&!q.pf){q.pf=1;q.T=q.t+.01;A.burst(q.x,q.y,gold?['o','y','w']:['b','i','w'],8,{v:80,vy:-40,g:160,T:.4});return;}
    const land=!!q.ft,air=q.vy!==0,pitch=!land?(q.vy<-.8*Math.abs(q.vx)?-.5:q.vy>.8*Math.abs(q.vx)?.5:0):(air?(q.vy<0?-.5:.5)*(fst(q.t,8)%2?1:0):0);fxFish(c,q.x,q.y,P,q.vx?(q.vx>0?1:-1):q.dd,pitch,fst(q.t+k*.05,land&&!air?18:10)%2,gold);}});}}},
 juicer:{hit(s,o,A,g){const sm=o.src==='smoothie',col=sm?(Math.random()<.5?'#ff8fab':(FRUIT[o.l]||FRUIT[0])[0]):(FRUIT[o.l]||FRUIT[0])[0],P=g.P;if(sm)A.burst(o.x,o.y-(o.r||16)*.3,['y','Y','h'],6,{v:90,vy:-40,g:600,T:.6,s:2});A.burst(o.x,o.y-(o.r||16)*.3,[col,col,'w'],8,{v:140,vy:-60,g:500,T:.45,s:2});for(let k=0;k<9;k++){const a=-Math.PI*(.1+.8*Math.random()),v=180+Math.random()*200;A.add({k:'fn',x:o.x,y:o.y-(o.r||16)*.3,vx:Math.cos(a)*v*(Math.random()<.5?-1:1),vy:Math.sin(a)*v,g:900,T:1.6,fa:.8,col,st:0,d:(c,q,g)=>{const P=g.P;if(!q.st&&(q.x<=g.L+P||q.x>=g.R-2*P)){q.st=1;q.sx=q.x<=g.L+P?g.L:g.R-2*P;q.sy=q.y;q.vx=0;q.vy=16;q.g=0;q.T=q.t+1.4;}if(q.st){q.x=q.sx;const len=Math.max(1,Math.round((q.y-q.sy)/P));c.globalAlpha*=.85;fxR(c,q.x-P,q.sy-P,P,q.col,4,2);for(let j=0;j<len;j++)fxR(c,q.x,q.sy+j*P,P,q.col,2,1);fxR(c,q.x,q.y,P,q.col,2,3);fxR(c,q.x,q.y,P,'w');}else{fxR(c,q.x,q.y,P,q.col,2,2);fxR(c,q.x,q.y,P,'w');if(q.vy>0&&q.y>g.bot-2*P)q.T=q.t;}}});}}},
 /* Heavyweight: a size 6+ merge it scores on lands like a wrestler: impact lines, a shockwave along the ground and dust kicked out */
 heavy:{hit(s,o,A,g){if(o.src==='mania'&&o.l<5)return;const r=o.r||30,gy=o.y+r*.6;if(o.src==='mania')A.burst(o.x,o.y,['g','G','r','w'],12,{v:200,vy:-120,g:500,T:.7,s:2});A.add({k:'fn',x:o.x,y:o.y,T:.16,fa:1,d:(c,q,g)=>{const P=g.P;for(let k=0;k<10;k++){const a=k*Math.PI/5+.3;for(let d=1.2;d<1.95;d+=.1){fxR(c,q.x+Math.cos(a)*r*d,q.y+Math.sin(a)*r*d,P,'k');fxR(c,q.x+Math.cos(a)*r*d+P,q.y+Math.sin(a)*r*d,P,'k');}}}});
   A.add({k:'fn',x:o.x,y:gy,T:.5,fa:.4,d:(c,q,g)=>{const P=g.P,u=q.t/.5,R=r*(1+u*2.6);for(let k=0;k<64;k++){const a=k/64*Math.PI*2,x=q.x+Math.cos(a)*R,y=q.y+Math.sin(a)*R*.32;fxR(c,x,y+P,P,'k');fxR(c,x,y,P,'w');fxR(c,x,y-P,P,'s');}}});
   for(let k=0;k<12;k++){const d=k%2?1:-1;A.add({k:'fn',x:o.x+d*r*.5,y:gy,vx:d*(90+Math.random()*140),vy:-30-Math.random()*50,g:100,dr:2.2,T:.8,fa:.3,z:2+Math.floor(Math.random()*2),d:(c,q,g)=>{const P=g.P,z=q.z+Math.floor(q.t*4);fxR(c,q.x-z*P/2,q.y-z*P/2,P,'d',z,z);fxR(c,q.x-z*P/2,q.y-z*P/2,P,'s',z-1,z-1);}});}}},
 /* Snake Eyes: when it hits, two dice tumble into the jar, bounce and land on double one */
 snake:{hit(s,o,A,g){const P=g.P,fy=o.y-(o.r||16)-6*P;for(const d of[-1,1]){const x0=o.x+d*7*P;A.add({k:'fn',x:x0-d*30,y:g.top-30,vx:d*30,vy:60,g:1300,T:1.4,fa:.75,fy,bo:.45,sd:Math.random()*9,d:(c,q,g)=>{const P=g.P,mv=Math.abs(q.vy)>40||q.t<.5,f=mv?1+Math.floor(fhs(q.sd,Math.floor(q.t*14))*6):1,r=mv?Math.floor(q.t*12)%4:0;fxDie(c,q.x,q.y,P,f,r);}});}}},
 /* Double or Nothing: every merge flips a coin. Heads it lands gold and sparkles (×2), tails it lands dull and puffs (×0.75) */
 dnoth:{hit(s,o,A,g){const tl=!!o.tails,y0=o.y-(o.r||16);A.add({k:'fn',x:o.x,y:y0,vy:-340,g:1100,T:1,fa:.8,fy:y0,bo:0,end:null,land:0,d:(c,q,g)=>{const P=g.P,up=q.t<.6;if(!up&&!q.land){q.land=1;if(tl)A.burst(q.x,q.y,['s','d','D'],8,{v:60,vy:-30,g:-20,T:.5,s:2});else for(let k=0;k<5;k++){const a=k*Math.PI*2/5;A.add({k:'star',x:q.x+Math.cos(a)*24,y:q.y+Math.sin(a)*24,T:.45,dl:k*.04,col:o.src==='allin'?'g':'y'});}}const w=up?[5,3,1,3][Math.floor(q.t*16)%4]:5;fxCoin(c,q.x,q.y,P,w,!up&&tl);}});}}});

/* Magpie (and Treasure Hunter): a magpie perches on a gold fruit and every few seconds flies to the next one, riding along as the fruit moves. With no gold fruit it waits on the rim. A merge it scores on: it pecks and steals a glint */
Object.assign(FXD,{gbH:`
....k.k....
....kDk....
...kVVVk...
..kVPPPVk..
.kVPPPPPVk.
.kVPsssPVk.
.kVPsssPVk.
.kVPsssPVk.
..kVsssVk..
..kswwwsk..
.kswpppwsk.
.kwkkwkkwk.
.kwkkwkkwk.
kPkswwwskPk
kPPk.k.kPPk
.kk.....kk.`,
gbF0:`
.k......k...k......k.
kPk....kPk.kPk....kPk
kPPk...kPPkPPk...kPPk
kPPVk..ksssssk..kVPPk
kPPPVk.kkwskwk.kVPPPk
.kPPPVkkssssskkVPPPk.
..kPPVk.kspsk.kVPPk..
...kkkk..kkk..kkkk...`,
gbF1:`
........k...k........
.......kPk.kPk.......
.......kPPkPPk.......
.kkk...ksssssk...kkk.
kPPPkk.kkwskwk.kkPPPk
kPPPPVkkssssskkVPPPPk
.kPPPVk.kspsk.kVPPPk.
..kkkk...kkk...kkkk..`,
ffH:`
....k.k....
....kNk....
...kxxxk...
..kxDDDxk..
.kxDDxDDxk.
.kxDDxDDxk.
.kxDxxxDxk.
.kxDDxDDxk.
..kxoooxk..
..koYoYok..
.kdsddsdk..
.kdkwdkwdk.
.kddkddkdk.
..kddpddk..
...kdkdk...
..kk...kk..
..k.....k..`,
ffF0:`
.k.................k.
kxk...............kxk
kxxk....k...k....kxxk
kDxxk..kdk.kdk..kxxDk
kDDxxk.kdddddk.kxxDDk
kDDDxxkkkwdkwkkxxDDDk
.kDDDxkkdddddkkxDDDk.
..kDDDk.kdpdk.kDDDk..
...kkDkkooYookkDkk...
.....kk.kxDxk.kk.....
.........kkk.........`,
ffF1:`
.....................
.....................
........k...k........
.......kdk.kdk.......
.kkk...kdddddk...kkk.
kxxxkk.kkwdkwk.kkxxxk
kDDxxxkkdddddkkxxxDDk
kDDDDxk.kdpdk.kxDDDDk
.kDDDDkkooYookkDDDDk.
..kkkk..kxDxk..kkkk..
.........kkk.........`,
bpS:`
..k...k.......
.kpk.kpk......
.kdskdsk......
.kdsssdk...kk.
kdwkskwdk.kDDk
kdkkskkdk.kDDk
kdssssssdkDDk.
.kspppsskDDk..
..kswwwsdDk...
..kswwwssdk...
..kdsddsdk....
...kk..kk.....`,
bpC0:`
...k...k.........
..kpk.kpk.....kk.
..kdskdsk....kDDk
..kdsssdk...kDDDk
.kdwkskwdk.kDDDk.
.kdkkskkdkkdDDk..
.kdssssssdddsk...
..kspppsssssssk..
...kkswwssddsdk..
....kddk.kddk.k..
.....kk...kk.....`,
bpC1:`
...k...k.........
..kpk.kpk........
..kdskdsk.....kk.
..kdsssdk....kDDk
.kdwkskwdk..kDDDk
.kdkkskkdk.kdDDk.
.kdssssssdddsDk..
..kspppsssssssk..
...kkswwssddsdk..
...kddk.....kddk.
....kk.......kk..`,
rpS:`
..kk..kk........
.kEnkkEnk.......
.knEEEEnk.......
kEwkEEkwEk..kkk.
kEkkEEkkEk.kwwk.
kEEEEEEEEk.kek..
.kEpppEEk..kek..
..kcccEEekkek...
..kcccEEeeek....
..keEeeEkkk.....
...kk..kk.......`,
rpC0:`
...kk..kk........
..kEnkkEnk....kk.
..knEEEEnk...kwwk
.kEwkEEkwEk..kek.
.kEkkEEkkEk.kek..
.kEEEEEEEEkkek...
..kEpppEEEEek....
...kccEEEEEEek...
....kkcEEeeEEk...
....keEk.keEk....
.....kk...kk.....`,
rpC1:`
...kk..kk........
..kEnkkEnk.......
..knEEEEnk....kk.
.kEwkEEkwEk..kwwk
.kEkkEEkkEk.kek..
.kEEEEEEEEkkek...
..kEpppEEEEek....
...kccEEEEEEek...
....kkcEEeeEEk...
...keEk.....keEk.
....kk.......kk..`});
/* v1.164 the Australian pets, batch 1. The Ghost Bat and the Flying Fox hang upside down from the jar's top corners, outside the walls (bat right, fox left); a visit (events 'gbat'/'ffox') sends them flapping up to the Next box, where the bat leaves ghost wisps and the fox licks drips of sap onto it, then back to the roost. When their merge bonus scores they flap on the roost. Full Moon puts a moon behind the bat, Big Wings makes the fox bigger. The possums sit on the rim (brushtail left, ringtail right); event 'pos' sends one leaping onto the fruit the engine lifted out, it carries it over its head to the twin and lets go on 'posd', then climbs back. Top Dog gives the brushtail a crown, Ringleader the ringtail a second white tail ring */
const fxNB=g=>g.sw?g.sw(g.W-46,64):[g.W-46,64]; /* the Next box, in the world */
function fxBatT(s,g,dt,A,id){const P=g.P,L=s.l,rx=fxRX(id,id==='gbat'?.8:.2,16,g),ry=fxRim(g)-20*P;s.rx=rx;s.ry=ry;s.ft=(s.ft||0)+dt;for(const k of['fl','bl'])if(s[k]>0)s[k]-=dt;if(s.bt==null)s.bt=2+Math.random()*2;if((s.bt-=dt)<=0){s.bl=.15;s.bt=2.5+Math.random()*2.5;}
 if(s.st==='fly'){const u=Math.min(1,s.ft/1.5),[nx,ny]=fxNB(g),e=u<.5?u*2:2-u*2,ez=e*e*(3-2*e);s.x=rx+(nx-rx)*ez+Math.sin(u*Math.PI*2)*18*P*(id==='gbat'?1:-1)*.4;s.y=ry+(ny+10*P-ry)*ez-Math.sin(u*Math.PI)*8*P;s.dir=u<.5?(nx>rx?1:-1):(nx>rx?-1:1);
  if(!s.dn&&u>=.45){s.dn=1;if(id==='gbat'){for(let k=0;k<7;k++)A.add({k:'sq',x:nx+(Math.random()-.5)*14*P,y:ny+(Math.random()-.5)*10*P,vx:(Math.random()-.5)*30,vy:-30-Math.random()*40,T:.9+Math.random()*.5,col:['P','s','w'][k%3],s:2,ly:2});A.add({k:'fn',x:nx,y:ny,T:.8,fa:.4,ly:2,d:(c,q,g)=>{const u=q.t/q.T,P=g.P,r=(6+u*8)*P;for(let k=0;k<8;k++){const a=k*.785+u*1.5;fxR(c,q.x+Math.cos(a)*r,q.y+Math.sin(a)*r*.7,P,k%2?'P':'s',2,2);}}});}
   else{for(let k=0;k<5;k++)A.add({k:'sq',x:nx+(k-2)*3*P,y:ny+4*P,vx:0,vy:20+k*6,g:260,T:.8,col:k%2?'o':'Y',s:2,ly:2});A.add({k:'fn',x:nx,y:ny,T:.7,fa:.3,ly:2,d:(c,q,g)=>{const P=g.P,n=Math.floor(q.t*10)%2;for(const[i,j]of[[-3,-3],[2,-4],[4,1],[-4,2],[0,4]])fxR(c,q.x+i*P*2,q.y+j*P*2+(n?P:0),P,'Y',2,2);}});}}
  if(u>=1){s.st='hang';s.dn=0;}}
 else{s.st='hang';s.x=rx;s.y=ry;}}
function fxBatD(c,g,s,t,id,top){if(s.x==null||s.rx==null)return;const fly=s.st==='fly';if(top&&!fly)return;const P=g.P*(id==='ffox'&&s.l.x3?1.25:1),a=s.p,pf=id==='gbat'?'gb':'ff';
 if(top){const fr=fst(t,10)%2?pf+'F0':pf+'F1';fxS(c,fr,s.x,s.y,P,{a,ay:.5,fl:s.dir<0});return;}
 if(id==='gbat'&&s.l.x3){const mx=s.rx-7*g.P,my=s.ry-6*g.P;for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){const d=i*i+j*j;if(d<=38)fxR(c,mx+i*g.P,my+j*g.P,g.P,d>30?'k':d>22?'Y':(i*3+j*5)%7===0?'Y':'h');}}
 {const Q=g.P,sd=id==='gbat'?1:-1,px=s.rx+sd*6*Q,ry=s.ry,rb=fxRim(g),c1=id==='gbat'?'D':'N',c2=id==='gbat'?'d':'n';c.save();c.globalAlpha*=a;for(let y=ry-2*Q;y<rb;y+=Q){fxR(c,px-Q,y,Q,'k',3);fxR(c,px,y,Q,(y/Q|0)%5?c1:c2);}for(let i=-1;i<=7;i++){const x=px-sd*i*Q;fxR(c,x,ry-3*Q,Q,'k');fxR(c,x,ry-2*Q,Q,i%3?c2:c1);fxR(c,x,ry-Q,Q,c1);fxR(c,x,ry,Q,'k');}
  if(id==='ffox')for(const[i,j]of[[1,1],[3,2],[6,1]]){const x=px-sd*i*Q,y=ry+j*Q,sw=fst(t+i*.3,2)%2?Q:0;fxR(c,x+sw,y,Q,'k',2,4);fxR(c,x+sw,y+Q,Q,'g',1,2);fxR(c,x+sw+Q,y+Q,Q,'G',1,2);}
  else for(const[i,j]of[[0,-4],[-1,-5],[5,-4],[6,-5]])fxR(c,px-sd*i*Q,ry+j*Q,Q,'D');c.restore();}
 if(fly)return;
 const fl=s.fl>0,ox=fl&&fst(t,12)%2?P:0;fxS(c,pf+'H',s.x+ox,s.y,P,{a,ay:0});
 if(s.bl>0){const ey=id==='gbat'?11:11,ex=id==='gbat'?[3,4,6,7]:[3,7];for(const i of ex)fxR(c,s.x+ox+(i-5.5)*P,s.y+ey*P,P,id==='gbat'?'w':'d');}
 if(fl&&fst(t,8)%2){fxR(c,s.x-6*P,s.y+5*P,P,id==='gbat'?'P':'x',1,4);fxR(c,s.x+5*P,s.y+5*P,P,id==='gbat'?'P':'x',1,4);}}
FXS.gbat={tick(s,g,dt,A){fxBatT(s,g,dt,A,'gbat');},front(c,g,s,t){fxBatD(c,g,s,t,'gbat');},top(c,g,s,t){fxBatD(c,g,s,t,'gbat',1);},ev(s,n,o){if(n!=='gbat'||!s.l.p)return;s.st='fly';s.ft=0;s.dn=0;},hit(s,o,A,g){s.fl=.6;if(s.x!=null)A.add({k:'star',x:s.x,y:s.y+8*g.P,T:.45,col:'w'});}};
FXS.ffox={tick(s,g,dt,A){fxBatT(s,g,dt,A,'ffox');},front(c,g,s,t){fxBatD(c,g,s,t,'ffox');},top(c,g,s,t){fxBatD(c,g,s,t,'ffox',1);},ev(s,n,o){if(n!=='ffox'||!s.l.p)return;s.st='fly';s.ft=0;s.dn=0;},hit(s,o,A,g){s.fl=.6;if(s.x!=null)A.add({k:'star',x:s.x,y:s.y+8*g.P,T:.45,col:'w'});}};
function fxPosT(s,g,dt,A,w){const P=g.P,id=w==='b'?'bpos':'rpos',hx=fxRX(id,w==='b'?.04:.96,14,g),hy=fxRim(g);s.ft=(s.ft||0)+dt;if(s.st==null)s.st='sit';
 if(s.st==='leap'){const u=Math.min(1,s.ft/.3),c=s.cr;s.x=s.x0+(c.x0-s.x0)*u;s.y=s.y0+(c.y0-c.r-s.y0)*u-Math.sin(u*Math.PI)*12*P;if(u>=1){s.st='carry';s.ft=0;s.x1=s.x;s.y1=s.y;}}
 else if(s.st==='carry'){const c=s.cr,b=c.b,u=Math.min(1,s.ft/.9),tx=b&&!b.dead?b.x:s.tx||s.x,ty=b&&!b.dead?b.y-c.r*1.4:s.ty||s.y;s.tx=tx;s.ty=ty;s.x=s.x1+(tx-s.x1)*u;s.y=s.y1+(ty-s.y1)*u-Math.sin(u*Math.PI)*Math.min(30*P,10*P+Math.abs(tx-s.x1)*.3);s.dir=tx>=s.x1?1:-1;}
 else if(s.st==='back'){const u=Math.min(1,s.ft/.55);s.x=s.x0+(hx-s.x0)*u;s.y=s.y0+(hy-s.y0)*u-Math.sin(u*Math.PI)*16*P;s.dir=hx>=s.x0?1:-1;if(u>=1)s.st='sit';}
 else{s.x=hx;s.y=hy;s.dir=w==='b'?1:-1;}}
function fxPosD(c,g,s,t,w){if(s.x==null)return;const P=g.P,pf=w==='b'?'bp':'rp',a=s.p,mv=s.st==='leap'||s.st==='carry'||s.st==='back',fr=mv?pf+(fst(t,10)%2?'C0':'C1'):pf+'S',fl=s.dir<0,cr=s.cr;
 if(cr&&(s.st==='leap')){drawFruit(c,cr.x0,cr.y0,cr.r,cr.l);}
 fxS(c,fr,s.x,s.y,P,{a,fl});
 const cx=(col)=>s.x+((fl?(mv?16:13)-col:col)-(mv?8.5:7))*P,top=s.y-(mv?11:11)*P;
 if(w==='b'&&s.l.x3){for(const[i,j,k]of[[3,-1,'k'],[4,-1,'y'],[5,-1,'Y'],[6,-1,'y'],[7,-1,'k'],[3,-2,'y'],[5,-2,'y'],[7,-2,'y']])fxR(c,cx(i+(mv?1:0)),top+j*P,P,k);}
 if(w==='r'&&s.l.x3&&!mv){fxR(c,cx(12),top+6*P,P,'w');}
 if(cr&&s.st==='carry'){drawFruit(c,s.x,s.y-10*P-cr.r,cr.r,cr.l);}}
FXS.bpos={tick(s,g,dt,A){fxPosT(s,g,dt,A,'b');},front(c,g,s,t){fxPosD(c,g,s,t,'b');},ev(s,n,o){fxPosE(s,n,o,'b');},hit(s,o,A,g){if(s.x!=null)A.add({k:'star',x:s.x,y:s.y-13*g.P,T:.45,col:'p'});}};
FXS.rpos={tick(s,g,dt,A){fxPosT(s,g,dt,A,'r');},front(c,g,s,t){fxPosD(c,g,s,t,'r');},ev(s,n,o){fxPosE(s,n,o,'r');},hit(s,o,A,g){if(s.x!=null)A.add({k:'star',x:s.x,y:s.y-13*g.P,T:.45,col:'p'});}};
Object.assign(FXD,{
ckB:`
...kwwwwwwwsssk.
...kwwwwwwssssk.
...kswwwwwsssssk
....kswwwssssssk
.....kkssssskkkk
.......kkkkk....
......D...D.....
.....DD..DD.....`,
ckHu:`
.....y...y......
.....yy.yy..y...
......yyYy.yy...
......yhYyyy....
.......yYYy.....
.......kyYk.....
......kwyYk.....
....kwwwwwwk....
...kwwwwwwwwk...
..kwwkwwwwwwk...
.kDkiiwwwwwwwk..
kDDDkwwwwwwwwk..
kDDkkwwwwwwwsk..
.kk.kwwwwwwwssk.`,
ckHs:`
................
................
................
................
................
........kkk.....
.......kyyYk....
....kwwkyYk.....
...kwwwwwwwwk...
..kwwkwwwwwwk...
.kDkiiwwwwwwwk..
kDDDkwwwwwwwwk..
kDDkkwwwwwwwsk..
.kk.kwwwwwwwssk.`,
ckHf:`
................
................
y...............
yyy.............
.yyYyy..........
..yyhYyy........
...yyhYYk.......
....kwwwwwwk....
...kwwwwwwwwk...
..kwwkwwwwwwk...
.kDkiiwwwwwwwk..
kDDDkwwwwwwwwk..
kDkkkwwwwwwwsk..
kDk.kwwwwwwwssk.`,
ckF0:`
.........kkk.........
........kwwwk........
.......kwwwwsk.......
......kwwwwssk.......
..y..kwwwwssk........
.yYkkwwwwsssk........
kDkwwkwwwwwwkkkk.....
kDDiwwwwwwwwwwsskk...
.kkkwwwwwwwwwsssssk..
....kkwwwwwwsssskkk..
......kkkkkkkkk......`,
ckF1:`
.....................
..y..................
.yYkkkkk.............
kDkwwkwwkkkkkkkk.....
kDDiwwwwwwwwwwsskk...
.kkkwwwwwwwwwsssssk..
....kkwwwwwwsssskkk..
.......kwwwssk.......
........kwssk........
.........kkk.........`,
loS:`
....kkkk...
...kBBBBk..
..kBkBBBBk.
.krrBBBBgk.
kRrkBBBggk.
.kkyoogggk.
..kooogggGk
..kroobgGGk
...kbbgGGGk
....kkGGGk.
......kGGk.
.....D.kkk.`,
loQ0:`
.......kk..
...kkkkGGk.
..kBBBBkGk.
.kBkBBBBkk.
krrBBBBgk..
kRkkBBggGk.
.kkoooggGk.
..kooogGGk.
..kroobGGk.
...kbbgGGk.
....kkkGk..
.....D.kk..`,
loQ1:`
..kk...kk..
..kGk.kGGk.
...kGkkBGk.
..kBBBBBkk.
.kBkBBBBBk.
krrBBBBgk..
kRk.kBggGk.
.kk.oooGGk.
...kroobGk.
...kbbgGGk.
....kkkGk..
.....D.kk..`,
loF0:`
.......kk....
......kgGk...
.....kggGk...
..kkkkgGk....
.kBkBBggk....
krrBBBgggkkk.
kRkoooggGGGGk
.kkkkbbkkkkk.`,
loF1:`
.............
..kkkk.......
.kBkBBk......
krrBBBgggkkk.
kRkoooggGGGGk
.kkkobggGkkk.
....kgGGk....
.....kGGk....
......kk.....`,
faG0:`
.........kkk.........
........kDDDk........
kk.....kDyDDk.....kk.
kUkk..kkDwDkk..kkUUk.
.kUUkkUUcccUUkkUUUk..
..kkUUUUcscUUUUkkk...
....kkkUUcUUkkk......
.......kUUUUk........
........kkkk.........`,
faG1:`
k...................k
Uk.......kkk.......kU
kUk.....kDDDk.....kUk
.kUk...kDyDDk....kUk.
..kUkkkkDwDkkkkkUUk..
...kkUUUcccUUUUkk....
.....kkUcscUUkk......
.......kUcUUk........
........kkkk.........`,
faD:`
...kk...
..kUUk..
.kUUUUk.
.kUcUUk.
kUUcsUUk
kUUcsUUk
.kUcsUk.
.kUccUk.
..kwwk..
..kwDk..
..kDyk..
...kk...
...yk...`,
cuS:`
.....kkkk.....
....kxxxxk....
...kxxxxxxk...
..kxxyxxxxk...
kkkkxxxxxxxk..
.kkdkxxxxxxk..
...kkxxxxxxxk.
....kxxxxxxxk.
....kxxxxxwxk.
....kxxxxxwxxk
.....kxxxxxxxk
......kxxxxxk.
.......kkxxxk.
........Dkxwk.
.......DD.kwk.
...........k..`,
cuC:`
.....kkkk.....
k...kxxxxk....
kk.kxxxxxxk...
.kkkxxyxxxk...
..kkxxxxxxxk..
..kkxxxxxxxk..
.kkkkxxxxxxxk.
kkk.kxxxxxxxk.
....kxxxxxwxk.
....kxxxxxwxxk
.....kxxxxxxxk
......kxxxxxk.
.......kkxxxk.
........Dkxwk.
.......DD.kwk.
...........k..`,
wpU:`
....k...........
...kxk..........
...kxxk.........
..kxxxxk........
.kxwxxxxk.....kk
kkkwwxxxGk...kGk
.k.kwxxGGGk.kGGk
...kxkGGGGGkGGk.
....kGGGGGGGGk..
....kgGGGGGGk...
.....kkgggkk....
......D..D......`,
wpC:`
...k..........kk
..kxk........kGk
..kxxk......kGGk
.kxxxxk....kGGk.
kxwxxxxk..kGGk..
kkwwxxxGk.kGk...
.kkwxxGGGkGGk...
kk.kxGGGGGGk....
...kkGGGGGGk....
....kgGGGGGk....
.....kkgggk.....
......D..D......`,
wpP:`
..k...
.kxk..
.kxxk.
kxwxxk
kxxxxk`,
wpFern:`
.......g..........
......gG...g......
..g..gGg..gG......
..gG.gG..gG...g...
...gGgG.gG...gG...
g...gGGgG...gG..g.
gG...gGG...gG..gG.
.gG..gGG..gGg.gG..
..gGGgGGgGGg.gG...
...gGGGGGGGggG....
....gGGGGGGGG.....
.....kGGGGGGk.....
......kHHHHk......
.......kkkk.......`,
bmS:`
...kkkk...
..klllgk..
.klkkAgk..
kYYkllggk.
.kkllgggGk
..kllgGGGk
..klgGGGGk
...kkgGGk.
....kDkkk.
...DD.....`,
bmC:`
...kkkk...
k.klllgk..
Yklkkagk..
kk.kllggk.
Yk.llgggGk
kkkllgGGGk
..klgGGGGk
...kkgGGk.
....kDkkk.
...DD.....`,
bmF0:`
......kk....
.....kgGk...
...kkkgGk...
..klllgGk...
.klkkAggkkk.
kYYkllgGGGGk
.kkkkkkkkkk.`,
bmF1:`
............
...kkkk.....
..klllgk....
.klkkAggkkk.
kYYkllgGGGGk
.kkklgGGkkk.
....kgGk....
.....kk.....`,
bmBell:`
...kk...
..kyyk..
.kyhyYk.
.kyhyYk.
kyhyyyYk
kkkkkkkk
...kYk..
....k...`
});
/* v1.169 the birds (step 13 batch 2a). Cockatoo on the left rim: on 'ckt' it flies to the fruit the engine marked, bites on 'cktb' (crumbs, its crest up), flies back and headbangs (head up, crest raised, then head thrown down and the crest flung forward, stepped at 6 fps); it also dances now and then while it waits, longer with Headbanger. Rainbow Lorikeets: one per copy at the engine's positions (s.l.b), hopping fruit to fruit; two on one fruit face each other and squabble (wings up, hopping, feathers fly); 'loriw' a rainbow burst on the fruit they turn Wild. Peregrine Falcon circles high in the sky band, its held dives shown as feathers under it; on 'falc' it stoops onto the drop with speed lines (Fastest Bird adds a sonic boom ring). Currawong on a post on the right rim, yellow eye blinking; 'curr0' it stands tall, 'curr' a rolling call: beak open and shut with sound-wave arcs and notes. Whipbird hides in a fern on the rim (its crest peeks out); on 'whip' it jumps up, the whip-crack line flashes across the jar and it stays up, tail flicking, for the ×2 window. Bell Miner flits between fruit (favourite sizes first), a bubble shows its favourite sizes; 'bmin' it sings a note and a bell chimes (Bell Tower: a bell hangs over the jar and swings on each ring) */
const fxBirdNote=(A,x,y,col)=>A.add({k:'fn',x,y,vy:-36,vx:(Math.random()-.5)*20,T:1.1,fa:.5,ly:2,sw:3,sf:5,d:(c,q,g,t,x)=>{const P=g.P;for(const[i,j]of[[1,0],[2,0],[0,1],[1,1],[2,1],[0,2],[1,2]])fxR(c,x-2*P+i*P,q.y+j*P,P,'k');fxR(c,x+P,q.y+P,P,col||'w');for(let j=-4;j<1;j++)fxR(c,x+2*P,q.y+j*P,P,'k');fxR(c,x+3*P,q.y-4*P,P,'k');fxR(c,x+4*P,q.y-3*P,P,'k');}});
FXS.ckt={tick(s,g,dt,A){const P=g.P,hx=fxRX('ckt',.1,16,g),hy=fxRim(g);s.ft=(s.ft||0)+dt;s.st=s.st||'sit';for(const k of['hb','bl'])if(s[k]>0)s[k]-=dt;if(s.dn==null)s.dn=6+Math.random()*5;const a=s.l.a;
  if(s.st==='sit'){s.x=hx;s.y=hy;s.dir=1;if(a){s.st='go';s.ft=0;s.x0=s.x;s.y0=s.y;s.hb=0;}else if((s.dn-=dt)<=0){s.hb=s.l.x3?2.4:1.4;s.dn=7+Math.random()*6;}if(s.bt==null||(s.bt-=dt)<=0){s.bl=.15;s.bt=2+Math.random()*3;}}
  else if(s.st==='go'){if(a){s.tx=a.x;s.ty=a.y-a.r;}const u=Math.min(1,s.ft/.45);s.x=s.x0+(s.tx-s.x0)*u;s.y=s.y0+(s.ty-s.y0)*u-Math.sin(u*Math.PI)*22*P;s.dir=s.tx>=s.x0?1:-1;if(u>=1){s.st='bite';s.ft=0;}}
  else if(s.st==='bite'){if(a){s.x=a.x;s.y=a.y-a.r+P;}if(!a&&s.ft>.2||s.ft>2){s.st='back';s.ft=0;s.x0=s.x;s.y0=s.y;}}
  else if(s.st==='back'){const u=Math.min(1,s.ft/.55);s.x=s.x0+(hx-s.x0)*u;s.y=s.y0+(hy-s.y0)*u-Math.sin(u*Math.PI)*26*P;s.dir=hx>=s.x0?1:-1;if(u>=1){s.st='sit';s.hb=s.l.x3?2.2:1.3;}}},
 front(c,g,s,t){if(s.x==null)return;const P=g.P,fl=s.dir>0,o={fl,a:s.p};if(s.st==='go'||s.st==='back'){fxS(c,fst(t,10)%2?'ckF0':'ckF1',s.x,s.y,P,o);return;}
  const bite=s.st==='bite',hb=s.hb>0&&!bite,ph=hb?fst(t,6)%2:0,hd=bite?'ckHf':hb?(ph?'ckHf':'ckHu'):s.st==='sit'&&s.ft<.8?'ckHu':'ckHs',dx=(bite||hb&&ph)?(fl?1:-1)*P:0,dy=bite?2*P+(fst(t,8)%2?P:0):hb?(ph?2*P:-P):0;
  fxS(c,'ckB',s.x,s.y,P,o);fxS(c,hd,s.x+dx,s.y-6*P+dy,P,o);if(s.bl>0&&!hb&&!bite)fxR(c,s.x+(fl?2.5:-2.5)*P-(fl?P:0),s.y-6*P-5*P,P,'w');},
 ev(s,n,o,A,g){if(!s.l.p)return;if(n==='cktb'){const P=g.P;for(let k=0;k<9;k++)A.add({k:'sq',x:o.x+(Math.random()-.5)*o.r,y:o.y-o.r,vx:(Math.random()-.5)*90,vy:-60-Math.random()*70,g:300,T:.7+Math.random()*.3,col:['y','Y','n','w'][k%4],s:1});A.add({k:'star',x:o.x,y:o.y-o.r-4*P,T:.4,col:'y'});s.ft=Math.max(s.ft,.25);}},
 hit(s,o,A,g){if(s.x!=null)A.add({k:'star',x:s.x,y:s.y-16*g.P,T:.45,col:'y'});}};
FXS.lori={tick(s,g,dt,A){const bs=s.l.b||[];s.ft=(s.ft||0)+dt;if((s.fe=(s.fe||0)-dt)<=0){s.fe=.35;for(const b of bs)if(b.sq&&b.u>=1&&Math.random()<.5)A.add({k:'sq',x:b.x+(Math.random()-.5)*8*g.P,y:b.y-8*g.P,vx:(Math.random()-.5)*60,vy:-30-Math.random()*40,g:160,T:.7,col:['g','r','B','o'][Math.floor(Math.random()*4)],s:1});}},
 front(c,g,s,t){const P=g.P,bs=s.l.b||[],cx=(g.L+g.R)/2;for(const b of bs){if(b.x==null)continue;let fr,fl;if(b.u<1){fr=fst(t+b.i*.13,12)%2?'loF0':'loF1';fl=b.dir>0;fxS(c,fr,b.x,b.y,P,{fl,ay:.6});continue;}
  if(b.sq){const m=bs.find(o=>o!==b&&o.sq&&o.u>=1&&Math.abs(o.x-b.x)<30*P&&Math.abs(o.y-b.y)<12*P);fl=m?m.x>b.x||(m.x===b.x&&b.i<m.i):b.i%2===0;const ph=fst(t+b.i*.21,8)%2;fxS(c,ph?'loQ1':'loQ0',b.x+(fl?-1:1)*P,b.y+P-(ph?P:0),P,{fl});}
  else{fl=b.x<cx;const bob=fst(t+b.i*.4,2)%2&&fst(t+b.i,1)%3===0?P:0;fxS(c,'loS',b.x,b.y+P+bob,P,{fl});if(s.l.x3&&fst(t+b.i*.7,3)%5===0)fxStar(c,b.x+(fl?2:-2)*P,b.y-9*P,P,1,'y');}}},
 ev(s,n,o,A,g){if(n!=='loriw'||!s.l.p)return;const P=g.P,C=['r','o','y','g','b','P'];for(let k=0;k<12;k++){const a=k/12*Math.PI*2;A.add({k:'sq',x:o.x,y:o.y,vx:Math.cos(a)*90,vy:Math.sin(a)*90-20,T:.55,col:C[k%6],s:1});}A.add({k:'star',x:o.x,y:o.y-o.r,T:.5,col:'m'});},
 hit(s,o,A,g){for(const b of s.l.b||[])if(b.x!=null)A.add({k:'star',x:b.x,y:b.y-10*g.P,T:.4,col:'g'});}};
FXS.falc={tick(s,g,dt,A){const P=g.P,cx=(g.L+g.R)/2,cy=fxRim(g)-40*P,rx=(g.R-g.L)*.3;s.ft=(s.ft||0)+dt;s.st=s.st||'fly';s.an=(s.an||0)+dt*.9;const px=cx+Math.cos(s.an)*rx,py=cy+Math.sin(s.an*2)*5*P;
  if(s.st==='fly'){s.x=px;s.y=py;s.dir=-Math.sin(s.an)>0?1:-1;}
  else if(s.st==='dive'){const u=Math.min(1,s.ft/.16);s.x=s.x0+(s.tx-s.x0)*u;s.y=s.y0+(s.ty-s.y0)*u*u;if(s.ft%.03<dt)A.add({k:'fn',x:s.x,y:s.y,T:.25,fa:.2,ly:2,d:(c,q,g)=>{const P=g.P;for(let j=1;j<6;j++)fxR(c,q.x+(j%2?-3:3)*P,q.y-j*3*P,P,'w',1,2);}});if(u>=1){s.st='up';s.ft=0;s.x0=s.x;s.y0=s.y;A.add({k:'fn',x:s.x,y:s.y,T:.45,fa:.3,ly:2,d:(c,q,g)=>{const P=g.P,r=4+q.t*40;for(let k=0;k<16;k++){const a=k/16*Math.PI*2;fxR(c,q.x+Math.cos(a)*r*P/2,q.y+Math.sin(a)*r*P/4,P,k%2?'w':'s');}}});if(s.l.x3)for(let k=0;k<20;k++){const a=k/20*Math.PI*2;A.add({k:'sq',x:s.x,y:s.y,vx:Math.cos(a)*220,vy:Math.sin(a)*90,T:.35,col:k%2?'w':'b',s:1});}}}
  else if(s.st==='up'){const u=Math.min(1,s.ft/.7),e=u*u*(3-2*u);s.x=s.x0+(px-s.x0)*e;s.y=s.y0+(py-s.y0)*e;s.dir=px>s.x0?1:-1;if(u>=1)s.st='fly';}},
 top(c,g,s,t){if(s.x==null)return;const P=g.P;if(s.st==='dive'){fxS(c,'faD',s.x,s.y,P,{ay:1});return;}const fl2=fst(t,1)%3===0;fxS(c,fl2&&fst(t,8)%2?'faG1':'faG0',s.x,s.y,P,{ay:.5,a:s.p});
  const n=s.l.n||0;for(let k=0;k<n;k++){const x=s.x+(k-(n-1)/2)*4*P,y=s.y+7*P+(fst(t+k*.2,3)%2?P:0);fxR(c,x,y,P,'k',2,3);fxR(c,x+(P*.0),y,P,'U',1,2);fxR(c,x+P,y,P,'s',1,2);}},
 ev(s,n,o,A,g){if(n!=='falc'||!s.l.p)return;s.st='dive';s.ft=0;s.x0=s.x==null?o.x:s.x;s.y0=s.y==null?o.y0:s.y;s.tx=o.x;s.ty=o.y-o.r;},
 hit(s,o,A,g){if(s.x!=null)A.add({k:'star',x:s.x,y:s.y,T:.4,col:'w'});}};
FXS.curr={tick(s,g,dt,A){const P=g.P;s.x=fxRX('curr',.88,14,g);s.y=fxRim(g)-7*P;s.ft=(s.ft||0)+dt;for(const k of['bl','ca','wu','lk'])if(s[k]>0)s[k]-=dt;if(s.bt==null||(s.bt-=dt)<=0){s.bl=.15;s.bt=2+Math.random()*3;}if(s.lt==null||(s.lt-=dt)<=0){s.lk=1.2;s.lt=5+Math.random()*5;}
  if(s.ca>0&&(s.wv=(s.wv||0)-dt)<=0){s.wv=.22;const x=s.x-7*P,y=s.y-13*P;A.add({k:'fn',x,y,T:.8,fa:.3,ly:2,d:(c,q,g)=>{const P=g.P,r=(3+q.t*30)*P;for(let k=-3;k<=3;k++){const a=Math.PI+k*.22;fxR(c,q.x+Math.cos(a)*r,q.y+Math.sin(a)*r,P,'w');}}});if(Math.random()<.5)fxBirdNote(A,x-4*P,y,'y');}},
 front(c,g,s,t){if(s.x==null)return;const P=g.P,fl=s.lk>0&&s.lk<.6;for(let j=0;j<8;j++){fxR(c,s.x-P,s.y+j*P,P,'k');fxR(c,s.x,s.y+j*P,P,j%3?'e':'E');fxR(c,s.x+P,s.y+j*P,P,'N');fxR(c,s.x+2*P,s.y+j*P,P,'k');}fxR(c,s.x-2*P,s.y-P,P,'k',6,1);fxR(c,s.x-P,s.y,P,'E',4,1);
  const call=s.ca>0&&fst(t,8)%2,tall=s.wu>0||s.ca>0?P:0;fxS(c,call?'cuC':'cuS',s.x,s.y-tall,P,{fl,a:s.p});if(s.bl>0&&!call)fxR(c,s.x+(fl?1.5:-1.5)*P-(fl?P:0),s.y-tall-12*P,P,'x');},
 ev(s,n,o,A,g){if(!s.l.p)return;if(n==='curr0')s.wu=.6;else if(n==='curr'){s.ca=s.l.x3?1.8:1.1;s.wv=0;}},
 hit(s,o,A,g){if(s.x!=null)A.add({k:'star',x:s.x,y:s.y-15*g.P,T:.45,col:'y'});}};
FXS.whip={tick(s,g,dt,A){const P=g.P;s.x=fxRX('whip',.7,18,g);s.y=fxRim(g);s.ft=(s.ft||0)+dt;if(s.up>0)s.up-=dt;if(s.cr>0)s.cr-=dt;if(s.pk==null||(s.pk-=dt)<=0)s.pk=3+Math.random()*4;if((s.l.t||0)>0)s.up=Math.max(s.up||0,.1);},
 back(c,g,s,t){},
 front(c,g,s,t){if(s.x==null)return;const P=g.P,up=s.up>0,sw=fst(t,2)%2?P:0;if(up){const cr=s.cr>0&&fst(t,10)%2;fxS(c,cr?'wpC':'wpU',s.x,s.y-9*P,P,{a:s.p});}else{const pe=s.pk<1.2;if(pe)fxS(c,'wpP',s.x-2*P,s.y-10*P+(s.pk<.3||s.pk>.9?2*P:0),P,{a:s.p});}fxS(c,'wpFern',s.x,s.y,P,{a:s.p});},
 ev(s,n,o,A,g){if(n!=='whip'||!s.l.p)return;s.up=(o.t||2)+.2;s.cr=.5;const P=g.P,y0=g.top+6*P,x0=s.x||g.R,x1=g.L-6*P;A.add({k:'fn',x:x0,y:y0,T:.35,fa:.4,ly:2,d:(c,q,g)=>{const P=g.P,n=Math.ceil(Math.abs(x0-x1)/P/2);for(let i=0;i<=n;i++){const u=i/n,x=x0+(x1-x0)*u,y=y0+Math.sin(u*Math.PI*3+q.t*30)*6*P*(1-u)+(i%2?P:0);fxR(c,x,y,P,'w',2,1);if(i%5===0)fxR(c,x,y+P,P,'s');}}});for(let k=0;k<6;k++)A.add({k:'star',x:x1+Math.random()*(x0-x1),y:y0+(Math.random()-.5)*8*P,T:.35,col:'w'});},
 hit(s,o,A,g){if(s.x!=null&&s.up>0)A.add({k:'star',x:s.x,y:s.y-20*g.P,T:.4,col:'g'});}};
FXS.bmin={pk(s){const gl=(s.l.g||[]).filter(q=>q.f&&!q.f.dead),fv=gl.filter(q=>q.fav&&(!s.tg||q.f!==s.tg.f)),o=gl.filter(q=>!s.tg||q.f!==s.tg.f),a=fv.length&&Math.random()<.7?fv:o;return a.length?a[Math.floor(Math.random()*a.length)]:null;},
 tick(s,g,dt,A){const P=g.P;s.ft=(s.ft||0)+dt;s.st=s.st||'sit';for(const k of['sg','ch','sb'])if(s[k]>0)s[k]-=dt;const lost=s.tg&&(s.tg.f.dead||!(s.l.g||[]).some(q=>q.f===s.tg.f));const perch=()=>s.tg?[s.tg.f.x,s.tg.f.y-s.tg.r*.9]:[fxRX('bmin',.3,10,g),fxRim(g)];
  if(s.st==='sit'){const[px,py]=perch();s.x=px;s.y=py;s.sd=(s.sd==null?2:s.sd)-dt;if(lost||s.sd<=0){s.x0=s.x;s.y0=s.y;s.tg=FXS.bmin.pk(s);s.st='fly';s.ft=0;const[qx,qy]=perch();s.T=Math.max(.3,Math.min(.8,Math.hypot(qx-s.x0,qy-s.y0)/300));}}
  else{const[px,py]=perch(),u=Math.min(1,s.ft/s.T),e=u*u*(3-2*u);s.dir=px>s.x0?1:-1;s.x=s.x0+(px-s.x0)*e;s.y=s.y0+(py-s.y0)*e-Math.sin(u*Math.PI)*16*P;if(u>=1){s.st='sit';s.sd=1.6+Math.random()*2.2;}}},
 front(c,g,s,t){if(s.x==null)return;const P=g.P,fly=s.st==='fly',fl=fly?s.dir>0:s.x<(g.L+g.R)/2;fxS(c,fly?(fst(t,14)%2?'bmF0':'bmF1'):s.sg>0&&fst(t,8)%2?'bmC':'bmS',s.x,s.y+P,P,{fl,a:s.p,ay:fly?.6:1});
  const fs=s.l.s||[];if(fs.length&&!fly&&(s.sb>0||fst(t,.4)%2===0)){const n=fs.length,w=(n*9+3)*P,bx=s.x+(fl?4:-4)*P-w/2,by=s.y-22*P;c.save();c.globalAlpha*=s.p;fxR(c,bx,by,P,'k',w/P,10);fxR(c,bx+P,by+P,P,'w',w/P-2,8);fxR(c,s.x,by+10*P,P,'k',2,2);fs.forEach((l,i)=>{const r=Math.min(3.5*P,2.4*P+l*.25*P);drawFruit(c,bx+(5+i*9)*P,by+5*P,r,l);});c.restore();}
  if(s.l.x3){const bx=(g.L+g.R)/2,by=g.top-14*P,sw=s.ch>0?(fst(t,8)%2?1:-1)*P:0;for(let j=0;j<6;j++)fxR(c,bx,by-j*P-8*P,P,'N');fxS(c,'bmBell',bx+sw,by,P,{a:s.p});}},
 ev(s,n,o,A,g){if(!s.l.p)return;const P=g.P;if(n==='bmin0'){s.sb=3;return;}if(n!=='bmin')return;s.sg=.8;s.ch=.6;s.sb=1.2;fxBirdNote(A,s.x+(s.dir>0?6:-6)*P,s.y-10*P,o.pl?'y':'w');if(o.pl){fxBirdNote(A,s.x,s.y-14*P,'y');A.add({k:'star',x:o.x,y:o.y-o.r,T:.5,col:'y'});}if(s.l.x3)A.add({k:'star',x:(g.L+g.R)/2,y:g.top-12*P,T:.45,col:'y'});},
 hit(s,o,A,g){if(s.x!=null)A.add({k:'star',x:s.x,y:s.y-11*g.P,T:.4,col:'y'});}};
function fxPosE(s,n,o,w){if(!s.l.p||o.w!==w)return;if(n==='pos'){s.cr=o;s.st='leap';s.ft=0;s.x0=s.x;s.y0=s.y;}else if(n==='posd'){s.st='back';s.ft=0;s.x0=s.x;s.y0=s.y;s.cr=null;}}
FXS.magpie={pick(s,gl){const o=gl.filter(q=>!s.tg||q.f!==s.tg.f);return o.length?o[Math.floor(Math.random()*o.length)]:gl[0]||null;},
 perch(s,g){if(s.tg)return[s.tg.f.x,s.tg.f.y-s.tg.r*.82];return[fxRX('magpie',.56,50,g),fxRim(g)];},
 tick(s,g,dt,A){const gl=(s.l.g||[]).filter(q=>q.f&&!q.f.dead&&q.f.gold);s.ft=(s.ft||0)+dt;s.st=s.st||'gone';for(const k of['pk','cw','vis'])if(s[k]>0)s[k]-=dt;
  if(!s.l.p){if(s.st!=='gone'&&s.st!=='out'){s.st='out';s.ft=0;s.x0=s.bx;s.y0=s.by;}}
  else if(s.st==='gone'){s.tg=FXS.magpie.pick(s,gl);s.st='fly';s.ft=0;s.x0=fxSE(g)+30;s.y0=fxRim(g)-160;s.T=1;}
  const lost=s.tg&&!gl.includes(s.tg)&&!gl.some(q=>q.f===s.tg.f);if(s.l.p&&!(s.vis>0)&&(s.st==='sit'||s.st==='fly')&&(lost||(!s.tg&&gl.length))){s.x0=s.bx;s.y0=s.by;s.tg=FXS.magpie.pick(s,gl.filter(q=>!s.tg||q.f!==s.tg.f));s.st='fly';s.ft=0;const[px,py]=FXS.magpie.perch(s,g);s.T=Math.max(.45,Math.min(1.1,Math.hypot(px-s.x0,py-s.y0)/260));}
  if(s.st==='sit'){const[px,py]=FXS.magpie.perch(s,g);s.bx=px;s.by=py;s.sd=(s.sd==null?3:s.sd)-dt;if(s.sd<=0&&gl.length>1&&!(s.vis>0)){s.x0=s.bx;s.y0=s.by;s.tg=FXS.magpie.pick(s,gl);s.st='fly';s.ft=0;const[qx,qy]=FXS.magpie.perch(s,g);s.T=Math.max(.45,Math.min(1.1,Math.hypot(qx-s.x0,qy-s.y0)/260));}}
  else if(s.st==='fly'){const[px,py]=FXS.magpie.perch(s,g),u=Math.min(1,s.ft/s.T),e=u<.5?2*u*u:1-2*(1-u)*(1-u);s.dir=px>s.x0?1:-1;s.bx=s.x0+(px-s.x0)*e;s.by=s.y0+(py-s.y0)*e-Math.sin(u*Math.PI)*Math.min(70,30+Math.abs(px-s.x0)*.3);if(u>=1){s.st='sit';s.sd=2.4+Math.random()*2.2;s.pk=.25;A.add({k:'star',x:px,y:py-2*g.P,T:.4,col:'y'});}}
  else if(s.st==='out'){const u=Math.min(1,s.ft/1.1);s.dir=-1;s.bx=s.x0-u*g.W*.8;s.by=s.y0-u*u*320;if(u>=1){s.st='gone';s.tg=null;}}},
 front(c,g,s,t){if(!s.st||s.st==='gone'||s.bx==null)return;const P=g.P,lk=s.l.lk||'';let fr='mp0',fl=0;const fly=s.st==='fly'||s.st==='out';if(fly){fr=fst(t,12)%2?'mpF0':'mpF1';fl=s.dir>0?1:0;}else{if(s.pk>0)fr='mpP';else if(s.cw>0)fr=fst(s.cw,10)%2?'mpP':'mp0';fl=s.tg&&s.tg.f.x<(g.L+g.R)/2?1:0;}
  if(lk==='flock'){const ox=s.bx+(fl?-1:1)*14*P,oy=s.by-8*P-(fst(t,3)%2?P:0);fxS(c,fst(t+.3,12)%2?'mpF0':'mpF1',ox,oy,P,{fl});}
  fxS(c,fr,s.bx,s.by,P,{fl});const C=(col,row,k)=>fxR(c,s.bx+((fl?15-col:col)-8)*P,s.by-(11-row)*P,P,k),hy=fly?1:0;
  if(lk==='crown'){C(4,-1+hy,'k');C(5,-1+hy,'y');C(6,-1+hy,'y');C(7,-1+hy,'k');C(4,-2+hy,'y');C(6,-2+hy,'y');C(5,-1+hy,'r');}
  else if(lk==='mask'&&!fly){for(const col of[3,4,5,6])C(col,4,'r');C(7,5,'r');C(7,6,'R');C(0,3,'y');C(0,2,'Y');}},
 ev(s,n,o,A,g){if(n!=='mag'||!s.l.p||!o.f)return;if(s.bx==null||s.st==='gone'){s.bx=fxSE(g)+30;s.by=fxRim(g)-160;}s.x0=s.bx;s.y0=s.by;s.tg={f:o.f,r:o.r};s.st='fly';s.ft=0;s.vis=1.4;const px=o.x,py=o.y-o.r*.82;s.T=Math.max(.35,Math.min(.8,Math.hypot(px-s.x0,py-s.y0)/320));
  A.add({k:'fn',x:o.x,y:o.y,T:.6,dl:1.05,fa:.5,d:(c,q,g)=>{const f=o.f,u=(q.t-1.05)/.6,P=g.P;for(let k=0;k<6;k++){const a=k*1.047+u*2,r2=(o.r||20)*(.6+u*.7);fxStar(c,f.x+Math.cos(a)*r2,f.y+Math.sin(a)*r2,P,u<.5?2:1,'y');}}});},
 hit(s,o,A,g){if(s.st!=='sit')return;s.pk=.3;s.cw=.5;const P=g.P;A.add({k:'star',x:s.bx,y:s.by+2*P,T:.45,col:'y'});A.add({k:'spr',sp:'nt',x:s.bx,y:s.by-9*P,vy:-40,vx:(Math.random()-.5)*30,T:.9,fa:.5,sw:4,sf:6});}};
/* ---------- bosses (v1.78): every boss arrives in the sky above the jar while its banner is up, changes the jar's air for that jar, performs its rule where you can see it,
   transforms at phase 2 and reacts when beaten. Scenes are FXS entries named B_<rule>, live state from the engine: {p: the rule is on this jar, ph: phase, done: jar cleared, ...}.
   bossT(s) keeps the shared clocks: s.age since it arrived, s.p2t since phase 2, s.dnt since beaten (null until then). ---------- */
/* boss monster helpers (v1.87): fxMD puts a disc of cells into a map (col may be a function of the cell, returning null to skip it), fxFade keeps the cells a Bayer dissolve at u (0 to 1) would show */
function fxMD(m,cx,cy,r,col){const ri=Math.ceil(r),bx=Math.round(cx),by=Math.round(cy);for(let j=-ri;j<=ri;j++)for(let i=-ri;i<=ri;i++)if(i*i+j*j<=r*r+.3){const ai=bx+i,aj=by+j,v=typeof col==='function'?col(i,j,ai,aj):col;if(v)m.set(ai+','+aj,v);}}
function fxFade(m,u){if(u>=1)return m;const o=new Map();if(u<=0)return o;for(const[k,v]of m){const[i,j]=k.split(',').map(Number);if(FBY[((i+64)&3)*4+((j+64)&3)]/16<u*1.15-.1)o.set(k,v);}return o;}
/* Boss arenas (v1.88, the user's ask: like stumbling on a boss in Elden Ring, every boss brings a place of its own). Drawn behind the jar by fx.arena (the engine calls it after drawBg, before drawJar) and over the glass at the start of fx.back (a tint, the weather falling into the jar). They fade in as the boss arrives, thicken in phase 2 and clear when it is beaten.
   ARENA[scene id] = {sky:[top, horizon] colours, gr: ground colour below the horizon, sc: scenery kind on the horizon (SCN), sk:[far, near] scenery colours, o: scenery options, cl: clouds {n, v px/s (sign = direction), c:[body, underside], y:[top, bottom] share of the sky, s: size}, wx: weather kind (fxWx), wn: amount, wc: weather colours, dk: darkness over the scene 0 to 1, jar:[tint, alpha] over the glass, st: stars, fl: lightning, vg: vignette, sun:[colour, x share, y share, radius]} */
const ARENA={
 B_tax:{sky:['#4f566e','#9e9aae'],gr:'#5d5f73',sc:'city',sk:['#7b7d94','#4b4d63'],o:{win:['#ffd43b','#fff2a8']},cl:{n:6,v:-18,c:['#6d7287','#565a6e'],y:[.05,.35],s:1.2},wx:'rain',wn:.6,dk:.12,jar:['#5d6075',.08],vg:.3},
 B_storm:{sky:['#161a2c','#353e58'],gr:'#1c2134',sc:'hills',sk:['#2a3149','#181c2c'],cl:{n:18,v:-300,c:['#4a5372','#232840'],y:[-.05,.85],s:1.9},wx:'rain',wn:2.2,dk:.38,jar:['#1b2240',.22],fl:1,vg:.7},
 B_ice:{sky:['#26344f','#7f9cc0'],gr:'#cfe0f2',sc:'mounts',sk:['#5d6f8f','#3e4c68'],o:{snow:1},cl:{n:6,v:-42,c:['#4a5a78','#33405a'],y:[.02,.32],s:1.4},wx:'snow',wn:1.4,dk:.1,jar:['#bfe3ff',.14]},
 B_thief:{sky:['#141832','#352f5e'],gr:'#1a1a2e',sc:'city',sk:['#2a2a4e','#15152a'],o:{win:['#ffd43b'],chim:1},st:1,cl:{n:3,v:-14,c:['#2a2a4a','#1e1e38'],y:[.1,.4],s:1},dk:.22,jar:['#2a2350',.1],vg:.5},
 B_melon:{sky:['#ff9e6b','#ffe4bf'],gr:'#e9b47c',sc:'castle',sk:['#e8a87a','#b97a4c'],o:{flag:'#e63946'},cl:{n:5,v:-16,c:['#ffd0a8','#f0a87a'],y:[.05,.4],s:1.3},wx:'petals',wn:.8,wc:['#ff4d8d','#ff8fab','#ffd43b'],sun:['#fff2a8',.78,.55,9],jar:['#ffd8a8',.06]},
 B_clock:{sky:['#2f2b52','#7d6494'],gr:'#2f2b48',sc:'gears',sk:['#4d4673','#332e52'],wx:'dust',wn:.7,wc:['#ffd43b','#fff2a8'],st:1,dk:.12,jar:['#4d4673',.08]},
 B_fog:{sky:['#5f6b73','#a7b2b6'],gr:'#59636a',sc:'trees',sk:['#6f7a80','#4c555b'],o:{k:'dead'},wx:'fog',wn:1,dk:.14,jar:['#c9d2d4',.16]},
 B_hour:{sky:['#f0a24c','#fde2ae'],gr:'#e6b267',sc:'dunes',sk:['#e2a45a','#c3863d'],sun:['#fff6c8',.2,.3,10],jar:['#f5d29a',.1],stay:1},
 B_wilt:{sky:['#e8742e','#ffe9b3'],gr:'#d9a066',sc:'mesa',sk:['#d08a58','#a55f36'],wx:'haze',wn:1,wc:['#fff6d0','#ffe0a0'],jar:['#f5c27a',.12]}, /* v1.109: the Drought Sun's parched wasteland: mesas, cacti, bleached bones, heat haze, no cloud in the sky */
 B_lock:{sky:['#33363f','#5a5d68'],gr:'#2e3038',sc:'hall',sk:['#4a4d58','#2c2e36'],o:{bars:1},wx:'dust',wn:.5,wc:['#8f8a99','#c9c3d4'],dk:.2,jar:['#4a4d58',.12],vg:.5},
 B_gamble:{sky:['#22093a','#55185a'],gr:'#1c0a2a',sc:'city',sk:['#3a1450','#1e0a2e'],o:{win:['#ff4d8d','#35c2b4','#ffd43b','#4cc9f0'],neon:1},st:1,wx:'coins',wn:.7,dk:.12,jar:['#55185a',.08],vg:.4},
 B_twins:{sky:['#2b0a1e','#b8475a'],gr:'#2a0f1d',sc:'trees',sk:['#5a1d35','#36102a'],o:{k:'cherry'},cl:{n:6,v:-24,c:['#4a1a32','#2e0d1f'],y:[.05,.4],s:1.3},wx:'petals',wn:.9,wc:['#ff8fab','#e63946','#a3202c'],sun:['#ff8f8f',.8,.34,13],dk:.14,jar:['#5a1d35',.07],vg:.4},
 B_miser:{sky:['#170c1e','#5a2a1c'],gr:'#1a1012',sc:'mounts',sk:['#3a2030','#1e1018'],st:1,cl:{n:5,v:-22,c:['#3a1e2a','#24121c'],y:[.02,.35],s:1.3},wx:'sparks',wn:.7,wc:['#fb8500','#ffd43b'],dk:.2,jar:['#4a3828',.12],vg:.6},
 B_stone:{sky:['#4a2a3a','#d9895a'],gr:'#6a4630',sc:'mounts',sk:['#8a5a4a','#5a3a34'],wx:'pebbles',wn:.6,wc:['#8f8a99','#5f5a6b'],cl:{n:4,v:-14,c:['#a8665a','#7a4a48'],y:[.05,.3],s:1.1},jar:['#8a6a4a',.1]},
 B_mirror:{sky:['#1a0d26','#3a1d4a'],gr:'#2a1438',wx:'sparkle',wn:.5,wc:['#ffffff','#c9b3ff','#ff8fab'],dk:.08,jar:['#c9b3ff',.08],vg:.5}, /* v1.110: the funhouse; its hall of mirrors is drawn by the scene's bg */
 B_glut:{sky:['#2a1636','#b0543a'],gr:'#1a2410',sc:'leaf',sk:['#3a6a2a','#1e3a16'],sun:['#ff8a3c',.2,.5,7],cl:{n:3,v:-10,c:['#7a3a4a','#5a2a3e'],y:[.05,.3],s:1.1},wx:'leaves',wn:.5,dk:.1,jar:['#4a6a2a',.06],vg:.5},
 B_sticky:{sky:['#6e3410','#d98538'],gr:'#5a2a0c',sc:'trees',sk:['#a85a26','#6a3010'],o:{k:'maple'},cl:{n:4,v:-18,c:['#e8a060','#c07838'],y:[.05,.35],s:1.2},wx:'drip',wn:.8,wc:['#e09600','#fb8500'],dk:.08,jar:['#e09600',.1]},
 B_swarm:{sky:['#45553a','#8a9a68'],gr:'#3a4a2c',sc:'swamp',sk:['#55663f','#2e3a22'],wx:'gnats',wn:1.4,dk:.14,jar:['#6a7a4a',.1],vg:.4},
 B_rot:{sky:['#262f1c','#556536'],gr:'#1c2414',sc:'swamp',sk:['#36422a','#1c2412'],o:{mush:1},cl:{n:6,v:-22,c:['#3e4a2c','#2a3420'],y:[.05,.5],s:1.3},wx:'spores',wn:1.3,wc:['#b6e36a','#b388eb','#7bc950'],dk:.24,jar:['#4a5a2a',.04],vg:.6},
 B_tide:{sky:['#0c1a36','#2a4a78'],gr:'#0c1a36',sc:'waves',sk:['#24467a','#163260'],st:1,cl:{n:7,v:-120,c:['#1c2c4c','#0e1a30'],y:[0,.5],s:1.4},wx:'rain',wn:.9,dk:.22,jar:['#1f4a7a',0],fl:1,vg:.5},
 B_dark:{sky:['#04050a','#0e1020'],gr:'#04050a',dk:.35,wx:'moths',wn:.5,vg:.9},
 B_collect:{sky:['#342a40','#665670'],gr:'#2a2034',sc:'hall',sk:['#4e4060','#2e2440'],o:{col:1,frame:1},wx:'dust',wn:.6,wc:['#ffd43b','#fff2a8'],dk:.1,jar:['#6a5a76',.06],vg:.5},
 B_slick:{sky:['#1a1226','#9a3e2a'],gr:'#0c0a12',sc:'city',sk:['#2a1a2c','#120c18'],o:{win:['#ff9b54','#ffd43b'],chim:1,flare:1},cl:{n:9,v:-70,c:['#3a2836','#22182a'],y:[0,.35],s:1.4},wx:'rain',wc:['#6a5a88','#b0a0d0'],wn:1.3,dk:.12,jar:['#2a1e38',.1],vg:.5}, /* v1.106: a refinery harbour at a smoggy dusk, gas flares, oily rain */
 B_lid:{sky:['#24222f','#625c72'],gr:'#1e1c28',sc:'mounts',sk:['#433f52','#2a2836'],cl:{n:6,v:-30,c:['#3a3648','#262432'],y:[0,.45],s:1.3},wx:'dust',wn:.7,wc:['#8f8a99','#b8a88a'],dk:.16,jar:['#5a5668',.08],vg:.5},
 B_audit:{sky:['#8d98a6','#cfd6dd'],gr:'#7d8896',sc:'city',sk:['#a3adb9','#6a7584'],o:{win:['#e3f3ff','#a8cfe8'],tall:1},cl:{n:4,v:-20,c:['#dde3e9','#b9c3cd'],y:[.05,.35],s:1.2},wx:'paper',wn:.6,jar:['#c0c8d0',.06]},
 B_vise:{sky:['#3a1a3a','#e0743a'],gr:'#6a3020',sc:'mesa',sk:['#9a4a2a','#6a2e1a'],cl:{n:3,v:-10,c:['#c0604a','#9a4a3a'],y:[.05,.3],s:1.2},wx:'dust',wn:.8,wc:['#e0a070','#c07848'],sun:['#ffd08a',.5,.62,12],dk:.08,jar:['#c07848',.08],vg:.35}, /* v1.121: a canyon at dusk */
 B_vamp:{sky:['#22060f','#561226'],gr:'#1a040a',sc:'swamp',sk:['#3e0c1a','#22060e'],st:1,sun:['#e8505a',.66,.4,13],cl:{n:5,v:-40,c:['#3a0c18','#22060e'],y:[0,.4],s:1.3},wx:'drip',wn:.6,wc:['#a3202c','#e63946'],dk:.28,jar:['#5a1428',.15],vg:.65},
 B_reaper:{sky:['#0e0a18','#291c3a'],gr:'#0c0814',sc:'grave',sk:['#2c2040','#120c1e'],st:1,cl:{n:6,v:-50,c:['#22182e','#120c1c'],y:[0,.45],s:1.4},wx:'ash',wn:1,wc:['#5f5a6b','#8f8a99'],dk:.36,jar:['#2a1c3a',.2],vg:.85},
 B_prune:{sky:['#2c2a4a','#7a6a8a'],gr:'#2f4428',sc:'hedge',sk:['#3a5a34','#24401e'],cl:{n:5,v:-24,c:['#5a5070','#463e5a'],y:[.05,.35],s:1.3},wx:'leaves',wn:.9,wc:['#7bc950','#38862a','#b6e36a'],dk:.14,jar:['#7aa060',.06],vg:.4}, /* v1.121: the garden at dusk */
 B_queen:{sky:['#2e1838','#e0946a'],gr:'#22301a',sc:'trees',sk:['#4a5a2a','#2a361a'],o:{k:'cherry'},st:1,cl:{n:4,v:-14,c:['#c87a6a','#8a4a52'],y:[.05,.35],s:1.3},wx:'petals',wn:.9,wc:['#ff9ec4','#fff4f8','#e8508a'],sun:['#ffd6a5',.5,.55,10],dk:.06,jar:['#7aa04a',.06],vg:.45}};
const FXAR_PRI=['B_queen','B_reaper','B_melon'];
function fxArPick(S){for(const id of FXAR_PRI)if(S[id]&&S[id].p>0)return id;for(const id in ARENA)if(S[id]&&S[id].p>0)return id;return null;}
function fxArU(s){return Math.min(1,s.age/1.6)*(s.dnt!=null?Math.max(0,1-s.dnt/2.6):1)*s.p;}
function fxHx(a,b,u){const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),A=p(a),B=p(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*u).toString(16).padStart(2,'0')).join('');}
/* scenery: far and near silhouettes along the horizon, one column of cells at a time, with details */
const fxTw=(x,p,a)=>a*(1-Math.abs(((x/p)%1)*2-1));
const SCN={
 hills:{f:i=>7+Math.round(4*Math.sin(i*.06)+2*Math.sin(i*.17)),n:i=>3+Math.round(2.5*Math.sin(i*.1+2)+1.5*Math.sin(i*.29))},
 mounts:{f:i=>5+Math.round(fxTw(i+3,23,13)+fxTw(i,9,3)),n:i=>2+Math.round(fxTw(i+11,17,8)+fxTw(i,5,1.5))},
 dunes:{f:i=>5+Math.round(3*Math.sin(i*.045)+2*Math.sin(i*.12)),n:i=>2+Math.round(2.4*Math.sin(i*.08+1)+1)},
 waves:{f:i=>4,n:i=>1},
 city:{f:i=>{const b=Math.floor(i/5);return 7+Math.floor(fhs(b,7)*11);},n:i=>{const b=Math.floor((i+2)/4);return 3+Math.floor(fhs(b,9)*8);}},
 hall:{f:i=>15,n:i=>1},
 castle:{f:i=>5+Math.round(2*Math.sin(i*.08)),n:i=>2+Math.round(1.5*Math.sin(i*.2))},
 trees:{f:i=>4+Math.round(1.5*Math.sin(i*.09)),n:i=>1+(fhs(i,5)>.6?1:0)},
 swamp:{f:i=>3+Math.round(1.5*Math.sin(i*.07)),n:i=>1},
 grave:{f:i=>4+Math.round(1.5*Math.sin(i*.08)),n:i=>1},
 hedge:{f:i=>{const b=Math.floor(i/7);return 6+Math.floor(fhs(b,3)*5);},n:i=>2},
 gears:{f:i=>2,n:i=>1},
 mesa:{f:i=>{const b=Math.floor(i/26),u=i%26,w0=3+Math.floor(fhs(b,7)*6),w1=23-Math.floor(fhs(b,8)*6),h=fhs(b,4)>.3?7+Math.floor(fhs(b,6)*8):0;return 2+Math.round(Math.sin(i*.13)+.6*Math.sin(i*.31))+(u>=w0&&u<w1?h-(u===w0||u===w1-1?2:u===w0+1||u===w1-2?1:0):0);},n:i=>2+Math.round(1.1*Math.sin(i*.19)+.7*Math.sin(i*.07+1))}, /* v1.109: flat-topped buttes (The Wilt) */
 leaf:{f:i=>{const b=Math.floor(i/20),u=(i%20)/19,h=11+Math.floor(fhs(b,5)*8),c=.25+fhs(b,8)*.5,w=.18,d=Math.abs(u-c)<w&&fhs(b,7)>.35?h*.5*Math.sqrt(1-((u-c)/w)**2):0;return Math.max(1,Math.round(h*Math.pow(Math.sin(Math.PI*u),.6)-d));},n:i=>2+Math.round(1.2*Math.sin(i*.21))+(i%5===0?2:0)}}; /* leaf (v1.100, The Glutton): giant leaves with bites out of them */
const FXSC={};
function fxScnC(c,g,a,t,id){const Q=fxBP(g),hz=fq(fxRim(g)+6,Q),key=id+'|'+g.W+'|'+g.H+'|'+Q+'|'+hz;let cv=FXSC[key];if(!cv){cv=document.createElement('canvas');cv.width=Math.ceil(g.W);cv.height=hz;const x=cv.getContext('2d');fxScn(x,g,a,0,1);FXSC[key]=cv;}c.drawImage(cv,0,0);{const w=cv.width,m=Math.min(w,Math.ceil(g.W*.3)),h=cv.height;c.save();c.scale(-1,1);c.drawImage(cv,0,0,m,h,0,0,m,h);c.restore();c.save();c.translate(2*w,0);c.scale(-1,1);c.drawImage(cv,w-m,0,m,h,w-m,0,m,h);c.restore();}fxScn(c,g,a,t,2);} /* v1.101.1: the cached strip mirrored at each side, so the boss zoom shows it carrying on past the jar */
function fxScn(c,g,a,t,md=3){const Q=fxBP(g),hz=fq(fxRim(g)+6,Q),N=Math.ceil(g.W/Q)+2,S=SCN[a.sc],o=a.o||{},[cf,cn]=a.sk||['#888888','#555555'],ST=md&1,AN=md&2,col0=(i,h,cc)=>{if(h>0){c.fillStyle=cc;c.fillRect(i*Q,hz-h*Q,Q,h*Q);}},cel0=(i,j,cc)=>{c.fillStyle=cc;c.fillRect(i*Q,hz-(j+1)*Q,Q,Q);},col=(i,h,cc)=>{if(ST)col0(i,h,cc);},cel=(i,j,cc)=>{if(ST)cel0(i,j,cc);},cela=(i,j,cc)=>{if(AN)cel0(i,j,cc);};if(!S)return;
 const hs=a.sc==='hall'||a.sc==='gears'||a.sc==='waves'?1:(a.hs||1.5),fh=[],nh=[];for(let i=0;i<N;i++){fh[i]=Math.round(S.f(i)*hs);nh[i]=Math.round(S.n(i)*(hs>1?1.3:1));}
 /* far layer extras */
 if(a.sc==='castle'){const c0=Math.round(N*.55),tw=[c0,c0+9,c0+18,c0+27];for(let i=c0;i<=c0+27;i++)fh[i]=Math.max(fh[i],12+((i-c0)%2===0?1:0));for(const x of tw)for(let d=-1;d<=1;d++)fh[x+d]=Math.max(fh[x+d],x===c0+9||x===c0+18?20:17);}
 if(a.sc==='gears'){fh.fill(3);}
 if(o.chim)for(let i=3;i<N;i+=11)fh[i]+=5;
 if(o.tall)for(let i=0;i<N;i++)fh[i]=Math.round(fh[i]*1.5);
 for(let i=0;i<N;i++)col(i,fh[i],cf);
 /* far details */
 if(a.sc==='castle'){const c0=Math.round(N*.55);for(const x of[c0+9,c0+18]){for(let j=21;j<25;j++)cel(x,j,'#2a1a3a');const wv=fst(t,4)%2;cela(x+1,24,o.flag||'#e63946');cela(x+2,24-wv,o.flag||'#e63946');cela(x+1,23,o.flag||'#e63946');}for(let i=c0+2;i<c0+26;i+=4)cel(i,8,'#ffd43b');}
 if(o.win){const W=o.win;for(let i=0;i<N;i++)for(let j=2;j<fh[i]-1;j+=2){if(i%2===0||fhs(i*3,j)<.55)continue;const on=o.neon?fst(t+fhs(i,j)*3,2)%2:fhs(Math.floor(t*.1)+i,j)>.25;if(on)cela(i,j,W[Math.floor(fhs(i,j+1)*W.length)]);}}
 if(o.chim){for(let i=3;i<N;i+=11){for(let k=0;k<4;k++){const u=((t*.25+k*.25+i*.07)%1),sx=i+Math.round(u*4),sy=fh[i]+1+Math.round(u*8),r=1+Math.floor(u*2);c.globalAlpha*=1;for(let dj=-r+1;dj<r;dj++)for(let di=-r+1;di<r;di++)if(FBY[((di+8)&3)*4+((dj+8)&3)]/16<.7-u*.6)cela(sx+di,sy+dj,o.fac?'#5f5a6b':'#4a4560');}}}
 if(o.flare)for(let i=8;i<N;i+=22){const h=fh[i]+7;for(let j=fh[i];j<h;j++)cel(i,j,cf);cel(i-1,h-1,cf);cel(i+1,h-1,cf);const f=fst(t+i*.3,9)%3;for(let j=0;j<3+f;j++){cela(i,h+j,j<1?'#ffd43b':j<2+f%2?'#fb8500':'#e63946');if(j===1)cela(i+(f===1?1:-1),h+j,'#fb8500');}} /* gas flares on tall stacks (The Slick) */
 if(a.sc==='mounts'&&o.snow)for(let i=0;i<N;i++){const h=fh[i];if(h>10){cel(i,h-1,'#ffffff');if(h>13)cel(i,h-2,'#e3f3ff');}}
 if(a.sc==='mounts'&&o.shard)for(let k=0;k<6;k++){const sx=Math.round((k*.17+.05)*N),sy=fh[sx]+4+Math.round(Math.sin(t*1.2+k)*2+k%3*3);for(let d=0;d<3;d++){cela(sx,sy+d,d===1?'#c9b3ff':'#e3f3ff');}cela(sx-1,sy+1,'#74499c');cela(sx+1,sy+1,'#74499c');}
 if(a.sc==='hall'){for(let i=2;i<N;i+=10){for(let j=0;j<14;j++){cel(i,j,fxHx(cf,'#ffffff',.18));cel(i+1,j,fxHx(cf,'#ffffff',.1));}}if(o.bars)for(let i=6;i<N;i+=10)for(let j=5;j<11;j++){cel(i-1,j,'#15161c');cel(i+1,j,'#15161c');if(j===5||j===10)cel(i,j,'#15161c');}
  if(o.shelf)for(const j of[4,9])for(let i=0;i<N;i++){cel(i,j,'#5a4632');if(i%5===1){cel(i,j+1,'#e3f3ff');cel(i,j+2,'#e3f3ff');cel(i,j+3,'#a9713a');}}if(o.ban)for(let i=7;i<N;i+=10)for(let j=8;j<13;j++){cel(i,j,o.ban);if(j===8&&fst(t,3)%2)cela(i,j-1,o.ban);}if(o.frame)for(let i=6;i<N;i+=10){for(let j=6;j<11;j++){cel(i-1,j,'#e09600');cel(i+2,j,'#e09600');}for(let d=-1;d<=2;d++){cel(i+d,6,'#e09600');cel(i+d,10,'#e09600');}cel(i,8,'#ff4d8d');cel(i+1,8,'#ffd43b');}}
 if(a.sc==='gears'){const G=[[.2,9,1],[.38,6,-1.5],[.75,11,.8],[.9,5,-2]];for(const[fx,r,sp]of G){const cx=Math.round(fx*N),cy=r-2,an=t*sp*.5;for(let j=-r-2;j<=r+2;j++)for(let i=-r-2;i<=r+2;i++){const d=Math.hypot(i,j),aa=Math.atan2(j,i)-an,tooth=Math.cos(aa*8)>.3;if((d<=r||(d<=r+2&&tooth))&&d>r*.35)cela(cx+i,cy+j,d>r?cf:fxHx(cf,'#ffffff',.08));}}}
 if(a.sc==='trees'){const k=o.k||'pine';for(let x=2;x<N;x+=6+Math.floor(fhs(x,4)*4)){const h=6+Math.floor(fhs(x,6)*8),base=fh[x];if(k==='dead'){for(let j=0;j<h;j++)cel(x,base+j,cf);for(let b=0;b<3;b++){const by=base+3+b*2,sd=b%2?1:-1;for(let d=1;d<=2+b%2;d++)cel(x+sd*d,by+d,cf);}}else{for(let j=0;j<h-3;j++)cel(x,base+j,fxHx(cf,'#000000',.25));const r=k==='pine'?0:2+Math.floor(fhs(x,8)*2);if(k==='pine')for(let j=0;j<h;j++){const w=Math.max(0,Math.round((h-j)*.35));for(let d=-w;d<=w;d++)cel(x+d,base+2+j,cf);}else{for(let j=-r;j<=r;j++)for(let i=-r-1;i<=r+1;i++)if(i*i/((r+1)*(r+1))+j*j/(r*r)<=1)cel(x+i,base+h-r+j,k==='maple'&&fhs(x+i,j)>.7?fxHx(cf,'#fb8500',.4):cf);if(k==='cherry')for(const[i,j]of[[-1,0],[1,-1],[0,1]])cel(x+i,base+h-r+j,'#e63946');}}}}
 if(a.sc==='mesa'){for(let i=0;i<N;i++)for(let j=4;j<fh[i]-1;j+=3)if(fhs(i>>2,j)>.25)cel(i,j,fxHx(cf,'#ffffff',.16));for(let i=0;i<N;i++)if(fh[i]>6&&fh[i]>=fh[i-1]&&fh[i]>=fh[i+1])cel(i,fh[i]-1,fxHx(cf,'#ffffff',.3));}
 if(a.sc==='leaf'){for(let i=10;i<N;i+=20){for(let j=0;j<fh[i]-2;j++)cel(i,j,fxHx(cf,'#ffffff',.14));for(let j=3;j<fh[i]-4;j+=3)for(let d=1;d<=3;d++){if(fh[i-d]>j+d+1)cel(i-d,j+d,fxHx(cf,'#ffffff',.08));if(fh[i+d]>j+d+1)cel(i+d,j+d,fxHx(cf,'#ffffff',.08));}}}
 if(a.sc==='hedge'){for(let i=0;i<N;i++)if(i%7===3&&fh[i]>8){cel(i,fh[i],cf);cel(i,fh[i]+1,cf);cel(i-1,fh[i]+1,cf);cel(i+1,fh[i]+1,cf);cel(i,fh[i]+2,cf);}}
 if(a.sc==='waves'){for(let i=0;i<N;i++){if(((i+Math.floor(t*4))%9)===0)cela(i,fh[i]-1,'#4cc9f0');if(((i*3+Math.floor(t*2))%13)===0)cela(i,fh[i]-2,'#a8cfe8');}}
 if(a.sc==='swamp'&&o.mush){for(const[fx,h,r]of[[.12,9,4],[.3,6,3],[.68,11,5],[.88,7,3]]){const cx=Math.round(fx*N);for(let j=0;j<h;j++){cel(cx,fh[cx]+j,fxHx(cf,'#ffffff',.12));cel(cx+1,fh[cx]+j,cf);}for(let j=0;j<=r;j++){const w=Math.round(Math.sqrt(r*r+r-j*j));for(let i=-w;i<=w;i++)cel(cx+i,fh[cx]+h+j,(i+j)%4===0&&j>0?'#b6e36a':'#4a3a5a');}}}
 if(a.sc==='grave'){for(let x=3;x<N;x+=9){const base=fh[x];for(let j=0;j<8;j++)cel(x,base+j,cf);for(let b=0;b<3;b++){const sd=b%2?1:-1;for(let d=1;d<=2;d++)cel(x+sd*d,base+4+b*2+d,cf);}}}
 /* near layer */
 for(let i=0;i<N;i++)col(i,nh[i],cn);
 if(a.sc==='swamp'||a.sc==='trees'){for(let i=1;i<N;i+=3){if(fhs(i,2)<.4)continue;const h=2+Math.floor(fhs(i,3)*4);for(let j=0;j<h;j++)cel(i,nh[i]+j,cn);if(a.sc==='swamp'){cel(i,nh[i]+h,'#6e4420');cel(i,nh[i]+h+1,'#6e4420');}}}
 if(a.sc==='grave'){for(let x=1;x<N;x+=7){const tomb=fhs(x,4)>.5,base=nh[x];if(tomb){for(let j=0;j<3;j++)for(let d=0;d<2;d++)cel(x+d,base+j,cn);cel(x,base+3,cn);}else{for(let j=0;j<4;j++)cel(x,base+j,cn);cel(x-1,base+2,cn);cel(x+1,base+2,cn);}}}
 if(a.sc==='mesa'){for(let x=4;x<N;x+=13+Math.floor(fhs(x,5)*9)){const b=nh[x],h=5+Math.floor(fhs(x,6)*4),sd=fhs(x,9)>.5?1:-1;for(let j=0;j<h;j++){cel(x,b+j,'#4f7a3a');cel(x+1,b+j,'#38602a');}for(let d=0;d<3;d++){cel(x-1-d*0,b+2+d,d<2?'#4f7a3a':'#4f7a3a');}cel(x-1,b+2,'#4f7a3a');cel(x-2,b+2,'#4f7a3a');cel(x-2,b+3,'#4f7a3a');cel(x-2,b+4,'#4f7a3a');cel(x+2,b+3,'#38602a');cel(x+3,b+3,'#38602a');cel(x+3,b+4,'#38602a');cel(x+3,b+5,'#38602a');if(sd>0)cel(x+3,b+6,'#38602a');}for(let x=9;x<N;x+=31){const b=nh[x];for(const[di,dj]of[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[1,2]])cel(x+di,b+dj,'#f3e6c8');cel(x,b+1,'#5a4632');cel(x+2,b+1,'#5a4632');cel(x-1,b+2,'#f3e6c8');cel(x+3,b+2,'#f3e6c8');}}
 if(a.sc==='waves'){for(let i=0;i<N;i++)if(((i+Math.floor(t*6))%5)===0)cela(i,nh[i],'#4cc9f0');}}
/* clouds: puffs of cells drifting one way, wrapping round */
const FXCC={};
function fxCloI(k,w,h,Q,c0,c1){const key=k+'|'+w+'|'+h+'|'+Q+'|'+c0+c1;if(FXCC[key])return FXCC[key];const cv=document.createElement('canvas');cv.width=(2*w+1)*Q;cv.height=(2*h+1)*Q;const x=cv.getContext('2d');for(let j=-h;j<=h;j++)for(let i=-w;i<=w;i++){const e=(i*i)/(w*w)+(j*j)/(h*h)+(Math.abs(i)>w*.4?.2*Math.sin(i*.9+k):0);if(e>1)continue;if(e>.8&&FBY[((i+40)&3)*4+((j+40)&3)]/16>.5)continue;x.fillStyle=j>h*.3?c1:c0;x.fillRect((i+w)*Q,(j+h)*Q,Q,Q);}return FXCC[key]=cv;}
function fxClo(c,g,a,t,p2){const cl=a.cl;if(!cl)return;const Q=fxBP(g),hz=fxRim(g),n=Math.round(cl.n*(p2?1.4:1)),v=cl.v*(p2?1.4:1),xm=g.W*.3+130,span=g.W+2*xm;for(let k=0;k<n;k++){const sc=(cl.s||1)*(.7+fhs(k,3)*.7),w=Math.round(12*sc),h=Math.round(5*sc),x=(((fhs(k,1)*span+t*v*(.6+fhs(k,2)*.8))%span)+span)%span-xm,y=hz*(cl.y[0]+fhs(k,4)*(cl.y[1]-cl.y[0]));c.drawImage(fxCloI(k,w,h,Q,cl.c[0],cl.c[1]),fq(x,Q)-w*Q,fq(y,Q)-h*Q);}}
/* weather, drawn procedurally from the time so it costs nothing to keep; clip = only inside the jar */
function fxWx(c,g,a,t,p2,clip){const k=a.wx;if(!k)return;const W=g.W,H=g.H,P=g.P,n=Math.round(36*(a.wn||1)*(p2?1.5:1)*(clip?1:2.08)),C=a.wc||['#a8cfe8','#e3f3ff'],y0=clip?fxRim(g):-H*.3,y1=clip?g.bot:H,x0=clip?g.L:-W*.3,x1=clip?g.R:W*1.3,sw=x1-x0,sh=y1-y0;if(sw<=0||sh<=0)return;
 const R=(x,y,cc,w=1,h=1)=>{c.fillStyle=cc;c.fillRect(fq(x,P),fq(y,P),w*P,h*P);},pos=(i,vx,vy)=>{const sp=.7+fhs(i,3)*.6;return[x0+((((fhs(i,1)*sw+vx*t*sp)%sw)+sw)%sw),y0+((((fhs(i,2)*sh+vy*t*sp)%sh)+sh)%sh)];};
 for(let i=0;i<n;i++){
  if(k==='rain'){const[x,y]=pos(i,-90,520);R(x,y,C[0]);R(x-P*.3,y+P,C[0]);R(x-P*.6,y+2*P,C[1]);}
  else if(k==='snow'){const wind=p2?-120:-25,[x,y]=pos(i,wind,50);R(x+Math.sin(t*2+i)*4,y,i%3?'#ffffff':'#e3f3ff',i%4?1:2,i%4?1:2);}
  else if(k==='spores'){const[x,y]=pos(i,10,-30);R(x+Math.sin(t+i)*6,y,C[i%C.length],i%5?1:2,i%5?1:2);}
  else if(k==='embers'){const[x,y]=pos(i,15,-60);if(fst(t+i*.13,8)%3)R(x+Math.sin(t*2+i)*4,y,i%2?'#fb8500':'#ffd43b');}
  else if(k==='leaves'){const[x,y]=pos(i,-40,45),f=fst(t+i,6)%2;R(x+Math.sin(t*1.5+i)*10,y,C[i%C.length],f?2:1,f?1:2);}
  else if(k==='ash'){const[x,y]=pos(i,-15,28);R(x+Math.sin(t+i)*5,y,C[i%C.length]);}
  else if(k==='haze'){if(i%2)continue;const[x,y]=pos(i,4,-20),w=3+i%3;c.globalAlpha*=.4;for(let q=0;q<w;q++)R(x+q*P,y+(fst(t*2+i*.37+q*.5,5)%2)*P,C[i%C.length]);c.globalAlpha/=.4;} /* v1.109: heat shimmer rising (The Wilt) */
  else if(k==='sand'){const[x,y]=pos(i,-420,20);R(x,y,C[i%C.length],3,1);}
  else if(k==='coins'){const[x,y]=pos(i,0,60),f=fst(t*2+i,6)%3;R(x,y,'#e09600',f===1?1:2,2);if(f!==1)R(x,y,'#ffd43b');}
  else if(k==='petals'){const[x,y]=pos(i,-30,40),f=fst(t+i,5)%2;R(x+Math.sin(t*1.7+i)*12,y,C[i%C.length],f?2:1,1);}
  else if(k==='dust'){const[x,y]=pos(i,8,-6);if(fst(t*.7+i*.31,3)%3)R(x+Math.sin(t*.8+i)*8,y+Math.cos(t*.6+i)*6,C[i%C.length]);}
  else if(k==='drip'){const[x,y]=pos(i,0,140);R(x,y,C[i%C.length]);R(x,y+P,C[i%C.length]);R(x-P,y+P*2,C[0],3,1);}
  else if(k==='gnats'){const cx=x0+fhs(i%6,1)*sw,cy=y0+fhs(i%6,2)*sh*.5;R(cx+Math.sin(t*7+i*2.1)*18+Math.sin(t*1.3+i)*20,cy+Math.cos(t*6+i*1.7)*12,'#2a1a3a');}
  else if(k==='paper'){const[x,y]=pos(i,-30,35);if(i%3)continue;const f=fst(t+i,4)%2;R(x+Math.sin(t+i)*14,y,'#ffffff',f?3:2,f?2:3);R(x+Math.sin(t+i)*14,y,'#c9c3d4');}
  else if(k==='sparks'){const[x,y]=pos(i,40,-160);if(fst(t*3+i*.3,10)%4===0)continue;R(x,y,i%2?'#ffd43b':'#fb8500');R(x-P,y+P,'#e63946');}
  else if(k==='pebbles'){if(i%2)continue;const[x,y]=pos(i,0,110);R(x,y,C[i%C.length],2,2);}
  else if(k==='sparkle'){const[x,y]=pos(i,0,0),f=fst(t*1.5+i*.37,6)%6;if(f<3){R(x,y,C[i%C.length]);if(f===1){R(x-P,y,C[i%C.length]);R(x+P,y,C[i%C.length]);R(x,y-P,C[i%C.length]);R(x,y+P,C[i%C.length]);}}}
  else if(k==='steam'){if(i%2)continue;const[x,y]=pos(i,6,-28),r=2+(i%3);c.globalAlpha*=.6;for(let j=-r;j<=r;j++)for(let q=-r;q<=r;q++)if(q*q+j*j<=r*r&&FBY[((q+8)&3)*4+((j+8)&3)]<8)R(x+q*P+Math.sin(t+i)*6,y+j*P,'#ffffff');c.globalAlpha/=.6;}
  else if(k==='moths'){if(i>8)break;const cx=g.W*.5,cy=fxRim(g)-80*g.K,a2=t*(1+i*.2)+i;R(cx+Math.cos(a2)*(20+i*6),cy+Math.sin(a2*1.3)*(12+i*3),'#c9c3d4',fst(t*8+i,8)%2?2:1,1);}
  else if(k==='fog'){if(i>8)break;/* v1.138 (the user: only the clouds on the left moved): nine banks spaced evenly round a loop wider than the screen, all drifting at one speed, so both sides always carry fog; thicker, two-tone */const L2=sw+360,fw=120+(i%3)*30,fy=y0+sh*(.18+(i%5)*.15),fx=x0-180+((((i/9)*L2+t*18)%L2)+L2)%L2;for(let yy=-4;yy<=4;yy++)for(let xx=0;xx<fw;xx+=P){const e=Math.abs(yy)/4.5+Math.abs(xx-fw/2)/(fw/2)*.7,dz=FBY[((Math.round((fx+xx)/P))&3)*4+((yy+8)&3)]/16;if(dz>.95-e)continue;R(fx+xx,fy+yy*P+Math.round(Math.sin((fx+xx)*.02+t*.8)*1)*P,dz<.5-e?'#f4f6f6':'#d6dcdd');}}}}
/* the arena behind the jar */
function fxArena(c,g,A,id,s,t){const a=ARENA[id],u=a&&a.stay&&s.dnt!=null?Math.min(1,s.age/1.6)*s.p:fxArU(s); /* stay (v1.102): the place stays when the boss is beaten (the Hourglass's dunes) */if(!a||u<=0)return;const p2=s.p2t!=null,hz=fq(fxRim(g)+6,fxBP(g));c.save();c.globalAlpha=Math.ceil(u*3)/3;
 const N=9;for(let k=0;k<N;k++){c.fillStyle=fxHx(a.sky[0],a.sky[1],k/(N-1));const y=k?Math.floor(hz*k/N):-400;c.fillRect(-g.W,y,3*g.W,Math.ceil(hz/N)+1+(k?0:400));}c.fillStyle=a.gr||a.sky[1];c.fillRect(-g.W,hz,3*g.W,g.H-hz+20); /* v1.101.1: sky and ground run a jar width past each side, for the boss zoom */
 if(a.st){const Q=g.P;for(let i=0;i<50;i++){const x=fhs(i,11)*g.W*1.5-g.W*.25,y=fhs(i,12)*hz*.75;if(fst(t*.8+fhs(i,13)*5,3)%3===0)continue;c.fillStyle=i%7?'#e3f3ff':'#fff2a8';c.fillRect(fq(x,Q),fq(y,Q),Q,Q);}}
 if(a.sun){const[sc,sx,sy,r]=a.sun,Q=fxBP(g),cx=fq(g.W*sx,Q),cy=fq(hz*sy,Q);for(let j=-r-2;j<=r+2;j++)for(let i=-r-2;i<=r+2;i++){const d=i*i+j*j;if(d<=r*r){c.fillStyle=sc;c.fillRect(cx+i*Q,cy+j*Q,Q,Q);}else if(d<=(r+2)*(r+2)&&FBY[((i+40)&3)*4+((j+40)&3)]<6){c.fillStyle=sc;c.globalAlpha*=.5;c.fillRect(cx+i*Q,cy+j*Q,Q,Q);c.globalAlpha/=.5;}}}
 fxClo(c,g,a,t,p2);fxScnC(c,g,a,t,id);
 fxWx(c,g,a,t,p2,0);
 const dk=(a.dk||0)+(p2?.08:0);if(dk>0){c.globalAlpha=Math.ceil(u*3)/3*dk;c.fillStyle='#0a0c18';c.fillRect(-g.W,-400,3*g.W,g.H+420);}
 if(a.vg){const lx=g.sw?g.sw(0,0)[0]:0,rx=g.sw?g.sw(g.W,0)[0]:g.W;c.fillStyle='#05060c';for(let k=0;k<4;k++){c.globalAlpha=u*a.vg*.12;const w=(4-k)*10*g.K;c.fillRect(lx-g.W,-400,w+g.W,g.H+420);c.fillRect(rx-w,-400,w+g.W,g.H+420);c.fillRect(-g.W,-400,3*g.W,w*.6+400);}} /* the vignette sits on the screen's edges, wherever the boss zoom puts them */
 if(a.fl){const L=A.lt||(A.lt={n:2,f:0,x:0});L.n-=1/60;if(L.n<=0&&!RMO){L.n=2+Math.random()*(p2?2:4);L.f=.22;L.x=g.W*(.1+Math.random()*.8);L.sd=Math.random()*99;}if(L.f>0){L.f-=1/60;const Q=fxBP(g);c.globalAlpha=u*(L.f>.12?.45:.2);c.fillStyle='#e3f3ff';c.fillRect(-g.W,-400,3*g.W,hz+400);c.globalAlpha=u;let x=L.x;for(let y=0;y<hz-10*g.K;y+=Q){x+=(fhs(Math.round(y/Q),L.sd)-.5)*3*Q;c.fillStyle='#ffffff';c.fillRect(fq(x,Q),fq(y,Q),Q,Q);c.fillStyle='#ffd43b';c.fillRect(fq(x,Q)+Q,fq(y,Q),Q,Q);}}}
 c.restore();}
/* over the glass, behind the fruit: the arena's tint and its weather falling into the jar */
function fxArJar(c,g,A,id,s,t){const a=ARENA[id],u=fxArU(s);if(!a||u<=0)return;const p2=s.p2t!=null;c.save();if(a.jar){c.globalAlpha=Math.ceil(u*3)/3*(a.jar[1]+(p2?.04:0));c.fillStyle=a.jar[0];c.fillRect(g.L,fxRim(g),g.R-g.L,g.bot-fxRim(g));}c.globalAlpha=u*.55;c.beginPath();c.rect(g.L,fxRim(g),g.R-g.L,g.bot-fxRim(g));c.clip();if(a.wx&&a.wx!=='fog'&&a.wx!=='moths'&&a.wx!=='gnats')fxWx(c,g,a,t,p2,1);if(a.wx==='fog')fxWx(c,g,a,t,p2,1);if(A.lt&&A.lt.f>0&&ARENA[id].fl){c.globalAlpha=u*(A.lt.f>.12?.25:.1);c.fillStyle='#e3f3ff';c.fillRect(g.L,fxRim(g),g.R-g.L,g.bot-fxRim(g));}c.restore();}
function bossT(s,dt){const l=s.l,jn=FXC?FXC.jn||0:0;if(l.p&&(!s.seen||s.jn!==jn)){s.seen=1;s.jn=jn;s.age=0;s.p2t=null;s.dnt=null;s.lt=null;}if(!l.p&&s.p<=0)s.seen=0;s.age=(s.age||0)+dt;if(l.ph>1&&s.p2t==null)s.p2t=0;else if(s.p2t!=null)s.p2t+=dt;if(l.done&&s.dnt==null)s.dnt=0;else if(s.dnt!=null)s.dnt+=dt;}
Object.assign(FXD,{
txS:`
....kkkkk....
....kVxxk....
....kVxxk....
....kVxxk....
....krrrk....
..kkkkkkkkk..
...kfffffk...
..kfwkfffk...
.kfffffffk...
..kNNNfffk...
...kkfffk....
...kwrkDDk...
..kDwrDDDDk..
..kDDrDDDDk..
..kDkDkDDDk..
..kDkfkDDDDk.
..kDDDDDDDDk.
...kDDkDDkk..
...kDDkDDk...
...kkk.kkk...`,
txW1:`
....kkkkk....
....kVxxk....
....kVxxk....
....kVxxk....
....krrrk....
..kkkkkkkkk..
...kfffffk...
..kfwkfffk...
.kfffffffk...
..kNNNfffk...
...kkfffk....
...kwrkDDk...
..kDwrDDDDk..
.kkDDrDDDDk..
kfkDDDDDDDk..
.kkDDDDDDDDk.
..kDDDDDDDDk.
..kDDk.kDDk..
.kDDk...kDDk.
.kkk.....kkk.`,
txW2:`
.............
....kkkkk....
....kVxxk....
....kVxxk....
....kVxxk....
....krrrk....
..kkkkkkkkk..
...kfffffk...
..kfwkfffk...
.kfffffffk...
..kNNNfffk...
...kkfffk....
...kwrkDDk...
..kDwrDDDDk..
..kDDrDDDDk..
..kDDkDkDDk..
..kDDkfkDDDk.
..kDDDDDDDDk.
....kDDDk....
....kkkk.....`,
txW3:`
....kkkkk....
....kVxxk....
....kVxxk....
....kVxxk....
....krrrk....
..kkkkkkkkk..
...kfffffk...
..kfwkfffk...
.kfffffffk...
..kNNNfffk...
...kkfffk....
...kwrkDDk...
..kDwrDDDDk..
..kDDrDDDDk..
..kDDDDDkDkk.
..kDDDDDkfkk.
..kDDDDDDDDk.
..kDDk.kDDk..
.kDDk...kDDk.
.kkk.....kkk.`,
txC:`
....kkkkk....
....kVxxk....
....kVxxk....
....kVxxk....
....krrrk....
..kkkkkkkkk..
...kfffffk...
..kfwkfffk...
.kfffffffk...
..kNNNfffk...
...kkfffk....
...kwrkDDk...
..kDwrDDDDk..
.kkDDrDDDDk..
kfkDDDDDDDk..
.kkDDDDDDDDk.
..kDDDDDDDDk.
...kDDkDDkk..
...kDDkDDk...
...kkk.kkk...`,
txD:`
....kkkkk....
....kVxxk....
....kVxxk....
....kVxxk....
....krrrk....
..kkkkkkkkk..
...kfffffk...
..kfykfffk...
.kfffffffk...
..kNNNfffk...
...kkfffk....
...kwrkDDk...
..kDwrDDDDk..
..kDDrDDDDk..
..kDkDkDDDk..
..kDkfkDDDDk.
..kDDDDDDDDk.
...kDDkDDkk..
...kDDkDDk...
...kkk.kkk...`,
thS:`
....kkkk....
...kVxxxk...
..kVxxxxxk..
..kkkkkkkkk.
...kffffffk.
..kkkkkkkkkk
..kfffkwkkk.
..kfffffffk.
...kfNNfffk.
....kkffkk..
...kwkwkwk..
..kkkkkkkkk.
..kwwwwwkfk.
..kkkkkkkfk.
...kwwwwkk..
...kVxxxk...
...kxkkxk...
...kxk.kxk..
..kkk..kkk..`,
thW1:`
....kkkk....
...kVxxxk...
..kVxxxxxk..
..kkkkkkkkk.
...kffffffk.
..kkkkkkkkkk
..kfffkwkkk.
..kfffffffk.
...kfNNfffk.
....kkffkk..
...kwkwkwkk.
..kkkkkkkkfk
..kwwwwwwkk.
..kkkkkkkk..
...kwwwwk...
...kVxxxk...
..kxk.kxxk..
.kxk...kxk..
.kk....kkk..`,
thW2:`
............
....kkkk....
...kVxxxk...
..kVxxxxxk..
..kkkkkkkkk.
...kffffffk.
..kkkkkkkkkk
..kfffkwkkk.
..kfffffffk.
...kfNNfffk.
....kkffkk..
...kwkwkwkk.
..kkkkkkkkfk
..kwwwwwwkk.
..kkkkkkkk..
...kwwwwk...
...kxxxkxk..
...kxxk.kk..
...kkk......`,
thC:`
............
............
............
....kkkk....
...kVxxxk...
..kVxxxxxk..
..kkkkkkkkk.
...kffffffk.
..kkkkkkkkkk
..kfffkwkkk.
..kfffffffk.
...kfNNfffk.
..kkkkkkkkk.
.kfkwkwkwkfk
.kkkkkkkkkk.
..kVxxxxxk..
.kxxk..kxxk.
.kxk....kxk.
.kkk....kkk.`,
thJ:`
.......kk...
......kfk...
......kfk...
....kkkfkk..
...kVxxxk...
..kVxxxxxk..
..kkkkkkkkk.
...kffffffk.
..kkkkkkkkkk
..kfffkwkkk.
..kfffffffk.
...kfNNfffk.
....kkffkk..
...kwkwkwk..
..kkkkkkkk..
..kwwwwwwk..
..kkkkkkkk..
...kVxxxk...
...kxk.kxk..
...kxk.kxk..
...kkk.kkk..`,
crown:`
.k....k....k.
kyk..kyk..kyk
kyyk.kyk.kyyk
kyyykyyykyyyk
kyryybyybyryk
kyyyyyyyyyyyk
kYYYYYYYYYYYk
.kkkkkkkkkkk.`});
function fxSack(c,x,y,P,z,on,open){x=fq(x,P);y=fq(y,P);const r=z;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){if(i*i+j*j>r*r+r*.6)continue;const e=(i+1)**2+j*j>r*r+r*.6||(i-1)**2+j*j>r*r+r*.6||i*i+(j+1)**2>r*r+r*.6||i*i+(j-1)**2>r*r+r*.6;fxR(c,x+i*P,y+j*P,P,e?'k':(i+j>r*.6?'N':i+j<-r*.6?'E':'e'));}if(open){fxR(c,x-3*P,y-(r+1)*P,P,'k',7,1);fxR(c,x-3*P,y-r*P,P,'k');fxR(c,x+3*P,y-r*P,P,'k');fxR(c,x-2*P,y-r*P,P,'x',5,1);fxR(c,x-2*P,y-(r+1)*P,P,'E',5,1);}else{fxR(c,x-P,y-(r+1)*P,P,'k',3,1);fxR(c,x-2*P,y-(r+2)*P,P,'k',1,1);fxR(c,x+2*P,y-(r+2)*P,P,'k',1,1);}if(on){fxR(c,x,y-P,P,'y');fxR(c,x,y+P,P,'y');fxR(c,x-P,y,P,'y',3,1);}}
/* a storm cloud: overlapping blobs, dark underneath, with a face; m = mood 0 grumpy, 1 shouting, 2 furious */
function fxCloud(c,x,y,P,w,m,t,tint){const bl=[[0,0,w*.32],[-w*.3,w*.06,w*.22],[w*.3,w*.05,w*.24],[-w*.12,-w*.14,w*.24],[w*.15,-w*.12,w*.2]],R=bl.map(b=>b.map(v=>v/P));const cx=Math.round(x/P),cy=Math.round(y/P),ins=(i,j)=>R.some(([a,b,r])=>(i-a)**2+(j-b)**2<=r*r);const W2=Math.ceil(w/P*.62),H2=Math.ceil(w/P*.42);
 for(let j=-H2;j<=H2;j++)for(let i=-W2;i<=W2;i++){if(!ins(i,j))continue;const e=!ins(i+1,j)||!ins(i-1,j)||!ins(i,j+1)||!ins(i,j-1);const sh=j>H2*.25?(tint?'U':'D'):j<-H2*.4?(tint?'s':'d'):(tint?'u':'D');fxR(c,(cx+i)*P,(cy+j)*P,P,e?'k':(j<-H2*.5&&FBY[((i+40)&3)*4+((j+40)&3)]<5?'s':sh));}
 if(m<0)return;const ey=cy-1,bl2=fst(t,1)%4===0&&m===0;for(const d of[-1,1]){const ex=cx+d*4;fxR(c,(ex-1)*P,(ey-3)*P+(m?P*(d>0?-1:-1):0),P,'k',3,1);if(m)fxR(c,(ex+(d>0?-1:1))*P,(ey-2)*P,P,'k');if(bl2)fxR(c,(ex-1)*P,ey*P,P,'k',3,1);else{fxR(c,(ex-1)*P,(ey-1)*P,P,m>1?'r':'w',3,3);fxR(c,(ex-d*0)*P,ey*P,P,'k');}}
 if(m)fxR(c,(cx-2)*P,(cy+3)*P,P,'k',5,m>1?3:2);else fxR(c,(cx-2)*P,(cy+3)*P,P,'k',5,1);}
Object.assign(FXS,{
 /* The Taxman: walks in at the left end of the rim, nearest your coin counter, and writes in his ledger, sack on his back. Each tax he turns to the wall and holds the sack open,
    a coin shoots up the edge of the jar from your counter and drops in, and he pats it. Phase 2: his monocle flashes dollar signs and he stamps the ledger.
    Beaten: he drops the ledger, papers fly, and he runs off the way he came */
 B_tax:{home(g){return fq(fxRX('B_tax',.15,88,g),fxBP(g));},
  /* the ATO (v1.96, the user's ask: the Taxman stays, and behind him a big animated tax office with ATO on it, lightning round it and a greedy evil grin that laughs and licks its lips every time it takes a coin): a brutalist concrete tower rises behind the jar. A lit sign board reads ATO, two window eyes glow under slanted concrete brows and watch the Taxman and your coins, the lobby is a wide grin of glass-door teeth. Lightning keeps striking its spire and the sky round it, lighting it up. Each tax, the coin hops from the Taxman's sack into its mouth: it gulps, cackles (jaw chattering, eyes squeezed, HA HA) and licks its lips. Phase 2: red eyes with dollar signs, red windows, more lightning. Beaten: its lights go out, the eyes shut, the grin turns to a frown, the sign sparks and dies and it sinks behind the jar */
  atoX(g){return fq(g.L+(g.R-g.L)*.74,fxBP(g));},
  apal(p2,fl){const o={A:'#7d8494',a:'#5d6372',H:'#a3aab8',L:'#c4cad4',W:'#2b3550',w:'#ffd43b',y:'#c9a227',r:'#ff5b5b',E:p2?'#ff4d4d':'#ffd43b',e:p2?'#a3202c':'#e09600',T:'#fff2d8',t:'#c9c3d4',M:'#3a0f1e',R:'#6d1424',p:'#ff8fab',m:'#d94f78',B:'#1b1f2e',G:'#ffc94a',g:'#c98a1e',Y:'#ffe066',O:'#a96f16',D:'#3b3f4c',k:'#2a1a3a'};if(fl>0)for(const q in o)if(q!=='k')o[q]=fxHx(o[q],'#ffffff',fl);return o;},
  ALF:{A:['.#####.','##...##','##...##','#######','##...##','##...##','##...##'],T:['#######','#######','..###..','..###..','..###..','..###..','..###..'],O:['.#####.','##...##','##...##','##...##','##...##','##...##','.#####.']},
  bg(c,g,s,t){const F=FXS.B_tax,Q=fxBP(g),x0=F.atoX(g),rim=fq(fxRim(g),Q),dead=s.dnt!=null,dn=dead?s.dnt:0,p2=s.p2t!=null,rs=s.ars||0;if(rs<.02)return;
   const dy=2+Math.round(Math.pow(1-rs,2)*38)+(dead&&dn>1.3?Math.round((dn-1.3)*18):0),fl=s.lfl>0?Math.ceil(s.lfl/.2*3)/3*.5:0,pl=F.apal(p2&&!dead,fl),m=new Map(),set=(i,j,r)=>m.set(Math.round(i)+','+(-Math.round(j-dy)),r);
   const eat=s.eat==null?9:s.eat,lau=eat<1.05&&!dead,lick=eat>=1.05&&eat<1.8&&!dead,gulp=eat<.18,jit=lau&&!RMO?(fst(t,12)%2):0,on=(i,j)=>!dead||fhs(i,j)>Math.min(1,dn*1.4);
   /* the spire, the crown, the tower */
   const spx=11;for(let j=37;j<=50;j++){set(spx,j,'D');if(j<46){set(spx-1,j,j%3?'a':'D');set(spx+1,j,j%3?'a':'D');}if(j%3===0){set(spx-2,j,'D');set(spx+2,j,'D');}}set(spx,51,(!dead&&fst(t,2)%2)?'r':'R');set(spx-1,51,'D');set(spx+1,51,'D');
   /* the flagpole on the crown, a gold ball on top */for(let j=37;j<=51;j++)set(-6,j,'t');set(-6,52,'G');
   for(let j=31;j<=36;j++)for(let i=-12;i<=12;i++)set(i,j,j===36?'L':Math.abs(i)===12?'a':(j===33&&i%2===0)?'D':i<-6?'H':'A');
   for(let j=-3;j<=30;j++)for(let i=-23;i<=23;i++){const ai=Math.abs(i);set(i,j,j>=29?(j===30?'L':'a'):ai===23?'a':i<-17?'H':(i%6===0&&j>18)?'a':'A');}
   /* windows down the sides and over the sign, lit at random, red in phase 2, going dark when beaten */
   for(let j=21;j<=28;j+=3)for(const i0 of[-22,-19,18,21]){const lit=on(i0,j)&&fhs(i0+3,j+Math.floor(t*.4))>.45;for(let a=0;a<2;a++)for(let b=0;b<2;b++)set(i0+a,j+b,lit?(p2&&fhs(i0,j)>.6?'r':(b?'y':'w')):'W');}
   for(let j=2;j<=17;j+=3)for(const i0 of[-22,-19,18,21]){const lit=on(i0,j)&&fhs(i0+7,j+Math.floor(t*.3))>.5;for(let a=0;a<2;a++)for(let b=0;b<2;b++)set(i0+a,j+b,lit?(p2&&fhs(j,i0)>.6?'r':(b?'y':'w')):'W');}
   /* the sign board: ATO in lit letters */
   const sOn=!dead||(dn<.9&&fst(t,14)%3);for(let j=21;j<=31;j++)for(let i=-16;i<=16;i++)set(i,j,Math.abs(i)===16||j===21||j===31?((i+j)%4===0?'g':'G'):'B');
   ['A','T','O'].forEach((ch,n)=>{const gl=F.ALF[ch],ox=-12+n*9;for(let r=0;r<7;r++)for(let q=0;q<7;q++)if(gl[r][q]==='#'){const x=ox+q,y=29-r;set(x,y,sOn?'Y':'D');const sx=x+1,sy=y-1;if(sOn&&!(gl[r+1]&&gl[r+1][q+1]==='#')&&!(gl[r][q+1]==='#')&&sy>=22)set(sx,sy,'O');}});
   /* the brows and the eyes: slanted windows that watch the Taxman's coins, squeeze shut when it laughs, show dollar signs in phase 2 */
   const lk=s.alk||[-1,0],shut=dead&&dn>.35;for(const sd of[-1,1]){for(let k=0;k<=13;k++){const x=sd*(3+k),y=18+Math.round(k*.18);set(x,y,'D');set(x,y+1,'a');if(k>1)set(x,y+2,'L');}
    const cx=sd*9,cy=14;for(let i=-6;i<=6;i++){const u=-sd*i,tj=3-Math.round((u+6)*.3);for(let j=-3;j<=tj;j++){const e=Math.abs(i)===6||j===-3||j===tj;let r=e?'k':j>=tj-1?'e':'E';if((lau||shut)&&!e){if(j>=(shut?-2:-1))r='A';if(j===(shut?-2:-1))r='D';}set(cx+i,cy+j,r);}}
    if(!(lau||shut)){const px=cx+lk[0]*2,py=cy-1+lk[1];if(p2&&!dead)['.#.','##.','.#.','.##','.#.'].forEach((row,r)=>{for(let q=0;q<3;q++)if(row[q]==='#')set(px-1+q,py+2-r,'k');});else{for(let j=-1;j<=1;j++)set(px,py+j,'k');set(px+1,py,'k');}set(cx-sd*3,cy-1,'T');}}
   /* the grin: glass-door teeth, a dark maw; the jaw chatters as it laughs, the tongue licks the top lip; a frown when beaten */
   const fr=dead&&dn>.25,jaw=gulp?-1:lau?(jit?3:1):0;for(let i=-13;i<=13;i++){const q=i*i,top=fr?8-Math.round(q/45):8+Math.round(q/80),bot=(fr?5-Math.round(q/45):4+Math.round(q/45))-Math.round(jaw*(1-q/180));if(top<bot){set(i,top,'k');continue;}
    for(let j=bot;j<=top;j++){let r='M';if(j===top||j===bot)r='k';else if(j===top-1&&!gulp)r=(i+40)%3===0?'t':'T';else if(j===bot+1&&!gulp&&top-bot>3)r=(i+41)%3===0?'t':'T';else if(j<top-1&&j>bot+1&&Math.abs(i)<6)r='R';set(i,j,r);}set(i,top+1,'a');}
   if(lick){const u=(eat-1.05)/.75,v=u<.5?u*2:2-u*2,tx=-11+v*22;for(let a=-3;a<=3;a++)for(let b=-1;b<=3;b++)if(a*a/9+(b-1)*(b-1)/4<=1.05)set(tx+a,8+Math.round(tx*tx/80)+b,(b===1||b===2)&&a===0?'m':'p');}
   const o=new Map();for(const[k,v]of m){if(+k.split(',')[1]>2)continue;o.set(k,pl[v]||v);}c.save();c.globalAlpha=s.p;fxBlobI(c,x0,rim,Q,fxFade(o,Math.min(1,s.age/1.2)),s.acv=s.acv||{});
   FXS.B_tax.flag(c,g,s,t,x0-5*Q,rim-(51-dy)*Q,fl);
   /* eye glow */
   if(!dead&&!lau&&s.age>1.2){c.globalAlpha=s.p*(p2?.38:.26);for(const sd of[-1,1])for(let a=0;a<6.28;a+=.35)fxR(c,x0+Math.round(sd*9+Math.cos(a)*8)*Q,rim-Math.round(14-dy+Math.sin(a)*4.5)*Q,Q,pl.E);}
   /* lightning: a jagged bolt from the clouds to the spire or the sky beside the tower, with a fork */
   if(s.bolt&&s.bolt.t>0&&(fst(s.bolt.t,30)%3)){c.globalAlpha=s.p;for(const pts of s.bolt.p){for(let n=0;n<pts.length-1;n++){const[a,b]=pts[n],[e,f]=pts[n+1],L2=Math.max(1,Math.round(Math.max(Math.abs(e-a),Math.abs(f-b))/Q));for(let k=0;k<=L2;k++){const x=a+(e-a)*k/L2,y=b+(f-b)*k/L2;fxR(c,x-Q,y,Q,'b',4,1);}}for(let n=0;n<pts.length-1;n++){const[a,b]=pts[n],[e,f]=pts[n+1],L2=Math.max(1,Math.round(Math.max(Math.abs(e-a),Math.abs(f-b))/Q));for(let k=0;k<=L2;k++)fxR(c,a+(e-a)*k/L2,b+(f-b)*k/L2,Q,'w',2,1);}}}
   c.restore();},
  /* the Australian flag flying off the roof (the user's ask): on the charm grid, hoist at the pole on the left, streaming right, so the Union Jack sits top left as it should; Union Jack in the canton, the Commonwealth Star under it, the Southern Cross on the fly; it ripples in steps, folds shaded */
  flag(c,g,s,t,px,py,fl){const P=g.P,W2=18,H2=9,cl={B:'#1f2a8a',b:'#16206a',W:'#ffffff',w:'#c9cfe0',R:'#e4002b',r:'#a3001f',k:'#2a1a3a'};if(fl>0)for(const q in cl)if(q!=='k')cl[q]=fxHx(cl[q],'#ffffff',fl);
   const UJ=['RWBWRWBWR','WRWWRWWRW','RRRRRRRRR','WRWWRWWRW','RWBWRWBWR'],st=new Set(),star=(u,v)=>{for(const[a,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])st.add((u+a)+','+(v+b));};star(4,7);st.add('3,8');st.add('5,8');star(13,1);star(10,4);star(15,4);star(13,7);st.add('14,5');
   const ph=RMO?0:fst(t,8)*.8,x0=fq(px,P),y0=fq(py,P);c.save();c.globalAlpha*=Math.min(1,(s.ars||0)*1.2);
   for(let u=0;u<W2;u++){const a=u/W2,off=Math.round(Math.sin(ph-u*.55)*a*1.6),dk=Math.cos(ph-u*.55)<-.35&&u>1,x=x0+u*P,y=y0+off*P;fxR(c,x,y-P,P,'k',1,H2+2);if(u===W2-1)fxR(c,x+P,y,P,'k',1,H2);
    for(let v=0;v<H2;v++){let col='B';if(u<9&&v<5)col=UJ[v][u];if(st.has(u+','+v))col='W';const hx=dk?{B:'b',W:'w',R:'r'}[col]:col;c.fillStyle=cl[hx];c.fillRect(x,y+v*P,P,P);}}
   c.restore();},
  /* the ATO's clocks: rising in, the lightning, the laugh after each coin, its eyes */
  atick(s,g,dt,A){const F=FXS.B_tax,Q=fxBP(g),x0=F.atoX(g),rim=fxRim(g),dead=s.dnt!=null,p2=s.p2t!=null;s.ars=fxA(s.ars||0,1,dt/1.5);if(s.eat!=null)s.eat+=dt;if(s.lfl>0)s.lfl-=dt;if(s.bolt)s.bolt.t-=dt;
   if(s.blt==null)s.blt=1.8;s.blt-=dt;if(s.blt<=0&&!RMO&&s.ars>.9&&!(dead&&s.dnt>1)){s.blt=(p2?1.1:2.4)+Math.random()*(p2?1.2:2.2);const sp=Math.random()<.55,tx=sp?x0+11*Q:Math.max(g.L+10,Math.min(g.R-10,x0+(Math.random()<.5?-1:1)*(25+Math.random()*10)*Q)),ty=sp?rim-49*Q:rim-(12+Math.random()*16)*Q,pts=[];let x=tx+(Math.random()-.5)*60;for(let k=0;k<=7;k++){const v=k/7;pts.push([fq(x+(tx-x)*v+(k&&k<7?(Math.random()-.5)*40:0),Q),fq(ty*v-10*(1-v),Q)]);}const fk=[pts[3]];let fx=pts[3][0],fy=pts[3][1];for(let k=0;k<3;k++){fx+=(Math.random()<.5?-1:1)*(10+Math.random()*16);fy+=14+Math.random()*12;fk.push([fq(fx,Q),fq(fy,Q)]);}s.bolt={t:.22,p:[pts,fk]};s.lfl=.2;if(sp)A.burst(x0+11*Q,rim-49*Q,['w','b','y'],8,{v:120,T:.35});}
   if(dead&&!s.asp&&s.dnt>.5){s.asp=1;A.burst(x0,rim-24*Q,['y','w','o'],16,{v:180,vy:-80,g:500,T:.7});}
   const h=s.coinA&&s.coinA>0?[-1,-1]:(s.l.p?[-1,0]:[0,0]);if(s.coinA>0)s.coinA-=dt;s.alk=s.eat!=null&&s.eat<1.8?[0,0]:h;},
  /* the coin hops from the sack into its mouth: it gulps, laughs and licks its lips */
  feed(s,g,A){const F=FXS.B_tax,Q=fxBP(g),[mx,my]=F.mouth(s,g),tx=F.atoX(g),ty=fxRim(g)-4*Q;s.coinA=.6;A.add({k:'fn',x:mx,y:my,T:.55,dl:.1,fa:1,d:(c,q,g2)=>{const u=Math.max(0,(q.t-.1)/.45),e=u*u*(3-2*u),x=mx+(tx-mx)*e,y=my+(ty-my)*e-Math.sin(e*Math.PI)*70*g2.K;fxCoin(c,x,y,fxBP(g2),1,0,2);},end:()=>{s.eat=0;A.burst(tx,ty,['y','Y','w'],10,{v:120,vy:-60,T:.4});for(let k=0;k<3;k++)A.add({k:'fn',x:tx+(k-1)*13*Q,y:ty-4*Q-(k===1?6*Q:0),vy:-34,T:1,dl:.18+k*.22,fa:.5,ph:k,d:(c,q,g3)=>{const w=Math.sin(q.t*14+q.ph)*.18;c.save();c.translate(q.x,q.y);c.rotate(w);for(const[ox,oy]of[[-2,0],[2,0],[0,-2],[0,2]])T(c,'HA',ox,oy,26,'#2a1a3a','center',FD);T(c,'HA',0,0,26,'#ff4d4d','center',FD);c.restore();}});}});},
  tick(s,g,dt,A){bossT(s,dt);const P=fxBP(g),home=FXS.B_tax.home(g);if(s.age<.05||s.x==null){s.x=-50;s.bag=3;s.drop=0;s.cl=0;}
   if(s.dnt!=null){s.x-=dt*190;if(!s.drop){s.drop=1;for(let k=0;k<7;k++)A.add({k:'fn',x:s.x+6*P,y:fxRim(g)-12*P,vx:30+Math.random()*90,vy:-90-Math.random()*60,g:150,dr:.5,T:2.6,fa:.6,sw:12,sf:2.5+Math.random(),ph:k,d:(c,q,g)=>{const P=g.P;fxR(c,q.x,q.y,P,'k',5,1);fxR(c,q.x,q.y+P,P,'w',5,3);fxR(c,q.x,q.y+4*P,P,'k',5,1);fxR(c,q.x+P,q.y+2*P,P,'s',3,1);}});}}
   else if(s.x<home)s.x=Math.min(home,s.x+dt*95);
   if(s.cl>0)s.cl-=dt;for(const k of['bmp','stp'])if(s[k]>0)s[k]-=dt;if(s.p2t!=null&&s.p2t<dt*1.5)s.stp=.5;FXS.B_tax.atick(s,g,dt,A);},
  /* his ledger: an open book held at his chest, two pages and a spine, lines of writing, a quill scratching across the right-hand page (a red stamp in phase 2) */
  book(c,x,y,P,t,st){const R=(a,b,col,w=1,h=1)=>fxR(c,x+a*P,y+b*P,P,col,w,h);R(-4,-1,'k',4,1);R(1,-1,'k',4,1);R(0,0,'k');R(-5,0,'k');R(5,0,'k');R(-4,0,'w',4,1);R(1,0,'w',4,1);R(-5,1,'k');R(5,1,'k');R(0,1,'k');R(-4,1,'w',4,1);R(1,1,'w',4,1);R(-3,1,'s',2,1);R(2,1,'s',2,1);R(-5,2,'k');R(5,2,'k');R(-4,2,'R',9,1);R(-4,3,'k',9,1);
   if(st){R(1,-4,'k',3,3);R(2,-3,'r');R(2,-1,'r',2,1);}else{const q=fst(t,4)%3;R(2+q,-3,'w');R(1+q,-2,'w');R(1+q,-1,'k');R(3+q,-4,'s');}},
  /* the open sack he holds out at the wall, its mouth at (mx, my) */
  mouth(s,g,bz){const P=fxBP(g),r=fxRim(g);bz=bz==null?Math.round(Math.min(6,s.bag+(s.p2t!=null?1:0))):bz;return[s.x-9*P,Math.min(r-9*P,r-(2*bz+2)*P)];},
  front(c,g,s,t){const P=fxBP(g),rim=fxRim(g),home=FXS.B_tax.home(g),walk=s.x!==home,x=s.x,p2=s.p2t!=null,run=s.dnt!=null,col=s.cl>0&&!run;c.save();c.globalAlpha=s.p;
   const faceL=run||col,fl=!faceL;let fr='txS';if(walk)fr=['txW1','txW2','txW3','txW2'][fst(t,run?13:7)%4];else if(col)fr='txC';else if(p2&&(s.p2t<1.4||(t%3)<.35))fr='txD';
   const bz=Math.round(Math.min(6,s.bag+(p2?1:0)))+(s.bmp>0?1:0);
   if(col){fxS(c,fr,x,rim,P,{fl});const[mx,my]=FXS.B_tax.mouth(s,g,bz),sx=mx,sy=my+(bz+1)*P;fxSack(c,sx,sy,P,bz,1,1);fxR(c,x-6*P,rim-7*P,P,'f',1,1);fxLn(c,x-6*P,rim-6*P,sx+3*P,my,P,FXP.k);if(s.cl<.35&&fst(t,10)%2)fxR(c,x-5*P,rim-7*P,P,'f');}
   else{const sd=fl?-1:1,bob=walk&&fst(t,run?13:7)%4%2?P:0,sx=x+sd*(3+bz)*P,sy=rim-(10+Math.round(bz*.3))*P-bob;if(!run||s.dnt<.1){fxSack(c,sx,sy,P,bz,1);fxLn(c,x+sd*2*P,rim-9*P,sx-sd*P,sy-(bz+1)*P,P,FXP.k);}fxS(c,fr,x,rim,P,{fl});
    if(!walk&&!run){FXS.B_tax.book(c,x-sd*5*P,rim-7*P,P,t,s.stp>0);}}
   if(run&&s.dnt<.6)fxR(c,x-P,rim-(22+Math.round(s.dnt*20))*P,P,'k',3,1);c.restore();},
  ev(s,n,o,A,g){if(n!=='tax'||!s.l.p||s.dnt!=null)return;const P=fxBP(g);s.cl=1.15;const x0=g.L-3,y0=g.H+14,top=FXS.B_tax.mouth(s,g)[1]-7*P,T1=.5,T2=.26;
   /* the coin: up the left edge of the jar from the counter below, then a short hop into the open sack */
   A.add({k:'fn',x:x0,y:y0,T:T1+T2,dl:.18,fa:1,d:(c,q,g)=>{const u=q.t-.18;let x,y;const[mx,my]=FXS.B_tax.mouth(s,g);if(u<T1){const e=1-Math.pow(1-u/T1,2.2);x=x0;y=y0+(top-y0)*e;for(let k=1;k<4;k++){const ek=1-Math.pow(1-Math.max(0,u-k*.05)/T1,2.2);c.save();c.globalAlpha*=.5-k*.12;fxCoin(c,x0,y0+(top-y0)*ek,fxBP(g),1,0,2);c.restore();}}else{const v=(u-T1)/T2;x=x0+(mx-x0)*v;y=top+(my-top)*v*v-Math.sin(v*Math.PI)*3*fxBP(g);}fxCoin(c,x,y,fxBP(g),[2,1,0,1][fst(q.t,16)%4],0,2);},
    end:(A)=>{const[mx,my]=FXS.B_tax.mouth(s,g);s.bag=Math.min(6,s.bag+.6);s.bmp=.2;FXS.B_tax.feed(s,g,A);A.burst(mx,my,['y','Y','w'],8,{v:110,vy:-40,T:.45});A.add({k:'fn',x:mx,y:my-4*P,vy:-30,T:.9,fa:.5,d:(c,q,g)=>T(c,'-1',q.x,q.y,18,'#e63946','center',FD)});}});}},
 /* The Storm (v1.112, the user's pick of four: the Thunderbird): a huge bird made of storm cloud hovers over the jar, wings spanning past it, beating in a real flap cycle (each downstroke blows the rain outward from under its wings and lifts it a cell), glowing slit eyes under a jagged crest, a hooked steel beak and a lightning bolt gripped in its talons; lightning flickers along its feathers and cloud wisps trail off its wingtips. Its rain fills the jar with water (the engine floats the fruit on it, so the pile rises towards the line): rough blue water with a wavy foam surface and rain ripples, over the fruit as a thin veil. Each whirlpool it rears back and screeches, wings flung up, beak open crackling, eyes flaring, and hurls the bolt down into the water, which spins into a whirlpool funnel and drains; the bolt crackles back into its talons. Phase 2: it screeches and the jar shakes, its eyes turn red, lightning runs along its wings all the time, sparks fly and the rain is heavier. Beaten: its eyes go dark, the bolt drops as sparks, the bird dissolves into drifting cloud and a rainbow arcs over the jar */
 B_storm:{FL:[1,.75,.3,-.3,-.8,-1,-.6,-.1,.45,.85],
  pal(p2){return{D:'#191e33',M:'#2b3455',L:'#46547e',H:'#8496c8',B:'#3a4570',G:'#c3cde4',A:'#9aa8cc',E:p2?'#ff5a4a':'#fff27a',W:p2?'#ffd6c8':'#ffffff',S:'#5b6480',s:'#363c52',N:'#98a2bc',K:'#10131f',r:'#b0203a',R:'#5e0c1e',Y:'#ffd23f',y:'#e2a127',F:p2?'#ff7a3a':'#ffe46a'};},
  /* the pose this frame: a = wing raise (1 up, -1 down), up = the downstroke lift, dy = arrival from above (cells), lk = head turn to the held fruit, op = beak open, eye 0 lit, 1 flared, 2 dark */
  pose(s,g,t){const Q=fxBP(g),x0=fq((g.L+g.R)/2,Q),rim=fq(fxRim(g),Q),l=s.l,dead=s.dnt!=null,dn=dead?s.dnt:0,p2=s.p2t!=null&&!dead,
    scr=(s.sc>0)||(p2&&s.p2t<.9)||(dead&&dn<.7),fi=RMO?0:fst(s.age||0,p2?10:8)%10,a=dead&&dn>=.7?Math.max(-1,-.3-(dn-.7)*.8):scr?1.1:FXS.B_storm.FL[fi],
    up=scr||dead||RMO?0:(fi>=3&&fi<=6?1:0),ar=Math.min(1,(s.age||0)/1.4),dy=-Math.round(Math.pow(1-ar,2)*34)-(dead?Math.round(Math.min(1,dn/2.2)*5):0),
    lk=dead||l.hx==null?0:l.hx<x0-70?-1:l.hx>x0+70?1:0,op=scr?1:0,eye=dead&&dn>.25?2:scr?1:0,ap=Math.round(a*20)/20;
   return{Q,x0,rim,a:ap,up,dy,lk,op,eye,p2,dead,dn,key:ap+','+lk+','+(p2?1:0)+','+op+','+eye};},
  /* the bird as a cell map (j down from the rim, cells from the jar centre), built once per pose and kept */
  build(s,po){const ca=s.bc||(s.bc={});if(ca[po.key])return ca[po.key];const pl=FXS.B_storm.pal(po.p2),m=new Map(),mw=new Map(),V=[],lk=po.lk,hy=po.op?-1:0;let M=m;
   const st=(i,j,c)=>M.set(Math.round(i)+','+Math.round(j),c),disc=(x,y,r,c)=>{const ri=Math.ceil(r);for(let j=-ri;j<=ri;j++)for(let i=-ri;i<=ri;i++)if(i*i+j*j<=r*r+.3)st(x+i,y+j,typeof c==='function'?c(i,j):c);},
    fth=(bx,by,dx,dy,len,w0,w1,vn,fc='M',sh=1)=>{const px=-dy,py=dx;for(let k=0;k<=len;k+=.5){const u=k/len,w=w0+(w1-w0)*u;for(let q=-w;q<=w+.01;q+=.5)st(bx+dx*k+px*q,by+dy*k+py*q,q>w-.7?'D':sh&&Math.abs(q)<.4&&k>1.5&&u<.8?'L':u>.86?(q<0?'L':'D'):fc);}if(vn)V.push([bx+dx*2,by+dy*2,bx+dx*len*.9,by+dy*len*.9]);};
   /* the right wing into mw, mirrored after: secondaries, primaries fanning out, the covert band, cloud billows on the leading edge */
   M=mw;const a=po.a,sp=a>1?4:0,S=[9,-34],Wr=[27+sp*.5,-(36+a*8)],Tp=[55+sp,-Math.min(49,34+a*14)],
    bz=u=>[(1-u)*(1-u)*S[0]+2*u*(1-u)*Wr[0]+u*u*Tp[0],(1-u)*(1-u)*S[1]+2*u*(1-u)*Wr[1]+u*u*Tp[1]],
    dz=u=>{const x=2*(1-u)*(Wr[0]-S[0])+2*u*(Tp[0]-Wr[0]),y=2*(1-u)*(Wr[1]-S[1])+2*u*(Tp[1]-Wr[1]),d=Math.hypot(x,y)||1;return[x/d,y/d];};
   for(let k=0,u=.03;u<.46;u+=.065,k++){const[x,y]=bz(u),[dx,dy]=dz(u),nx=-dy,ny=dx,fx=nx-.28*dx,fy=ny-.28*dy,fd=Math.hypot(fx,fy);fth(x+nx*4,y+ny*4,fx/fd,fy/fd,12.5-k*.45,1.9,1.3,k%2,k%2?'B':'M',0);}
   for(let k=0;k<6;k++){const u=.48+.095*k,[x,y]=bz(u),[dx,dy]=dz(u),nx=-dy,ny=dx,th=(70-62*k/5)*Math.PI/180,fx=Math.cos(th)*dx+Math.sin(th)*nx,fy=Math.cos(th)*dy+Math.sin(th)*ny;fth(x+nx*2.5-dx,y+ny*2.5-dy,fx,fy,[12,13,14,15,15,13][k],1.7,.8,1);}
   for(let u=0;u<=1;u+=.012){const[x,y]=bz(u),[dx,dy]=dz(u),nx=-dy,ny=dx,dc=6.5-3.5*u;for(let k=0;k<=dc;k+=.5)st(x+nx*k,y+ny*k,k<1.2?'H':k<3?'L':k>dc-.6&&Math.round(u*60)%3===0?'D':'M');}
   for(let u=0;u<=1.001;u+=1/11){const[x,y]=bz(u),[dx,dy]=dz(u),nx=-dy,ny=dx;disc(x+nx*.6,y+ny*.6,2.5-1.1*u,(i,j)=>i*nx+j*ny<-.4?'H':'L');}
   M=m;for(const[k,v]of mw){const p=k.indexOf(','),i=+k.slice(0,p),j=k.slice(p+1);m.set(i+','+j,v);m.set((-i)+','+j,v);}for(const q of V.slice())V.push([-q[0],q[1],-q[2],q[3]]);
   /* tail fan, legs, body with chest scallops and a lightning mark, the cloud ruff and thighs, a pale storm-lit head with a dark mask, crest, slit eyes under a heavy brow, a big hooked beak */
   for(const ph of[-.62,-.31,0,.31,.62])fth(ph*2,-17,Math.sin(ph),Math.cos(ph),ph?9:10,1.7,1.3,0,ph%.62?'B':'M');
   for(const sd of[-1,1]){for(let j=-17;j<=-12;j++){st(sd*3.5+(j>-14?sd:0),j,'y');st(sd*4.5+(j>-14?sd:0),j,j%2?'Y':'y');}}
   for(let j=-38;j<=-14;j++)for(let i=-11;i<=11;i++){const nx=i/10.2,ny=(j+26)/11.3;const e2=nx*nx+ny*ny;if(e2>1)continue;if(e2>.8&&ny>-.75){st(i,j,'K');continue;}const bl=Math.abs(nx)<.6&&ny>-.4;st(i,j,nx+ny<-.8?'L':nx+ny*.3>.6?'D':bl?((j%3===0&&((i+(j%6?2:0))%4+4)%4<2)?'L':'B'):'M');}
   for(const[i,j]of[[1,-31],[0,-30],[-1,-29],[-2,-28],[-1,-27],[0,-27],[1,-27],[2,-27],[1,-26],[0,-25],[-1,-24],[-2,-23]]){st(i,j,'F');st(i+1,j,'Y');}
   for(let i=-9;i<=9;i+=3)disc(i,-35,2.7,(x,y)=>y<0?'H':'L');disc(-12,-34,2.2,(x,y)=>y<0?'H':'L');disc(12,-34,2.2,(x,y)=>y<0?'L':'M');
   for(const sd of[-1,1])disc(sd*6.5,-17.5,3,(x,y)=>x*sd>1.2||y>1.2?'D':y<-1?'L':'M');
   const hx=lk,hc=-41+hy;for(let j=-8;j<=8;j++)for(let i=-8;i<=8;i++){if(i*i*.9+j*j>7.6*7.6)continue;st(hx+i,hc+j,i+j<-6?'G':i+j*.5>4.2?'L':j>3?'A':'H');}
   for(const sd of[-1,1])for(const[i,j]of[[1,1],[2,1],[3,1],[4,1],[5,0],[6,-1],[1,0],[6,0],[2,-1],[5,-2]])st(hx+sd*i,hc+j,'D');
   for(const[c0,sg,ht]of[[-4,-1,4],[0,0,5],[4,1,4]]){const b0=hc-7;for(let k=0;k<ht;k++){const x=hx+c0+Math.round(sg*k*.6)+(k%2&&!sg?1:0);st(x,b0-k,k===ht-1?'F':'H');st(x+1,b0-k,k===ht-1?'Y':'L');if(k<2)st(x-1,b0-k,'L');}}
   const ey=po.eye===2?'K':po.eye===1?'W':'E',ew=po.eye===2?'K':'W';for(const sd of[-1,1]){const x=hx;for(const[i,j]of[[2,0],[3,0],[4,0],[3,-1],[4,-1],[5,-1]])st(x+sd*i,hc+j,ey);st(x+sd*3,hc,ew);if(po.eye===1){st(x+sd*6,hc-1,'W');st(x+sd*5,hc,'E');}
    for(const[i,j]of[[1,-1],[1,-2],[2,-2],[3,-2],[4,-2],[4,-3],[5,-3],[6,-3],[7,-3],[6,-2]])st(x+sd*i,hc+j,'K');}
   const bk=(j,i0,i1)=>{for(let i=i0;i<=i1;i++)st(hx+i,j,i===i0?'N':i===i1?'s':'S');};for(let i=-2;i<=2;i++)st(hx+i,hc+2,'y');st(hx-2,hc+2,'Y');
   if(!po.op){bk(hc+3,-3,3);bk(hc+4,-3,3);bk(hc+5,-2,2);bk(hc+6,-2,2);bk(hc+7,-1,1);st(hx-1,hc+8,'S');st(hx,hc+8,'s');st(hx+1,hc+8,'K');st(hx,hc+9,'K');}
   else{bk(hc+3,-3,3);bk(hc+4,-3,3);bk(hc+5,-2,2);st(hx-3,hc+5,'K');st(hx+3,hc+5,'K');for(const[j,row]of[[6,'KrrSrrK'],[7,'KrRKRrK'],[8,'KrYRYrK']])for(let i=-3;i<=3;i++)st(hx+i,hc+j,row[i+3]);bk(hc+9,-2,2);bk(hc+10,-1,1);}
   const o=new Map();for(const[k,v]of m)o.set(k,pl[v]);return ca[po.key]={m:o,V,hc,mo:[hx,hc+(po.op?7:8)]};},
  /* the water the rain fills the jar with (engine: wy surface, wl depth, wh whirlpool time left): back = the body behind the fruit, front = a veil over them, the surface, rain ripples and the whirlpool funnel */
  water(c,g,s,t,fr){const l=s.l,wl=l.wl||0;if(wl<2)return;const P=g.P,wy=l.wy,L=g.L,R=g.R,bot=g.bot,cx=(L+R)/2,wh=l.wh||0,ts=RMO?0:fst(t,10)/10;c.save();
   const sy=x=>wy+Math.round((Math.sin(x*.045+ts*2.6)*1.2+Math.sin(x*.11-ts*1.9)*.7+(wh>0?-Math.max(0,1-Math.abs(x-cx)/((R-L)*.28))*Math.min(1,wh*2)*4:0))*(RMO?0:1))*P;
   if(!fr){const hg=bot-wy,Bn=5;for(let k=0;k<Bn;k++){c.globalAlpha=.4+k*.06;c.fillStyle=fxHx('#3f86c4','#14305e',k/(Bn-1));const y0=wy+Math.floor(hg*k/Bn);c.fillRect(L,y0,R-L,Math.min(bot-y0,Math.ceil(hg/Bn)+1));}
    c.globalAlpha=.4;c.fillStyle='#3f86c4';for(let x=L;x<R;x+=P){const y=sy(x);if(y<wy)c.fillRect(x,y,P,wy-y);}
    c.globalAlpha=.28;for(let k=0;k<6;k++){const yy=fq(wy+(k+.6)*hg/6.5,P);if(yy>bot-P)continue;const ln=(14+(k*7)%10)*P,xx=L+((k*97+ts*(k%2?60:-45)*P)%(R-L+ln)+(R-L+ln))%(R-L+ln)-ln;c.fillStyle=k%2?'#9fd3ff':'#6fb0e8';c.fillRect(Math.max(L,fq(xx,P)),yy,Math.min(R,xx+ln)-Math.max(L,fq(xx,P)),P);}
    c.restore();return;}
   if(wh>0){const u=Math.min(1,wh*2),dp=Math.min(bot-wy-6*P,(bot-wy)*.6)*u;c.globalAlpha=.75*u;for(let k=0;k<26;k++){const v=k/26,a=v*Math.PI*5+ts*14*(s.wd||1),r=(R-L)*.26*(1-v*.85),x=cx+Math.cos(a)*r,y=wy+v*dp+Math.sin(a)*r*.18;fxR(c,x,y,P,k%3?'#d8f0ff':'#ffffff',2,1);}}
   for(let x=L;x<R;x+=P){const y=sy(x),cr=Math.sin(x*.045+ts*2.6)>.75;c.globalAlpha=.85;c.fillStyle=cr?'#ffffff':'#bfe6ff';c.fillRect(x,y,P,P);c.globalAlpha=.45;c.fillStyle='#1e4f86';c.fillRect(x,y+P,P,P);}
   c.globalAlpha=.8;for(const q of s.rp||[]){const u=q.t/.45,r=(1+u*3)*P,y=sy(q.x);for(let a=0;a<6.28;a+=.7){const x=q.x+Math.cos(a)*r*1.6;if(x<L||x>R-P)continue;fxR(c,x,y+Math.sin(a)*r*.4,P,u<.5?'#ffffff':'#bfe6ff');}}
   c.restore();},
  tick(s,g,dt,A){bossT(s,dt);const l=s.l,P=g.P,heavy=s.p2t!=null,dead=s.dnt!=null,Q=fxBP(g),x0=(g.L+g.R)/2,rim=fxRim(g);if(s.bt>0)s.bt-=dt;if(s.fl>0)s.fl-=dt;if(s.sc>0)s.sc-=dt;if(s.th>0)s.th-=dt;s.gu=Math.max(0,(s.gu||0)-dt*2.2);
   const fi=RMO?0:fst(s.age,heavy?10:8)%10;if(fi===3&&s.fi!==3&&!dead&&!(s.sc>0))s.gu=1;s.fi=fi;
   if(heavy&&!dead&&!s.p2d){s.p2d=1;s.fl=.2;s.th=1;A.jsA=3*g.K;A.jsT=.35;}
   if(!dead&&s.age>.6&&!RMO){const n=heavy?55:30;for(let k=0;k<n*dt;k++){const x=g.L+Math.random()*(g.R-g.L+80)-40,ow=x<x0?-1:1;A.add({k:'fn',x,y:rim-95,vx:(heavy?-120:-60)+ow*s.gu*260,vy:520,T:.9,fa:.9,ly:1,d:(c,q,g)=>{if(q.y>g.bot||(q.x>g.L&&q.x<g.R&&s.l.wl>2&&q.y>s.l.wy))return;const P=g.P;c.globalAlpha*=.6;fxR(c,q.x,q.y,P,'b',1,2);fxR(c,q.x-Math.sign(q.vx||-1)*P,q.y+2*P,P,'B');}});}}
   s.rp=(s.rp||[]).filter(q=>(q.t+=dt)<.45);if(l.wl>2&&!RMO&&!dead){const n=(heavy?10:6)*dt;if(Math.random()<n)s.rp.push({x:g.L+6+Math.random()*(g.R-g.L-12),t:0});}
   if(!dead&&s.age>1.2&&!RMO&&Math.random()<dt*(heavy?5:2.5)){const a=FXS.B_storm.FL[fi],sd=Math.random()<.5?-1:1,tx=x0+sd*58*Q,ty=rim-(31+a*14)*Q;A.add({k:'fn',x:tx,y:ty,vx:sd*(30+Math.random()*30),vy:-10,T:1.2,fa:.2,ly:1,d:(c,q,g)=>{const u=q.t/q.T,Q=fxBP(g),n=u<.4?3:u<.75?2:1;c.globalAlpha*=Math.ceil((1-u)*3)/3;for(let j=0;j<n;j++)for(let i=0;i<n+1;i++)fxR(c,q.x+(i-n/2)*Q,q.y+(j-n/2)*Q,Q,(i+j)%3?'#5a6891':'#8c9bc4');}});}
   if(heavy&&!dead&&!RMO&&Math.random()<dt*7){const sd=Math.random()<.5?-1:1,u=Math.random(),a=FXS.B_storm.FL[fi],x=x0+sd*(12+u*45)*Q,y=rim-(31+a*14*u)*Q+Math.random()*8*Q;A.add({k:'fn',x,y,vx:(Math.random()-.5)*80,vy:-40-Math.random()*40,T:.35,ly:1,d:(c,q,g)=>{const Q=fxBP(g);fxR(c,q.x,q.y,Q,'#1a1020',3,3);fxR(c,q.x+Q,q.y+Q,Q,fst(q.t,20)%2?'#ffffff':'#7fe8ff');}});}
   if(dead&&!s.dbd){s.dbd=1;for(let k=0;k<12;k++)A.add({k:'fn',x:x0+(k-6)*2*Q,y:rim-7*Q,vx:(Math.random()-.5)*60,vy:-20+Math.random()*30,g:420,T:1+Math.random()*.4,d:(c,q,g)=>{const Q=fxBP(g);fxR(c,q.x-Q,q.y-Q,Q,'#1a1020',3,3);fxR(c,q.x,q.y,Q,fst(q.t,16)%2?'#ffffff':'#ffd23f');}});}
   if(dead&&s.dnt>.8&&s.dnt<2.4&&!RMO&&s.dk){for(let k=0;k<dt*40;k++){const key=s.dk[(Math.random()*s.dk.length)|0],p=key.indexOf(','),x=s.dx0+(+key.slice(0,p))*Q,y=s.dr0+(+key.slice(p+1)+s.dty)*Q;A.add({k:'fn',x,y,vx:(x-x0)*.25+(Math.random()-.5)*30,vy:-20-Math.random()*30,T:1.4,fa:.1,d:(c,q,g)=>{const u=q.t/q.T,Q=fxBP(g),n=u<.35?3:u<.7?2:1;c.globalAlpha*=Math.ceil((1-u)*3)/3;for(let j=0;j<n;j++)for(let i=0;i<n;i++)fxR(c,q.x+(i-n/2)*Q,q.y+(j-n/2)*Q,Q,(i+j)%2?'#5a6891':'#8c9bc4');}});}}},
  back(c,g,s,t){if(s.p>0)FXS.B_storm.water(c,g,s,t,0);},
  front(c,g,s,t){if(s.p<=0)return;FXS.B_storm.water(c,g,s,t,1);const po=FXS.B_storm.pose(s,g,t),{Q,x0,rim}=po,b=FXS.B_storm.build(s,po),ty=po.dy-po.up+3;
   if(po.dead&&!s.dk){s.dk=[...b.m.keys()].filter((k,i)=>i%5===0);s.dx0=x0;s.dr0=rim;}if(po.dead)s.dty=ty;
   const u=po.dead?(po.dn<.9?1:Math.max(0,1-(po.dn-.9)/1.3)):Math.min(1,(s.age||0)/1);c.save();c.globalAlpha=s.p;c.translate(0,ty*Q);
   if(u>=1){const h=s.bh||(s.bh={});fxBlobI(c,x0,rim,Q,b.m,h[po.key]||(h[po.key]={keep:1}));}else if(u>0)fxBlobI(c,x0,rim,Q,fxFade(b.m,u),s.cvf||(s.cvf={}));
   const X=i=>x0+i*Q,Y=j=>rim+j*Q,ft=RMO?0:fst(t,12);
   if(u>.6&&!(po.dead&&po.dn>.4)){
    const nv=po.p2?3:ft%7<2?1:0;for(let k=0;k<nv;k++){const v=b.V[(fhs(ft*3+k*7)*b.V.length)|0];if(!v)continue;const n=Math.max(2,Math.round(Math.hypot(v[2]-v[0],v[3]-v[1])/2)),px=-(v[3]-v[1]),py=v[2]-v[0],pd=Math.hypot(px,py)||1;let lx=v[0],ly=v[1];for(let q=1;q<=n;q++){const f=q/n,o=q<n?(q%2?1:-1)*.8:0,nx=v[0]+(v[2]-v[0])*f+px/pd*o,ny=v[1]+(v[3]-v[1])*f+py/pd*o;fxLn(c,X(lx),Y(ly),X(nx),Y(ny),Q,'#7fe8ff');lx=nx;ly=ny;}fxR(c,X(v[2]),Y(v[3]),Q,'#ffffff');}
    if(!(s.th>0)&&!po.dead){const v=ft%2,tb=s.tb||(s.tb=[]);if(!tb[v]){const m=new Map(),pts=[];for(let i=-12;i<=12;i+=3)pts.push([i,-10+((i/3+v)%2?-1:1)*(Math.abs(i)<12?1:0)]);for(let k=1;k<pts.length;k++){const[a0,b0]=pts[k-1],[a1,b1]=pts[k],n=Math.max(Math.abs(a1-a0),Math.abs(b1-b0))*2;for(let q=0;q<=n;q++){const x=Math.round(a0+(a1-a0)*q/n),y=Math.round(b0+(b1-b0)*q/n);m.set(x+','+y,k%2?'#ffffff':'#fff6b0');if(!m.has(x+','+(y+1)))m.set(x+','+(y+1),'#ffd23f');}}for(const sd of[-1,1])for(const[i,j]of[[-2,-11],[-2,-10],[0,-11],[0,-9],[2,-11],[2,-10]])m.set(Math.round(sd*5+i*.5+(i>0?sd:0))+','+j,j===-11?'#e2a127':'#151a2a');tb[v]={m,h:{keep:1}};}fxBlobI(c,x0,rim,Q,tb[v].m,tb[v].h);}
    if(po.op&&!RMO)for(let k=0;k<3;k++){const a=fhs(ft+k)*6.28,r=2+fhs(ft*2+k)*2;fxR(c,X(b.mo[0]+Math.cos(a)*r),Y(b.mo[1]+Math.sin(a)*r*.7),Q,k%2?'#7fe8ff':'#ffffff');}}
   c.restore();
   if(s.bt>0){const x1=s.bx,y1=s.by,sx=x0,sy0=rim+(-10+ty)*Q;let x=sx,y=sy0;const pts=[[x,y]];while(y<y1-30){y+=24;x+=(Math.random()-.5)*44+(x1-x)*.3;pts.push([x,y]);}pts.push([x1,y1]);c.save();for(const[col,o]of[['k',g.P],['y',0]])for(let i=1;i<pts.length;i++){fxLn(c,pts[i-1][0]+o,pts[i-1][1],pts[i][0]+o,pts[i][1],g.P,FXP[col]);if(!o)fxLn(c,pts[i-1][0]+g.P,pts[i-1][1],pts[i][0]+g.P,pts[i][1],g.P,FXP.w);}c.restore();}
   if(po.dead&&po.dn>.9&&po.dn<3.7){const a=Math.min(1,(po.dn-.9)/.4)*Math.min(1,(3.7-po.dn)/.6),cxr=(g.L+g.R)/2,cyr=g.top+40,R0=(g.R-g.L)*.42,P=g.P;c.save();c.globalAlpha=a*.85;['r','o','y','g','b','P'].forEach((col,k)=>{for(let a2=0;a2<=Math.PI;a2+=.012){const r=R0-k*P;fxR(c,cxr+Math.cos(Math.PI+a2)*r,cyr+Math.sin(Math.PI+a2)*r*.8,P,col);}});c.restore();}
   if(s.fl>0){c.save();c.globalAlpha=s.fl>.08?.4:.15;c.fillStyle='#fff';c.fillRect(-g.W,-400,3*g.W,g.H+420);c.restore();}},
  ev(s,n,o,A,g){if(n!=='storm'||!s.l.p||s.dnt!=null)return;s.sc=.9;s.bt=.32;s.fl=.14;s.th=1;s.wd=Math.random()<.5?1:-1;s.bx=(g.L+g.R)/2+(Math.random()-.5)*60;s.by=s.l.wl>2?s.l.wy:g.top+(g.bot-g.top)*.55;A.burst(s.bx,s.by,['y','w','b'],16,{v:240,T:.45});}},
 /* Cold Snap (v1.119, the user's design: a giant mountain with snowy peaks that casts an avalanche on the jar, a weather boss like The Hourglass or The Wilt, the element itself): a colossal snow-capped range rises out of the mist behind the jar, its main peak at the centre and shoulders running off past both sides of the screen, spindrift streaming off the summit in the wind. Its only face is two cold slit eyes glowing ice blue in hollows under overhanging crags of snow; they follow your fruit and blink. When a Frozen fruit is next (`nxi`) the eyes flare and a crack splits the snowfield under the summit; when you drop, the slab breaks away and an avalanche pours down the mountain face, over the rim and into your hand, where the Frozen fruit appears in a burst of powder. Frost creeps over the glass, snow caps the rim, icicles hang from it. Phase 2: a blizzard, the eyes burn white, glowing blue cracks of ice split the rock, the spindrift doubles and every avalanche shakes the jar. Beaten: the eyes gutter out, the summit collapses in one last avalanche, the snow melts off the rock, the icicles fall and the mountain sinks back into the mist */
 B_ice:{
  /* T = the summit's height in boss cells above the horizon; off = how far it is sunk (rising at the start, sinking when beaten) */
  geo(s,g){const Q=fxBP(g),rim=fxRim(g),hz=fq(rim+6,Q),hb=Math.max(g.sw?g.sw(0,62)[1]:-1e9,hz-70*Q),av=(hz-hb)/Q,T=Math.round(av*.88),hw=Math.round((g.R-g.L)/2/Q),u=Math.min(1,(s.age||0)/2.2),e=1-Math.pow(1-u,3),dn=s.dnt!=null?s.dnt:0,sk=dn>1.8?Math.pow(Math.min(1,(dn-1.8)/1.4),2):0,off=Math.round((1-e)*(T+6)+sk*(T+6));
   return{Q,rim,hz,T,hw,off,cx:fq((g.L+g.R)/2,Q),eyJ:Math.round(T*.63)};},
  /* the ridge line: a height per column, the main peak, two shoulders and far peaks past the screen's edges */
  prof(g,o){const k=[o.Q,o.T,o.hw,g.W].join('|');if(this._p&&this._p.k===k)return this._p;const T=o.T,hw=o.hw,iL=-Math.ceil(.62*g.W/o.Q)-hw,iR=-iL,H=[];
   const PK=[[0,T,1.12],[-Math.round(hw*.62),Math.round(T*.66),1.05],[Math.round(hw*.7),Math.round(T*.72),1.1],[-Math.round(hw*1.25),Math.round(T*.5),1],[Math.round(hw*1.3),Math.round(T*.54),1.05],[-Math.round(hw*1.75),Math.round(T*.4),1],[Math.round(hw*1.8),Math.round(T*.38),1]];
   for(let i=iL;i<=iR;i++){let h=0;for(const[p,ht,sl]of PK)h=Math.max(h,ht-Math.abs(i-p)*sl);h+=Math.round((fhs(i,3)-.5)*1.6+(fhs(Math.floor(i/4),8)-.5)*2.6);H.push(Math.max(2,Math.round(h)));}
   return this._p={k,iL,iR,H};},
  /* the mountain painted one cell to a pixel and cached: rock lit from the left, strata and crags, snow caps and gullies, the eye hollows and their snow brows; repainted only when phase 2 cracks it, the summit falls or the snow melts */
  body(g,o,p2,cut,melt){const P=this.prof(g,o),key=P.k+'|'+(p2?1:0)+'|'+cut+'|'+melt;if(this._b&&this._b.key===key)return this._b;const T=o.T,w=P.iR-P.iL+1,Hh=T+6,cv=document.createElement('canvas');cv.width=w;cv.height=Hh+4;const x=cv.getContext('2d'),R=(i,j,col)=>{x.fillStyle=col;x.fillRect(i-P.iL,Hh-j,1,1);};
   const hAt=i=>{let h=P.H[Math.max(0,Math.min(w-1,i-P.iL))];if(cut>0&&Math.abs(i)<14){h=Math.min(h,T-Math.round(cut*(10-Math.abs(i)*.35)+fhs(i,5)*2));}return h;},ey=o.eyJ;
   for(let i=P.iL;i<=P.iR;i++){const h=hAt(i),sl=hAt(i+2)-hAt(i-2),lit=sl>0||(sl===0&&i<0),sd=Math.round((3+7*h/T+fhs(i,11)*2)*(1-melt)),fg=fhs(i,77)>.7?Math.round((4+fhs(i,78)*12)*(1-melt)):0;
    for(let j=-3;j<=h;j++){const dep=h-j,band=Math.floor((j+i*(lit?.35:-.35)+40)/4)%2;let col=lit?(band?'#8090ae':'#7585a4'):(band?'#56627f':'#4c5774');
     const cg=fhs(Math.floor((i+Math.floor(j/4))/(2+Math.floor(fhs(j,4)*3))),Math.floor(j/4))>.9;if(cg&&(j+40)%4===0)col='#2e3650';else if(cg&&(j+40)%4===1&&lit)col='#a3b0cc';
     const sn=dep<sd||(fg&&dep<sd+fg&&fhs(i,j*3)>.12);
     if(sn){const e=dep===sd-1||dep===sd+fg-1;col=lit?(dep===0?'#ffffff':e?'#c8dcf2':(dep<2?'#ffffff':'#f0f6ff')):(dep===0?'#e8f2ff':e?'#8fb0d8':'#c4d6ee');}
     R(i,j,col);}R(i,h+1,'#1e2640');}
   if(p2){for(let n=0;n<7;n++){let i=Math.round((fhs(n,1)-.5)*o.hw*1.7),j=Math.round(hAt(i)*(.25+.35*fhs(n,2)));const dr=fhs(n,3)<.5?-1:1;for(let k=0;k<16;k++){if(j<hAt(i)-1&&j>0){R(i,j,k%3?'#4cc9f0':'#bfefff');}i+=dr;j+=Math.round((fhs(n,k+9)-.45)*2.2);}}} /* glowing cracks of ice in phase 2 */
   /* the eye hollows: deep shadowed sockets, overhanging crags of snow slanting down to the middle */
   for(const sd of[-1,1]){const ex=sd*10;for(let j=-4;j<=4;j++)for(let i=-8;i<=8;i++){const e=(i*i)/64+(j*j)/16;if(e>1)continue;R(ex+i,ey+j,e>.72?'#2e3650':'#141a30');}
    for(let k=-9;k<=9;k++){const u=sd*k,bj=ey+5-Math.round((u+9)*.22);R(ex+k,bj,'#0e1430');R(ex+k,bj+1,melt<.7?'#ffffff':'#8794b0');R(ex+k,bj+2,melt<.7?(k%3?'#e3efff':'#c8dcf2'):'#7d8aa8');if(Math.abs(k)<8&&fhs(k,sd+4)>.5)R(ex+k,bj-1,'#1e2640');}}
   for(let j=ey-6;j<=ey+5;j++){const hw2=Math.max(0,Math.round(1.5-(j-ey)*.12));for(let i=-hw2;i<=hw2;i++)R(i,j,i<0?'#7d8aa8':'#4e5a78');} /* the ridge between them */
   return this._b={key,cv,iL:P.iL,Hh};},
  /* a cold slit eye (after The Hourglass storm's and The Wilt's): I = how bright, th = how open */
  eye(c,x0,y0,Q,sd,I,th,p2){const el=10,hot=I>.75;if(I>.7){c.save();c.globalAlpha*=(I-.6)*.45;for(let j=-6;j<=7;j++)for(let i=-10;i<=10;i++){const e=(i*i)/100+((j-.5)*(j-.5))/42;if(e<=1&&e>.2&&FBY[((i+64)&3)*4+((j+64)&3)]/16<(1-e)*1.15)fxR(c,x0+i*Q,y0+j*Q,Q,hot?'#bfefff':'#7fd6ff');}c.restore();}
   for(let u=0;u<=el;u++){const x=x0-sd*(u-el/2)*Q,tp=Math.round(u*.32)-2,hh=Math.round(th*Math.pow(Math.sin(Math.PI*u/el),.7));if(hh<=0){fxR(c,x,y0+tp*Q,Q,'#0e1430');continue;}
    for(let v=-1;v<=hh+1;v++){const yy=y0+(tp+v)*Q;if(v<0||v>hh){fxR(c,x,yy,Q,'#0e1430');continue;}const ed=v===0||v===hh||u<2||u>el-2;fxR(c,x,yy,Q,ed?(hot?'#4cc9f0':'#2e6fa8'):(hot&&Math.abs(u-el/2)<el*.3?'#ffffff':hot?'#bfefff':'#86c2de'));}}}, /* v1.120 (the user's ask: more subtle): smaller, dimmer at rest, bright only while it casts */
  /* the avalanche's path: from the crack under the summit, down the face, over the rim to your hand (world points) */
  path(s,g,o,l){const Q=o.Q,x0=o.cx+2*Q,y0=o.hz-(o.T-8-o.off)*Q,x2=l.hx!=null?l.hx:g.W/2,y2=l.hy!=null?l.hy:g.top-20,x1=x0+(x2-x0)*.25,y1=y0+(y2-y0)*.8;return u=>{const a=1-u;return[a*a*x0+2*a*u*x1+u*u*x2,a*a*y0+2*a*u*y1+u*u*y2];};},
  tick(s,g,dt,A){bossT(s,dt);const F=FXS.B_ice,l=s.l,dead=s.dnt!=null,dn=dead?s.dnt:0,p2=s.p2t!=null,o=F.geo(s,g);
   if(l.ci&&!s.ci&&!dead&&!(s.av&&s.av.t<1.2)){s.av={t:.25};} /* a Frozen fruit with no warning (a Swap): a quick slide */
   const nx=!!l.nxi;if(nx&&!s.nx0&&!dead)s.wn=0;if(!nx&&s.nx0&&!dead&&s.wn!=null){s.av={t:0};s.wn=null;}s.nx0=nx;s.ci=l.ci;
   if(s.wn!=null){s.wn+=dt;if(!RMO&&Math.random()<dt*6){const x=o.cx+(Math.random()*14-6)*o.Q,y=o.hz-(o.T-9-o.off)*o.Q;A.add({k:'sq',x,y,vx:(Math.random()-.5)*20,vy:30,g:260,T:.7,col:Math.random()<.5?'w':'i',ly:0});}}
   if(s.av){const a=s.av,t0=a.t;a.t+=dt;if(t0<.5&&a.t>=.5){const hx=l.hx!=null?l.hx:g.W/2,hy=l.hy!=null?l.hy:g.top;A.burst(hx,hy,['w','i','j','b'],18,{v:170,vy:-40,T:.6,s:1});for(let k=0;k<14;k++)A.add({k:'sq',x:hx+(Math.random()-.5)*60*g.K,y:hy,vx:(Math.random()-.5)*60,vy:60+Math.random()*120,g:300,T:.9,col:k%3?'w':'j',fa:.5});if(p2&&!RMO){A.jsA=2.4*g.K;A.jsT=.35;}}
    if(a.t<.5&&!RMO&&Math.random()<dt*36){const u=Math.min(1,a.t/.5),[x,y]=F.path(s,g,o,l)(Math.min(1,u*u*(3-2*u)+.03));A.add({k:'sq',x:x+(Math.random()-.5)*20*g.K,y,vx:(Math.random()-.5)*80,vy:40+Math.random()*80,g:500,T:.45,col:Math.random()<.6?'w':'j',s:2});}if(t0<.12&&a.t>=.12){const P0=F.path(s,g,o,l)(0);A.burst(P0[0],P0[1],['w','i','j'],10,{v:110,vy:-50,T:.5});}if(a.t>1.3)s.av=null;}
   s.bl=((s.age||0)%3.7)<.14?1:0;s.lk=fxA(s.lk||0,l.hx!=null?Math.max(-2,Math.min(2,(l.hx-o.cx)/o.Q/12)):0,dt*3);
   if(p2&&!s.p2fx){s.p2fx=1;if(!RMO){A.jsA=3*g.K;A.jsT=.6;}}
   s.fr=fxA(s.fr||0,dead?0:Math.min(1,s.age/2.2)*(p2?1:.62),dt*(dead?.6:.5));
   if(p2&&!dead&&!RMO)for(let k=0;k<40*dt;k++)A.add({k:'sq',x:g.L+Math.random()*(g.R-g.L+160),y:g.top-60+Math.random()*(g.bot-g.top),vx:-240,vy:90,T:1.2,col:Math.random()<.6?'w':'i',fa:.7});
   if(dead&&!s.ifall){s.ifall=1;for(let k=0;k<7;k++)A.add({k:'fn',x:g.L+(g.R-g.L)*(k+.5)/7,y:g.top+2,vy:0,g:600,dl:.2+Math.random()*.6,T:1.6,fa:.6,len:2+(k*5)%4,d:(c,q,g)=>{const P=g.P;for(let j=0;j<q.len;j++)fxR(c,q.x-(j<1?P:0),q.y+j*P,P,j===q.len-1?'w':'j',j<1?3:1,1);}});}
   if(dead&&dn>.45&&!s.col){s.col=1;if(!RMO){A.jsA=3*g.K;A.jsT=.7;}const x=o.cx,y=o.hz-(o.T-4-o.off)*o.Q;for(let k=0;k<26;k++)A.add({k:'fn',x:x+(Math.random()-.5)*30*o.Q,y:y+Math.random()*8*o.Q,vx:(Math.random()-.5)*50,vy:-20-Math.random()*40,T:1.6+Math.random()*.6,fa:.35,ly:0,d:(c,q,g2)=>{const P=fxBP(g2),r=1+Math.floor(q.t*2.4);c.globalAlpha*=.8;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r+.5&&FBY[((i+8)&3)*4+((j+8)&3)]<11)fxR(c,q.x+i*P,q.y+j*P,P,j<0?'#ffffff':'#c8dcf2');}});}}, /* beaten: the summit collapses in a cloud of powder */
  /* the mountain, behind the jar */
  bg(c,g,s,t){if(!(s.p>0))return;const F=FXS.B_ice,o=F.geo(s,g),Q=o.Q,dead=s.dnt!=null,dn=dead?s.dnt:0,p2=s.p2t!=null&&!dead,cut=dead?Math.round(Math.min(1,Math.max(0,(dn-.45)/.4))*4)/4:0,melt=dead?Math.round(Math.min(1,Math.max(0,(dn-1)/1.4))*4)/4:0;
   const B=F.body(g,o,s.p2t!=null,cut,melt),fade=dead&&dn>2.6?Math.max(0,1-(dn-2.6)/.6):1;c.save();c.globalAlpha=s.p*Math.ceil(Math.min(1,s.age/.6)*fade*3)/3;c.imageSmoothingEnabled=false;c.drawImage(B.cv,o.cx+B.iL*Q,o.hz-(B.Hh-o.off)*Q,B.cv.width*Q,B.cv.height*Q);
   /* spindrift streaming off the summit, and off the shoulders in phase 2 */
   const sum=(px,ph,L)=>{for(let k=1;k<L;k++){const w=1+Math.round(k*.22);for(let q=-w;q<=w;q++){const i=px-k,j=ph+1+Math.round(k*.18)+q,dd=(1-k/L)*(1-Math.abs(q)/(w+1));if(fhs(i+fst(t,10)*2,j+fst(t,10))>.5||FBY[((i+64)&3)*4+((j+64)&3)]/16>dd*.9)continue;c.globalAlpha=s.p*fade*.6;fxR(c,o.cx+i*Q,o.hz-(j-o.off)*Q,Q,dd>.45?'#ffffff':'#dce9fa');}}};
   if(!(dead&&dn>.45)&&!RMO){sum(0,o.T,p2?44:30);if(p2){const P=F.prof(g,o);for(const pi of[-Math.round(o.hw*.62),Math.round(o.hw*.7)])sum(pi,P.H[pi-P.iL],22);}}
   /* the crack under the summit before an avalanche */if(s.wn!=null){const n=Math.min(13,Math.round(s.wn/.03));c.globalAlpha=s.p;for(let k=0;k<n;k++){const i=-6+k,j=o.T-8+Math.round(Math.sin(k*1.7)*1)-(k>6?1:0);fxR(c,o.cx+i*Q,o.hz-(j-o.off)*Q,Q,'#1e3a6a');fxR(c,o.cx+i*Q,o.hz-(j-1-o.off)*Q,Q,'#7fb0e6');}}
   /* the eyes */const I=dead?Math.max(0,.6-dn*1.2):s.av&&s.av.t<.6||s.l.av>=0?1:s.wn!=null?.8:(p2?.55:.45),th=dead?(dn<.25?(fst(t,14)%2?2:1):0):s.bl?0:(s.av&&s.av.t<.6||s.l.av>=0?3:2);c.globalAlpha=s.p*fade;
   if(I>0||th>0)for(const sd of[-1,1])F.eye(c,o.cx+(sd*10+Math.round(s.lk||0))*Q,o.hz-(o.eyJ+1-o.off)*Q,Q,sd,I,th,p2);
   /* mist along its foot */c.globalAlpha=s.p*.7;const L0=g.sw?g.sw(0,0)[0]:0,R0=g.sw?g.sw(g.W,0)[0]:g.W;for(let x=fq(L0-Q*4,Q);x<R0+Q*4;x+=Q)for(let j=0;j<7;j++){const i=Math.round(x/Q);if(FBY[((i+fst(t,4)+64)&3)*4+((j+64)&3)]/16>(1-j/7)*.9)continue;fxR(c,x,o.hz-j*Q,Q,j<3?'#e3efff':'#c8dcf2');}
   c.restore();},
  frost(c,g,s,t){const P=g.P,k0=s.fr;if(!(k0>0))return;const k=Math.max(1,Math.round(k0*24))/24,cw=Math.round((g.R-g.L)/P),chh=Math.round((g.bot-g.top)/P),key=k+'|'+cw+'|'+chh; /* cached at 24 frost levels (v1.119: it cost 2.4 ms a frame) */
   if(s.fk!==key){s.fk=key;const cv=s.fcv2||(s.fcv2=document.createElement('canvas'));cv.width=cw;cv.height=chh;const x=cv.getContext('2d');for(let j=0;j<chh;j++)for(let i=0;i<cw;i++){const dx=Math.min(i,cw-1-i),dy=Math.min(j,chh-1-j),d=Math.min(dx,dy*1.4)+Math.min(dx,dy)*.25,lim=k*9+fhs(Math.floor(i/3),Math.floor(j/3))*4*k;if(d>lim)continue;const n=fhs(i,j);if(n<.4)continue;x.globalAlpha=Math.min(1,(lim-d)/3)*.85;x.fillStyle=FXP[n>.9?'w':n>.7?'j':n>.55?'b':'i'];x.fillRect(i,j,1,1);}}
   c.save();c.imageSmoothingEnabled=false;c.drawImage(s.fcv2,g.L,g.top,cw*P,chh*P);c.restore();},
  front(c,g,s,t){const F=FXS.B_ice,P=g.P,dead=s.dnt!=null,dn=dead?s.dnt:0;F.frost(c,g,s,t);c.save();c.globalAlpha=s.p;
   /* snow heaped on the rim, melting away when beaten */const sh=Math.min(1,s.age/1.6)*(dead?Math.max(0,1-(dn-.8)/1.2):1);if(sh>0){const rim=fq(fxRim(g),P),n=Math.round((g.R-g.L)/P);for(let i=-1;i<=n;i++){const h=Math.round(sh*(1.5+fhs(Math.floor(i/3),2)*2+fhs(i,6)));if(h<=0)continue;const x=g.L+i*P;fxR(c,x,rim-(h+1)*P,P,'k');for(let j=0;j<h;j++)fxR(c,x,rim-(j+1)*P,P,j===h-1?'w':j===0?'j':'i');}}
   if(s.dnt==null||s.dnt<.4){for(let k=0;k<11;k++){const x=fq(g.L+(g.R-g.L)*(k+.5)/11,P),len=Math.round((4+(k*7)%7)*Math.min(1,s.age/1.4));for(let j=0;j<len;j++){const w=j<len*.35?1:0;fxR(c,x-(w+1)*P,g.top+j*P,P,'k',3+2*w,1);}for(let j=0;j<len-1;j++){const w=j<len*.35?1:0;fxR(c,x-w*P,g.top+j*P,P,j===len-2?'w':'i',1+2*w,1);if(w)fxR(c,x-P,g.top+j*P,P,'w');fxR(c,x+w*P,g.top+j*P,P,'j');}if(len>1&&!RMO&&(t*1.7+k*.37)%3<.25)fxR(c,x,g.top+(len+Math.floor(((t*1.7+k*.37)%3)/.25*4))*P,P,'b');}}
   c.restore();
   /* frostbite (v1.120): an icy crust round each frostbitten fruit, crystals on its face, cracks; it thins as it thaws */
   {const fb=s.l.fb||[];if(fb.length){c.save();c.globalAlpha=s.p;for(const o of fb){const r=o.r,n=Math.max(8,Math.round(r*2*Math.PI/P/1.4)),k=Math.min(1,o.t/3),sd=Math.round(o.x*7+o.y*3);const ri=Math.ceil(r/P);c.globalAlpha=s.p*(.25+.2*k);for(let j=-ri;j<=ri;j++)for(let i=-ri;i<=ri;i++){if(i*i+j*j>(r/P-.5)**2||FBY[((i+64)&3)*4+((j+64)&3)]>7)continue;fxR(c,fq(o.x,P)+i*P,fq(o.y,P)+j*P,P,'#9fd8ff');}c.globalAlpha=s.p;for(let m2=0;m2<n*1.2;m2++){const a3=m2/(n*1.2)*6.28;fxR(c,fq(o.x+Math.cos(a3)*(r+P*.6),P),fq(o.y+Math.sin(a3)*(r+P*.6),P),P,'#2e6fa8');}for(const dx of[-.35,.1,.45]){if(k<.5&&dx>0)continue;const x=fq(o.x+dx*r,P),y=fq(o.y+Math.sqrt(1-dx*dx)*r,P),L2=2+Math.round(fhs(dx*9,sd)*2);for(let q=0;q<L2;q++){fxR(c,x-P,y+q*P,P,'#2e6fa8',3,1);}for(let q=0;q<L2-1;q++)fxR(c,x,y+q*P,P,q===L2-2?'w':'i');}for(let m2=0;m2<n;m2++){if(fhs(m2,sd)>.35+.6*k)continue;const a3=m2/n*6.28,x=fq(o.x+Math.cos(a3)*(r-P*.5),P),y=fq(o.y+Math.sin(a3)*(r-P*.5),P);fxR(c,x,y,P,fhs(m2,sd+1)>.5?'w':'i');if(Math.sin(a3)>.35&&fhs(m2,sd+2)>.6)fxR(c,x,y+P,P,'j',1,fhs(m2,sd+3)>.5?2:1);}
     const nc=Math.round(2+3*k);for(let q=0;q<nc;q++){const a3=fhs(q,sd+4)*6.28,d=fhs(q,sd+5)*r*.55,x=fq(o.x+Math.cos(a3)*d,P),y=fq(o.y+Math.sin(a3)*d,P);fxR(c,x,y,P,'w');fxR(c,x-P,y,P,'i');fxR(c,x+P,y,P,'i');fxR(c,x,y-P,P,'i');fxR(c,x,y+P,P,'i');}
     if(o.t<=1&&!RMO&&fst(t,6)%2)fxR(c,fq(o.x,P),fq(o.y-r-2*P,P),P,'b');}c.restore();}}
   /* the jar avalanche in phase 2: a wall of snow sweeps down the whole jar (in step with the engine's frostbite, l.av), powder hanging behind it */
   {const av=s.l.av;if(av>=0&&av<1.1){const Q=fxBP(g),K=g.K,fy=g.top-80*K+(g.bot-g.top+80*K)*Math.min(1,av/.8),st=RMO?0:fst(t,12),pf=Math.max(0,1-av/1.1);c.save();c.globalAlpha=s.p*.55*pf;for(let y=fq(g.top-80*K,Q);y<fy-6*Q;y+=Q)for(let x=fq(g.L,Q);x<g.R;x+=Q){const i=Math.round(x/Q),j=Math.round(y/Q);if(FBY[((i+64)&3)*4+((j+st+64)&3)]/16>.5*(1-(fy-y)/(g.bot-g.top+80*K)))continue;fxR(c,x,y,Q,'#ffffff');}
     c.globalAlpha=s.p*Math.min(1,(1.1-av)/.3);const m=new Map();if(av<.95)for(let x=fq(g.L,Q);x<g.R+Q;x+=Q){const i=Math.round(x/Q),h=6+Math.round(4*Math.sin(i*.5+st*.9)+3*fhs(i,st)),bj=Math.round(fy/Q);for(let j=-h;j<=1;j++){const v=(j+h)/(h+1);m.set(i+','+(bj+j),v>.85?'#8fb0d8':v>.55?'#c8dcf2':v<.2?'#ffffff':'#eef5ff');}}fxBlobI(c,0,0,Q,m,s.swc=s.swc||{},1);c.restore();}}
  /* the avalanche: a billowing wave of snow pouring down the face to your hand, a powder cloud behind it */
   const a=s.av;if(a&&a.t<1.25){const o=F.geo(s,g),Q=o.Q,pth=F.path(s,g,o,s.l),u=Math.min(1,a.t/.5),uf=u*u*(3-2*u),ut=a.t<.5?Math.max(0,uf-.42):Math.min(1,(a.t-.5)/.45),big=s.p2t!=null?1.3:1,m=new Map(),st=RMO?0:fst(t,12);
    if(ut<uf||a.t<.5){for(let k=0;k<=24;k++){const v=ut+(uf-ut)*k/24,[qx,qy]=pth(v),r0=(2+8*v)*big*(.55+.45*k/24);for(let b=0;b<3;b++){const r=r0*(b?.6:1),px=qx+(b?(fhs(k,b+st)-.5)*r0*1.4*Q:0),py=qy-(b?r0*(.5+.4*fhs(k+3,b+st))*Q:0),bi=Math.round(px/Q),bj=Math.round(py/Q),rc=Math.ceil(r)+1;for(let j=-rc;j<=rc;j++)for(let i=-rc;i<=rc;i++){const d=Math.hypot(i,j),lim=r*(.72+.4*fhs(bi+i+st*2,bj+j+st));if(d>lim)continue;const key=(bi+i)+','+(bj+j),sh2=(i*.5+j*.85)/Math.max(1,r),col=sh2>.55?'#8fb0d8':sh2>.15?'#c8dcf2':sh2<-.45?'#ffffff':'#eef5ff';if(!m.has(key)||b===0&&col!=='#ffffff')m.set(key,col);}}}}
    c.save();c.globalAlpha=s.p;fxBlobI(c,0,0,Q,m,s.avc=s.avc||{},1);
    /* the powder cloud left behind, fading */const pf=Math.max(0,1-Math.max(0,a.t-.5)/.75);c.globalAlpha=s.p*.6*pf;for(let k=0;k<=16;k++){const v=Math.max(0,uf-.6)+(uf)*k/16*.9;if(v>uf)break;const[px,py]=pth(v),r=(5+10*v)*big,bi=Math.round(px/Q),bj=Math.round(py/Q)-Math.round(r*.4);for(let j=-Math.ceil(r);j<=Math.ceil(r);j++)for(let i=-Math.ceil(r);i<=Math.ceil(r);i++){if(i*i+j*j>r*r)continue;if(FBY[((bi+i+64)&3)*4+((bj+j+64)&3)]/16>.35*(1-Math.hypot(i,j)/r))continue;fxR(c,(bi+i)*Q,(bj+j)*Q,Q,'#ffffff');}}
    c.restore();}},
  ev(s,n,o,A,g){if(n==='aval'&&s.l.p){s.av={t:0};if(!RMO){A.jsA=3*g.K;A.jsT=.7;}return;}
   if(n==='fbx'){const P=g.P;A.add({k:'fn',x:o.x,y:o.y,T:.3,fa:.2,d:(c,q,g2)=>{const r=(o.r||20)*(1+q.t*3),P2=g2.P;for(let a2=0;a2<6.28;a2+=.26)fxR(c,fq(q.x+Math.cos(a2)*r,P2),fq(q.y+Math.sin(a2)*r,P2),P2,q.t<.15?'w':'j');}});
    for(let k=0;k<12;k++){const a2=k/12*6.28+Math.random()*.4,v=120+Math.random()*160,sh=k%3;A.add({k:'fn',x:o.x+Math.cos(a2)*(o.r||20)*.5,y:o.y+Math.sin(a2)*(o.r||20)*.5,vx:Math.cos(a2)*v,vy:Math.sin(a2)*v-80,g:700,T:.7+Math.random()*.3,fa:.6,d:(c,q,g2)=>{const P2=g2.P,f2=fst(q.t,12)%2,cl=sh?['k','w','j']:['k','j','b'],pts=f2?[[0,0],[1,0],[0,1]]:[[0,0],[0,1],[1,1]];for(const[i,j]of pts){fxR(c,fq(q.x,P2)+(i-1)*P2,fq(q.y,P2)+(j-1)*P2,P2,cl[0],3,3);}for(const[i,j]of pts)fxR(c,fq(q.x,P2)+i*P2,fq(q.y,P2)+j*P2,P2,(i+j)%2?cl[2]:cl[1]);}});}return;}
   if(n!=='freeze'||!s.l.p)return;A.burst(o.x,o.y,['w','i','j'],8,{v:90,T:.45});for(let k=0;k<8;k++){const a=k*Math.PI/4;A.add({k:'fn',x:o.x,y:o.y,T:.45,fa:.4,a,d:(c,q,g)=>{const P=g.P,r=(o.r||20)*(1+q.t*2.2);fxLn(c,q.x+Math.cos(q.a)*r*.6,q.y+Math.sin(q.a)*r*.6,q.x+Math.cos(q.a)*r,q.y+Math.sin(q.a)*r,P,FXP.b);fxR(c,q.x+Math.cos(q.a)*r,q.y+Math.sin(q.a)*r,P,'w');}});}}},
 /* The Thief: tiptoes in along the rim with his sack on his back, then crouches and leaps up out of sight to swipe your leftmost charm (it goes dark up in the header) and drops back with a fatter sack.
    He glances about while he waits. Phase 2: another leap for a second charm. Beaten: he drops the sack, it bursts in sparkles as your charms come back, and he runs */
 B_thief:{home(g){return fq(fxRX('B_thief',.28,60,g),fxBP(g));},
  /* the Den (v1.117, the user's ask: keep the Thief, give him a backdrop like the ATO): a crooked brick tenement looms behind the jar, a pawn shop on its ground floor. A black bandit mask is tied across its top floor, its two round windows are shifty eyes that dart about, watch the Thief and look up when he leaps for your charm; its pawn shop window is a sly smirk with barred teeth and one gold tooth. A neon PAWN sign flickers over it, three gold balls hang from a bracket, a fire escape zigzags down one side, a water tower shaped like a loot sack (with a $) stands on the roof, washing sways on a line to the chimney. Police searchlights sweep the sky behind it. When the Thief lands with your charm it snickers: the smirk chatters open, the eyes squeeze shut, the windows flicker, it shakes. Phase 2: red and blue police lights flash across its face, its eyes glint red, an alarm bell rings on its wall. Beaten: the searchlights lock onto it, the mask slips off to show frightened eyes, the sign shorts out, the windows go dark and it sinks behind the jar */
  denX(g){return fq(g.L+(g.R-g.L)*.68,fxBP(g));},
  dpal(fl,fc){const o={B:'#5a3242',b:'#4a2838',m:'#2e1a28',h:'#74445a',S:'#3a2434',s:'#6a5a6e',W:'#1e1a30',w:'#ffd43b',y:'#fff2a8',K:'#141018',k:'#2a1a3a',E:'#fff6c8',e:'#d8c060',P:'#ff4d8d',p:'#7a2848',G:'#ffd43b',g:'#c09020',T:'#e8e0d0',t:'#9a8a90',M:'#120a14',R:'#c8323c',r:'#7a1a24',X:'#8a8a9a',x:'#4a4a5a',C:'#4cc9f0',c:'#e63946',n:'#6e4420',N:'#9a6232',q:'#ffffff',Z:'#ff3030'};if(fl>0&&fc){for(const q in o)if(q!=='k'&&q!=='K'&&q!=='M')o[q]=fxHx(o[q],fc,fl);}return o;},
  /* the police searchlights behind it: two dithered beams sweeping from below the horizon, locking onto it when it is beaten */
  beams(c,g,s,t,x0,rim,Q,dead,dn){const hz=fq(rim+8*Q,Q),L0=g.sw?g.sw(0,0)[0]:0,R0=g.sw?g.sw(g.W,0)[0]:g.W;
   for(const[n,bx]of[[0,L0+(R0-L0)*.12],[1,L0+(R0-L0)*.94]]){let a=-Math.PI/2+Math.sin(t*.45+n*2.1)*.55;if(dead){const ta=Math.atan2(rim-32*Q-hz,x0-bx),u=Math.min(1,dn/.6);a=a+(ta-a)*u;}
    c.fillStyle=n?'#e8f4ff':'#fff6d8';for(let k=4;k<90;k+=1){const w=1+Math.floor(k*.11),x=bx+Math.cos(a)*k*Q,y=hz+Math.sin(a)*k*Q;if(y<-g.H*.4)break;for(let q=-w;q<=w;q++){const qx=x-Math.sin(a)*q*Q,qy=y+Math.cos(a)*q*Q,ii=Math.round(qx/Q),jj=Math.round(qy/Q);if(FBY[((ii+64)&3)*4+((jj+64)&3)]/16>.42-k*.003)continue;c.fillRect(ii*Q,jj*Q,Q,Q);}}}},
  bg(c,g,s,t){const F=FXS.B_thief,Q=fxBP(g),x0=F.denX(g),rim=fq(fxRim(g),Q),dead=s.dnt!=null,dn=dead?s.dnt:0,p2=s.p2t!=null&&!dead,rs=s.ars||0;if(rs<.02||!(s.p>0))return;
   const u=fxArU(s);if(u>0){c.save();c.globalAlpha=s.p*Math.ceil(Math.min(1,u)*3)/3*.22;F.beams(c,g,s,t,x0,rim,Q,dead,dn);c.restore();}
   const pf=(p2||(dead&&dn<1.6))&&!RMO,fc=pf?(fst(t,4)%2?'#ff2a3a':'#2a6aff'):null,fl=pf?.32:0,pl=F.dpal(fl,fc),
    dy=-2+Math.round(Math.pow(1-rs,2)*47)+(dead&&dn>1.3?Math.round((dn-1.3)*20):0),snk=s.snk>0&&!dead,jit=snk&&!RMO?(fst(t,12)%2?1:-1):0,
    m=new Map(),lean=j=>Math.round(Math.max(0,j)/15),set=(i,j,r)=>m.set(Math.round(i+lean(j)+jit)+','+(-Math.round(j-dy)),r),on=(i,j)=>!dead||fhs(i,j)>Math.min(1,dn*1.3);
   /* the brick walls, a dark left edge and a lit right edge, a stone cornice */
   for(let j=-3;j<=38;j++)for(let i=-20;i<=20;i++){const row=Math.floor((j+3)/2),br=((i+(row%2)*2)%4+4)%4===0||(j+3)%2===1&&(i+row)%7===0;let r=(j+3)%2===0&&false?'m':br?'m':((i*7+j*3)%11===0?'h':'B');if(i<=-19)r='b';if(i>=19)r='h';if(j>=37)r=j===38?'s':'S';set(i,j,r);}
   /* the roof: a chimney, the water tower shaped like a loot sack with a $, a washing line between them */
   for(let j=39;j<=46;j++)for(let i=-15;i<=-12;i++)set(i,j,j===46?'S':((i+j)%3?'B':'m'));for(let i=-16;i<=-11;i++)set(i,47,'S');
   for(const lx of[7,15])for(let j=39;j<=43;j++){set(lx,j,'x');if(j===41)for(let i=7;i<=15;i++)set(i,j,'x');}
   const sackB=44;for(let dj=0;dj<=9;dj++){const w=dj<7?Math.round(6*Math.sqrt(Math.max(0,1-((dj-3.2)/4.6)**2)))+1:dj===7?1:dj===8?2:3;for(let i=-w;i<=w;i++){let r=i<=-w+1&&dj<7?'N':i>=w-1?'n':'N';if(dj===7)r='n';set(11+i,sackB+dj,r);}}
   ['.###.','#.#..','.###.','..#.#','.###.'].forEach((row,r)=>{for(let q=0;q<5;q++)if(row[q]==='#')set(9+q,sackB+5-r,'G');});set(11,sackB+6,'G');set(11,sackB,'G');
   const sw=RMO?0:Math.round(Math.sin(t*1.8)*1);for(let i=-11;i<=5;i++){const v=(i+11)/16,y=46-Math.round(Math.sin(Math.PI*v)*3)+(Math.abs(v-.5)<.3?sw:0);set(i,y,'t');if(i===-7||i===-6){set(i,y-1,'R');set(i,y-2,'R');set(i,y-3,'q');}if(i===-2){for(let a=-1;a<=1;a++)for(let b=1;b<=3;b++)set(i+a,y-b,b===2?'q':'C');}if(i===2||i===3){set(i,y-1,'y');set(i,y-2,'y');}}
   /* the fire escape down the right side */for(let j=4;j<=34;j++){const f=Math.floor(j/6);set(20+1,j,'k');if(j%6===0)for(let i=15;i<=21;i++)set(i,j,'k');const zi=f%2?16+(j%6):21-(j%6);if(j%6)set(zi,j,'x');}
   /* the bandit mask over the top floor, its ties fluttering off the left side; the eyes: round lit windows with shifty pupils */
   const lk=s.dlk||[-1,0],mdrop=dead?Math.min(8,Math.max(0,(dn-.35)/.5)*8):0,squint=snk&&s.snk>.2;
   for(let i=-19;i<=19;i++){const ai=Math.abs(i),top=35-(ai<5?1:0)+Math.round(ai/9),bot=27+(ai<4?2:0);for(let j=bot;j<=top;j++)set(i,j-mdrop,j===top||j===bot?'k':'K');}
   for(const[n,yy]of[[0,32],[1,29]]){for(let k=1;k<=7;k++){const w=RMO?0:Math.round(Math.sin(t*7+k*.8+n*1.4)*1.2);set(-19-k,yy-mdrop+w+Math.round(k*.3*(n?-1:1)),'K');set(-19-k,yy-mdrop+w+1+Math.round(k*.3*(n?-1:1)),'K');}}
   for(const sd of[-1,1]){const cx=sd*8,cy=31;for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const d=i*i+j*j;if(d>18.5)continue;let r=d>13?'k':j>1?'e':'E';if(squint&&!dead){r=j<-1||j>1?'K':(j===0?'k':'K');}if(dead&&j>-3&&d<=13)r=j>1?'e':'E';set(cx+i,cy+j,r);}
    if(!squint){const big=dead,pr=big?0:1,px=cx+(big?0:lk[0]*2),py=cy+(big?0:lk[1]*2);for(let a=-pr;a<=pr+(big?0:0);a++)for(let b=-pr;b<=pr;b++)set(px+a,py+b,'k');if(!big)set(px-sd,py+1,'q');if(p2&&!big){set(px,py,'Z');}if(big)set(px,py,'k');}
    if(!dead)for(let k=0;k<=5;k++)set(cx+sd*(k-2),36-mdrop+Math.round((sd>0?5-k:k)*.4),'k');} /* angled brows on the mask: a sly look */
   /* the middle floors: windows, lit at random, flickering as it snickers */
   for(let j=16;j<=21;j+=5)for(let i0=-17;i0<=13;i0+=5){const lit=on(i0,j)&&(fhs(i0+3,j+Math.floor(t*.35))>.42)!==(snk&&fst(t,10)%2&&fhs(i0,j)>.5);for(let a=0;a<3;a++)for(let b=0;b<3;b++)set(i0+a,j+b,a===1?'m':lit?(b===2?'w':'y'):'W');set(i0-1,j-1,'S');set(i0+3,j-1,'S');for(let a=-1;a<=3;a++)set(i0+a,j-1,'S');}
   /* the PAWN sign: pink neon letters on a dark board, flickering, shorting out when beaten */
   const sOn=dead?(dn<.8&&fst(t,14)%3===0):!(fst(t+.3,9)%23===0),ltr={P:['###','#.#','###','#..','#..'],A:['.#.','#.#','###','#.#','#.#'],W:['#...#','#...#','#.#.#','#.#.#','.#.#.'],N:['#..#','##.#','#.##','#..#','#..#']};
   for(let j=7;j<=13;j++)for(let i=-10;i<=10;i++)set(i,j,j===7||j===13||Math.abs(i)===10?'k':'M');['P','A','W','N'].forEach((ch,n)=>{const gl=ltr[ch],ox=[-9,-5,-1,5][n];for(let r=0;r<5;r++)for(let q=0;q<gl[r].length;q++)if(gl[r][q]==='#')set(ox+q,12-r,sOn&&!(n===2&&fst(t,7)%11===0)?'P':'p');});
   /* the three gold balls of a pawnbroker on a bracket */for(let i=20;i<=25;i++)set(i,24,'x');set(24,23,'x');for(const[bi,bj]of[[22,20],[26,20],[24,17]])for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)set(bi+a-2,bj+b+1,a<0&&b>0?'y':a>0&&b<0?'g':'G');
   /* the alarm bell, ringing in phase 2 */if(s.p2t!=null&&!(dead&&dn>1.5)){const rg=pf&&fst(t,16)%2?1:0;for(let a=-2;a<=2;a++)for(let b=-2;b<=1;b++)if(a*a+(b+.5)*(b+.5)<=5)set(-17+a+rg,6+b,b===-2?'r':'R');set(-17+rg,4,'G');}
   /* the smirk: the pawn shop window, barred teeth, one gold tooth; it opens and chatters as it snickers, flips to a frown when beaten */
   const fr=dead&&dn>.25,open=snk?(fst(t,12)%2?3:2):p2?1:0;for(let i=-16;i<=15;i++){const v=(i+16)/31,top=fr?5-Math.round(Math.sin(Math.PI*v)*3):5-Math.round(Math.sin(Math.PI*v)*2)+Math.round(v*2),bot=fr?2-Math.round(Math.sin(Math.PI*v)*3):top-2-Math.round(Math.sin(Math.PI*v)*(1+open));
    for(let j=bot;j<=top;j++){let r='M';if(j===top||j===bot)r='k';else if(j===top-1)r=i%2?'T':(i===5?'G':'t');else if(j===bot+1&&top-bot>3)r=i%2?'T':'t';set(i,j,r);}set(i,top+1,'S');}
   for(let i=-3;i<=3;i++)set(i,-2,'n');for(let j=-3;j<=0;j++){set(-3,j,'n');set(3,j,'n');for(let i=-2;i<=2;i++)set(i,j,j===-1&&i===1?'G':'N');} /* the shop door under it */
   const o=new Map();for(const[k,v]of m){if(+k.split(',')[1]>2)continue;o.set(k,pl[v]||v);}
   c.save();c.globalAlpha=s.p;fxBlobI(c,x0,rim,Q,fxFade(o,Math.min(1,s.age/1.2)*(dead&&dn>2.3?Math.max(0,1-(dn-2.3)/.7):1)),s.dcv=s.dcv||{});
   /* the eyes and the sign glow */if(!dead&&s.age>1.2){c.globalAlpha=s.p*(p2?.34:.22);for(const sd of[-1,1])for(let a=0;a<6.28;a+=.4)fxR(c,x0+Math.round(sd*8+lean(31)+jit+Math.cos(a)*6)*Q,rim-Math.round(31-dy+Math.sin(a)*6)*Q,Q,p2?'#ff3030':'#fff2a8');if(sOn){c.globalAlpha=s.p*.18;for(let i=-11;i<=11;i+=1){fxR(c,x0+(i+lean(10)+jit)*Q,rim-(14-dy)*Q,Q,'#ff4d8d');fxR(c,x0+(i+lean(10)+jit)*Q,rim-(6-dy)*Q,Q,'#ff4d8d');}}}
   c.restore();},
  tick(s,g,dt,A){bossT(s,dt);const P=fxBP(g),home=FXS.B_thief.home(g),rim=fxRim(g),want=(s.l.ids||[]).length;s.ars=fxA(s.ars||0,1,dt/1.5);if(s.snk>0)s.snk-=dt;{const k=Math.floor((s.age||0)/.9)%5;s.dlk=s.st==='jump'||s.st==='crouch'?[-1,1]:k===3?[1,0]:k===4?[0,-1]:[-1,0];}if(s.age<.05||s.x==null){s.x=-50;s.got=0;s.st='in';s.y=0;s.bag=3;s.dir=1;}
   if(s.dnt!=null&&s.st!=='run'){s.st='run';s.dir=-1;s.sx=s.x-5*P;A.burst(s.sx,rim-10*P,['y','w','h','b'],16,{v:150,vy:-80,T:.7});for(let k=0;k<4;k++)A.add({k:'star',x:s.sx+(Math.random()-.5)*30,y:rim-12*P-Math.random()*40,T:.6,dl:k*.08,col:'y'});}
   if(s.st==='in'){s.x+=dt*80;if(s.x>=home){s.x=home;s.st='idle';s.w=.5;}}
   else if(s.st==='idle'){s.w-=dt;if(s.w<=0&&s.got<want){s.st='crouch';s.w=.28;}}
   else if(s.st==='crouch'){s.w-=dt;if(s.w<=0){s.st='jump';s.vy=-1250;}}
   else if(s.st==='jump'){s.vy+=1900*dt;s.y+=s.vy*dt;if(s.y<-rim-40&&!s.sw){s.sw=1;s.got++;}if(s.vy>0&&s.y>=0){s.y=0;s.sw=0;s.st='land';s.w=.18;s.bag+=1.2;s.snk=1.1;A.burst(s.x,rim,['s','d','c'],8,{v:90,vy:-30,T:.4,s:1});}}
   else if(s.st==='land'){s.w-=dt;if(s.w<=0){s.st='idle';s.w=.7;}}
   else if(s.st==='run'){s.x-=dt*230;}},
  front(c,g,s,t){if(s.x==null)return;const P=fxBP(g),rim=fxRim(g),x=s.x,y=rim+Math.round(s.y/P)*P;c.save();c.globalAlpha=s.p;
   let fr='thS',fl=s.dir<0;if(s.st==='in'||s.st==='run')fr=['thW1','thS','thW2','thS'][fst(t,s.st==='run'?12:6)%4];else if(s.st==='crouch'||s.st==='land')fr='thC';else if(s.st==='jump')fr='thJ';else if(s.st==='idle')fl=fst(t,.8)%3===1;
   if(s.st!=='run'){const bz=Math.round(Math.min(6,s.bag)),bx=x+(fl?5:-5)*P,by=y-(fr==='thC'?7:9)*P-bz*.3*P;fxSack(c,bx,by,P,bz,0);}
   fxS(c,fr,x,y,P,{fl});if(s.st==='jump'&&s.vy<0&&!RMO){c.globalAlpha=s.p*.5;for(let k=1;k<4;k++)fxR(c,x+(k%2?-3:3)*P,y+k*5*P,P,'s',1,3);}c.restore();
   if(s.st==='jump'&&s.y<-rim+10){c.save();for(let k=0;k<3;k++)fxStar(c,x+(k-1)*14,6+(k%2)*8,g.P,[1,2,3,2][fst(t,12)%4],'y');c.restore();}},
  ev(){}},
  /* The Melon Queen (v1.113, the user's pick of four: a queen on a throne behind the jar, no rule change): a towering watermelon-headed queen sits on a tufted gold throne, a lace fan collar behind her head, an ermine stole on a rind-green gown with a watermelon stomacher, a jewelled crown; her eyes follow your fruit. Over the rim she holds a ruby sceptre in one gloved hand and points the other at her Watermelon as it drops in, trailing gold. The jar becomes her throne room (banners, a red carpet). Phase 2: her rind splits into a seed-toothed maw, her eyes burn, the crown and the orb glow red-hot, the jar shakes and she hurls her rock. Beaten: the crown pops off and rolls into the jar, the sceptre drops, her head cracks open in a burst of seeds and she sinks behind the jar with her throne */
  B_melon:{
  pal(hot,t){const f=hot&&!RMO&&fst(t,6)%2;return{G:hot?(f?'#ff9a2e':'#ffb84a'):'#f2c230',g:hot?'#c2410c':'#b8860b',Y:hot?'#ffe08a':'#fff0a0',V:'#b3203a',v:'#7a1028',M:'#7cd65a',m:'#3fa03a',D:'#1f6a2a',H:'#c4f59a',x:'#2c7a2e',F:'#ff4d6a',f:'#a8182e',S:'#1d1020',W:'#ffffff',w:'#d9d4e4',E:'#f8f6f0',L:'#fdf6e6',l:'#d8c8a8',I:'#1d1020',q:'#ff3030',P:'#ff8fab',R:'#e63946',r:'#8a1424',J:hot?(f?'#ff5a1f':'#ff3030'):'#e63946',B:'#4cc9f0',N:'#40c057',T:'#24713a',t:'#164a26',U:'#3c9a4e',p:'#e8f5c8',y:'#ffe066',A:'#f2c230',a:'#b8860b',Z:'#fff0a0'};},
  /* where everything is this frame, in cells from the jar centre on the rim (j up; dy = the rise and the sink, so = her bob) */
  pose(s,g,t){const Q=fxBP(g),x0=fq(g.L+(g.R-g.L)*.5,Q),rim=fq(fxRim(g),Q),l=s.l,dead=s.dnt!=null,dn=dead?s.dnt:0,p2=s.p2t!=null&&!dead,ea=v=>v<=0?0:v>=1?1:v*v*(3-2*v),
    rs=s.rs||0,sk=dead&&dn>1.1?Math.min(1,(dn-1.1)/1.6):0,dy=Math.round(Math.pow(1-rs,2)*52+sk*sk*56),bob=RMO||dead?0:fst(t,1.1)%2,so=bob,
    th=s.th!=null&&s.th>=0?s.th:-1,rg=(p2&&s.p2t<1.2)||th>=0,shk=((p2&&s.p2t<.5)||(dead&&dn>.9&&dn<1.3))&&!RMO?(fst(t,12)%2?1:-1):0,hc=24,LS=[-12,12],RS=[12,12],
    tw=l.hx!=null?l.hx:g.W/2,look=dead?0:Math.max(-1,Math.min(1,Math.round((tw-x0)/Q/12))),toC=(x,y)=>[(x-x0)/Q,(rim-y)/Q+dy-so];
   let RH=[16,3+(RMO?0:fst(t,2.5)%3===0?1:0)];
   if(s.qx!=null&&s.pt>0){const tc=toC(s.qx,s.qy),v=[tc[0]-RS[0],tc[1]-RS[1]],d=Math.hypot(v[0],v[1])||1,k=Math.min(1,18/d),Hp=[RS[0]+v[0]*k,RS[1]+v[1]*k],a=ea(s.pt);RH=[RH[0]+(Hp[0]-RH[0])*a,RH[1]+(Hp[1]-RH[1])*a];}
   if(th>=0&&s.tx!=null){const tc=toC(s.tx,s.ty),v=[tc[0]-RS[0],tc[1]-RS[1]],d=Math.hypot(v[0],v[1])||1,Hf=[RS[0]+v[0]/d*18,RS[1]+v[1]/d*18],Hu=[17,23];
    RH=th<.12?[RH[0]+(Hu[0]-RH[0])*ea(th/.12),RH[1]+(Hu[1]-RH[1])*ea(th/.12)]:th<.26?[Hu[0]+(Hf[0]-Hu[0])*ea((th-.12)/.14),Hu[1]+(Hf[1]-Hu[1])*ea((th-.12)/.14)]:[Hf[0]+(RH[0]-Hf[0])*ea((th-.26)/.5),Hf[1]+(RH[1]-Hf[1])*ea((th-.26)/.5)];}
   if(dead){const a=ea(dn/.3);RH=[RH[0]+(19-RH[0])*a,RH[1]+(24-RH[1])*a];}
   const LH=dead?[-19+0,24*ea(dn/.3)+3*(1-ea(dn/.3))]:[-16,3+(RMO?0:(fst(t,1.1)%2))];
   return{Q,x0,rim,l,dead,dn,p2,dy,so,shk,hc,look,LS,RS,LH,RH,sk,rg,ag:p2||rg,shock:dead&&dn<2.2,crk:dead&&dn>.9,hot:p2||(dead&&dn<.3&&s.p2t!=null),toC};},
  /* the throne and her body, behind the jar (fx.arena calls bg before the jar is drawn): only what is above the rim shows */
  bg(c,g,s,t){if(!(s.rs>.02))return;const F=FXS.B_melon,P0=F.pose(s,g,t),{Q,x0,rim,dy,so,shk,hc,look,dead,dn,ag,shock,crk,p2}=P0,pl=F.pal(P0.hot,t),m=new Map(),
    setT=(i,j,r)=>m.set(Math.round(i)+','+(-Math.round(j-dy)),r),set=(i,j,r)=>m.set(Math.round(i)+','+(-Math.round(j+so-dy)),r),hx=shk;
   /* the throne: a tufted velvet back in an arched gold frame, posts with ball finials */
   for(let i=-22;i<=22;i++){const a=Math.abs(i);if(a>=20){for(let j=-3;j<=33;j++)setT(i,j,a===22?'a':a===20?(i<0?'Z':'a'):j%6===0?'a':'A');for(let jj=-2;jj<=2;jj++)for(let ii=-2;ii<=2;ii++)if(ii*ii+jj*jj<=4.3)setT(Math.sign(i)*21+ii,36+jj,ii<0&&jj>0?'Z':ii>0||jj<-1?'a':'A');setT(Math.sign(i)*21,39,'A');continue;}
    const top=Math.round(36+4*Math.cos(i/19*Math.PI/2));for(let j=-3;j<=top;j++){const u=i+60,v=j+60,c1=(u+v)%6===0,c2=(u-v+120)%6===0;let r;
     if(top-j<2||a>=18)r=top-j===0||a===19?'a':a===18||top-j===1?(i<0?'Z':'A'):'A';else r=c1&&c2?'A':c1||c2?'v':'V';setT(i,j,r);}}
   for(let k=-1;k<=1;k++)setT(k,41,'A');setT(0,42,'V');
   /* the lace fan collar behind her head */
   for(let j=15;j<=hc+5;j++)for(let i=-15;i<=15;i++){const d=Math.hypot(i,j-(hc-7));if(d>14.5)continue;const an=Math.atan2(j-(hc-7),i),rb=Math.abs(((an*180/Math.PI)%14+14)%14-7)<1.2;set(i+hx*.5,j,d>13.5?(Math.round(an*9)%2?'G':'g'):rb?'l':(i+j)%3===0&&d>9?'l':'L');}
   /* the gown: rind green with wavy stripes, an ermine stole, a watermelon stomacher with seeds, a gold necklace with a ruby */
   for(let j=-3;j<=15;j++){const w=j>=13?(j>=15?13:15):Math.min(16,12+Math.floor((j+3)/4)),v=1+(j+3)*.3;for(let i=-w;i<=w;i++){const a=Math.abs(i);let r;
     if(a<=v&&j<=12)r=a>v-1?'f':((i*7+j*3+77)%9===0)?'S':'F';else if(a<=v+1&&j<=12)r='G';
     else if(j>=9&&a>=7)r=((i*3+j*5+99)%7===0)&&j<14?'S':i>=w-1?'w':'E';
     else r=i<=-w+1?'U':i>=w-1?'t':((i+Math.round(Math.sin(j*.6)*1.3)+60)%5===0)?'t':'T';set(i,j,r);}}
   for(let i=-6;i<=6;i++){const a=Math.abs(i);set(i,12-Math.round(a<=5?(5-a)*.5:0)+(a>5?0:0),a%2?'G':'Y');}for(const[i,j,r]of[[0,9,'J'],[-1,9,'g'],[1,9,'g'],[0,8,'J'],[0,7,'g']])set(i,j,r);
   for(let j=14;j<=17;j++)for(let i=-2;i<=2;i++)set(i+(j>15?hx:0),j,i===2?'x':'m');
   /* the head: a watermelon, stripes along its meridians, a highlight top left */
   for(let dj=-10;dj<=10;dj++){const rw=10.4*Math.sqrt(Math.max(0,1-(dj/10.6)**2));for(let i=-11;i<=11;i++){if(Math.abs(i)>rw+.45)continue;const u=Math.asin(Math.max(-1,Math.min(1,i/(rw+.6))))/(Math.PI/2),sp=u*2.1+Math.sin(dj*.75)*.07+.5,st=((sp%1)+1)%1<.3,fc=(i/7.8)**2+((dj+2)/7.6)**2<1;
     let r=st?(fc?'m':'D'):'M';if(!st&&(i+5)*(i+5)+(dj-6)*(dj-6)<=4)r='H';if(i>=rw-1.2)r=st?'D':'m';if(i>=rw-.4)r='x';set(i+hx,hc+dj,r);}}
   /* the face */
   const E=(i,j,r)=>set(i+hx,hc+j,r);
   for(const sd of[-1,1]){const st=(sd<0?-5:2)+1+look;
    if(shock){for(let a=2;a<=6;a++)for(let j=-1;j<=2;j++)E(sd*a,j,'W');E(st,0,'I');E(st+1,0,'I');E(st,1,'I');E(st+1,1,'I');for(let a=1;a<=6;a++)E(sd*a,a===1||a===6?5:6,'I');}
    else{const sq=(sd<0?-5:3)+look;for(let a=2;a<=6;a++){E(sd*a,-1,p2?'y':'W');E(sd*a,0,p2?'y':'W');E(sd*a,1,'x');E(sd*a,2,'I');}for(const q of[sq,sq+1]){E(q,-1,p2?'r':'I');E(q,0,p2?'q':'I');}if(!p2)E(sq,0,'W');E(sd*7,2,'I');E(sd*7,3,'I');E(sd*8,3,'I');E(sd*1,1,'I');
     for(let a=1;a<=7;a++)E(sd*a,ag?4+Math.round((a-1)*.55):a<=1?5:a<=5?6:5,'I');}
    E(sd*7,-3,'P');E(sd*8,-3,'P');E(sd*7,-4,'P');E(sd*8,-4,'P');}
   E(0,-2,'x');E(1,-2,'x');E(1,-3,'x');E(0,-3,'D');E(5,-5,'S');
   if(shock){for(const[i,j]of[[-1,-5],[0,-5],[1,-5],[-2,-6],[2,-6],[-2,-7],[2,-7],[-1,-8],[0,-8],[1,-8]])E(i,j,'r');for(const[i,j]of[[-1,-6],[0,-6],[1,-6],[-1,-7],[0,-7],[1,-7]])E(i,j,'S');}
   else if(p2){for(let i=-7;i<=7;i++){const h=Math.round(2.8*Math.sqrt(Math.max(0,1-(i/7.6)**2)));for(let j=-6-h;j<=-6+h;j++){const e=j===-6-h||j===-6+h||Math.abs(i)===7;E(i,j,e?'p':Math.abs(j+6)<=1&&Math.abs(i)<5?'f':'F');}
     if(i%2===0&&h>0){E(i,-6+h-1,'S');}else if(h>1)E(i,-6-h+1,'S');}}
   else{for(let i=-3;i<=2;i++)E(i,-6,'R');E(3,-5,'R');E(4,-4,'r');E(-4,-6,'r');for(let i=-2;i<=1;i++)E(i,-7,'r');for(let i=-2;i<=1;i++)E(i,-8,'R');E(-1,-7,'P');E(0,-6,'r');}
   if(crk){const o2=Math.min(2,(dn-.9)*3);for(let dj=-10;dj<=10;dj++){const ci=Math.round(Math.sin(dj*1.3)*1.4);for(let w=0;w<=o2;w++){E(ci-w,dj,w===Math.floor(o2)?'p':'F');E(ci+w,dj,w===Math.floor(o2)?'p':'F');}E(ci,dj,'f');if(dj%3===0)E(ci+1,dj,'S');}}
   /* the crown: a velvet cap, five points with pearls, a band of jewels (off once she is beaten) */
   if(!dead){const cb=hc+9;for(let i=-5;i<=5;i++)for(let j=cb+3;j<=cb+5-Math.floor(Math.abs(i)/3);j++)E(i-hx+hx,j-hc,'V');
    const PT=[[-6,4],[-3,5],[0,6],[3,5],[6,4]];for(let i=-7;i<=7;i++){let h=0;for(const[p,hp]of PT)h=Math.max(h,hp-Math.abs(i-p)*1.7);h=Math.round(h);for(let j=cb+3;j<=cb+2+h;j++)E(i,j-hc,i===-7||i<0&&j===cb+3?'Y':i===7?'g':'G');}
    for(const[p,hp]of PT)E(p,cb+3+hp-hc,'W');E(0,cb+10-hc,'J');
    for(let i=-7;i<=7;i++){E(i,cb-hc,'g');E(i,cb+1-hc,i%5===0?['J','B','N'][((i/5)+1)|0]:Math.abs(i)%5===3?'W':'G');E(i,cb+2-hc,i<0?'Y':'G');}}
   const o=new Map();for(const[k,v]of m){if(+k.split(',')[1]>2)continue;o.set(k,pl[v]||v);}
   c.save();c.globalAlpha=s.p;fxBlobI(c,x0,rim,Q,fxFade(o,Math.min(1,s.age/.9)*(P0.sk>0?Math.max(0,1-P0.sk*1.15):1)),s.cvb=s.cvb||{});c.restore();},
  /* the jar becomes her throne room: a stone wall, two banners with her melon, a red carpet up the floor */
  back(c,g,s,t){const u=fxArU(s);if(u<=0)return;const P=g.P,w=Math.ceil((g.R-g.L)/P),h=Math.ceil((g.bot-g.top)/P),key=w+','+h;
   if(s.lk!==key){s.lk=key;const cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d'),R=(c0,y0,ww,hh,col)=>{x.fillStyle=col;x.fillRect(c0,y0,ww,hh);};R(0,0,w,h,'#f0e0c8');
    for(let j=0;j<h;j+=7){R(0,j,w,1,'#d8c0a0');for(let i=((j/7)%2)*6;i<w;i+=12)R(i,j,1,7,'#d8c0a0');}
    const bw=Math.max(10,Math.floor(w*.17)),bh=Math.floor(h*.36);for(const sd of[0,1]){const b0=sd?w-6-bw:6;R(b0-2,2,bw+4,2,'#b8860b');for(let j=4;j<4+bh;j++){const cut=j>4+bh-Math.floor(bw/2)?j-(4+bh-Math.floor(bw/2)):0;for(let i=0;i<bw;i++){if(Math.abs(i-(bw-1)/2)<cut)continue;const e=i<2||i>=bw-2||j>=4+bh-1-0;R(b0+i,j,1,1,e?'#f2c230':i===2||i===bw-3?'#7a1028':'#b3203a');}}
     const ex=b0+bw/2,ey=4+bh*.42,er=bw*.3;for(let jj=-Math.ceil(er);jj<=er;jj++)for(let ii=-Math.ceil(er);ii<=er;ii++){const d=Math.hypot(ii,jj);if(d>er||jj<0)continue;R(Math.round(ex+ii-.5),Math.round(ey+jj),1,1,d>er-1.2?'#2f8a3a':d>er-2?'#e8f5c8':(ii*3+jj*5)%7===0?'#1d1020':'#ff4d6a');}}
    const ch=Math.floor(h*.2);for(let j=0;j<ch;j++){const hw=Math.round(w*(.15+.12*j/ch));R(Math.floor(w/2)-hw,h-ch+j,hw*2,1,'#b3203a');R(Math.floor(w/2)-hw,h-ch+j,2,1,'#f2c230');R(Math.floor(w/2)+hw-2,h-ch+j,2,1,'#f2c230');}
    s.tcv=cv;}
   c.save();c.globalAlpha=Math.ceil(u*3)/3*.3;c.imageSmoothingEnabled=false;c.drawImage(s.tcv,g.L,g.top,w*P,h*P);c.restore();},
  /* the arms, the sceptre and the pointing hand, over the jar; pennants on the rim corners; the crown once it pops off */
  front(c,g,s,t){const P=g.P,rim0=fxRim(g),F=FXS.B_melon;c.save();c.globalAlpha=s.p;
   for(const sd of[-1,1]){const px=sd<0?g.L-2:g.R+2,len=Math.round(14*Math.min(1,s.age/.9)*(s.dnt!=null?Math.max(0,1-s.dnt):1));fxR(c,px-P,rim0-24*P,P,'k',3,24);fxR(c,px,rim0-24*P,P,'Y',1,24);fxR(c,px-P,rim0-26*P,P,'y',3,2);for(let i=0;i<len;i++){const w=Math.round(8*(1-i/16)),dy=Math.round(Math.sin(i*.5-fst(t,6)*.9)*1);for(let j=0;j<w;j++){const x=px-sd*(i+2)*P,y=rim0-22*P+(j+dy)*P;fxR(c,x,y,P,j===0||j===w-1||i===len-1?'k':(j<w/2?'r':'R'));}if(i%4===1)fxR(c,px-sd*(i+2)*P,rim0-22*P+(Math.round(w/2)+dy)*P,P,'y');}}
   if(s.cr)fxS(c,'crown',s.cr.x,s.cr.y,2*P,{ay:.5,r:Math.floor(s.cr.r)%4});c.restore();
   if(!(s.rs>.5))return;const P0=F.pose(s,g,t),{Q,x0,rim,dy,so,LS,RS,LH,RH,dead,dn,sk}=P0,pl=F.pal(P0.hot,t),m=new Map(),set=(i,j,r)=>m.set(Math.round(i)+','+(-Math.round(j+so-dy)),r),
    disc=(cx,cj,r,f)=>{const ri=Math.ceil(r);for(let jj=-ri;jj<=ri;jj++)for(let ii=-ri;ii<=ri;ii++)if(ii*ii+jj*jj<=r*r+.3)set(cx+ii,cj+jj,typeof f==='function'?f(ii,jj):f);},
    seg=(a,b2,r,f)=>{const n=Math.max(2,Math.round(Math.hypot(b2[0]-a[0],b2[1]-a[1])*1.5));for(let k=0;k<=n;k++)disc(a[0]+(b2[0]-a[0])*k/n,a[1]+(b2[1]-a[1])*k/n,r,f);},
    ik=(S,Hh,L1)=>{let dx=Hh[0]-S[0],dz=Hh[1]-S[1],d=Math.hypot(dx,dz)||1;if(d>2*L1-.3){const k=(2*L1-.3)/d;dx*=k;dz*=k;d=2*L1-.3;}const a=d/2,h=Math.sqrt(Math.max(0,L1*L1-a*a)),nx=-dz/d,ny=dx/d,E1=[S[0]+dx/2+nx*h,S[1]+dz/2+ny*h],E2=[S[0]+dx/2-nx*h,S[1]+dz/2-ny*h];return[E1[1]<E2[1]?E1:E2,[S[0]+dx,S[1]+dz]];},
    sleeve=(ii,jj)=>jj>.9?'U':jj<-.9?'t':'T',glove=(ii,jj)=>jj<0||ii>0?'w':'W',
    arm=(S,Hh)=>{const[E,H2]=ik(S,Hh,11),Wr=[H2[0]-(H2[0]-E[0])*.2,H2[1]-(H2[1]-E[1])*.2];disc(S[0],S[1]+.5,3,(ii,jj)=>(ii+jj+40)%3===0?'t':jj>1?'U':'T');seg(S,E,2,sleeve);seg(E,Wr,1.6,sleeve);disc(E[0],E[1],1.8,sleeve);disc(Wr[0],Wr[1],1.9,(ii,jj)=>(ii*2+jj+40)%4===0?'S':'E');return[H2,E];};
   /* the sceptre arm: a gold rod with a ruby orb and a cross, held upright */
   const[LH2]=arm(LS,LH);if(!dead){const sx=LH2[0],b=LH2[1];for(let j=-5;j<=17;j++){set(sx,b+j,j%5===0?'Y':'G');set(sx+1,b+j,'g');}for(const j of[-5,9,16])for(const i of[-1,2])set(sx+i,b+j,'g');
    disc(sx+.5,b+20,2.3,(ii,jj)=>ii<0&&jj>0?'W':ii>0||jj<-1?'f':'J');for(let i=-1;i<=2;i++)set(sx+i,b+18,'G');set(sx,b+23,'G');set(sx+1,b+23,'G');set(sx,b+24,'G');set(sx+1,b+24,'g');set(sx-1,b+23,'G');set(sx+2,b+23,'g');}
   disc(LH2[0]+.5,LH2[1],1.6,glove);
   /* the pointing arm: a gloved hand, the forefinger out toward her melon or her rock */
   const[RH2,RE]=arm(RS,RH);disc(RH2[0],RH2[1],1.6,glove);if(!dead&&(s.pt>.3||(s.th!=null&&s.th>=.12&&s.th<.5))){const v=[RH2[0]-RE[0],RH2[1]-RE[1]],d=Math.hypot(v[0],v[1])||1;for(let k=1;k<=3;k++)set(RH2[0]+v[0]/d*(1.2+k),RH2[1]+v[1]/d*(1.2+k),k===3?'w':'W');}
   if(s.th!=null&&s.th>=0&&s.th<.2){const o2=Math.min(1,s.th/.12);s.rkh=[x0+RH2[0]*Q,rim-(RH2[1]+so-dy)*Q];if(typeof drawStone==='function'){c.save();c.globalAlpha=s.p;drawStone(c,s.rkh[0],s.rkh[1]-3*Q,(s.tr||20)*(.4+.4*o2));c.restore();}}
   else s.rkh=[x0+RH2[0]*Q,rim-(RH2[1]+so-dy)*Q];
   const o=new Map();for(const[k,v]of m){if((dead||s.rs<1)&&+k.split(',')[1]>2)continue;o.set(k,pl[v]||v);}
   c.save();c.globalAlpha=s.p;fxBlobI(c,x0,rim,Q,fxFade(o,Math.min(1,s.age/.9)*(sk>0?Math.max(0,1-sk*1.4):1)),s.cvf=s.cvf||{});c.restore();
   /* the gold trail from her fingertip to the melon while it drops in */
   if(!dead&&s.pt>.5&&s.qx!=null&&!RMO){const a=[x0+RH2[0]*Q,rim-(RH2[1]+so-dy)*Q],n=Math.max(2,Math.round(Math.hypot(s.qx-a[0],s.qy-a[1])/(3*P)));c.save();c.globalAlpha=s.p*Math.ceil((s.pt-.5)*2*3)/3*.8;for(let k=1;k<n;k++){if((k+fst(t,14))%3)continue;fxR(c,a[0]+(s.qx-a[0])*k/n,a[1]+(s.qy-a[1])*k/n,P,k%2?'y':'Y');}c.restore();}},
  tick(s,g,dt,A){bossT(s,dt);const l=s.l,q=l.q,dead=s.dnt!=null,F=FXS.B_melon;
   if(s.a0==null||s.age<s.a0){s.rs=0;s.pt=0;s.th=-1;s.cr=null;s.ff={};s.sm=0;s.sp=0;s.qx=null;s.tx=null;}s.a0=s.age;
   if(q){s.qx=q.x;s.qy=q.y;s.qr=q.r;}s.rs=fxA(s.rs,1,dt/1.3);s.pt=fxA(s.pt,!dead&&q&&s.age<2.4?1:0,dt*4);
   const pz=()=>F.pose(s,g,A.t),wp=(P0,i,j)=>[P0.x0+i*P0.Q,P0.rim-(j+P0.so-P0.dy)*P0.Q];
   /* gold sparkles round her melon as it drops in */
   if(q&&!dead&&s.age<2.2&&!RMO){s.sp-=dt;if(s.sp<=0){s.sp=.05;A.add({k:'sq',x:q.x+(Math.random()-.5)*q.r*1.7,y:q.y+(Math.random()-.5)*q.r*1.7,vx:0,vy:-30,T:.5,col:Math.random()<.5?'y':'Y',s:2,fa:.6});}}
   /* the rock: she raises it, then hurls it into the gap */
   if(s.th>=0){s.th+=dt;if(s.th>=.2&&!s.thr&&s.tx!=null){s.thr=1;const h=s.rkh||[g.W/2,fxRim(g)-80],T=.3,tx=s.tx,ty=s.ty,tr=s.tr||20;A.add({k:'fn',x:h[0],y:h[1],vx:(tx-h[0])/T,vy:(ty-h[1]-.5*1300*T*T)/T,g:1300,T,fa:1,d:(c,q2)=>{if(typeof drawStone==='function')drawStone(c,q2.x,q2.y,tr);},end:A2=>A2.burst(tx,ty,['d','D','s'],12,{v:160,T:.5,s:2})});}if(s.th>.8)s.th=-1;}
   /* phase 2: her rind splits, the jar shakes, seeds fly from her maw */
   if(s.p2t!=null&&!dead&&!s.sm){s.sm=1;if(!RMO){A.jsA=3*g.K;A.jsT=.45;}const P0=pz(),mo=wp(P0,0,P0.hc-6);A.burst(mo[0],mo[1],['#1d1020','#ff4d6a','#a8182e'],16,{v:200,T:.6});}
   if(dead){const dn=s.dnt;if(!s.ff.go){s.ff.go=1;const P0=pz(),cw=wp(P0,P0.shk,P0.hc+10),sc=wp(P0,P0.LH[0],P0.LH[1]+10);s.cr={x:cw[0],y:cw[1],vx:120,vy:-320,r:0};A.burst(cw[0],cw[1],['y','Y','w'],14,{v:200,T:.6});
     A.add({k:'fn',x:sc[0],y:sc[1],vx:-30,vy:-120,g:900,T:1.2,fa:.8,d:(c,q2,g2)=>{const P=fxBP(g2),f=Math.floor(q2.t*8)%4,dx=[0,1,1,1][f],dz=[1,1,0,-1][f];for(let k=-6;k<=6;k++)fxR(c,q2.x+k*dx*P,q2.y+k*dz*P,P,k===6?'r':k===5?'r':'y');}});}
    if(dn>.9&&!s.ff.ck){s.ff.ck=1;const P0=pz(),hp=wp(P0,0,P0.hc);if(!RMO){A.jsA=2*g.K;A.jsT=.3;}A.burst(hp[0],hp[1],['#1d1020','#ff4d6a','#a8182e','#e8f5c8'],24,{v:240,T:.8});}}
   if(s.cr){const c=s.cr;c.vy+=900*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;if(c.y>g.bot-8*g.P){c.y=g.bot-8*g.P;c.vy=-c.vy*.35;c.vx*=.85;}if(c.x>g.R-8*g.P){c.x=g.R-8*g.P;c.vx=-c.vx*.6;}c.r+=c.vx*dt/14;}
   if(s.age<.05)for(let k=0;k<20;k++)A.add({k:'sq',x:g.L+Math.random()*(g.R-g.L),y:fxRim(g)-60-Math.random()*60,vx:(Math.random()-.5)*60,vy:40+Math.random()*60,T:2+Math.random(),col:['y','r','m','b','g'][k%5],sw:6,sf:3,ph:k,fa:.7,dl:.6+Math.random()*.6});},
  ev(s,n,o,A,g){if(n!=='mrock'||!s.l.p||s.dnt!=null)return;s.th=0;s.thr=0;s.tx=o.x;s.ty=o.y;s.tr=o.r;}}});
const fxBP=g=>g._bp||Math.round(g.P*4/3),fxCQ=g=>Math.round(fxBP(g)*1.6); /* fxCQ (v1.142, the user's ask): The Collector's own grid, 1.6 times the boss grid, so it towers over the charm scenes on the rim */ /* boss characters: a 4px grid, a third chunkier than the charm scenes */
function fxIcon(c,id,x,y,P){const k=typeof icn==='function'?icn(id):id;if(!PXD[k])return;const key='ic_'+k;if(!FXI[key])FXI[key]=fxGrid(PXD[k],PXP);const im=FXI[key];c.save();c.imageSmoothingEnabled=false;c.fillStyle=FXP.k;c.fillRect(fq(x-7*P/1.5,P),fq(y-7*P/1.5,P),Math.round(14*P/1.5),Math.round(14*P/1.5));c.drawImage(im,fq(x-6*P/1.5,P),fq(y-6*P/1.5,P),Math.round(12*P/1.5),Math.round(12*P/1.5));c.restore();}
/* ---------- bosses, batch 2 (v1.79) ---------- */
Object.assign(FXD,{
msS:`
....kkkk.....
...kUUUUkk...
..kUUUUUUUkk.
..kuuuuuukUk.
..kffffffkwwk
.kffkwffffkk.
kfffkkffffk..
.kkfkkkfffk..
..kwwwffffk..
...kkkkkkk...
..kVVVVVVk...
.kVVVVVVVVk..
.kVVVVVVVVVk.
..kVVVVVVVVk.
..kVVVVVVVVk.
..kVVVVVVVk..
...kVkkVk....
...kkk.kkk...`,
msW:`
.............
....kkkk.....
...kUUUUkk...
..kUUUUUUUkk.
..kuuuuuukUk.
..kffffffkwwk
.kffkwffffkk.
kfffkkffffk..
.kkfkkkfffk..
..kwwwffffk..
...kkkkkkk...
..kVVVVVVk...
.kVVVVVVVVk..
.kVVVVVVVVVk.
..kVVVVVVVVk.
..kVVVVVVVk..
...kVVVVVk...
...kkkkkkk...`,
mnS:`
...kkkk...
..kyyyyk..
.kyyhwyyk.
kkkkkkkkk.
.kffffffk.
.kfkffffk.
kffffffk..
.kNNNNNk..
..kNNNk...
.kbbbbbk..
.kbybbbbk.
.kbbbbbbk.
.kbbkbbk..
.kkk.kkk..`,
mnW:`
...kkkk...
..kyyyyk..
.kyyhwyyk.
kkkkkkkkk.
.kffffffk.
.kfkffffk.
kffffffk..
.kNNNNNk..
..kNNNk...
.kbbbbbk..
.kbybbbbk.
.kbbbbbbk.
kbbk.kbbk.
kkk...kkk.`,
lock:`
...kkkkk...
..kdssddk..
.kdk...kdk.
.ksk...kdk.
.kdk...kdk.
kkkkkkkkkkk
kYhyYYYYYYk
kYyYYkYYYYk
kYyYkkkYYYk
kYYYYkYYYYk
kYYYYkYYYYk
kYYYYYYYYYk
.kkkkkkkkk.`,
lockO:`
...kkkkk...
..kdssddk..
.kdk...kdk.
.ksk...kdk.
.kdk.......
.kdk.......
.kkk.......
kkkkkkkkkkk
kYhyYYYYYYk
kYyYYkYYYYk
kYyYkkkYYYk
kYYYYYYYYYk
.kkkkkkkkk.`,
key:`
.kkk.......
kyyyk......
kykyk......
kyyykkkkkk.
.kkkyyyyyyk
....kkykkyk
.....kk.kk.`});
function fxGear(c,x,y,P,r,a){for(let k=0;k<8;k++){const q=a+k*Math.PI/4;fxR(c,x+Math.round(Math.cos(q)*r)*P,y+Math.round(Math.sin(q)*r)*P,P,'k');}for(let j=-r+1;j<r;j++)for(let i=-r+1;i<r;i++){const d=i*i+j*j;if(d<(r-1)*(r-1))fxR(c,x+i*P,y+j*P,P,d<1.5?'k':'Y');}}
Object.assign(FXS,{
  /* The Clock (v1.93, the user's first idea: a clockwork owl): a big brass clockwork owl perches on the rim, talons over the edge. Its chest is a clock dial whose red hand sweeps the time your fruit has before it drops by itself; its eyes are turning gears that glow; its head ticks round in steps to stare at your fruit; a wind-up key turns in its back; a pendulum tail swings tick-tock over the rim into the jar. A huge clock face is painted on the back of the glass and its hand sweeps the same countdown. As time runs low it leans in, its wings lift and its eyes flare. When the time runs out it flares its blade wings wide, screeches with its beak open and its chest rings: a chime ripples out and knocks your fruit loose. Phase 2: the dial cracks over a glowing furnace, red eyes, steam from its ear tufts, the jar's clock ticks faster. Beaten: its spring snaps out of its head, gears burst out, the head spins and it slumps and falls apart */
  B_clock:{x(g){return fq(fxRX('B_clock',.79,120,g),fxBP(g));},
   tick(s,g,dt,A){bossT(s,dt);if(s.cu>0)s.cu-=dt;const Q=fxBP(g),x=FXS.B_clock.x(g),rim=fxRim(g),p2=s.p2t!=null,dead=s.dnt!=null;
    const ck=s.l.ck||0,hx=s.l.hx!=null?s.l.hx:g.W/2,tg=dead?(fst(s.dnt,10)%2?-2:2):Math.max(-2,Math.min(2,Math.round((hx-x)/(50*g.K))));s.ht=(s.ht||0)-dt;if(s.ht<=0||dead){s.ht=dead?0:.5;s.hd=tg;}
    if(p2&&!dead&&!RMO&&Math.random()<dt*2.5)for(const sd of[-1,1])A.add({k:'fn',x:x+sd*6*Q,y:rim-34*Q,vx:sd*8,vy:-30,T:1.2,fa:.3,ph:Math.random()*6,d:(c,q,g2)=>{const P=fxBP(g2),r=1+Math.floor(q.t/q.T*2.5);for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r&&FBY[((i+8)&3)*4+((j+8)&3)]/16<.75-q.t/q.T*.6)fxR(c,q.x+i*P,q.y+j*P,P,j<0?'w':'s');}});
    if(ck>.65&&!dead&&!RMO&&Math.random()<dt*4)A.add({k:'sq',x:x+(Math.random()-.5)*10*Q,y:rim-14*Q,vx:(Math.random()-.5)*80,vy:-60,g:300,T:.5,col:Math.random()<.5?'y':'o'});
    if(dead&&!s.br){s.br=1;for(let k=0;k<12;k++){const a=Math.random()*Math.PI*2,v=90+Math.random()*160,r0=1+Math.floor(Math.random()*2);A.add({k:'fn',x,y:rim-12*Q,vx:Math.cos(a)*v,vy:Math.sin(a)*v-120,g:600,T:1.4,fa:.6,ph:Math.random()*6,d:(c,q,g2)=>{const P=fxBP(g2),rot=Math.floor(q.t*12+q.ph)%2;for(let j=-r0-1;j<=r0+1;j++)for(let i=-r0-1;i<=r0+1;i++){const d=i*i+j*j;if(d<=r0*r0+.3)fxR(c,q.x+i*P,q.y+j*P,P,d===0?'k':'Y');else if(d<=(r0+1)*(r0+1)+.3&&((i+j+rot)&1))fxR(c,q.x+i*P,q.y+j*P,P,'n');}}});}A.burst(x,rim-14*Q,['d','s','y'],16,{v:200,vy:-120,g:500,T:.8});if(!RMO){A.jsA=3*g.K;A.jsT=.3;}}},
   /* the clock face on the back of the glass: ticks, a red hand on the countdown, a slow hand; gears turning in the bottom corners */
   back(c,g,s,t){const u=fxArU(s);if(u<=0)return;const P=g.P,p2=s.p2t!=null,cx=(g.L+g.R)/2,cy=g.top+(g.bot-g.top)*.48,R=Math.min(g.R-g.L,g.bot-g.top)*.4,ck=s.l.ck||0,dead=s.dnt!=null;c.save();c.globalAlpha=Math.ceil(u*3)/3*.32;
    for(let a=0;a<Math.PI*2;a+=P/R*.9){fxR(c,cx+Math.cos(a)*R,cy+Math.sin(a)*R,P,'N');fxR(c,cx+Math.cos(a)*(R-P),cy+Math.sin(a)*(R-P),P,'n');}
    for(let k=0;k<12;k++){const a=k/12*Math.PI*2,L0=k%3===0?4:2;for(let q=1;q<=L0;q++)fxR(c,cx+Math.cos(a)*(R-(2+q)*P),cy+Math.sin(a)*(R-(2+q)*P),P,'N');}
    const ah=dead?t*6:-Math.PI/2+t*(p2?.5:.25);fxLn(c,cx,cy,cx+Math.cos(ah)*R*.45,cy+Math.sin(ah)*R*.45,P,FXP.N);
    c.globalAlpha=Math.ceil(u*3)/3*.45;const a2=dead?-t*9:-Math.PI/2+ck*Math.PI*2;fxLn(c,cx,cy,cx+Math.cos(a2)*R*.78,cy+Math.sin(a2)*R*.78,P,FXP.r);fxLn(c,cx+P,cy,cx+P+Math.cos(a2)*R*.78,cy+Math.sin(a2)*R*.78,P,FXP.r);fxR(c,cx-P,cy-P,P,'k',3,3);
    c.globalAlpha=Math.ceil(u*3)/3*.22;for(const[gx,gy,gr,sp]of[[g.L+R*.3,g.bot-R*.3,R*.32,1],[g.R-R*.24,g.bot-R*.5,R*.24,-1.4]]){const rot=(RMO?0:t*sp*(p2?1.6:.8)),n=Math.round(gr/P*.9);for(let k=0;k<n*2;k++){const a=rot+k/(n*2)*Math.PI*2,rr=k%2?gr:gr-2*P;fxR(c,gx+Math.cos(a)*rr,gy+Math.sin(a)*rr,P,'N');}for(let a=0;a<6.28;a+=P/gr*1.2)fxR(c,gx+Math.cos(a)*(gr-3*P),gy+Math.sin(a)*(gr-3*P),P,'n');fxR(c,gx-P,gy-P,P,'N',2,2);}
    c.restore();},
   front(c,g,s,t){const Q=fxBP(g),x=FXS.B_clock.x(g),rim=fq(fxRim(g),Q)+fxDrop(s,Q),p2=s.p2t!=null,dead=s.dnt!=null,dn=dead?s.dnt:0,ck=s.l.ck||0,cu=s.cu>0?s.cu:0,stk=cu>0&&!dead,ten=!dead&&!stk&&ck>.6?Math.min(1,(ck-.6)/.35):0,m=new Map(),set=(i,j,r)=>m.set(Math.round(i)+','+(-Math.round(j)),r),disc=(cx,cy,r,f)=>{const ri=Math.ceil(r);for(let j=-ri;j<=ri;j++)for(let i=-ri;i<=ri;i++)if(i*i+j*j<=r*r+.3){const v=f(i,j);if(v)set(Math.round(cx)+i,Math.round(cy)+j,v);}};
    const sl=dead?Math.min(2,Math.round(dn*3)):0,lean=stk?1:Math.round(ten),wing=dead?(dn>.4?.5:0):stk?1:ten*.45,bob=RMO||stk||dead?0:fst(t,1)%2,hd=s.hd||0,sw=p2?1:0;
    /* the pendulum tail, over the rim: a rod and a brass bob swinging tick-tock */
    const pa=RMO?0:Math.sin(t*Math.PI*(p2?1.4:1))*.35*(dead?Math.max(0,1-dn):1);for(let k=0;k<=9;k++){const px=Math.sin(pa)*k,py=2-k;set(px,py,k>7?'n':'N');}disc(Math.sin(pa)*11,-9,2,(i,j)=>i<0&&j>0?'y':i+j<-1?'n':'Y');
    /* talons */for(const sd of[-1,1])for(const f of[-1,0,1]){set(sd*4+f*1.5,1,'D');set(sd*4+f*2,0,'d');set(sd*4+f*2,-1,'s');}
    /* the wings: folded plates at the sides; lifted and flared into blade feathers */
    for(const sd of[-1,1]){if(wing<.2){for(let j=3;j<=19-sl;j++){const w=j<6?1:j<16?3:2;for(let q=0;q<w;q++)set(sd*(9+sw+q)+lean*sd*0,j-sl+bob,q===w-1?'N':(j%4===0?'Y':'n'));}}else for(let b=0;b<6;b++){const an=(-.35+b*.3)*wing+(1-wing)*-1.2,bl=Math.round(9+b*1.4*wing+wing*4),ox=sd*7,oy=15-sl+bob;for(let k=0;k<=bl;k++){const px=ox+sd*Math.cos(an)*k,py=oy+Math.sin(an)*k;set(px,py,k>bl-2?'s':(b%2?'n':'Y'));if(k<bl-2)set(px,py-1,b%2?'N':'n');}}}
    /* the body: a brass egg with scalloped plate feathers and rivets, the dial on its chest */
    const by=12+bob-sl,brx=9+sw,bry=11+sw;for(let j=-bry;j<=bry;j++)for(let i=-brx;i<=brx;i++){if((i*i)/(brx*brx+brx*.7)+(j*j)/(bry*bry+bry*.7)>1)continue;let r=i<-brx*.45&&j>-2?'y':i>brx*.4||j<-bry*.6?'n':'Y';if(j<-2&&((j+40)%3===0)&&Math.abs(((i+40)%4)-2)<1)r='N';if((i===-brx+2||i===brx-2)&&(j+40)%3===1)r='c';if(fhs(i+40,j+40)>.95&&j<0)r='#3f7f6e';set(i+lean,by+j,r);}
    const dx=lean,dy=by+1,dr=5.5;disc(dx,dy,dr+.7,(i,j)=>{const d=i*i+j*j;if(d>dr*dr)return'N';const a=Math.atan2(-j,i);const tick=d>(dr-1.2)*(dr-1.2)&&Math.abs(((a+Math.PI*2)%(Math.PI/6))-Math.PI/12)>Math.PI/12-.25;return tick?'k':p2&&!dead&&(i===j||i===j+1)&&i>-3?'k':p2&&!dead&&d<6&&FBY[((i+8)&3)*4+((j+8)&3)]<6?'o':'c';});
    {const a=dead?t*12:-Math.PI/2+ck*Math.PI*2;for(let k=0;k<=dr-1;k++)set(dx+Math.round(Math.cos(a)*k),dy-Math.round(Math.sin(a)*k),'r');const a2=-Math.PI/2+t*.3;for(let k=0;k<=2;k++)set(dx+Math.round(Math.cos(a2)*k),dy-Math.round(Math.sin(a2)*k),'k');set(dx,dy,'k');}
    /* the wind-up key in its back */{const kr=RMO?0:fst(t,3)%2,ky=by+2;for(let k=1;k<=3;k++)set(-brx-k+lean,ky,'d');if(kr){for(let j=-2;j<=2;j++)set(-brx-4+lean,ky+j,j===0?'d':'s');}else{set(-brx-4+lean,ky,'s');set(-brx-5+lean,ky,'s');set(-brx-6+lean,ky,'d');}}
    /* the head: ear tufts, a facial disc, gear eyes, a hooked beak; it ticks round to stare at your fruit */
    const hcx=hd+lean*2,hcy=by+bry+6-(stk?1:0)+(dead?-1:0),hrx=9+sw,hry=7;for(const sd of[-1,1])for(let k=0;k<=8;k++){const w=Math.max(0,Math.round(2.2-k*.3));for(let q=-w;q<=w;q++)set(hcx+sd*(6+k*.6)+q,hcy+4+k,k>6?'D':k>5?'N':q*sd>0?'n':'Y');}
    for(let j=-hry;j<=hry;j++)for(let i=-hrx;i<=hrx;i++){if((i*i)/(hrx*hrx+hrx*.7)+(j*j)/(hry*hry+hry*.7)>1)continue;set(hcx+i,hcy+j,i<-hrx*.4&&j>0?'y':i>hrx*.45||j<-hry*.5?'n':'Y');}
    for(const sd of[-1,1]){const ex=hcx+sd*4,ey=hcy,er=3.3,rot=RMO?0:Math.floor(t*(stk?16:ten>0?10:4))%2;disc(ex,ey,er+.7,(i,j)=>{const d=i*i+j*j;if(d>er*er)return'd';if(d>(er-1)*(er-1))return((i+j+rot)&1)?'s':'D';if(dead&&dn>.3)return'k';if(d<=1.1)return'k';return p2?(d<4?'q':'r'):(stk||ten>.5?(d<4?'w':'y'):(d<4?'y':'o'));});if(!(dead&&dn>.3)){const lk=Math.max(-1,Math.min(1,hd));set(ex+lk,ey,'k');}}
    if(!(dead&&dn>.3))for(const sd of[-1,1])for(let k=0;k<=5;k++){const bx=hcx+sd*(1+k),byy=hcy+2+Math.round(k*.5)+(ten>.5||stk?-1:0)+(k>4?0:0);set(bx,byy,'N');set(bx,byy+1,k>3?'D':'d');}
    {const bo=stk?3:0;for(let k=0;k<4;k++){set(hcx,hcy-1-k,k===3?'D':k===0?'s':'d');if(k<3)set(hcx-1,hcy-1-k,k?'D':'d');}set(hcx+1,hcy-3,'D');if(bo){for(let i=-1;i<=1;i++){set(hcx+i,hcy-5,'k');set(hcx+i,hcy-6,i?'k':'r');set(hcx+i,hcy-7,'k');}set(hcx,hcy-8,'d');set(hcx-1,hcy-8,'D');}}
    if(dead&&dn>.15){const L=Math.min(9,Math.floor(dn*14));for(let k=0;k<L;k++)set(hcx+((k%2)?1:-1),hcy+hry+1+k,k%2?'s':'d');}
    const u=Math.min(1,s.age/1)*(dead&&dn>1.6?Math.max(0,1-(dn-1.6)/1.4):1);c.save();c.globalAlpha=s.p;fxBlob(c,x,rim,Q,fxFade(m,u));
    if(!dead&&s.age>1){c.globalAlpha=s.p*(stk||ten>.5||p2?.45:.25);const gc=p2?'q':'y';for(const sd of[-1,1]){const ex=hcx+sd*4,ey=hcy;for(let a=0;a<6.28;a+=.4)fxR(c,x+Math.round(ex+Math.cos(a)*5)*Q,rim-Math.round(ey+Math.sin(a)*5)*Q,Q,gc);}}
    c.restore();},
   ev(s,n,o,A,g){if(n!=='cuckoo'||!s.l.p||s.dnt!=null)return;s.cu=.65;const Q=fxBP(g),x=FXS.B_clock.x(g),y=fxRim(g)-13*Q,hx=s.l.hx!=null?s.l.hx:g.W/2,hy=s.l.hy!=null?s.l.hy:g.top-20,p2=s.p2t!=null;
    for(const[rx0,ry0,dl,col]of[[x,y,0,'y'],[x,y,.12,'o'],[hx,hy,.18,'w']])A.add({k:'fn',x:rx0,y:ry0,T:.45,dl,fa:.2,d:(c,q,g2)=>{const P=fxBP(g2),R2=Math.round(3+(q.t-(q.dl||0))*60);for(let a=0;a<6.28;a+=1/R2)fxR(c,q.x+Math.round(Math.cos(a)*R2)*P,q.y+Math.round(Math.sin(a)*R2*.8)*P,P,col);}});
    A.burst(hx,hy,['y','w','o'],8,{v:140,T:.4});A.burst(x,y-10*Q,p2?['q','r','s']:['s','d','y'],10,{v:160,vy:-60,T:.5});}},
 /* The Fog (v1.95, the user's pick of four: a fog wraith): a hooded wraith made of mist rises behind the jar on the right. Its hood is a peaked cowl of pale fog with smoke streaming off the tip, the face a black void with two cold glowing eyes that slant down in anger and follow your fruit, a glint of teeth below. Its robe flares down behind the jar with cloth folds; it floats, bobbing. One long misty arm reaches up over the HUD and its bony hand clutches the Next box, fog pouring out round its fingers to hide it. The other hand swings an iron lantern with a cold blue flame. Ground mist curls between the fruit in the jar. Phase 2: it looms down towards the jar, the lantern burns orange and is raised high, the eyes turn red and its cloak pours over the fruit you hold, hiding it. Beaten: a gust hits it, the lantern drops and smashes on the rim, and the wraith is torn to rags that blow away, its eyes the last to go out */
 B_fog:{cx(g){return fq(g.L+(g.R-g.L)*.7,fxBP(g));},
  pal(p2){return{w:'#f4f7f8',s:'#c9d1d6',d:'#8f9aa3',D:'#5d6872',X:'#363d47',M:'#0e1016',E:p2?'#ff5b5b':'#7ff6ff',W:p2?'#ffd6d6':'#ffffff',u:'#b8c4d0',U:'#7a8796',I:'#34343e',i:'#6a6a78',G:p2?'#ffc89a':'#c8f4f8',L:p2?'#ff9a3c':'#9dfcff',l:p2?'#fff1a8':'#e8ffff',k:'#2a1a3a'};},
  pose(s,g,t){const Q=fxBP(g),x0=FXS.B_fog.cx(g),rim=fq(fxRim(g),Q),dead=s.dnt!=null,dn=dead?s.dnt:0,p2=s.p2t!=null,lp=p2&&!dead?Math.min(1,s.p2t/1):p2?1:0,rs=s.rs||0,dy=Math.round(Math.pow(1-rs,2)*30),bob=RMO||dead?0:Math.round(Math.sin(Math.floor(t*5)/5*1.6)),ln=0,dn2=-Math.round(lp*10),sw=dead?Math.min(2,Math.round(dn*6)):0;
   const hx=s.l.hx!=null?s.l.hx:g.W/2,look=Math.max(-1,Math.min(1,Math.round((hx-(x0+ln*Q))/(60*g.K)))),so=bob-dn2,sx=Math.round(ln*.5)+sw;
   return{Q,x0,rim,dead,dn,p2,lp,dy,bob,ln,so,sx,look,hcx:ln+sw,hc:18+bob-dn2,nol:dead&&dn>.25};},
  /* beaten: the gust tears it to rags, cells blown right and thinning out, the top first */
  shred(m,dn){if(dn<.25)return m;const o=new Map();for(const[k,v]of m){const p=k.indexOf(','),i=+k.slice(0,p),j=+k.slice(p+1),u=Math.min(1.2,(dn-.25)/1.1+(fhs(i,j)-.5)*.35+(-j/30)*.35);if(u<=0){o.set(k,v);continue;}if(FBY[((i+64)&3)*4+((j+64)&3)]/16<u*1.05-.05)continue;o.set((i+Math.round(u*u*26*(.6+fhs(j,3)*.8)))+','+j,v);}return o;},
  tick(s,g,dt,A){bossT(s,dt);if(s.rs==null)s.rs=0;s.rs=fxA(s.rs,1,dt/1.4);if(s.dnt==null)return;const dn=s.dnt,Q=fxBP(g),x0=FXS.B_fog.cx(g),rim=fxRim(g);
   if(!s.ls&&dn>=.3){s.ls=1;const lx=x0+(-14-(s.p2t!=null?2:0))*Q,ly=rim-(s.p2t!=null?4:-1)*Q;A.burst(lx,ly,['i','j','w'],14,{v:200,vy:-120,g:700,T:.7});A.burst(lx,ly,[s.p2t!=null?'o':'b','y','w'],8,{v:120,vy:-160,g:200,T:.5});for(let k=0;k<5;k++)A.add({k:'fn',x:lx+(Math.random()-.5)*6*Q,y:ly-Math.random()*4*Q,vx:20+Math.random()*30,vy:-30-Math.random()*30,T:1.1,fa:.4,ph:k,d:(c,q,g2)=>{const P=g2.P,r=1+Math.floor(q.t/q.T*3);for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r&&FBY[((i+8)&3)*4+((j+8)&3)]/16<.8-q.t/q.T*.6)fxR(c,q.x+i*P,q.y+j*P,P,j<0?'s':'d');}});}
   if(dn>.25&&dn<1.6&&!RMO)for(let k=0;k<2;k++)if(Math.random()<dt*14){const L3=3+Math.floor(Math.random()*4),col=Math.random()<.5?'s':'d';A.add({k:'fn',x:x0+(Math.random()-.4)*24*Q,y:rim-(2+Math.random()*26)*Q,vx:260+Math.random()*200,vy:(Math.random()-.6)*60,g:-20,T:.9,fa:.5,ph:Math.random()*6,d:(c,q,g2)=>{const P=fxBP(g2),f=Math.floor(q.t*14+q.ph)%2;for(let i=0;i<L3;i++)fxR(c,q.x-i*P,q.y+((i+f)%2)*P,P,i===L3-1?'D':col);}});}},
  /* the wraith's hood and robe, behind the jar: only what is above the rim shows */
  bg(c,g,s,t){if(!(s.rs>.02))return;const F=FXS.B_fog,P0=F.pose(s,g,t),{Q,x0,rim,dead,dn,dy,hcx,hc,look,so,sx}=P0,pl=F.pal(P0.p2),m=new Map(),mi=new Map(),set=(i,j,r)=>m.set(Math.round(i)+','+(-Math.round(j-dy)),r),mist=(i,j,r)=>mi.set(Math.round(i)+','+(-Math.round(j-dy)),r);
   for(let j=-3;j<=14+so;j++){const hw=11+Math.max(0,13+so-j)*.3;for(let i=-Math.ceil(hw);i<=Math.ceil(hw);i++){const ai=Math.abs(i);if(ai>hw||j>14+so-ai*.3)continue;const fd=[-9,-5,-1,4,8].find(q=>Math.abs(i-(q+Math.round(Math.sin(j*.45+q)*.8)))<.5),top2=11+so-Math.abs(i)*.3-(fd!=null&&Math.abs(fd)%2?3:0);set(sx+i,j,fd!=null&&j<top2?'D':[-9,-5,-1,4,8].some(q=>i===q-1+Math.round(Math.sin(j*.45+q)*.8))&&j<top2?'s':i<-hw*.55?'s':i>hw*.5||j<2?'D':'d');}}
   /* the hood: drapes over the shoulders, a peak leaning back, smoke streaming off the tip */
   for(let yy=-9;yy<=12;yy++){const w=yy<0?9.5+(-yy)*.3:9.5*Math.sqrt(Math.max(0,1-Math.pow(yy/12.5,2))),off=yy>3?Math.round((yy-3)*.36):0;if(w<.5)continue;for(let i=-Math.ceil(w);i<=Math.ceil(w);i++){if(Math.abs(i)>w)continue;set(hcx+i+off,hc+yy,i<-w*.55&&yy>-3?'s':i<-w*.15&&yy>4?'w':i>w*.5?'D':yy<-5&&(i+40)%3===0?'D':'d');}}
   for(let j=-8;j<=8;j++)for(let i=-8;i<=8;i++){const e=(i*i)/(5.8*5.8)+(j*j)/(6.8*6.8);if(e<=1)set(hcx+i,hc+j,'M');else if(e<=1.4&&j>-6)set(hcx+i,hc+j,i>0?'X':'D');}
   /* the eyes: slanted, glowing, following your fruit; they blink */
   const bl=!RMO&&!dead&&(t%3.4)<.13,ec=[];if(!(dead&&dn>1.1)){for(const sd of[-1,1]){const ex=hcx+sd*3+look,ey=hc+1;if(bl){for(let k=-1;k<=2;k++)set(ex+sd*k,ey,'X');continue;}const pts=[[ex-sd,ey],[ex,ey],[ex+sd,ey+1],[ex+sd*2,ey+1],[ex,ey+1],[ex+sd,ey+2]];for(const[a,b]of pts){set(a,b,a===ex+sd&&b===ey+1?'W':'E');ec.push([a,b]);}}}
   for(let i=-3;i<=3;i++){set(hcx+i,hc-4,(i+20)%2?'D':'X');if(Math.abs(i)<3)set(hcx+i,hc-5,(i+21)%2?'X':'M');}
   /* smoke off the hood's tip and wisps off the shoulders */
   const fl=RMO?0:fst(t,6);for(let k=1;k<=7;k++){const wx=hcx+5+k*.7+Math.round(Math.sin(fl*.7+k*.9)),wy=hc+12+k;mist(wx,wy,k%2?'s':'w');if(k<5)mist(wx+1,wy,'s');}
   for(const sd of[-1,1])for(let k=0;k<4;k++){const wx=sx+sd*(13+k+((fl+k)%2)),wy=4+k*2+so;mist(wx,wy,'s');mist(wx+sd,wy+1,'d');}
   const keep=new Map();for(const[k,v]of F.shred(m,dn)){if(+k.split(',')[1]>2)continue;keep.set(k,pl[v]||v);}const km=new Map();for(const[k,v]of F.shred(mi,dn)){if(+k.split(',')[1]>2)continue;km.set(k,pl[v]||v);}
   const u=Math.min(1,s.age/1.2);c.save();c.globalAlpha=s.p;fxBlobI(c,x0,rim,Q,fxFade(keep,u),s.cvb=s.cvb||{},P0.nol);c.globalAlpha=s.p*.6;fxBlobI(c,x0,rim,Q,fxFade(km,u),s.cvm=s.cvm||{},1);
   if(ec.length&&s.age>1&&dn<.4){c.globalAlpha=s.p*(P0.p2?.45:.32);const es=new Set(ec.map(([a,b])=>a+','+b)),dn2=new Set();for(const[a,b]of ec)for(const[da,db]of[[1,0],[-1,0],[0,1],[0,-1],[2,0],[-2,0],[0,2]]){const k=(a+da)+','+(b+db);if(es.has(k)||dn2.has(k))continue;dn2.add(k);fxR(c,x0+(a+da)*Q,rim-(b+db-dy)*Q,Q,pl.E);}}
   c.restore();},
  /* ground mist curling between the fruit: chunky two-tone banks on the boss grid, drifting, redrawn 8 times a second */
  back(c,g,s,t){const u=fxArU(s);if(u<=0)return;const P=fxBP(g),cw=Math.ceil((g.R-g.L)/P),h0=Math.round((g.bot-g.top)*.5/P),y0=g.bot-h0*P,st=RMO?0:fst(t,8);
   if(!s.gm||s.gm.width!==cw||s.gm.height!==h0){s.gm=document.createElement('canvas');s.gm.width=cw;s.gm.height=h0;s.gmx=s.gm.getContext('2d');s.gmd=s.gmx.createImageData(cw,h0);s.gst=-1;}
   if(s.gst!==st){s.gst=st;const d=s.gmd.data,ox=st*.35,ox2=-st*.22,vn=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi,a=fhs(xi,yi),b=fhs(xi+1,yi),c2=fhs(xi,yi+1),e=fhs(xi+1,yi+1),ux=fx*fx*(3-2*fx),uy=fy*fy*(3-2*fy);return a+(b-a)*ux+(c2-a)*uy+(a-b-c2+e)*ux*uy;};
    for(let j=0;j<h0;j++){const gy=j/h0;for(let i=0;i<cw;i++){const v=vn((i+ox)/11,j/4.5)*.7+vn((i+ox2)/5,j/2.5+7)*.3,den=v*(.45+gy*.75)-.2,o=(j*cw+i)*4;let k=0;if(den>.42)k=2;else if(den>.2||(den>.15&&((i+j)&1)))k=1;if(k){d[o]=k>1?184:146;d[o+1]=k>1?198:162;d[o+2]=k>1?210:178;d[o+3]=k>1?205:150;}else d[o+3]=0;}}s.gmx.putImageData(s.gmd,0,0);}
   c.save();c.globalAlpha=Math.ceil(u*3)/3*.8;c.imageSmoothingEnabled=false;c.drawImage(s.gm,g.L,y0,cw*P,h0*P);c.restore();},
  /* the lantern hand, over the rim: an iron lantern swinging on a short chain, a cold flame; raised high in phase 2 */
  front(c,g,s,t){if(!(s.rs>.5))return;const F=FXS.B_fog,P0=F.pose(s,g,t),{Q,x0,rim,dead,dn,dy,lp,so,sx}=P0,pl=F.pal(P0.p2),m=new Map(),mi=new Map(),set=(i,j,r)=>m.set(Math.round(i)+','+(-Math.round(j-dy)),r),mist=(i,j,r)=>mi.set(Math.round(i)+','+(-Math.round(j-dy)),r),fl=RMO?0:fst(t,6);
   const S=[sx-10,12+so],H=[sx-18-Math.round(lp*4),17+so+Math.round(lp*8)];for(let k=0;k<=10;k++){const v=k/10,px=S[0]+(H[0]-S[0])*v,py=S[1]+(H[1]-S[1])*v,r=2.4+v*1.3;for(let jj=-4;jj<=4;jj++)for(let ii=-4;ii<=4;ii++)if(ii*ii+jj*jj<=r*r+.3)set(px+ii,py+jj,jj>r*.35?'s':jj<-r*.4?'D':'d');}
   for(let q=-2;q<=2;q++){const L3=2+((q+fl+5)%3);for(let k=1;k<=L3;k++)mist(H[0]+q+(k>2?((fl+q)%2?1:-1):0),H[1]-3-k,k===L3?'d':'s');}
   if(!s.ls){const pv=[H[0],H[1]-2],a=RMO||dead?0:Math.sin(fst(t,8)/8*2.4)*.32,cx2=pv[0]+Math.sin(a)*9,cy2=pv[1]-Math.cos(a)*9;for(let k=1;k<=1;k++)set(pv[0]+Math.sin(a)*k,pv[1]-Math.cos(a)*k,'I');
    for(let i=-1;i<=1;i++)set(H[0]+i,H[1]-1,'u');set(H[0]-1,H[1]-2,'U');set(H[0]+1,H[1]-2,'U');
    const L=(i,j,r)=>set(cx2+i,cy2+j,r),fk=RMO?0:fst(t,10)%3;L(0,7,'I');L(-1,6,'I');L(1,6,'I');for(let i=-1;i<=1;i++)L(i,5,'i');for(let i=-2;i<=2;i++)L(i,4,Math.abs(i)===2?'I':'i');for(let i=-3;i<=3;i++)L(i,3,Math.abs(i)===3?'I':'i');
    for(let j=-2;j<=2;j++)for(let i=-3;i<=3;i++)L(i,j,Math.abs(i)===3||(Math.abs(i)===1&&j!==0&&false)?'I':(Math.abs(i)<=(j<1?1:0)&&j<=(fk===2?2:1))?'l':Math.abs(i)===2?'G':'L');for(let i=-3;i<=3;i++)L(i,-3,'I');for(let i=-2;i<=2;i++)L(i,-4,'i');
    s.lc=[cx2,cy2];}
   const o=new Map();for(const[k,v]of F.shred(m,dn))o.set(k,pl[v]||v);const om=new Map();for(const[k,v]of F.shred(mi,dn))om.set(k,pl[v]||v);const u=Math.min(1,(s.age-.5)/.8);c.save();
   if(!s.ls&&s.lc&&dn<.3){const[lx,ly]=s.lc,cx3=x0+lx*Q+Q/2,cy3=rim-(ly-dy)*Q+Q/2,fk=RMO?0:fst(t,6)%2;for(const[r,a]of[[13+fk,.1],[9,.17]]){c.globalAlpha=s.p*a*Math.max(0,u);for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r&&!((i+j)&1&&r>8))fxR(c,cx3+i*Q-Q/2,cy3+j*Q-Q/2,Q,pl.L);}}
   c.globalAlpha=s.p;fxBlobI(c,x0,rim,Q,fxFade(o,Math.max(0,u)),s.cvf=s.cvf||{},P0.nol);c.globalAlpha=s.p*.55;fxBlobI(c,x0,rim,Q,fxFade(om,Math.max(0,u)),s.cvg=s.cvg||{},1);c.restore();},
  /* soft fog: overlapping puffs, white on top, grey underneath, a grey rim only on their lower edge, each drifting a little on its own */
  puffs(c,g,t,list,a,ox){const P=g.P;c.save();c.globalAlpha=a;const cells=new Map();list.forEach(([x0,y0,r],k)=>{const x=Math.round((x0+ox+(RMO?0:Math.sin(t*.55+k*1.7)*4))/P),y=Math.round((y0+(RMO?0:Math.sin(t*.7+k*2.3)*2))/P),R=Math.round(r/P);for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const d=Math.sqrt(i*i+j*j);if(d>R+.3)continue;const key=(x+i)+','+(y+j),edge=d>R-1,col=edge?(j>0?'d':'s'):(j>R*.35?'s':'w'),pr=cells.get(key);if(!pr||pr==='d'||(pr==='s'&&col==='w'))cells.set(key,col);}});
   let mi=1e9,mj=1e9,Mi=-1e9,Mj=-1e9;const E=[];for(const[key,col]of cells){const[i,j]=key.split(',').map(Number);E.push([i,j,col]);if(i<mi)mi=i;if(i>Mi)Mi=i;if(j<mj)mj=j;if(j>Mj)Mj=j;}if(!E.length){c.restore();return;}
   const cv=FXS.B_fog._pc||(FXS.B_fog._pc=document.createElement('canvas'));cv.width=Mi-mi+1;cv.height=Mj-mj+1;const x=cv.getContext('2d');for(const[i,j,col]of E){x.fillStyle=FXP[col];x.fillRect(i-mi,j-mj,1,1);}c.imageSmoothingEnabled=false;c.drawImage(cv,mi*P,mj*P,cv.width*P,cv.height*P);c.restore();}, /* v1.144.9: the cells go into a one-pixel-a-cell image drawn scaled, so no hairline seams show the robe through the bank as a grid (the user's screenshot) */
  /* phase 2: its cloak pours over the sky where you hold your fruit, hiding it completely (the user's call, v1.80: harder is the boss's intent): a fog bank with tattered streamers trailing from the wraith */
  band(c,g,s,t){if(s.p2t==null)return;const dead=s.dnt!=null,gone=dead?Math.min(1,s.dnt/1.1):0,ox=gone*gone*300,a=(dead?1-gone:1)*Math.min(1,s.p2t/.8);if(a<=0)return;const r0=fxRim(g),list=[];for(let x=g.L+4,i=0;x<g.R+10;x+=22,i++){list.push([x+5,r0-62+(i%2?2:-3),14+(i%2)*2]);list.push([x,r0-40+(i%2?-4:3),16+(i%3)*2]);list.push([x+11,r0-16+(i%2?3:-2),15+(i%2)*3]);}FXS.B_fog.puffs(c,g,t,list,a,ox);
   }, /* v1.144.9: a third, higher row of puffs (the user: taller) and no dash streamers over the bank (the user: the left end looked different) */
  /* over the HUD: the long misty arm and the bony hand clutching the Next box, fog pouring out round its fingers */
  top(c,g,s,t){const F=FXS.B_fog;F.band(c,g,s,t);const P=g.P,dead=s.dnt!=null,dn=dead?s.dnt:0,gone=dead?Math.min(1,s.dnt/1.1):0,u=Math.min(1,s.age/1.3),ox=(1-u)*(1-u)*160+gone*gone*300,a=dead?1-gone:Math.min(1,s.age/.5),W=g.W;
   if(a>0)F.puffs(c,g,t,[[W-26,40,11],[W-48,41,10],[W-70,46,9],[W-62,50,10],[W-16,46,9],[W-30,50,12],[W-46,49,12]].map(([x,y,r])=>{const z=g.z||1,q=g.sw?g.sw(x,y):[x,y];return[q[0],q[1],r/z];}),a*.96,ox);
   if(s.rs>.5){const P0=F.pose(s,g,t),{Q,x0,rim,dy,so,sx}=P0,pl=F.pal(P0.p2),m=new Map(),mi=new Map(),set=(i,j,r)=>m.set(Math.round(i)+','+(-Math.round(j-dy)),r),mist=(i,j,r)=>mi.set(Math.round(i)+','+(-Math.round(j-dy)),r),fl=RMO?0:fst(t,6);
    const S=[sx+10,12+so],T0=(()=>{const q=g.sw?g.sw(W-46,64):[W-46,64];return[(q[0]-x0)/Q,(rim-q[1])/Q];})() /* the hand reaches the Next box at screen y 64, mapped into a boss jar's zoom */,ra=Math.min(1,Math.max(0,(s.age-.9)/.7)),er=ra*ra*(3-2*ra),T1=[S[0]+(T0[0]-S[0])*er,S[1]+(T0[1]-S[1])*er+(RMO?0:fst(t,2)%2)],C=[S[0]+(T1[0]-S[0])*.65+7,S[1]+(T1[1]-S[1])*.3];
    for(let k=0;k<=32;k++){const v=k/32,w=1-v,px=w*w*S[0]+2*v*w*C[0]+v*v*T1[0],py=w*w*S[1]+2*v*w*C[1]+v*v*T1[1],bo=v>.5,r=bo?1.1:3.4-v*2.2;for(let jj=-4;jj<=4;jj++)for(let ii=-4;ii<=4;ii++)if(ii*ii+jj*jj<=r*r+.3)set(px+ii,py+jj,bo?(ii+jj>0?'U':'u'):jj>r*.35?'s':jj<-r*.4?'D':'d');if(bo&&k%6===0)for(let jj=-1;jj<=1;jj++)for(let ii=-1;ii<=1;ii++)set(px+ii,py+jj,ii||jj?'u':'U');if(!bo&&k%3===1){const L3=2+((k+fl)%3);for(let q=1;q<=L3;q++)mist(px+((fl+k+q)%3===0?1:0),py-r-q,q===L3?'d':'s');}}
    if(er>.95){const[hx,hy]=T1;for(let jj=-1;jj<=1;jj++)for(let ii=-3;ii<=3;ii++)set(hx+ii,hy+jj,jj>0?'u':'U');for(let f=0;f<4;f++){const bx=hx-3+f*2,L3=(RMO?6:6-((fst(t,2)+f)%4===0?1:0));for(let k=1;k<=L3;k++)set(bx+(k>=L3-1?1:0),hy+1+k,k===L3?'X':k%2?'u':'U');}for(let k=1;k<=3;k++)set(hx+3+k,hy+k*.5,k===3?'X':'u');}
    const o=new Map();for(const[k,v]of F.shred(m,dn))o.set(k,pl[v]||v);const om=new Map();for(const[k,v]of F.shred(mi,dn))om.set(k,pl[v]||v);c.save();c.globalAlpha=s.p*Math.min(1,(s.age-.5)/.6);fxBlobI(c,x0,rim,Q,o,s.cvt=s.cvt||{},P0.nol);c.globalAlpha*=.6;fxBlobI(c,x0,rim,Q,om,s.cvu=s.cvu||{},1);c.restore();}
   if(dead&&s.dnt<1.2){c.save();c.globalAlpha=.85;for(let k=0;k<7;k++){const y=24+k*30,x=((s.dnt*700+k*90)%(W+120))-60;fxR(c,x,y,P,'d',8,1);fxR(c,x+2*P,y+P,P,'s',5,1);}c.restore();}}},
 /* The Hourglass: an hourglass stands on the rim, its top bulb holding the drops you have left and the sand running down. Phase 2: it flips over and two drops fall through at once. Beaten: the glass cracks and shatters and the sand spills into the jar */
 B_hour:{ /* v1.102 (the user's design): a massive cracked hourglass, half the jar wide, stands behind the jar inside a living sandstorm. The jar's score is the boss's health: as it climbs, more cracks open, more sand leaks into the storm and the storm grows. Beaten, the storm blows itself out and leaves the hourglass broken and empty. Its own boss sky: BSKYB.hour */
  Q:.3,
  /* cracks on a 25 by 36 design grid, scaled: [health lost when it opens, polylines, leak [x,row,side or forward dx,dy], bulb 0 top 1 bottom 2 neck, hole] */
  CR:[[0,[[[1,9],[2,11],[4,13]],[[2,11],[4,10]]],[13,1],0],[.2,[[[-2,23],[-3,25],[-6,28]],[[-3,25],[-5,24]]],[28,-1],1],[.38,[[[-1,8],[-2,10],[-4,12]],[[-2,10],[0,11]]],[12,-1],0],
   [.5,[[[3,27],[0,24]],[[3,27],[5,24]],[[3,27],[6,30]],[[3,27],[1,29]],[[0,24],[-1,22]]],[27,0,.4,-1,3],1,[3,27]],[.65,[[[3,24],[5,26],[7,28]],[[5,26],[6,24]]],[28,1],1],[.8,[[[-1,15],[0,17],[1,19]]],[17,1],2]],
  geo(g){const P=fxBP(g),k=P+'|'+(g.R-g.L)+'|'+g.top;if(this._g&&this._g.k===k)return this._g;const C=Math.round((g.R-g.L)/P/4),s=C/12,Hc=Math.round(36*s),ct=5*Math.max(1,Math.round(s)),G=Hc-2*ct,gh=G>>1,gw=Math.round(C*.6),nk=s>1.5?1:0,pt=Math.max(2,Math.round(2*s)),pc=C-1-Math.ceil(pt/2)-1;
   const f=u=>u<.15?.72+.28*Math.sqrt(1-((.15-u)/.15)**2):u<.45?1:.5*(1+Math.cos(Math.PI*(u-.45)/.55)),hw=[];for(let r=0;r<G;r++){const u=r<gh?r/(gh-1):(G-1-r)/(G-1-gh);hw.push(Math.round(nk+(gw-nk)*f(Math.min(1,u))));}
   const X=fq((g.L+g.R)/2,P),rim=fq(fxRim(g),P),Y0=rim-(Hc-Math.round(ct/2))*P;let CT=0,CB=0;for(let r=0;r<gh-1;r++)CT+=2*hw[r]+1;for(let r=gh+1;r<G;r++)CB+=2*hw[r]+1;
   return this._g={k,P,C,s,Hc,ct,G,gh,gw,pt,pc,hw,X,rim,Y0,CT,CB,cy:Math.round(Hc/2)};},
  hp(s){return Math.max(0,Math.min(1,s.l.hp||0));},
  nc(s){const h=FXS.B_hour.hp(s);let n=0;for(const k of FXS.B_hour.CR)if(h>=k[0])n++;return n;},
  sf(s){const h=FXS.B_hour.hp(s),d=s.dnt==null?1:Math.max(0,1-s.dnt/.45);return[(.85*(1-h)+.06)*d,(.5*(1-h)+.1)*d];}, /* sand left in the top and bottom bulb */
  gw(o,j){const r=j-o.ct;return r>=0&&r<o.G?o.hw[r]:-1;}, /* the glass's half width on a row of the hourglass */
  leak(o,cr){const L=cr[2],j=Math.round(L[0]*o.Hc/36);if(L.length>2)return[Math.round(3*o.s),j,L[2],L[3]];const hw=FXS.B_hour.gw(o,j);return[L[1]*(hw+2),j,L[1],.25];},
  tick(s,g,dt,A){bossT(s,dt);const H=FXS.B_hour,o=H.geo(g),P=o.P,dead=s.dnt!=null,h=H.hp(s),Q=H.Q;
   if(s.age<=dt*1.01||!s.gr){s.gr=[];s.I=0;s.sh=0;s.ph=0;s.ba=0;s.ro=0;s.lz=0;s.lzn=2;s.nc0=1;s.ck=0;}
   const tg=dead?0:Math.min(1,.2+.8*h+(s.p2t!=null?.08:0));s.I=fxA(s.I,tg,dt*(dead?.8:.35));s.ph+=dt*(.35+1.5*s.I);s.ba+=dt*(1+2*s.I);if(s.ro>0)s.ro-=dt;
   /* phase 2: the storm roars and two more drops blow away */
   if(s.p2t!=null&&s.p2t<dt*1.5){s.ro=1.2;if(!RMO){A.jsA=2*g.K;A.jsT=.5;}A.add({k:'fn',x:o.X,y:o.Y0+o.cy*P,vy:-40,T:1.3,dl:.3,fa:.5,d:(c,q,g)=>T(c,'-2 drops',q.x,q.y,26,'#e63946','center',FD)});}
   const nc=H.nc(s);if(nc>s.nc0&&!dead){s.nc0=nc;s.ck=.4;}if(s.ck>0)s.ck-=dt; /* a new crack opens: it flashes */
   if(s.p2t!=null&&!dead&&!RMO){s.lzn-=dt;if(s.lzn<=0){s.lzn=1.6+Math.random()*2.4;s.lz=.22;s.lzs=Math.random()*99;}}if(s.lz>0)s.lz-=dt;
   /* sand leaking from the cracks, flung into the storm */
   const[ft,fb]=H.sf(s),rate=dead?(s.dnt<.45?220:0):(s.age<1?0:8+90*s.I);
   if(!RMO&&rate>0){const live=H.CR.slice(0,nc).filter(k=>k[3]===1?fb>.02:ft>.02);if(live.length){s.acc=(s.acc||0)+rate*dt;while(s.acc>=1){s.acc--;const[lx,ly,dx,dy]=H.leak(o,live[Math.floor(Math.random()*live.length)]),sp=(14+Math.random()*12)*o.s;s.gr.push({x:lx,y:ly,vx:dx*sp+(Math.random()-.5)*5,vy:dy*sp+(Math.random()-.5)*5,t:0,T:2+Math.random()*1.4,rt:o.C+3+Math.random()*34,oy:(Math.random()-.5)*o.Hc*.5,c:Math.floor(Math.random()*4),m:0});}}}
   if(dead&&!s.sh&&s.dnt>=.45){s.sh=1;for(let k=0;k<30;k++){const a=Math.random()*Math.PI*2,v=90+Math.random()*190;A.add({k:'sq',x:o.X+(Math.random()-.5)*o.gw*2*P,y:o.Y0+(o.ct+Math.random()*o.G)*P,vx:Math.cos(a)*v,vy:Math.sin(a)*v-90,g:700,T:1.1,col:k%3?'i':'w',s:1});}
    for(const p of s.gr){if(p.m!==1)continue;const w=(1+2*s.I)*22/Math.max(10,p.r),oc=o.cy+p.oy;p.m=2;p.x=o.X+p.r*Math.cos(p.a)*P;p.y=o.Y0+(oc+p.r*Math.sin(p.a)*Q)*P;p.vx=Math.sin(p.a)*w*p.r*P;p.vy=-Math.cos(p.a)*w*p.r*Q*P;p.t=0;p.T=.9+Math.random()*.9;}}
   for(const p of s.gr){p.t+=dt;if(p.m===0){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=8*dt;if(p.t>.35){const oc=o.cy+p.oy;p.m=1;p.r=Math.hypot(p.x,(p.y-oc)/Q);p.a=Math.atan2((p.y-oc)/Q,p.x);}}
    else if(p.m===1){const w=(1+2*s.I)*22/Math.max(10,p.r);p.a-=w*dt;p.r+=(p.rt-p.r)*dt*1.4;}
    else{p.vy+=420*g.K*dt;p.vx*=1-dt*1.5;p.x+=p.vx*dt;p.y+=p.vy*dt;}}
   s.gr=s.gr.filter(p=>p.t<p.T);s.jx=dead&&s.dnt<.45&&!RMO?(fst(s.dnt,20)%2?1:-1):0;},
  /* the hourglass frame and glass, cached per crack count */
  frm(o,n,brk){const P=o.P,key='hg|'+o.k+'|'+n+'|'+brk;if(FXSC[key])return FXSC[key];const H=FXS.B_hour,{C,s,Hc,ct,G,gh,gw,pt}=o,m=new Map(),S=(i,j,col)=>m.set(i+','+j,col),isG=(i,j)=>{const v=m.get(i+','+j);return v&&v[0]==='G';},b1=Math.max(1,Math.round(s));
   const cap=(j0,dir)=>{for(let r=0;r<ct;r++){const j=dir>0?j0+r:j0-r,tr=Math.floor(r/b1),w=[C-1,C,C,C-3,C-5][tr],rr=r%b1;for(let i=-w;i<=w;i++)S(i,j,tr===0||tr===3?(i<-w+2*b1+1?'y':'Y'):tr===1&&rr===0?((i+C)%(4*b1)<b1?'Y':'n'):tr===4?(i<-w+b1?'n':'N'):'N');}};cap(0,1);cap(Hc-1,-1);
   const{pc}=o;for(let j=ct;j<Hc-ct;j++){const u=(j-ct)/(Hc-2*ct-1),bl=Math.max(Math.sin(Math.PI*Math.min(1,u/.5))**3,Math.sin(Math.PI*Math.max(0,(u-.5)/.5))**3),th=Math.round(pt/2+bl*b1*1.5),ring=Math.abs(u-.5)<.025||u<.03||u>.97||Math.abs(u-.25)<.02||Math.abs(u-.75)<.02;
    for(let q=-th;q<=th;q++){const col=ring?(q<0?'y':'Y'):q<-th/3?'n':q<th/3?'E':'N';S(-pc+q,j,col);S(pc+q,j,col);}}
   for(let r=0;r<G;r++){const j=ct+r,hw=o.hw[r];for(let i=-hw;i<=hw;i++)S(i,j,hw>=3&&(i===-hw+1||(s>1.5&&i===-hw+2&&r%9<6))?'GW':'GL');}
   const sc=([x,y])=>[Math.round(x*s),Math.round(y*Hc/36)],ln=(a,b,f)=>{let[x0,y0]=a;const[x1,y1]=b,dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy;for(;;){f(x0,y0);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx;}if(e2<=dx){e+=dx;y0+=sy;}}};
   for(let k=0;k<n;k++){const cr=H.CR[k];for(const pl of cr[1])for(let q=1;q<pl.length;q++)ln(sc(pl[q-1]),sc(pl[q]),(x,y)=>{if(!isG(x,y))return;S(x,y,'GC');if(isG(x+1,y)&&m.get((x+1)+','+y)!=='GC')S(x+1,y,'GD');});
    if(cr[4]){const[hx,hy]=sc(cr[4]);for(let j=-b1;j<=b1;j++)for(let i=-b1;i<=b1;i++)if(i*i+j*j<=b1*b1+1)m.delete((hx+i)+','+(hy+j));}}
   if(brk){for(let r=0;r<Math.round(gh*.8);r++){const j=ct+r,hw=o.hw[r],e=Math.round(-gw*.55+r/gh*gw*1.6+(fhs(r,5)-.5)*3*s);for(let i=-hw;i<=hw;i++){if(i<e)m.delete(i+','+j);else if(i===e)S(i,j,'GC');}}
    for(let r=gh+Math.round(gh*.25);r<G-Math.round(gh*.15);r++){const j=ct+r,hw=o.hw[r],e=Math.round(gw*.1+(G-r)*.45+(fhs(r,9)-.5)*2*s);for(let i=-hw;i<=hw;i++){if(i>e)m.delete(i+','+j);else if(i===e)S(i,j,'GC');}}
    for(let r=0;r<b1+1;r++)for(let i=C-2-r;i<=C;i++){m.delete(i+','+r);m.delete((-i)+','+(Hc-1-r));}
    const j0=Math.round(12*Hc/36);for(let q=0;q<Math.round(6*s);q++)S(o.pc+((q>>1)%2?1:0)-1,j0+q,'k');}
   const O=new Map(m);for(const k2 of m.keys()){const[i,j]=k2.split(',').map(Number);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const q=(i+a)+','+(j+b);if(!m.has(q))O.set(q,'k');}}
   const cv=document.createElement('canvas');cv.width=(2*C+3)*P;cv.height=(Hc+2)*P;const x=cv.getContext('2d'),CL={GL:'rgba(227,243,255,.3)',GW:'rgba(255,255,255,.7)',GD:'rgba(95,90,107,.55)',GC:'#ffffff'};
   for(const[k2,col]of O){const[i,j]=k2.split(',').map(Number);x.fillStyle=CL[col]||FXP[col];x.fillRect((i+C+1)*P,(j+1)*P,P,P);}return FXSC[key]={c:cv,ox:(C+1)*P,oy:P};},
  /* the sand in both bulbs (an image redrawn only when the amounts change) and the stream through the neck */
  sand(c,s,o,X,Y,ft,fb,t,flow){const P=o.P,nt=Math.round(ft*o.CT),nb=Math.round(fb*o.CB),key=nt+'|'+nb+'|'+o.k;let sc=s.sci;
   if(!sc||sc.key!==key){if(!sc||sc.k!==o.k){const cv=document.createElement('canvas');cv.width=(2*o.gw+3)*P;cv.height=(o.Hc+2)*P;sc=s.sci={cv,k:o.k};}const x=sc.cv.getContext('2d'),ox=(o.gw+1)*P;x.clearRect(0,0,sc.cv.width,sc.cv.height);sc.key=key;
    const R=(i,j,col)=>{x.fillStyle=FXP[col];x.fillRect(ox+i*P,j*P,P,P);};let n=nt;sc.bt=o.ct+o.G;
    for(let r=o.gh-2;r>=0&&n>0;r--){const j=o.ct+r,hw=o.hw[r],w=2*hw+1,k=Math.min(n,w),pa=k<w;n-=k;for(let i=-hw;i<=hw;i++){if(pa&&Math.abs(i)<=hw-Math.ceil(k/2))continue;R(i,j,(pa||n<=0)&&i<1?'h':i>hw-2?'Y':(i+j)%3?'y':'Y');}}
    let b=nb;for(let r=o.G-1;r>o.gh&&b>0;r--){const j=o.ct+r,hw=o.hw[r],w=2*hw+1,k=Math.min(b,w);b-=k;sc.bt=j;const a=Math.floor((k-1)/2);for(let i=-a;i<=a;i++)R(i,j,(k<w||b<=0)&&i<1?'h':i>a-2&&i>0?'Y':(i+j)%3?'y':'Y');}}
   c.drawImage(sc.cv,X-(o.gw+1)*P,Y);if(flow&&nt>0)for(let j=o.ct+o.gh-1;j<sc.bt;j++)if((j+fst(t,12))%3)fxR(c,X,Y+j*P,P,'y');},
  /* the storm's dusty head, cached per strength and swirl frame */
  head(o,f){const P=o.P,key='hgh|'+o.k+'|'+f;if(FXSC[key])return FXSC[key];const rx=o.C+22,ry=Math.round(o.Hc*.5),jc=Math.round(o.Hc*.36),ex=o.C+4+Math.round(3.5*o.s),ey=Math.round(o.Hc*.2),cv=document.createElement('canvas');cv.width=(2*rx+1)*P;cv.height=(2*ry+1)*P;const x=cv.getContext('2d');
   for(let j=-ry;j<=ry;j++)for(let i=-rx;i<=rx;i++){const yy=j<0?j/ry:j/(ry*1.15),e=(i*i)/(rx*rx)+yy*yy*(j<0?1.15:1),nz=Math.sin(i*.23+j*.5+f*2.09)*Math.cos(i*.1-j*.33+f*1.3),dd=(1-e)*3+.5*nz-(j>ry*.4?(j/ry-.4)*4:0);if(dd<=0||dd<.6&&FBY[((i+64)&3)*4+((j+64)&3)]/16>dd/.6)continue;
    const jj=j+jc,se=Math.min(...[-1,1].map(sd=>((i-sd*ex)/(6*o.s))**2+((jj-ey-1)/(3.2*o.s))**2)),br=Math.min(...[-1,1].map(sd=>Math.abs(jj-(ey-Math.round(2.2*o.s))+((i*sd-ex)*.45))+(Math.abs(i*sd-ex)>8*o.s?99:0)));
    x.fillStyle=se<1?(se<.55?'#1a0a04':'#2e1608'):br<1.3*o.s?'#3e2210':dd>2.2?'#5e3618':dd>1.2?'#74441e':dd>.6?'#8e5628':'#a86c34';x.fillRect((i+rx)*P,(j+ry)*P,P,P);}
   return FXSC[key]={c:cv,ox:rx*P,oy:(ry-jc)*P};},
  eye(c,x0,y0,P,sd,I,fl,s){const R=(i,j,col)=>fxR(c,x0+sd*i*P,y0+j*P,P,col),hot=I>.72,warm=I>.4,el=Math.round(7*s),th=Math.max(2,Math.round(1.4*s));
   if(fl>0){c.save();c.globalAlpha*=Math.min(1,.25+.5*I)*fl;const ry=Math.round((4+2*I)*s*.8),rx=Math.round(el*.75+ry*.6),cx=el>>1;for(let j=-ry;j<=ry;j++)for(let i=-rx;i<=rx;i++){const e=(i*i)/(rx*rx)+(j*j)/(ry*ry);if(e<=1&&e>.2&&FBY[((i+64)&3)*4+((j+64)&3)]/16<(1-e)*1.2)R(cx+i,Math.round(cx*.35)+j,'o');}c.restore();}
   for(let u=0;u<=el;u++){const tp=Math.round(u*.35)-1,hh=Math.round(th*Math.sin(Math.PI*u/el));for(let v=-1;v<=hh+1;v++){const j=tp+v;if(v<0||v>hh){R(u,j,'#2a1208');continue;}const ed=v===0||v===hh||u<2||u>el-2;R(u,j,!ed&&hot&&Math.abs(u-el/2)<el*.25?'w':ed?(warm?'o':'R'):(warm?'y':'o'));}}
   },
  bands(c,o,s,fr,v){const P=o.P,Q=FXS.B_hour.Q;for(let k=0;k<9;k++){const vv=Math.max(0,Math.min(1,v*10-k));if(vv<=0)continue;const rx=o.C+3+k*4.5,L=.8+.08*k,a0=-s.ba*22/rx+k*1.9,oc=o.cy+((k%3)-1)*o.Hc*.22;
    for(const off of[0,Math.PI])for(let u=0;u<=1;u+=.9/(rx*L)){const a=a0+off+u*L,sn=Math.sin(a);if((sn>0)!==fr)continue;const bi=Math.round(u*rx*L);if(FBY[(bi&3)*4+(k&3)]/16>vv*(.35+u))continue;const x=o.X+fq(rx*Math.cos(a)*P,P),y=o.Y0+fq((oc+rx*sn*Q)*P,P);fxR(c,x,y,P,u>.8?'h':u>.45?'y':'#c98a48');if(k<4&&u>.3)fxR(c,x,y+P,P,'Y');}}},
  grains(c,o,s,fr,jx){const P=o.P,Q=FXS.B_hour.Q,C=['y','h','Y','#c98a48'];for(const p of s.gr){let x,y;if(p.m===0){if(!fr)continue;x=o.X+jx+p.x*P;y=o.Y0+p.y*P;}else if(p.m===1){const sn=Math.sin(p.a);if((sn>0)!==fr)continue;x=o.X+p.r*Math.cos(p.a)*P;y=o.Y0+(o.cy+p.oy+p.r*sn*Q)*P;}else{if(!fr)continue;x=p.x;y=p.y;}if(p.t/p.T>.75&&fst(p.t,10)%2)continue;fxR(c,x,y,P,C[p.c]);}},
  bg(c,g,s,t,A){const H=FXS.B_hour,o=H.geo(g),P=o.P,dead=s.dnt!=null,I=s.I||0,D=dead?Math.max(0,1-s.dnt/1.8):1,v=I*D,hz=fxRim(g)+6;c.save();c.beginPath();c.rect(-g.W,-400,3*g.W,g.H+400);c.clip();c.globalAlpha=s.p; /* the storm reaches past the jar into the zoom's side strips (v1.104, the wider world; it was clipped to the jar's width while the strips were bare) */
   /* the sky browns over and dust clouds race across */
   const da=Math.round(.55*v*12)/12;if(da>0){c.globalAlpha=s.p*da;c.fillStyle='#5c3414';c.fillRect(-g.W,-400,3*g.W,g.H+420);c.globalAlpha=s.p;}
   const span=g.W+400;for(let k=0;k<34;k++){const vis=Math.max(0,Math.min(1,v*36-k));if(vis<=0)continue;const ln=Math.round((14+fhs(k,23)*40)*o.s/2),x=((fhs(k,21)*span+s.ph*340*(.6+fhs(k,22)*.9))%span)-200,y=fq(o.Y0-24*P+(hz-o.Y0+24*P)*fhs(k,24),P),th=k%3?1:2;c.globalAlpha=s.p*Math.ceil(vis*3)/3*.8;
    for(let i=0;i<ln;i++){const u=i/ln;if(FBY[(i&3)*4+(k&3)]/16>u*1.4)continue;for(let q=0;q<th;q++)fxR(c,x+i*P,y+q*P,P,q?'#9a6230':u>.85?'#f7d08a':'#c98a48');}}c.globalAlpha=s.p;
   /* the living storm: a head of dust, burning eyes, a fanged grin */
   const u=Math.min(1,s.age/.9),rise=u<1?Math.round(Math.pow(1-u,2)*o.Hc*.6)*P:0,Y0=o.Y0+rise,cyp=Y0+o.cy*P;
   const ha=Math.ceil(Math.min(1,.25+v)*D*4)/4;if(ha>0){const hd=H.head(o,fst(t,5)%3),wb=Math.round(Math.sin(t*1.1))*P;c.globalAlpha=s.p*ha;c.drawImage(hd.c,o.X-hd.ox+wb,Y0-hd.oy);c.globalAlpha=s.p;}
   if(s.lz>0&&v>.3){c.globalAlpha=s.p*(s.lz>.12?1:.5);let x=o.X-(o.C+20)*P;const y0=Y0+Math.round(o.Hc*.12)*P;for(let i=0;x<o.X+(o.C+20)*P;i++){const y=y0+(Math.round(fhs(i,s.lzs)*8)+i%3)*P;fxR(c,x,y,P,'y');fxR(c,x,y+P,P,'h');x+=2*P;}c.globalAlpha=s.p;}
   const ro=s.ro>0?Math.min(1,s.ro/.3):dead&&s.dnt<.6?1-s.dnt/.6:0;
   if(v>0){const ey=!dead||s.dnt<.9&&!(s.dnt>.4&&fst(s.dnt,12)%2);if(ey){const fl=(1+ro*.6)*(fst(t,9)%3?1:.8),eyY=Y0+Math.round(o.Hc*.2)*P;for(const sd of[-1,1])H.eye(c,o.X+sd*(o.C+4)*P,eyY,P,sd,Math.min(1,I+ro*.3),fl,o.s);}}
   /* sand swirling round the hourglass: the back half, the hourglass, then the front half */
   const oo=Object.assign({},o,{Y0});H.bands(c,oo,s,false,v);H.grains(c,oo,s,false,0);
   const jx=(s.jx||0)*P,brk=dead&&s.dnt>=.45,f=H.frm(o,brk?6:H.nc(s),brk?1:0),[ft,fb]=H.sf(s);
   c.drawImage(f.c,o.X-f.ox+jx,Y0-f.oy);H.sand(c,s,o,o.X+jx,Y0,ft,fb,t,!dead||s.dnt<.45);
   if(brk){const j=o.ct+o.G-1;for(const[i,q]of[[-6,0],[-5,0],[-4,0],[5,0],[-6,-1],[4,0]])fxR(c,o.X+Math.round(i*o.s)*P,Y0+(j+q)*P,P,q?'y':'Y');}
   if(s.ck>0&&fst(s.ck,16)%2){c.globalAlpha=s.p*.7;const cr=H.CR[Math.min(5,H.nc(s)-1)],sc=([x,y])=>[Math.round(x*o.s),Math.round(y*o.Hc/36)];for(const pl of cr[1])for(const pt of pl){const[x,y]=sc(pt);fxR(c,o.X+jx+(x-1)*P,Y0+(y-1)*P,P,'y',3,3);}c.globalAlpha=s.p;}
   if(!dead||s.dnt<.45){const nc=H.nc(s);for(let k=0;k<nc;k++){const cr=H.CR[k];if(cr[3]===1?fb<=.02:ft<=.02)continue;const[lx,ly,dx,dy]=H.leak(o,cr),len=Math.round((3+5*I)*o.s);for(let q=0;q<=len;q++){if((q+fst(t,14))%3===0)continue;fxR(c,o.X+jx+fq((lx+dx*q+q*q*.1)*P,P),Y0+fq((ly+dy*q+q*q*.05)*P,P),P,q%3?'y':'h');}}}
   H.bands(c,oo,s,true,v);H.grains(c,oo,s,true,jx);c.restore();},
  /* in the jar: sand blowing across the glass */
  back(c,g,s,t){const v=(s.I||0)*(s.dnt!=null?Math.max(0,1-s.dnt/1.8):1),n=Math.round(34*v);if(n<=0)return;const P=g.P,w=g.R-g.L;c.save();c.beginPath();c.rect(g.L,fxRim(g),w,g.bot-fxRim(g));c.clip();c.globalAlpha=s.p*.5;
   for(let i=0;i<n;i++){const y=g.top+fhs(i,31)*(g.bot-g.top),x=g.L+((fhs(i,32)*(w+60)+t*(220+320*v)*(.6+fhs(i,33)*.8))%(w+60))-30;fxR(c,x,y,P,i%3?'y':'Y',i%2?3:2,1);}c.restore();}},
 /* The Wilt (v1.109, the user's pick of four: the Drought Sun; then the user's ask: as wide as the horizon and rising, no mouth, eyes like the Hourglass storm's: the element itself, not a creature). A colossal sun rises behind the jar, its dome spanning the whole horizon, flame rays all round its rim, heat haze over a parched wasteland (ARENA.B_wilt). Its only face is two burning slit eyes under furrows of darker plasma; they drift after your fruit and blink. On the drop before it strikes the eyes flare white and a heat sight rings your biggest fruit; then twin heat beams from its eyes shrivel that fruit a size and leave it Parched (bleached and cracked, half as heavy for 3 drops, engine f.dry), and its eyes narrow. The jar floor dries to cracked earth and a dust devil crosses it. Phase 2: it swells, climbs higher and burns red, solar flares loop off its rim and spit embers. Beaten: its eyes close, it sinks back below the horizon as rain clouds roll over, steam hisses off it, rain falls and the earth darkens */
 B_wilt:{
  pal(p2,dm){const o=p2?{h:'#ffe6a8',y:'#ffb03b',a:'#ff8a2a',o:'#e8590c',r:'#b02020',d:'#5a0c0c',f1:'#ffd43b',f2:'#ff6b3c',f3:'#d6262a'}:{h:'#fff6c8',y:'#ffe066',a:'#ffc233',o:'#fb8500',r:'#d9480f',d:'#7a2a06',f1:'#ffe066',f2:'#ff922b',f3:'#f03e3e'};if(dm>0)for(const k in o)o[k]=fxHx(o[k],'#cfcabb',dm*.75);return Object.assign(o,{w:'#ffffff',k:'#2a1208'});},
  /* the dome: R = its radius in boss cells, lift = how far its top stands above the horizon */
  geo(s,g){const Q=fxBP(g),rim=fxRim(g),hz=fq(rim+6,Q),hb=Math.max(g.sw?g.sw(0,62)[1]:-1e9,hz-70*Q),av=(hz-hb)/Q,sz=Math.round(s.sz||0),R=Math.round((g.R-g.L)*.56/Q)+sz,top=Math.round(av*.82)+sz*2,u=Math.min(1,(s.age||0)/2.2),e=1-Math.pow(1-u,3),dn=s.dnt!=null?s.dnt:0,sk=dn>.5?Math.pow(Math.min(1,(dn-.5)/2.2),2):0,lift=Math.round(top*e*(1-sk));return{Q,rim,hz,R,lift,cx:fq((g.L+g.R)/2,Q),cy:hz+(R-lift)*Q};},
  ex(s){return s.dnt!=null?'hurt':s.bm>0?'beam':s.lf>0?'smug':s.l.n===1?'charge':'idle';},
  eyes(s,g){const o=FXS.B_wilt.geo(s,g),Q=o.Q,y=o.hz-(o.lift-18)*Q,lk=s.lk||0;return[[o.cx-21*Q+lk*Q,y],[o.cx+21*Q+lk*Q,y]];},
  tp(s){const f=s.bf;if(f&&!f.dead){s.bx=f.x;s.by=f.y;}return[s.bx,s.by];},
  /* the dome, its rays and its heat halo, painted cell by cell into one small image and drawn scaled (thousands of cells, so no cell map) */
  paint(s,g,t,o,pl,ex){const W=FXS.B_wilt,Q=o.Q,R=o.R,p2=s.p2t!=null,dead=s.dnt!=null,ext=s.ext==null?1:s.ext,ch=ex==='charge'||ex==='beam',Lm=(11+(p2?4:0)+(ch?3:0))*ext,RR=Math.ceil(R+Lm+3),jh=-(R-o.lift),lx=g.sw?g.sw(0,0)[0]:0,rx=g.sw?g.sw(g.W,0)[0]:g.W,iL=Math.max(-RR,Math.floor((lx-o.cx)/Q)-2),iR=Math.min(RR,Math.ceil((rx-o.cx)/Q)+2),j0=-RR;if(jh<j0)return null;const key=[fst(t,8),Math.round(ext*20),R,o.lift,p2,ch,dead&&Math.round(Math.min(1,s.dnt/1.4)*12),iL,iR,o.cx,o.cy,Q].join('|');if(s.pk===key&&s.pim)return s.pim;s.pk=key; /* repainted only when the flames step (8 fps) or it moves */
   const w=iR-iL+3,h=jh-j0+3,cv=s.pc||(s.pc={});if(!cv.c||cv.c.width<w||cv.c.height<h){cv.c=document.createElement('canvas');cv.c.width=w+16;cv.c.height=h+16;cv.x=cv.c.getContext('2d');cv.d=null;}if(!cv.d||cv.d.width!==cv.c.width||cv.d.height!==cv.c.height){cv.d=cv.x.createImageData(cv.c.width,cv.c.height);cv.b=new Uint8Array(cv.c.width*cv.c.height);}
   const W2=cv.c.width,b=cv.b,d=cv.d.data,LUT=['',p2?'#ffc89a':'#fff3b0',pl.h,pl.y,pl.a,pl.o,pl.r,pl.f1,pl.f2,pl.f3,pl.k].map(c=>c&&[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]);b.fill(0);
   const rot=fst(t,3)*.012,N=36,gt=fst(t,2),set=(i,j,v)=>{const x=i-iL+1,y=j-j0+1;if(x>=0&&y>=0&&x<w&&y<h)b[y*W2+x]=v;};
   for(let j=j0;j<=jh;j++)for(let i=iL;i<=iR;i++){const dd=Math.hypot(i,j),by=FBY[((i+64)&3)*4+((j+64)&3)]/16;let v=0;
    if(dd<=R+.35){const q=dd/R+(by-.5)*.07,bl=Math.sin(i*.19+gt*.15)*Math.sin(j*.23-gt*.1)+Math.sin((i+j)*.11+gt*.12);v=dd>R-1.2?6:q>.94?5:q>.84?4:3;if(v===3&&bl>.85&&((i+j)&1)&&by<.75)v=4;if(v>=3&&v<=4&&fhs(i*7+gt,j*5)>.95)v=v===3?2:5;}
    else if(dd<=RR){const kf=(Math.atan2(j,i)-rot)/(2*Math.PI/N),k=Math.round(kf),kk=((k%N)+N)%N,L=((kk%2?7:11)+((fst(t,8)+kk*3)%4===0?1:0)+(p2?4:0)+(ch?3:0))*ext,da=(kf-k)*(2*Math.PI/N)+Math.sin(dd*.5-fst(t,8)*.9+kk)*.035,qq=(dd-R)/Math.max(.1,L),hw=(kk%2?1.8:2.7)*(1-qq)+.4;
     if(L>0&&qq<=1&&Math.abs(da)*dd<=hw){const ed=Math.abs(da)*dd>hw-.9;v=qq<.4?(ed?8:7):qq<.75?(ed?9:8):9;}else if(dd<R+Lm+3&&by*16<(1-(dd-R)/(Lm+3))*7*ext)v=1;}
    if(v)set(i,j,v);}
   if(p2&&!dead)for(let k=0;k<3;k++){const a=[-2.35,-1.5,-.75][k]+Math.sin(t*.3+k)*.06,rl=4+((fst(t,4)+k)%3)*1.5,bx=Math.cos(a)*(R+.5),bz=Math.sin(a)*(R+.5);for(let j=-rl-1;j<=rl+1;j++)for(let i=-rl-1;i<=rl+1;i++){if(Math.abs(Math.hypot(i,j)-rl)>.75)continue;const ai=Math.round(bx+i),aj=Math.round(bz+j);if(Math.hypot(ai,aj)<=R+.35||aj>jh)continue;set(ai,aj,i*Math.cos(a)+j*Math.sin(a)>rl*.45?7:fhs(i,j+k)>.5?8:9);}} /* solar flares loop off the rim */
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){const n=y*W2+x;if(b[n]>1)continue;if(b[n]===1&&fhs(x,y)<.5)continue;const sv=m=>m>1&&m<10;if((x>0&&sv(b[n-1]))||(x<w-1&&sv(b[n+1]))||(y>0&&sv(b[n-W2]))||(y<h-1&&sv(b[n+W2])))b[n]=10;} /* dark outline round the dome and rays */
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){const n=y*W2+x,v=b[n],o4=n*4;if(!v){d[o4+3]=0;continue;}const c=LUT[v];d[o4]=c[0];d[o4+1]=c[1];d[o4+2]=c[2];d[o4+3]=255;}
   cv.x.putImageData(cv.d,0,0,0,0,w,h);return s.pim={c:cv.c,w,h,x:o.cx+(iL-1)*Q,y:o.cy+(j0-1)*Q};},
  /* a burning slit eye, like the Hourglass storm's: I = heat 0..1, th = how open */
  eye(c,x0,y0,Q,sd,I,th,pl,p2){const el=22,hot=I>.75;if(I>.6&&th>0){c.save();c.globalAlpha*=(I-.5)*1.2;for(let j=-7;j<=11;j++)for(let i=-15;i<=15;i++){const e=(i*i)/225+((j-2.5)*(j-2.5))/72;if(e<=1&&e>.25&&FBY[((i+64)&3)*4+((j+64)&3)]/16<(1-e)*1.1)fxR(c,x0+i*Q,y0+j*Q,Q,hot?pl.w:pl.f1);}c.restore();}
   for(let u=0;u<=el;u++){const x=x0-sd*(u-el/2)*Q,tp=Math.round(u*.5)-5,hh=Math.round(th*Math.pow(Math.sin(Math.PI*u/el),.7));
    for(let v=-5;v<=-2;v++)if(FBY[((u+64)&3)*4+((v+64)&3)]<(v===-2?14:v===-3?10:v===-4?6:3))fxR(c,x,y0+(tp+v)*Q,Q,p2?pl.r:pl.o); /* the furrow of darker plasma above it */
    if(hh<=0){fxR(c,x,y0+tp*Q,Q,pl.k);continue;}for(let v=-1;v<=hh+1;v++){const yy=y0+(tp+v)*Q;if(v<0||v>hh){fxR(c,x,yy,Q,pl.k);continue;}const ed=v===0||v===hh||u<2||u>el-2;fxR(c,x,yy,Q,!ed&&(hot||Math.abs(u-el/2)<el*.3&&I>.4)?(hot?pl.w:pl.h):ed?(I>.4?pl.f2:pl.r):(I>.4?pl.f1:pl.f2));}}},
  tick(s,g,dt,A){bossT(s,dt);const W=FXS.B_wilt,dead=s.dnt!=null,dn=dead?s.dnt:0,p2=s.p2t!=null,l=s.l,o=W.geo(s,g),Q=o.Q;
   if(s.age<=dt*1.01||s.ext==null){s.bm=0;s.lf=0;s.fln=2;s.dd=3;s.ddT=-1;s.ext=0;s.sz=0;s.pf=0;s.lk=0;s.bk=0;s.bkn=3;}
   s.ext=fxA(s.ext,dead?.3:Math.min(1,s.age/1.6),dt*(dead?.7:1.2));s.sz=fxA(s.sz,p2&&!dead?3:0,dt*2);if(s.pf>0)s.pf-=dt;
   const hx=l.hx!=null?l.hx:g.W/2;s.lk=fxA(s.lk,Math.max(-2,Math.min(2,Math.round((hx-o.cx)/(45*g.K)))),dt*6); /* the eyes drift after your fruit */
   if(!RMO&&!dead){if(s.bk>0)s.bk-=dt;else{s.bkn-=dt;if(s.bkn<=0&&!(s.bm>0)){s.bk=.14;s.bkn=3+Math.random()*3;}}}
   if(s.bm>0){s.bm-=dt;const[x,y]=W.tp(s);if(s.bm<.54&&!RMO)for(let k=0;k<2;k++)A.add({k:'sq',x,y,vx:(Math.random()-.5)*160,vy:-60-Math.random()*90,g:300,T:.5,col:Math.random()<.5?'y':'o',fa:.5});
    if(s.bm<=0){s.lf=1.3;for(let k=0;k<6;k++)A.add({k:'fn',x:x+(k-2.5)*5*g.K,y:y-(s.br||10)*.4,vx:(Math.random()-.5)*14,vy:-30-k*4,dl:k*.09,T:1.1+k*.09,fa:.4,d:(c,q,g)=>{const P=g.P,r=1+Math.floor((q.t-(q.dl||0))*3);c.globalAlpha*=.75;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r&&FBY[((i+8)&3)*4+((j+8)&3)]<10)fxR(c,q.x+i*P,q.y+j*P,P,j<0?'#ffffff':'#e3f3ff');}});}}
   else if(s.lf>0)s.lf-=dt;
   const rimPt=a=>[o.cx+Math.cos(a)*o.R*Q,o.cy+Math.sin(a)*o.R*Q];
   if(p2&&!dead&&s.p2t<dt*1.5){s.pf=.25;if(!RMO){A.jsA=2*g.K;A.jsT=.5;}const[x,y]=rimPt(-Math.PI/2);A.burst(x,y,['y','o','r','w'],30,{v:240,T:1,g:160});}
   if(p2&&!dead&&!RMO){s.fln-=dt;if(s.fln<=0){s.fln=1.4+Math.random()*1.6;const a=-Math.PI/2+(Math.random()-.5)*1.7,[x,y]=rimPt(a);if(y<o.hz)for(let k=0;k<12;k++)A.add({k:'fn',x,y,vx:Math.cos(a)*(70+Math.random()*90)+(Math.random()-.5)*40,vy:Math.sin(a)*(70+Math.random()*90)-60,g:240,T:1.6+Math.random()*.8,fa:.7,ly:1,d:(c,q,g)=>{const P=g.P,f=fst(q.t+q.x*.01,10)%3;fxR(c,q.x,q.y,P,f?'#ffd43b':'#ff6b3c');if(f===1)fxR(c,q.x-P,q.y+P,P,'#d6262a');}});}} /* a solar flare spits embers that rain into the jar */
   if(!dead&&s.age>2.5&&!RMO){if(s.ddT<0){s.dd-=dt;if(s.dd<=0){s.ddT=0;s.ddD=Math.random()<.5?1:-1;}}else{s.ddT+=dt;if(s.ddT>3.4){s.ddT=-1;s.dd=5+Math.random()*5;}}}else if(dead&&s.ddT>=0)s.ddT=-1; /* the dust devil */
   if(!dead&&!RMO)for(const d of l.dr||[])if(Math.random()<dt*1.4)A.add({k:'fn',x:d.x+(Math.random()-.5)*d.r,y:d.y+d.r*.6,vy:30,g:60,T:.7,fa:.5,ly:1,d:(c,q,g)=>fxR(c,q.x,q.y,g.P,'#e0b070')}); /* parched fruit shed dust */
   if(dead&&!RMO){const lx=g.sw?g.sw(0,0)[0]:0,rx=g.sw?g.sw(g.W,0)[0]:g.W;
    if(dn>.9&&dn<3.1)for(let k=0;k<110*dt;k++){const x=lx-30+Math.random()*(rx-lx+60),y=o.hz-(24+Math.random()*10)*Q,v=560;A.add({k:'fn',x,y,vx:-50,vy:v,T:Math.max(.05,(g.bot-y)/v),ly:1,fa:.95,d:(c,q,g)=>{const P=g.P;c.globalAlpha*=.75;fxR(c,q.x,q.y,P,'#a8cfe8',1,2);fxR(c,q.x-P,q.y+2*P,P,'#4cc9f0');},end:(A2,g2,q)=>{if(q.x>g2.L&&q.x<g2.R&&Math.random()<.3)A2.add({k:'sq',x:q.x,y:g2.bot-4,vx:(Math.random()-.5)*50,vy:-60,g:300,T:.25,col:'b'});}});}
    if(dn>.6&&dn<1.5)for(let k=0;k<9*dt;k++){const a=-Math.PI*(.15+Math.random()*.7),[x,y]=rimPt(a);if(y<o.hz)A.add({k:'fn',x,y,vx:Math.cos(a)*20,vy:-40,T:1.2,fa:.4,ly:0,d:(c,q,g)=>{const P=g.P,r=2+Math.floor(q.t*3);c.globalAlpha*=.45;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r+.5)fxR(c,q.x+i*P,q.y+j*P,P,j<0?'#ffffff':'#e3f3ff');}});}}}, /* beaten: rain, and steam hissing off the sun as it sinks */
  /* rain clouds that roll in when it is beaten */
  cloud(k){const W=FXS.B_wilt;if(W._cl&&W._cl[k])return W._cl[k];const m=new Map(),sc=1.6,D=(k?[[-13,2,5],[-6,-2,8],[2,-3,7],[9,0,6],[14,3,4]]:[[-14,3,4],[-8,0,6],[0,-3,8],[7,-1,7],[13,2,5]]).map(([x,y,r])=>[x*sc,y*sc,r*sc]);for(const[x,y,r]of D)fxMD(m,x,y,r,(i,j,ai,aj)=>aj>8?null:1);for(let i=-25;i<=25;i++)for(let j=3;j<=8;j++)if(Math.abs(i)<24-j)m.set(i+','+j,1);for(const k2 of m.keys()){const[i,j]=k2.split(',').map(Number),up=!m.has(i+','+(j-1)),up2=!m.has(i+','+(j-2)),lf=!m.has((i-1)+','+j);m.set(k2,j>5?'#454a62':j>2?'#5c627c':up||up2&&lf?'#a4aac0':'#7b8199');}(W._cl||(W._cl={}))[k]=m;return m;},
  bg(c,g,s,t,A){const W=FXS.B_wilt,o=W.geo(s,g),Q=o.Q,dead=s.dnt!=null,dn=dead?s.dnt:0,p2=s.p2t!=null,u=Math.min(1,s.age/.3)*s.p*(dead?Math.max(0,Math.min(1,(3.6-dn)/.8)):1);if(u<=0)return;c.save();
   if(p2){c.globalAlpha=u*Math.min(1,s.p2t/1.2)*(dead?Math.max(0,1-dn/1.2):1)*.14;c.fillStyle='#e63946';c.fillRect(-g.W,-400,3*g.W,o.hz+400);} /* phase 2: the sky reddens */
   const ex=W.ex(s),pl=W.pal(p2,dead?Math.min(1,dn/1.4):0),im=W.paint(s,g,t,o,pl,ex);
   c.beginPath();c.rect(-g.W,-400,3*g.W,o.hz+400);c.clip(); /* it rises from behind the horizon */
   if(im){c.globalAlpha=u;const sm=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;c.drawImage(im.c,0,0,im.w,im.h,im.x,im.y,im.w*Q,im.h*Q);c.imageSmoothingEnabled=sm;
    const I=ex==='beam'||ex==='charge'?1:ex==='smug'?.75:ex==='hurt'?.3:.55,th=s.bk>0?0:ex==='hurt'?Math.max(0,Math.round(4-dn*3)):ex==='smug'?2:ex==='idle'?4:6,fl=ex==='charge'&&fst(t,8)%2?.85:1;
    W.eyes(s,g).forEach(([x,y],n)=>W.eye(c,x,y,Q,n?1:-1,I*fl,th,pl,p2));}
   if(dead){const e=v=>{const x=Math.max(0,Math.min(1,v));return x*x*(3-2*x);},k=e((dn-.3)/1.3),lx=g.sw?g.sw(0,0)[0]:0,rx=g.sw?g.sw(g.W,0)[0]:g.W;c.globalAlpha=u*k*.3;c.fillStyle='#3e4258';c.fillRect(-g.W,-400,3*g.W,o.hz+400);c.globalAlpha=u*Math.ceil(Math.min(1,dn/.4)*3)/3;
    for(const[sd,dy,ki,fx2,dl]of[[-1,-36,0,.55,0],[1,-32,1,.5,.1],[-1,-17,1,.85,.3],[1,-14,0,.8,.4],[-1,-26,1,.1,.55]]){const x0=sd<0?lx-42*Q:rx+42*Q,x1=o.cx+sd*fx2*30*Q,x=fq(x0+(x1-x0)*e((dn-.3-dl)/1.3),Q);fxBlobI(c,x,o.hz+dy*Q,Q,W.cloud(ki),s['cl'+sd+dy]||(s['cl'+sd+dy]={keep:1}));}}
   c.restore();if(s.pf>0){c.save();c.globalAlpha=s.pf>.12?.35:.15;c.fillStyle='#fff6c8';c.fillRect(-g.W,-400,3*g.W,g.H+420);c.restore();}},
  /* the jar floor dries to cracked earth (cached) */
  floor(g,Q){const w=Math.ceil((g.R-g.L)/Q),h=9,k=w+'|'+Q;if(this._fc&&this._fc.k===k)return this._fc;const cv=document.createElement('canvas');cv.width=w*Q;cv.height=h*Q;const x=cv.getContext('2d'),sd=[];for(let a=-1;a<=w/6+1;a++)for(let b=-1;b<=3;b++)sd.push([a*6+fhs(a,b+3)*5,b*4+fhs(a+7,b)*3]);
   const gap=(i,j)=>{let d1=1e9,d2=1e9;for(const[p,q]of sd){const d=(i-p)**2+((j-q)**2)*1.6;if(d<d1){d2=d1;d1=d;}else if(d<d2)d2=d;}return Math.sqrt(d2)-Math.sqrt(d1);},top=i=>2-Math.round(fhs(i,1)*1.3)+(Math.sin(i*.37)>.55?1:0);
   for(let j=0;j<h;j++)for(let i=0;i<w;i++){const t0=top(i);if(j<t0)continue;const e=gap(i,j);x.fillStyle=j===t0?(e<.9?'#a8703c':'#f0c58c'):e<.9?'#7a4a24':gap(i,j-1)<.9?'#ecc08a':fhs(i,j)>.9?'#c88a52':'#d9a066';x.fillRect(i*Q,j*Q,Q,Q);}
   return this._fc={k,cv,h};},
  back(c,g,s,t,A){const W=FXS.B_wilt,Q=fxBP(g),dead=s.dnt!=null,dn=dead?s.dnt:0,u=Math.min(1,s.age/1.4)*s.p*(dead?Math.max(0,Math.min(1,(4.2-dn)/.8)):1);if(u<=0)return;const F=W.floor(g,Q),y0=g.bot-F.h*Q,al=Math.ceil(u*3)/3;c.save();c.beginPath();c.rect(g.L,g.top-20,g.R-g.L,g.bot-g.top+20);c.clip();c.globalAlpha=al;c.drawImage(F.cv,fq(g.L,Q),y0);
   if(dead){const k=Math.max(0,Math.min(1,(dn-1.1)/1.2));if(k>0){c.globalAlpha=al*Math.ceil(k*3)/3*.5;c.fillStyle='#4a2c16';c.fillRect(g.L,y0+2*Q,g.R-g.L,F.h*Q);}if(dn>1.6){c.globalAlpha=al;for(let n=0;n<4;n++){const px=fq(g.L+(g.R-g.L)*(.15+n*.23+fhs(n,3)*.06),Q),py=g.bot-Q*(1+n%2),w=Math.min(4+n%2*2,Math.floor((dn-1.6)*8));for(let i=-w;i<=w;i++){fxR(c,px+i*Q,py,Q,Math.abs(i)===w?'#1f7fb0':'#4cc9f0');if(Math.abs(i)<w-1)fxR(c,px+i*Q,py-Q,Q,i%3?'#4cc9f0':'#a8cfe8');}const rp=fst(t+n*.7,4)%4;if(rp<3&&w>3){fxR(c,px+(w+1+rp)*Q,py-Q,Q,'#a8cfe8');fxR(c,px-(w+1+rp)*Q,py-Q,Q,'#a8cfe8');}}}} /* rain darkens the earth and pools in puddles */
   if(s.ddT>=0){const k=s.ddT/3.4,x=g.L+(g.R-g.L)*(s.ddD>0?.08+k*.84:.92-k*.84),a=Math.min(1,s.ddT/.5,(3.4-s.ddT)/.5);c.globalAlpha=Math.ceil(a*3)/3*.85;for(let j=0;j<12;j++){const w=1+j*.4,ox=Math.sin(j*.8+fst(t,10)*1.3)*1.5;for(let i=-Math.ceil(w);i<=Math.ceil(w);i++){if(fhs(i+fst(t,10)*3,j)<.4||Math.abs(i)>w)continue;fxR(c,x+(i+ox)*Q,g.bot-(2+j)*Q,Q,Math.abs(i)>w-1?'#c88a52':'#e0b070');}}for(let i=-3;i<=3;i++)if(fhs(i,fst(t,8))>.5)fxR(c,x+i*Q,g.bot-Q,Q,'#e0b070');} /* a dust devil crosses the floor */
   c.restore();},
  /* a Parched fruit: bleached, a sun-dried rim, cracks that close up as it recovers */
  dry(c,g,d,t){const P=g.P,o=d.o||d,r=d.r,n=Math.ceil(r/P),k=Math.max(1,Math.min(3,d.t||1)),sd=o._wk||(o._wk=1+Math.random()*900),cs=[];
   for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const dd=Math.hypot(i,j)*P/r;if(dd<=.98)cs.push([i,j,dd]);}
   c.save();c.globalAlpha=[0,.5,.7,.86][k];for(const[i,j,dd]of cs)fxR(c,d.x+i*P,d.y+j*P,P,dd>.88?'#8f6d48':dd>.74?'#a8875e':i+j<-n*.55?'#ecd8b6':(i-j*.3>n*.35?'#c9a77a':'#dcbf94'));c.restore(); /* the user's ask: the colour of a dried-out gourd, tan with a paler shine and a shaded rim */
   c.save();c.globalAlpha=[0,.55,.75,.9][k];for(const[i,j,dd]of cs){const h=fhs(i+Math.round(sd),j+3);if(dd<.82&&h>(k>2?.93:k>1?.95:.975))fxR(c,d.x+i*P,d.y+j*P,P,'#6e5640');} /* speckles */
   const mx=Math.cos(sd*1.7)*.35,my=.25+Math.sin(sd)*.15;for(const[i,j,dd]of cs){const u=Math.hypot(i*P/r-mx,j*P/r-my);if(u<.32&&fhs(i*3+Math.round(sd),j)>.55)fxR(c,d.x+i*P,d.y+j*P,P,fhs(i,j*7)>.5?'#7d776c':'#a39d90');}c.restore(); /* a mottled grey patch, like the gourd's mould */
   for(let q=0;q<1+k;q++){const a=sd+q*2.399,j1=(fhs(sd,q)-.5)*.7,j2=(fhs(q,sd)-.5)*.7,p0=[d.x+Math.cos(a)*r*.86,d.y+Math.sin(a)*r*.86],p1=[d.x+Math.cos(a+j1)*r*.52,d.y+Math.sin(a+j1)*r*.52],p2=[d.x+Math.cos(a+j1+j2)*r*.24,d.y+Math.sin(a+j1+j2)*r*.24],p3=[p1[0]+Math.cos(a+1.6)*r*.22,p1[1]+Math.sin(a+1.6)*r*.22];
    for(const[A2,B2]of k>1?[[p0,p1],[p1,p2],[p1,p3]]:[[p0,p1]]){fxLn(c,A2[0]+P,A2[1]+P,B2[0]+P,B2[1]+P,P,'#f0dfc2');fxLn(c,A2[0],A2[1],B2[0],B2[1],P,'#8a6a46');}}}, /* shrivel creases */
  /* its twin heat beams */
  beam(c,x0,y0,x1,y1,P,w,t){const dx=x1-x0,dy=y1-y0,n=Math.max(1,Math.ceil(Math.hypot(dx,dy)/(P*.6)));for(const[ww,col]of[[w+2,fst(t,20)%2?'#f03e3e':'#ff922b'],[w,'#ffe066'],[Math.max(1,w-2),'#ffffff']]){c.fillStyle=col;const h=ww*P/2;for(let k=0;k<=n;k++){const x=x0+dx*k/n,y=y0+dy*k/n;c.fillRect(fq(x-h,P),fq(y-h,P),ww*P,ww*P);}}},
  front(c,g,s,t,A){const W=FXS.B_wilt,l=s.l,P=g.P,dead=s.dnt!=null;c.save();
   for(const d of l.dr||[])W.dry(c,g,d,t);
   if(!dead&&l.n===1&&l.tg&&!(s.bm>0)&&s.age>1){const{x,y,r}=l.tg,rr=r+(3+fst(t,3)%2)*P,ph=fst(t,6),st=P/rr*.8,seen=new Set();for(let a=0;a<Math.PI*2;a+=st){const on=Math.floor(a*rr/(3*P)+ph)%2===0;if(!on)continue;for(const w of[0,1]){const px=fq(x+Math.cos(a)*(rr+w*P),P),py=fq(y+Math.sin(a)*(rr+w*P),P),kk=px+','+py;if(seen.has(kk))continue;seen.add(kk);fxR(c,px+P,py+P,P,'k');fxR(c,px,py,P,w?'#d6262a':'#ff922b');}}
    for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])for(let e=0;e<3;e++){const px=x+a*(rr+(4-e)*P),py=y+b*(rr+(4-e)*P);fxR(c,px+P,py+P,P,'k');fxR(c,px,py,P,e?'#ffe066':'#d6262a');}
    c.globalAlpha=.5;for(let q=0;q<2;q++)for(let i=0;i<4;i++)fxR(c,x+(i-2+q*2)*P,y-r-(3+q*2+(fst(t*2+i*.3+q,5)%2))*P,P,'#fff6d0');} /* the drop before it strikes: a heat sight on your biggest fruit */
   if(s.bm>0){const[tx,ty]=W.tp(s),ee=W.eyes(s,g),ext=Math.min(1,(.62-s.bm)/.08),w=s.bm<.15?Math.max(1,Math.round(3*s.bm/.15)):3;for(const[ex2,ey2]of ee){W.beam(c,ex2,ey2,ex2+(tx-ex2)*ext,ey2+(ty-ey2)*ext,P,w,t);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])for(let q=1;q<=2+fst(t,12)%2;q++)fxR(c,ex2+a*q*P*1.5,ey2+b*q*P*1.5,P,q>1?'#ffe066':'#ffffff');}
    if(ext>=1){const rr=(s.br||12)*.5;for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const d=Math.hypot(i,j)*P;if(d>rr||fhs(i+fst(t,14)*5,j)<.35)continue;fxR(c,tx+i*P,ty+j*P,P,d<rr*.35?'#ffffff':d<rr*.7?'#ffe066':'#ff922b');}}} /* the fruit burns where they meet */
   c.restore();},
  ev(s,n,o,A,g){if(n!=='wilt'||!s.l.p||s.dnt!=null)return;s.bm=.62;s.lf=0;s.bf=o.f||null;s.bx=o.x;s.by=o.y;s.br=o.r;}},
 /* The Padlock (v1.80: on the tool bar itself, the user's idea): chains cross your tools in an X and a padlock slams shut over them; the scene only keeps its clocks, fxLockBar draws it on a canvas over #tb (fxLockSync, from syncPw) */
 B_lock:{tick(s,g,dt){bossT(s,dt);}}});
/* ---------- bosses, batch 3 (v1.80) ---------- */
Object.assign(FXS,{
 /* The Gambler (v1.97, the user's pick of four: the bandit machine): a hulking slot machine come alive behind the jar. A red enamel cabinet with chrome trim, an arched marquee of chasing bulbs round a lit 777, two amber lamp eyes under slanted chrome brows that follow your fruit, and a grin that is its reel window, chrome fangs top and bottom; the middle reel lands on your Next fruit. Its right arm is its own lever: each time you are dealt a fruit, a white-gloved hand yanks the red-knobbed lever down and the reels spin. Its left arm is a crane claw gripping the rim. Its payout tray juts out like a jaw heaped with coins, and coins drool off it into the jar. The jar is lined with casino felt. Phase 2: it overheats, red bulbs and eyes, steam from its vents, it rattles as it spins. Beaten: TILT, its eyes cross out, the reels spin wild, then it jackpots itself to pieces in a shower of coins */
 B_gamble:{gq(g){return fxBP(g);}, /* v1.122 (the user's ask: redraw it now it has room): drawn on the boss grid itself with twice the cells, so the 2x size from v1.121 now carries detail; on its own sky (BSKYB.gamble) */
  cx(g){return fq(g.L+(g.R-g.L)*.45,FXS.B_gamble.gq(g));},
  pal(p2,md){return{C:'#c41e3a',c:'#8a1628',h:'#e8404f',H:'#ff8f9a',S:'#eef1f7',s:'#b4bac8',Z:'#767e92',D:'#474d5e',w:'#fff8ec',v:'#efc6c6',V:'#e0606e',T:'#fff2d8',t:'#e6d8bf',g:'#b8a9a0',Y:'#ffd43b',u:'#fff09a',y:'#e0a800',o:'#a96f16',B:md==='bad'?'#ff4040':md==='good'?'#ffe14a':p2?'#ff6b6b':'#fff6b8',b:p2||md==='bad'?'#5a1414':'#6e5524',E:p2?'#ff3030':'#ffb000',e:p2?'#8a0f0f':'#b45f00',I:p2?'#ff8a6a':'#ffd36a',M:'#1b1029',m:'#2c1844',R:'#e63946',r:'#a3202c',q:'#5c0f1c',n:'#120a1c',G:'#ffffff',k:'#2a1a3a'};},
  pose(s,g,t){const Q=FXS.B_gamble.gq(g),x0=FXS.B_gamble.cx(g),rim=fq(fxRim(g),Q),dead=s.dnt!=null,dn=dead?s.dnt:0,p2=s.p2t!=null,rs=s.rs||0,dy=Math.round(Math.pow(1-rs,2)*68),sp=s.sp>0?s.sp:0,jit=!RMO&&((p2&&sp>0)||(dead&&dn<.7))?(fst(t,14)%2?1:-1):0,hx=s.l.hx!=null?s.l.hx:g.W/2,look=Math.max(-1,Math.min(1,Math.round((hx-x0)/(70*g.K))));
   const ss=s.ss&&s.ss.t<3?s.ss:null,md=ss&&ss.t>=1.25?(ss.bad?'bad':'good'):'',lg=md==='bad'&&ss.t<2.6&&!RMO,jit2=lg?(fst(t,10)%2?1:-1):jit;
   const yk=s.yk>0?s.yk:0,v=.55-yk,f=yk<=0?0:v<.14?v/.14:Math.max(0,1-(v-.14)/.41),a=-.3+f*2.05;return{Q,x0,rim,dead,dn,p2,dy,sp:ss?(ss.t<1.25?.8:0):sp,jit:jit2,look,a,ss,md};},
  /* v1.121 slot symbols (9x9): skull, bomb (Bust), lemon and cherry use the fruit art, 777 */
  SY:{skull:['.kkkkkkk.','kwwwwwwwk','kwwwwwwwk','kwkkwkkwk','kwkkwkkwk','kwwwkwwwk','.kwwwwwk.','..kwkwk..','..kkkkk..'],bust:['......Yo.','.....k...','...kkk...','..kDDDk..','.kDGDDDk.','.kDGDDDk.','.kDDDDDk.','..kDDDk..','...kkk...'],seven:['kkkkkkkkk','kYYYYYYYk','kkkkkkYok','.....kYok','....kYok.','...kYok..','...kYok..','..kYok...','..kkkk...']},
  SYK:['skull','bust','lemon','cherry','seven'],
  sym(c,k,cx,cy,Q,pl){if(k==='lemon'||k==='cherry'){drawFruit(c,cx,cy,Q*3.2,k==='lemon'?3:0);return;}const G=FXS.B_gamble.SY[k],q=Math.max(1,Math.round(Q*.8)),x0=Math.round(cx-4.5*q),y0=Math.round(cy-4.5*q);G.forEach((row,j)=>{for(let i=0;i<9;i++){const ch=row[i];if(ch==='.')continue;c.fillStyle=pl[ch]||ch;c.fillRect(x0+i*q,y0+j*q,q,q);}});},
  /* v1.122 the cabinet in cells (j up from the rim), built once: B = the body, T = what sits over the reels (gums, fangs, the coin heap) */
  T2(i){return 24+Math.round(i*i/200);},B2(i){return 6+Math.round(i*i/120);},RC:[-18,0,18],
  cab(){const F=FXS.B_gamble,B=new Map(),Tp=new Map(),sb=(i,j,r)=>B.set(i+','+(-j),r),st=(i,j,r)=>Tp.set(i+','+(-j),r),T2=F.T2,B2=F.B2,by=(i,j)=>FBY[((i+64)&3)*4+((j+64)&3)]/16;
   /* body: red enamel lit from the left, dithered into shadow on the right, chrome pillars with ribs, a chrome band on top, a gold pinstripe */
   for(let j=-4;j<=46;j++){const cr=j>43?[0,1,3][j-44]:0;for(let i=-36+cr;i<=36-cr;i++){const a=Math.abs(i);let r;
     if(a>=34&&j<44){r=i<0?(a===36?'S':a===35?'s':'Z'):(a===34?'s':a===35?'Z':'D');if((j+40)%5===0)r=i<0?'Z':'D';}
     else if(j>=44)r=j===46?'S':j===45?'s':'Z';
     else if((a===32&&j>=5&&j<=43)||(j===43&&a<=32))r='y';
     else{r='C';if(i<-29)r=i===-33?'H':'h';else if(by(i,j)<(i-12)/18)r='c';if(i===-27&&j>8&&j<41&&(j%9)!==0)r='h';if(i===-26&&j>12&&j<36&&(j%9)>3)r='H';}
     sb(i,j,r);}}
   for(const[i,j]of[[-31,41],[30,41],[-31,3],[30,3]]){sb(i,j,'w');sb(i+1,j,'S');sb(i,j-1,'S');sb(i+1,j-1,'Z');}
   /* a coin slot on the left cheek, vents on the right */
   for(let j=25;j<=37;j++)for(let i=-31;i<=-27;i++){const e=i===-31||i===-27||j===25||j===37;sb(i,j,e?(j===37||i===-31?'S':'Z'):(i===-29&&j>=27&&j<=35?'n':i===-30?'S':'s'));}
   for(const[i,j]of[[-29,23],[-30,24],[-29,24],[-28,24]])sb(i,j,'Y');
   for(const j of[27,30,33,36])for(let i=27;i<=31;i++){sb(i,j,'n');sb(i,j-1,'H');sb(i,j+1,'c');}
   /* the marquee: a chrome arch round a dark sunburst */
   for(let j=46;j<=63;j++){const aw=Math.sqrt(Math.max(0,784-Math.pow((j-47)*1.75,2))),w=Math.floor(aw);for(let i=-w;i<=w;i++){const q=Math.hypot(i/28,(j-47)/16),an=Math.atan2(j-47,i);let r;
     if(q>.93)r=an>1.9?'S':an>1?'s':'Z';else if(q>.78)r='D';else if(j<=47)r='Z';else r=Math.floor(an/(Math.PI/16))%2?'m':'M';sb(i,j,r);}}
   /* the eye sockets: chrome frames, the top edge slanting down to the inside; the brows above */
   for(const sd of[-1,1]){const ex=sd*16,ey=34;for(let dj=-8;dj<=9;dj++)for(let di=-10;di<=10;di++){const u=-sd*di,tj=7-Math.round((u+10)*.25);if(dj>tj+1)continue;let r=dj>=tj?'S':(Math.abs(di)===10||dj===-8)?(dj===-8?'S':'Z'):'k';sb(ex+di,ey+dj,r);}
    for(let k=0;k<=24;k++){const x=sd*(3+k),y=37+Math.round(k*.36),th=k<3?3:k>20?3:5;for(let q=0;q<th;q++)sb(x,y-q+2,q===0?'S':q===1?'Z':q===th-1?'k':'D');}}
   /* the mouth: chrome lips round three reels, curved like cylinders, with chrome dividers */
   for(let i=-27;i<=27;i++){const t=T2(i),b=B2(i),a=Math.abs(i),jc=(t+b)/2;for(let j=b;j<=t;j++){let r;if(a===27||j===t||j===b)r=j===t?'S':j===b?'D':'Z';else if(j===t-1||j===b+1)r='s';else if(a===9)r='Z';else if(a===10||a===8)r='D';else{const dj=Math.abs(j-jc)/((t-b)/2);r=dj<.42?'T':dj<.7?'t':'g';if(j===Math.round(jc)+2&&dj<.42&&(i+40)%5===0)r='w';}sb(i,j,r);}}
   /* the payout tray under the chin */
   for(let j=-4;j<=4;j++){const w=j>=2?24:22;for(let i=-w;i<=w;i++){let r;if(j===4)r='S';else if(j===3)r='s';else if(j===2)r='Z';else r=Math.abs(i)===w||j===-4?'D':j===1?'S':(i+40)%8===0?'Z':'s';sb(i,j,r);}}
   /* over the reels: the gums and chrome fangs, top hanging down, bottom pointing up, and the heap of coins in the tray */
   for(let i=-26;i<=26;i++){st(i,T2(i)-2,'q');st(i,B2(i)+2,'q');if(fhs(i,1)>.5){st(i,T2(i)-3,'q');}}
   const tooth=(ci,L,up)=>{const hw=L>5?3:2;for(let dx=-hw;dx<=hw;dx++){const x=ci+dx,n=L-Math.round(Math.abs(dx)*L/(hw+1.2));if(Math.abs(x)>26)continue;for(let d=0;d<n;d++){const y=up?B2(x)+3+d:T2(x)-3-d;st(x,y,d===n-1&&dx===0?'Z':dx>0?'Z':dx<0?'S':'s');}}};
   for(const ci of[-24,-9,9,24])tooth(ci,Math.abs(ci)===9?7:5,0);for(const ci of[-15,-3,3,15])tooth(ci,3,0);
   for(const ci of[-21,-12,0,12,21])tooth(ci,3,1);
   for(let i=-20;i<=20;i++){const h=Math.round(3*Math.cos(i/21*Math.PI/2)+fhs(i,3)*1.3);for(let j=5;j<5+h;j++){const top=j===4+h;st(i,j,top&&fhs(i,j)>.7?'u':(i*2+j*3+40)%5===0?'o':(j+i+40)%3===0?'y':'Y');}}
   return{B,T:Tp};},
  /* the eyes, drawn each frame into O: a spinning reel, or a slit-pupilled amber eyeball that follows your fruit (wide on a good spin, a smug half lid on a bad one, crossed out when beaten), with a glint on the glass */
  eye(O,sd,stop,look,md,dead){const ex=sd*16,ey=34,o=(i,j,r)=>O.set((ex+i)+','+(-(ey+j)),r);for(let dj=-7;dj<=7;dj++)for(let di=-9;di<=9;di++){const u=-sd*di,tj=7-Math.round((u+10)*.25);if(dj>tj-1)continue;let r;
    if(!stop){const a=Math.abs(dj+.5);r=a<2.5?'T':a<5?'t':'g';}
    else{const ix=di-look*3,iy=dj+1;if(md==='good'){const d=Math.hypot(ix,iy);r=d<=1.2?'k':d<=2.7?'E':(dj>=tj-2?'v':'w');}
     else{const d=Math.hypot(ix,iy*.92);if(d<=5.6){r=d>4.6?'e':(iy<-1?'E':'I');if(iy>=1&&d<4.6)r='E';if((Math.abs(ix)<1&&Math.abs(iy)<=4.4)||(Math.abs(ix)<=1&&Math.abs(iy)<=2))r='k';if((ix===-2&&iy===2)||(ix===-1&&iy===3))r='G';}
      else{r=dj>=tj-2?'v':'w';if(fhs(di*3+sd+7,dj+9)>.9&&(Math.abs(di)>6||dj<-4))r='V';}}
     if(md==='bad'){const ly=-1+Math.round(-sd*di*.12);if(dj>=ly)r=dj===ly?'k':dj===ly+1?'c':'C';}
     if(dead){const a=Math.abs(di),b=Math.abs(dj+1);if(Math.abs(a-b)<=.5&&a<=5)r='R';}}
    o(di,dj,r);}
   for(let k=0;k<3;k++){const di=-7+k,u=-sd*di,tj=7-Math.round((u+10)*.25);if(tj-2-k>-7)o(di,tj-2-k,'G');}o(-8,-5,'G');},
  /* the slot: the lever, the reels, the result */
  ev(s,n,o,A,g){const F=FXS.B_gamble;if(s.dnt!=null||!g)return;const P0=F.pose(s,g,s.age||0),{Q,x0,rim,dy}=P0,mx=x0,my=rim-(15-dy)*Q,K=g.K;
   if(n==='slot'){s.ss={t:0,k:o.k,bad:o.k==='skull'||o.k==='bust'||o.k==='lemon'};s.yk=.55;s.sp=0;return;}
   if(n==='sour'){const lx=x0+(-8+((s.l.sh||0))*8)*Q,ly=rim-(8-dy)*Q;A.burst(lx,ly,['y','Y','w'],10,{v:150,vy:-90,g:500,T:.6});return;}
   if(n!=='slotd')return;const k=o.k,bad=k==='skull'||k==='bust'||k==='lemon';
   if(bad)for(let i=0;i<3;i++)A.add({k:'fn',x:mx,y:my,T:.9,dl:i*.28,fa:.6,ph:i,d:(c,q,g2)=>{const sd=q.ph%2?1:-1;T(c,'HA!',q.x+sd*(12+q.t*14)*Q,q.y-Q*8-q.t*40*K,Q*7.2,'#ff4d6d','center',FD);}});
   if(k==='skull'){A.burst(mx,my,['k','s','w'],12,{v:140,vy:-60,g:400,T:.5});A.add({k:'fn',x:mx,y:my,T:.42,d:(c,q,g2)=>{const u=Math.min(1,q.t/.4),x=mx+(o.x-mx)*u,y=my+(o.y-my)*u-Math.sin(Math.PI*u)*50*K;if(typeof drawStone==='function')drawStone(c,x,y,o.r*(.55+.45*u));}});A.add({k:'fn',x:o.x,y:o.y,T:.9,dl:.4,fa:.3,d:(c,q,g2)=>{const P=g2.P,r=2+Math.floor(q.t*6);for(const sd of[-1,1])for(let k2=0;k2<3;k2++)fxR(c,q.x+sd*(o.r+(r+k2*2)*P),q.y+o.r-k2*P,P,k2?'s':'w');}});}
   else if(k==='bust'){const d0=fxTgT('d',g);for(let i=0;i<2;i++)A.add({k:'fn',x:d0[0],y:d0[1],T:.6,dl:i*.15,d:(c,q,g2)=>{const u=Math.min(1,q.t/.55),e=u*u,x=q.x+(mx-q.x)*e,y=q.y+(my-q.y)*e-Math.sin(Math.PI*u)*60*K,P=g2.P;['..b..','.bbb.','bbwbb','bbbbb','.bbb.'].forEach((row,j)=>{for(let i2=0;i2<5;i2++)if(row[i2]!=='.')fxR(c,x+(i2-2)*P,y+(j-2)*P,P,row[i2]==='w'?'w':'j');});}});A.add({k:'fn',x:mx,y:my,T:.7,d:()=>{},end:A2=>A2.burst(mx,my,['j','b','w'],10,{v:110,vy:-40,g:300,T:.5})});}
   else if(k==='lemon')A.burst(mx,my,['y','Y','g'],16,{v:180,vy:-70,g:420,T:.7});
   else if(k==='cherry'){const hx=s.l.hx!=null?s.l.hx:g.W/2,hy=s.l.hy!=null?s.l.hy:g.top-20*K;A.add({k:'fn',x:mx,y:my,T:.55,d:(c,q,g2)=>{const u=Math.min(1,q.t/.5);for(let k2=0;k2<4;k2++){const v=Math.max(0,u-k2*.06);fxStar(c,mx+(hx-mx)*v,my+(hy-my)*v-Math.sin(Math.PI*v)*40*K,g2.P,k2?1:2,'y');}}});A.add({k:'fn',x:hx,y:hy,T:.5,d:()=>{},end:A2=>A2.burst(hx,hy,['y','Y','w'],14,{v:130,vy:-60,g:300,T:.6})});}
   else{const ty=rim-(2-dy)*Q;for(let i=0;i<26;i++)A.add({k:'fn',x:x0+(Math.random()-.5)*36*Q,y:ty,vx:(Math.random()-.5)*300,vy:-180-Math.random()*280,g:900,T:1.5,dl:i*.02,fa:.7,d:(c,q,g2)=>fxCoin(c,q.x,q.y,fxBP(g2)*.5,[3,2,1,2][fst(q.t,14)%4],0,3)});const cT=fxTgT('c',g);for(let i=0;i<3;i++)A.add({k:'fn',x:mx,y:my,T:.8,dl:.2+i*.12,d:(c,q,g2)=>{const u=Math.min(1,q.t/.75),e=u*u;fxCoin(c,q.x+(cT[0]-q.x)*e,q.y+(cT[1]-q.y)*e-Math.sin(Math.PI*u)*70*K,fxBP(g2)*.6,[3,2,1,2][fst(q.t,14)%4],0,3);}});A.burst(mx,rim-48*Q,['y','w','h'],20,{v:240,vy:-140,g:500,T:.9});}},
  /* beaten: the machine flies apart from its middle, top first */
  burst(m,dn){if(dn<.7)return m;const o=new Map(),u0=(dn-.7)/1;for(const[k,v]of m){const p=k.indexOf(','),i=+k.slice(0,p),j=+k.slice(p+1),u=Math.min(1.3,u0+(fhs(i>>1,j>>1)-.5)*.3);if(FBY[((i+64)&3)*4+((j+64)&3)]/16<u*1.1-.1)continue;const d=Math.hypot(i,j+24)||1,e=u*u*36;o.set(Math.round(i+i/d*e)+','+Math.round(j+(j+24)/d*e+u*u*12),v);}return o;},
  tick(s,g,dt,A){bossT(s,dt);const l=s.l,Q=FXS.B_gamble.gq(g),x0=FXS.B_gamble.cx(g),rim=fxRim(g),p2=s.p2t!=null,dead=s.dnt!=null;if(s.rs==null)s.rs=0;s.rs=fxA(s.rs,1,dt/1.3);
   if(s.jd==null)s.jd=l.jd;if(l.jd!==s.jd){s.jd=l.jd;s.sp=.8;s.yk=.55;s.side=[Math.floor(Math.random()*6),Math.floor(Math.random()*6)];}if(s.sp>0)s.sp-=dt;if(s.yk>0)s.yk-=dt;if(s.ss){s.ss.t+=dt;if(s.ss.t>3.2)s.ss=null;}
   /* coins drool off the tray into the jar */
   if(!dead&&s.rs>.9&&!RMO){s.dr=(s.dr==null?.6:s.dr)-dt;if(s.dr<=0){s.dr=(p2?.35:.7)+Math.random()*.5;const cx=x0+(Math.random()-.5)*32*Q,fall=60+Math.random()*(g.bot-rim-80);A.add({k:'fn',x:cx,y:rim+2*Q,vx:(Math.random()-.5)*20,vy:20,g:500,T:Math.sqrt(2*fall/500)+.5,fa:.75,ly:0,ph:Math.random()*4,d:(c,q,g2)=>fxCoin(c,q.x,Math.min(q.y,rim+fall),fxBP(g2)*.5,[3,2,1,2][Math.floor(q.t*12+q.ph)%4],0,3)});}}
   /* phase 2: it overheats, steam from the vents and the top corners */
   if(p2&&!dead&&!RMO&&Math.random()<dt*3.5){const sd=Math.random()<.5?-1:1,vt=sd>0&&Math.random()<.5,sx=vt?x0+33*Q:x0+sd*30*Q,sy=vt?rim-(31-(s.dy||0))*Q:rim-(46-(s.dy||0))*Q;A.add({k:'fn',x:sx,y:sy,vx:sd*(vt?40:10),vy:-30,T:1.1,fa:.3,ph:Math.random()*6,d:(c,q,g2)=>{const P=fxBP(g2),r=1+Math.floor(q.t/q.T*2.5);for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r&&FBY[((i+8)&3)*4+((j+8)&3)]/16<.75-q.t/q.T*.6)fxR(c,q.x+i*P,q.y+j*P,P,j<0?'w':'s');}});}
   if(dead&&!s.pay&&s.dnt>.7){s.pay=1;const y=rim-24*Q;for(let k=0;k<34;k++)A.add({k:'fn',x:x0+(Math.random()-.5)*40*Q,y,vx:(Math.random()-.5)*340,vy:-160-Math.random()*300,g:900,T:1.6,dl:k*.015,fa:.7,d:(c,q,g2)=>fxCoin(c,q.x,q.y,fxBP(g2)*.5,[3,2,1,2][fst(q.t,14)%4],0,3)});A.burst(x0,y,['y','w','o','r'],24,{v:260,vy:-120,g:600,T:.9});A.burst(x0,rim-48*Q,['h','y','w'],12,{v:200,vy:-160,g:500,T:.8});for(let k=0;k<6;k++)A.add({k:'fn',x:x0+(Math.random()-.5)*32*Q,y:y-Math.random()*20*Q,vx:(Math.random()-.5)*40,vy:-30-Math.random()*30,T:1.3,fa:.4,ph:k,d:(c,q,g2)=>{const P=fxBP(g2),r=1+Math.floor(q.t/q.T*3);for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r&&FBY[((i+8)&3)*4+((j+8)&3)]/16<.8-q.t/q.T*.6)fxR(c,q.x+i*P,q.y+j*P,P,j<0?'s':'D');}});if(!RMO){A.jsA=3*g.K;A.jsT=.35;}}},
  /* the cabinet, behind the jar: only what is above the rim shows. The body and the fangs are baked once (FXS.B_vise.bake); the bulbs, the 777 and the eyes are drawn over them each frame; while it fades in or bursts, everything goes through one cell map */
  bg(c,g,s,t){if(!(s.rs>.02))return;const F=FXS.B_gamble,P0=F.pose(s,g,t),{Q,x0,rim,dead,dn,p2,dy,sp,jit,look,ss,md}=P0,pl=F.pal(p2,md);s.dy=dy;
   const ck=p2?1:0;if(!s.gk||s.gk.k!==ck){const cb=F.cab(),pb=F.pal(p2,''),cv=m=>{const o=new Map();for(const[k,v]of m)o.set(k,pb[v]||v);return o;};const Bm=cv(cb.B),Tm=cv(cb.T);s.gk={k:ck,B:Bm,T:Tm,bB:FXS.B_vise.bake(Bm),bT:FXS.B_vise.bake(Tm)};}
   const GK=s.gk,O=new Map(),ov=(i,j,r)=>O.set(i+','+(-j),r);
   /* chasing bulbs round the arch, and the lit 777 */
   const ch=RMO?0:fst(t,p2?12:6);for(let k=0;k<=14;k++){const th=k*Math.PI/14,bx=Math.round(.855*28*Math.cos(th)),by2=47+Math.round(.855*16*Math.sin(th)),on=(md?fst(t,8)%2===0:(k+ch)%3===0)&&!(dead&&dn>.3&&fst(t,10)%3);for(const[a,b2]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])ov(bx+a,by2+b2,on?(a||b2?'B':'G'):'b');}
   const SV=['YYYYYYY','uuuuuYY','....YY.','....YY.','...YY..','...YY..','..YY...','..YY...','..YY...'];if(!(dead&&dn>.5&&fst(t,12)%2))for(let n=0;n<3;n++)SV.forEach((row,r)=>{for(let q=0;q<7;q++)if(row[q]!=='.'){const x=-12+n*9+q,y=58-r;ov(x,y,row[q]==='u'&&q<5?'Y':row[q]);if(!(SV[r+1]&&SV[r+1][q+1]&&SV[r+1][q+1]!=='.')&&!O.has((x+1)+','+(-(y-1))))ov(x+1,y-1,'o');}});
   for(let n=0;n<3;n++)ov(-12+n*9,58,'u');
   /* the eyes spin with the reels, then stop on eyeballs */
   const ER=[];for(const sd of[-1,1]){const stop=!(dead&&dn<.7)&&sp<=(sd<0?.45:.3)&&!(ss&&ss.t<1.25);F.eye(O,sd,stop,look,md,dead&&dn>.2);if(!stop||(dead&&dn<.2))ER.push(sd*16);}
   const ox=x0+jit*Q,oy=rim+dy*Q,brk=dead&&dn>.7,fade=s.age<1;c.save();c.beginPath();c.rect(-g.W,-4000,3*g.W,oy-dy*Q+4*Q+4000);c.clip();c.globalAlpha=s.p;
   const Oc=new Map();for(const[k,v]of O)Oc.set(k,pl[v]||v);
   if(brk||fade){const M=new Map(GK.B);for(const[k,v]of Oc)M.set(k,v);const u=Math.min(1,s.age/1);fxBlobI(c,ox,oy,Q,fxFade(F.burst(M,dn),u),s.cvb=s.cvb||{},brk);if(!brk)fxBlobI(c,ox,oy,Q,fxFade(GK.T,u),s.cvt=s.cvt||{});}
   else{const sm=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;const b=GK.bB;c.drawImage(b.cv,ox+b.ox*Q,oy+b.oy*Q,b.cv.width*Q,b.cv.height*Q);c.imageSmoothingEnabled=sm;fxBlobI(c,ox,oy,Q,Oc,s.cvo=s.cvo||{},1);}
   /* the reels: spinning blurs, then the side ones random and the middle one on your Next fruit */
   if(!brk){for(let k=0;k<3;k++){const ic=F.RC[k],jc=(F.T2(ic)+F.B2(ic))/2,cx=ox+ic*Q+Q/2,cy=oy-jc*Q+Q/2,stop=!(dead&&dn<.7)&&sp<=[.3,.18,.08][k],r=Q*3.8,bl=()=>{c.globalAlpha=s.p*.55;c.fillStyle=FXP.s;c.fillRect(cx-7*Q,cy-4.5*Q,14*Q,Q);c.fillRect(cx-7*Q,cy+3.5*Q,14*Q,Q);c.globalAlpha=s.p;},jg=fst(t,16)%2?-Q:Q;
     if(ss&&!dead){if(ss.t>=[.75,1,1.25][k])F.sym(c,ss.k,cx,cy,Q,pl);else{F.sym(c,F.SYK[fst(t+k*.13,16)%5],cx,cy+jg,Q,pl);bl();}}
     else if(!stop){drawFruit(c,cx,cy+jg,r,fst(t+k*.13,dead?24:16)%6);bl();}
     else if(k===1){if(s.l.hid)T(c,'?',cx,cy+Q,Q*8,'#3b2346','center',FD);else if(s.l.ns==='stone'&&typeof drawStone==='function')drawStone(c,cx,cy,r);else drawFruit(c,cx,cy,r,s.l.nx||0);}
     else drawFruit(c,cx,cy,r,(s.side||[0,0])[k?1:0]);}
    if(!fade){const sm=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;const b=GK.bT;c.drawImage(b.cv,ox+b.ox*Q,oy+b.oy*Q,b.cv.width*Q,b.cv.height*Q);c.imageSmoothingEnabled=sm;}
    if(dead&&dn>.25&&fst(t,8)%2)T(c,'TILT',ox,oy-15*Q,Q*8,'#e63946','center',FD);}
   for(const ex of ER){const cx=ox+ex*Q+Q/2,cy=oy-33*Q+Q/2,f=fst(t+ex*.01,dead?24:16)%6,jg=fst(t,16)%2?-Q:Q;if(ss&&!dead)F.sym(c,F.SYK[f%5],cx,cy+jg,Q,pl);else drawFruit(c,cx,cy+jg,Q*3.4,f);c.globalAlpha=s.p*.55;c.fillStyle=FXP.s;c.fillRect(cx-8*Q,cy-5.5*Q,16*Q,Q);c.fillRect(cx-8*Q,cy+4.5*Q,16*Q,Q);c.globalAlpha=s.p;}
   /* eye glow */
   if(!dead&&s.age>1&&ER.length<2){c.globalAlpha=s.p*(p2?.38:.22);for(const sd of[-1,1])for(let a=0;a<6.28;a+=.22)fxR(c,ox+Math.round(sd*16+Math.cos(a)*12.5)*Q,oy-Math.round(34+Math.sin(a)*10)*Q,Q,pl.E);}
   c.restore();},
  /* the jar lined with casino felt: green baize with a gold rule and faint card suits */
  back(c,g,s,t){const u=fxArU(s);if(u<=0)return;const P=g.P,w=Math.ceil((g.R-g.L)/P),h=Math.ceil((g.bot-g.top)/P),key=w+','+h;
   if(s.fk!==key){s.fk=key;const cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d'),cl=(i,j,col)=>{x.fillStyle=col;x.fillRect(i,j,1,1);};x.fillStyle='#1f6b45';x.fillRect(0,0,w,h);for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(fhs(i,j)>.82)cl(i,j,'#195a3a');
    const SU=[['.#.','###','.#.'],['#.#','###','.#.'],['.#.','###','###'],['###','.#.','.#.']],SC=['#2c8558','#a8323e','#a8323e','#2c8558'];for(let j=6,n=0;j<h-4;j+=12,n++)for(let i=(n%2)*8+5;i<w-4;i+=16){const k=(Math.floor(i/16)+n)%4;SU[k].forEach((row,r)=>{for(let q=0;q<3;q++)if(row[q]==='#')cl(i+q,j+r,SC[k]);});}
    for(let i=2;i<w-2;i++){cl(i,2,'#c9a227');cl(i,h-3,'#c9a227');}for(let j=2;j<h-2;j++){cl(2,j,'#c9a227');cl(w-3,j,'#c9a227');}s.fcv=cv;}
   c.save();c.globalAlpha=Math.ceil(u*3)/3*.2;c.imageSmoothingEnabled=false;c.drawImage(s.fcv,g.L,g.top,w*P,h*P);c.restore();},
  /* the arms, over the rim: the crane claw gripping the rim (a piston on the upper arm, bolted joints, three hooked prongs), and the lever on its chrome housing, yanked by a white-gloved hand */
  front(c,g,s,t){if(!(s.rs>.5))return;const F=FXS.B_gamble,P0=F.pose(s,g,t),{Q,x0,rim,dead,dn,dy,jit,a}=P0,pl=F.pal(P0.p2),m=new Map(),set=(i,j,r)=>m.set(Math.round(i)+','+(-Math.round(j)),r),disc=(cx,cy,r,f)=>{const ri=Math.ceil(r);for(let jj=-ri;jj<=ri;jj++)for(let ii=-ri;ii<=ri;ii++)if(ii*ii+jj*jj<=r*r+.3)set(cx+ii,cy+jj,f(ii,jj,r));},ln=(p,q,r,f)=>{const n=Math.max(2,Math.round(Math.hypot(q[0]-p[0],q[1]-p[1])*1.5));for(let k=0;k<=n;k++)disc(p[0]+(q[0]-p[0])*k/n,p[1]+(q[1]-p[1])*k/n,r,f);};
   const chrome=(ii,jj,r)=>{const v=jj*.8-ii*.35;return v>r*.45?'S':v<-r*.4?'Z':'s';},bolt=(ii,jj,r)=>{const d=Math.hypot(ii,jj);return d<.8?'k':d<1.6?(ii+jj<0?'D':'S'):d>r-.9?'Z':chrome(ii,jj,r);};
   /* the claw */
   {const S=[-35,25],E=[-50,20],H=[-53,7];ln(S,E,2.6,chrome);ln(E,H,2.2,chrome);ln([S[0]-1,S[1]+4],[E[0]+3,E[1]+4],.6,()=>'D');ln([S[0]-2,S[1]+4],[S[0]-7,S[1]+2.4],.6,()=>'S');disc(S[0],S[1],3.4,bolt);disc(E[0],E[1],3.2,bolt);
    for(const dx of[-5,0,5]){const p=[[H[0]+dx*.4,H[1]-1],[H[0]+dx,H[1]-5],[H[0]+dx*1.05,H[1]-8],[H[0]+dx*.55,H[1]-10]];for(let k=0;k<3;k++)ln(p[k],p[k+1],k===2?.6:1,(ii,jj)=>k===2?'Z':chrome(ii,jj,1));}disc(H[0],H[1],3,bolt);}
   /* the lever housing, rod and knob */
   const pv=[40,18],Lr=28,kb=[pv[0]+Math.sin(a)*Lr,pv[1]+Math.cos(a)*Lr];for(let j=11;j<=25;j++)for(let i=36;i<=43;i++)set(i,j,i===43||j===11?'D':i===36||j===25?'S':(j===13||j===23)&&(i===38||i===41)?'k':'s');
   ln(pv,kb,1.4,(ii,jj)=>ii<-.3?'S':ii>.6?'Z':'s');disc(pv[0],pv[1],3.6,bolt);disc(kb[0],kb[1],4.6,(ii,jj)=>{const d=Math.hypot(ii+1.6,jj-1.6);return d<1.2?'G':d<2.4?'h':ii+jj<-2.5?'r':'R';});
   /* the gloved arm */
   const gh=[pv[0]+Math.sin(a)*(Lr-7),pv[1]+Math.cos(a)*(Lr-7)],sh=[35,32],dx=gh[0]-sh[0],dy2=gh[1]-sh[1],d=Math.hypot(dx,dy2)||1,L2=26,hh=d<L2?Math.sqrt((L2/2)**2-(d/2)**2):0,el=[sh[0]+dx/2-dy2/d*hh*(dy2>0?-1:1),sh[1]+dy2/2+dx/d*hh*(dy2>0?-1:1)];
   ln(sh,el,2.4,chrome);ln(el,gh,2,chrome);disc(sh[0],sh[1],3,bolt);disc(el[0],el[1],2.8,bolt);
   const cu=[gh[0]+(el[0]-gh[0])/(Math.hypot(el[0]-gh[0],el[1]-gh[1])||1)*3.4,gh[1]+(el[1]-gh[1])/(Math.hypot(el[0]-gh[0],el[1]-gh[1])||1)*3.4];disc(cu[0],cu[1],2.6,(ii,jj)=>jj<-1?'r':'R');
   disc(gh[0],gh[1],3.8,(ii,jj)=>{const v=jj*.7-ii*.5;return v<-2?'g':'G';});for(const o of[-1.3,0,1.3])set(gh[0]+1+o,gh[1]-1.6+o*.3,'g');set(gh[0]-2.4,gh[1]+2.4,'g');
   const o=new Map();for(const[k,v]of F.burst(m,dn))o.set(k,pl[v]||v);c.save();c.globalAlpha=s.p;fxBlobI(c,x0+jit*Q,rim+dy*Q,Q,fxFade(o,Math.min(1,(s.age-.5)/.6)),s.cvf=s.cvf||{},dead&&dn>.7);
   if(!dead){const sh2=s.l.sh||0;for(let k=0;k<sh2;k++){const b=RMO?0:fst(t+k*.2,4)%2;drawFruit(c,x0+(-8+k*8+jit)*Q+Q/2,rim-(8-dy+b*.6)*Q,Q*2.3,3);}
    if(s.l.sg>0&&s.l.hx!=null){const P=g.P,R2=(s.l.hr||12*g.K)*1.3;for(let k=0;k<4;k++){const an=(RMO?0:fst(t,8)*.4)+k*1.571;fxStar(c,s.l.hx+Math.cos(an)*R2,s.l.hy+Math.sin(an)*R2,P,1+(fst(t+k*.3,5)%2),'y');}}}
   c.restore();}},
 /* The Twins (v1.90, the user's pick: conjoined cherry ogres): one huge two-headed cherry monster squats on the rim, two glossy cherry heads joined by thick twisted stems that knot into one woody crown with leaves, gnarled thorny vine arms clawing the rim and roots trailing over it. The left head is a brute (heavy brows, fangs, tusks), the right a grinner (one big eye, one squint and a scar, a split grin of little teeth, a lolling tongue); their eyes follow your fruit and every few seconds they turn and snarl at each other. It lands with a thud that shakes the jar. Every Cherry the rule drops, the nearer head lurches out and spits it into the jar (stretched, mouth wide, juice spraying), snaps back squashed and chews up the next. Brambles creep down the glass with cherries hanging off them. Phase 2: both heads swell, veins show, the eyes burn white, the stems crack and bleed juice, the leaves wither, the hanging cherries drip, they snarl more often. Beaten: they turn on each other and bite, juice bursts, and both shrivel to dry husks, eyes crossed out, and dissolve */
 B_twins:{x(g){return fq(fxRX('B_twins',.24,196,g),fxBP(g));},
  tick(s,g,dt,A){bossT(s,dt);if(!s.h||s.age<.02)s.h=[{st:'idle',tm:0},{st:'idle',tm:0}];const Q=fxBP(g),p2=s.p2t!=null,dead=s.dnt!=null,x=FXS.B_twins.x(g),rim=fxRim(g);
   for(const h of s.h){h.tm+=dt;if(h.st==='spit'&&h.tm>.22){h.st='rec';h.tm=0;}else if(h.st==='rec'&&h.tm>.18){h.st='chew';h.tm=0;}else if(h.st==='chew'&&h.tm>.75){h.st='idle';h.tm=0;}}
   if(s.age>.55&&!s.thd){s.thd=1;if(!RMO){A.jsA=Math.max(4*g.K,3);A.jsT=.45;}A.burst(x,rim-Q,['p','w','m'],18,{v:210,vy:-130,g:520,T:.8,w:130});}
   s.sn=(s.sn==null?3.2:s.sn)-dt;if(s.sn<=0&&!dead&&!RMO&&s.h.every(h=>h.st==='idle')){s.sn=p2?2.4+Math.random():4.8+Math.random()*2;s.snt=0;}if(s.snt!=null){s.snt+=dt;if(s.snt>.95)s.snt=null;}
   if(s.snt!=null&&s.snt>.2&&!s.snp&&!RMO){s.snp=1;for(let k=0;k<5;k++)A.add({k:'sq',x:x+(Math.random()-.5)*4*Q,y:rim-7*Q,vx:(Math.random()-.5)*120,vy:-60-Math.random()*60,g:600,T:.6,col:k%2?'w':'q'});}if(s.snt==null)s.snp=0;
   if(dead&&!s.bit&&s.dnt>.45){s.bit=1;A.burst(x,rim-11*Q,['r','R','q','w'],28,{v:250,vy:-150,g:700,T:.9,s:2});if(!RMO){A.jsA=3*g.K;A.jsT=.3;}}
   if(!RMO&&!dead&&s.p>0&&s.age>1.2){if(Math.random()<dt*(p2?2.2:1)){const d=Math.random()<.5?0:1;A.add({k:'sq',x:x+(d?13:-15)*Q,y:rim-3*Q,vy:30,g:500,T:1.4,col:Math.random()<.5?'q':'r',fy:g.bot-3});}
    if(p2&&Math.random()<dt*1.6){const d=Math.random()<.5?-1:1;A.add({k:'sq',x:x+d*(5+Math.random()*2)*Q,y:rim-(22+Math.random()*3)*Q,vy:10,g:420,T:1.6,col:Math.random()<.6?'R':'r',fy:g.bot-3});}}},
  /* the brambles down the glass: a thorny vine on each wall with leaves, blossoms and hanging cherries, growing in over the first seconds; phase 2 the cherries darken and drip juice down the glass */
  back(c,g,s,t){const u=fxArU(s);if(u<=0)return;const P=g.P,p2=s.p2t!=null,top=g.top,hgt=g.bot-top,gr=Math.min(1,s.age/5)*(p2?.9:.7),n=Math.floor(hgt*gr/P);c.save();c.globalAlpha=Math.ceil(u*3)/3*.95;
   for(const sd of[-1,1]){const wx=sd<0?g.L:g.R-P,cx=j=>wx-sd*Math.round(2+Math.sin(j*.21+(sd>0?2:0))*1.6+Math.sin(j*.07+1))*P;
    for(let j=0;j<n;j++){const xx=cx(j),y=top+j*P;fxR(c,xx,y,P,(j+(sd>0?3:0))%7===0?'N':'G');fxR(c,xx-sd*P,y,P,'g');fxR(c,xx+sd*P,y,P,'k');
     if(j%6===2){fxR(c,xx-sd*2*P,y,P,'N');fxR(c,xx-sd*3*P,y-P,P,'N');}
     if(j%11===6){fxR(c,xx-sd*2*P,y-P,P,'g');fxR(c,xx-sd*3*P,y-2*P,P,'l');fxR(c,xx-sd*2*P,y-2*P,P,'g');fxR(c,xx-sd*4*P,y-3*P,P,'g');}
     if(j%13===9&&!p2){const bx=xx-sd*3*P;fxR(c,bx,y,P,'y');fxR(c,bx-P,y,P,'p');fxR(c,bx+P,y,P,'p');fxR(c,bx,y-P,P,'p');fxR(c,bx,y+P,P,'p');}
     if(j%17===12&&j+5<n){const sx=xx-sd*2*P;for(let k=1;k<=3;k++)fxR(c,sx-sd*(k>>1)*P,y+k*P,P,'G');for(const o of[0,3]){const ox=sx-sd*(o+1)*P,oy=y+(4+(o?1:0))*P;fxR(c,ox-P,oy-P,P,'k',4,4);fxR(c,ox,oy,P,p2?'z':'R',2,2);fxR(c,ox-P+P,oy-P+P,P,p2?'R':'r');if(!p2)fxR(c,ox,oy,P,'q');
       if(p2){const ln=Math.min(9,Math.floor((s.p2t||0)*3+fhs(j,o)*4)),dr=fst(t+j*.3+o,3)%3;for(let d=0;d<ln;d++)fxR(c,ox+(o?P:0),oy+(3+d)*P,P,d===ln-1?'r':'R');if(!RMO)fxR(c,ox+(o?P:0),oy+(3+ln+dr)*P,P,'r');}}}}}
   c.restore();},
  front(c,g,s,t){if(!s.h)return;const Q=fxBP(g),dead=s.dnt!=null,dn=dead?s.dnt:0,p2=s.p2t!=null,x=FXS.B_twins.x(g),rim=fq(fxRim(g),Q)+fxDrop(s,Q),l=s.l;if(dead&&dn>3.4)return;
   const m=new Map(),set=(i,j,col)=>m.set(Math.round(i)+','+(-Math.round(j)),col),disc=(cx,cy,r,f)=>{const ri=Math.ceil(r);for(let j=-ri;j<=ri;j++)for(let i=-ri;i<=ri;i++)if(i*i+j*j<=r*r+.3){const v=f(i,j);if(v)set(Math.round(cx)+i,Math.round(cy)+j,v);}},
    bez=(a,b,e,n,f)=>{for(let k=0;k<=n;k++){const v=k/n,w=1-v;f(w*w*a[0]+2*v*w*b[0]+v*v*e[0],w*w*a[1]+2*v*w*b[1]+v*v*e[1],v,k);}};
   const sw=p2?1:0,shr=dead?Math.min(1,Math.max(0,(dn-.85)/1.1)):0,sn=s.snt!=null&&!dead,bite=dead&&dn<.85,hx=l.hx!=null?l.hx:x+40;
   /* each head's pose: idle (breathing, out of step), spit (lurches out, stretched, mouth wide), rec (snaps back squashed, teeth clenched), chew (cheeks working), snarl (both turn in), bite (beaten: they turn on each other), then shrivel */
   const HP=[0,1].map(d=>{const h=s.h[d],sd=d?1:-1,br=!RMO&&!dead&&h.st==='idle'&&!sn&&fst(t+d*.36,1.4)%2?1:0,lean=Math.sign((h.tx!=null?h.tx:x)-(x+sd*11*Q))||sd;let ox=0,oy=br,rx=9+sw,ry=9+sw,mo=d?2:3,ey='o';
    if(h.st==='spit'){ox=lean*2;oy=1;rx-=1;ry+=1;mo=6;ey='w';}else if(h.st==='rec'){ox=-lean;oy=0;rx+=1;ry-=1;mo=1;ey='s';}else if(h.st==='chew'){const f=fst(t,6)%2;mo=f?1:2;rx+=f;ey='o';}
    else if(sn){ox=-sd;mo=d?(fst(t,8)%2?5:2):4;ey='a';}
    if(bite){ox=-sd*(dn>.4?3:2);oy=1;mo=dn>.45?1:6;ey='a';}else if(dead){const k=Math.round(shr*2.5);oy=0;mo=2;ey=dn>1.05?'x':'s';rx-=k;ry-=k;ox=-sd*Math.round(1-shr);}
    return{d,sd,h,cx:sd*11+ox,cy:ry+1+oy,rx,ry,mo,ey,lean};});
   /* roots over the rim and the vine arms, behind the heads */
   for(const H of HP){const{sd,cx,rx}=H;for(const o of[-5,-2,2,5]){const len=2+Math.floor(fhs(o+5,H.d)*3);for(let k=0;k<len;k++)set(cx+o+((k+(RMO?0:fst(t+o,2)))%3===2?sd:0),1-k,k===len-1?'n':'N');}
    const sp=H.h.st==='spit',sl=dead&&dn>.85,sh=[cx+sd*(rx-1),H.cy-1],el=[cx+sd*(rx+4),H.cy+(sp?6:sl?0:3)],hd=[cx+sd*(rx+4+(sp?1:0)),2];
    bez(sh,el,hd,16,(px,py,v,k)=>{disc(px,py,1.6-v*.5,(i)=>i*sd>0?'G':i*sd<0?'g':'G');if(k===5||k===10||k===13){set(px,py+2,'N');set(px+sd,py+3,'N');}});
    for(const f of[-1,0,1]){set(hd[0]+f*1.4,1,'N');set(hd[0]+f*2,0,'N');set(hd[0]+f*2,-1,'N');set(hd[0]+f*2+(f?f:sd)*.6,-2,'c');}}
   /* the shared stems, twisted, up to one woody knot with leaves */
   const ky=Math.max(HP[0].cy+HP[0].ry,HP[1].cy+HP[1].ry)+7-Math.round(shr*3),kx=Math.round((HP[0].cx+HP[1].cx)/2);
   for(const H of HP){const{sd,cx}=H,t0=H.cy+H.ry;bez([cx-sd,t0-1],[cx+sd,t0+5],[kx+sd,ky-1],14,(px,py,v,k)=>{const cr=p2&&!dead&&(k===6||k===11);disc(px,py,1.8-v*.5,(i,j)=>cr&&i===0&&j===0?'r':cr&&i*i+j*j<=1?'R':(k*2+i-j+H.d*3)%7===0?'N':i<0?'g':'G');});}
   const wd=p2||dead,sa=RMO?0:(fst(t,2)%2?.07:0);for(const[a0,L0,s0]of[[.62,9,0],[2.35,6,1]]){const a=a0+sa*(s0?-1:1)+(dead?shr*1.6*(s0?1:-1):0),dx=Math.cos(a),dy=Math.sin(a);for(let k=0;k<=L0;k+=.5){const w=Math.sin(Math.PI*k/L0)*(s0?2.2:3.3);for(let o=-w;o<=w;o+=.5){if(wd&&fhs(Math.round(k*3),Math.round(o*2+9))>.9)continue;set(kx+dx*(k+1.5)-dy*o,ky+1+dy*(k+1.5)+dx*o,Math.abs(o)<.5?(wd?'N':'l'):o>0?(wd?'E':'g'):(wd?'n':'G'));}}}
   disc(kx,ky,3.3,(i,j)=>i===0&&j<1?'k':(i===-1&&j===1)||(i===1&&j===-2)?'k':i*i+j*j>6?(i<0&&j>0?'n':'N'):'n');set(kx-2,ky+3,'N');set(kx-3,ky+4,'N');set(kx-3,ky+5,'n');
   /* the heads: glossy cherries lit top left, a dimple where the stem goes in; the one acting is drawn last, over its twin */
   const ord=HP[1].h.st!=='idle'?[0,1]:[1,0];
   for(const d of ord){const H=HP[d],{cx,cy,rx,ry,sd}=H,lp=bite||sn?-sd:dead?0:Math.max(-1,Math.min(1,Math.round((hx-(x+cx*Q))/(30*g.K))));
    const dk=c0=>shr<=0?c0:shr<.5?({w:'q',q:'r',r:'R',R:'z',z:'z'}[c0]||c0):({w:'R',q:'R',r:'z',R:'z',z:'k'}[c0]||c0);
    const inE=(i,j)=>(i*i)/(rx*rx+rx*.7)+(j*j)/(ry*ry+ry*.7)<=1;
    for(let j=-ry-1;j<=ry+1;j++)for(let i=-rx-1;i<=rx+1;i++){if(!inE(i,j))continue;if(Math.abs(i)<=1&&j>=ry)continue;const nx=i/rx,ny=j/ry,n2=nx*nx+ny*ny;let col;
     const sp=(nx+.42)*(nx+.42)/.05+(ny-.45)*(ny-.45)/.025;if(sp<=1)col='w';else if(sp<=2.8)col='q';else{const sh=nx*.6-ny*.5+n2*.35;col=sh>.85?'z':sh>.42||(sh>.3&&FBY[((i+40)&3)*4+((j+40)&3)]<8)?'R':'r';}
     if(Math.abs(i)<=2&&j===ry-1)col='R';if(shr>0&&((i*3+j*5+d)%9===0)&&n2<.8)col='z';set(cx+i,cy+j,dk(col));}
    if(p2&&!dead){const pu=RMO?0:fst(t,3)%2;for(const[vx,vy]of(d?[[-8,-1],[-8,0],[-7,1],[-7,2],[-8,3],[-6,2],[-5,6],[-4,7],[-3,7],[-5,7],[6,-2],[7,-1],[7,0],[8,1],[7,-3]]:[[-8,1],[-7,2],[-7,3],[-6,4],[-6,5],[-5,6],[-8,4],[-3,7],[-2,8],[7,1],[7,2],[8,3],[6,3],[6,-3],[7,-4]]))set(cx+vx,cy+vy,pu&&(vx+vy)%2?'R':'z');}
    if(!dead||shr<.6){set(cx+sd*3,cy-5,dk('R'));set(cx+sd*4,cy-5,dk('R'));set(cx-sd*5,cy+3,dk('R'));}
    /* the face */
    const ec=p2?['w','y']:['y','o'],ey=H.ey,E=(ex,w,hh,big)=>{if(ey==='x'){for(let k=0;k<3;k++){set(ex+k,cy+k,'s');set(ex+2-k,cy+k,'s');}return;}if(ey==='s'){for(let i=0;i<w;i++)set(ex+i,cy+1,'k');if(!dead)set(ex+1+Math.max(0,lp),cy+1,ec[1]);return;}const tall=ey==='w'?hh+1:hh,j0=cy-(ey==='w'?1:0);for(let i=-1;i<=w;i++)for(let j=-1;j<=tall;j++)set(ex+i,j0+j,dk(j<0?'z':'R'));for(let i=0;i<w;i++)for(let j=0;j<tall;j++)set(ex+i,j0+j,'k');const gx=ex+Math.floor((w-2)/2)+lp*(w>3?1:0),gw=big?2:1;for(let i=0;i<gw;i++){set(gx+i+(big?0:1),j0+tall-2,ec[0]);if(tall>2||!big)set(gx+i+(big?0:1),j0+tall-3<j0?j0:j0+tall-3,ec[1]);}if(big)set(gx+(lp>0?1:0),j0+tall-1,'w');};
    if(d===0){E(cx-6,4,3,1);E(cx+1,4,3,1);const bd=ey==='a'?1:0;if(ey!=='x')for(const s0 of[-1,1])for(let k=0;k<5;k++){const bi=s0<0?cx-7+k:cx+5-k,bj=cy+4+Math.round(k*-.35)-bd+(k>3?0:0);set(bi,bj,'k');set(bi,bj+1,'k');set(bi,bj+2,dk('R'));}
     const my=cy-3,mo=H.mo;if(mo<=1){for(let i=-5;i<=5;i++){set(cx+i,my+1,'k');set(cx+i,my,(i+9)%3?'c':'k');set(cx+i,my-1,(i+10)%3?'c':'k');set(cx+i,my-2,'k');}}else for(let i=-5;i<=5;i++)for(let j=0;j<mo;j++){const e=j===0||j===mo-1;set(cx+i,my-j,e?'k':j===mo-2&&mo>3?'z':'k');}
     if(mo>1){for(const fi of[-3,3])for(let k=1;k<=Math.min(2,mo-2);k++)set(cx+fi,my-k,'c');if(mo>2)for(const fi of[-5,-1,1,5])set(cx+fi,my-1,'c');if(mo>3)for(const fi of[-4,-2,2,4])set(cx+fi,my-mo+2,'c');if(mo>=5)for(let i=-1;i<=1;i++)set(cx+i,my-mo+2,'p');}
     for(const s0 of[-1,1]){set(cx+s0*6,my-mo+1,'c');set(cx+s0*6,my-mo+2,'c');set(cx+s0*6,my-mo+3,'w');}
     if(!dead&&mo<5){const ln=1+(RMO?1:fst(t+.4,3)%3);for(let k=1;k<=ln;k++)set(cx-4,my-mo+1-k,k===ln?'q':'w');}}
    else{if(!dead||shr<.5)for(let k=0;k<8;k++){const si=cx+1+Math.round(k*.62),sj=cy+5-k;set(si,sj,'z');if(k%2){set(si-1,sj,'k');set(si+1,sj,'k');}}E(cx-6,4,4,1);E(cx+2,3,2,0);if(ey!=='x'){set(cx+1,cy+4,'k');set(cx+2,cy+4,'k');set(cx+3,cy+3,'k');set(cx+4,cy+3,'k');set(cx+5,cy+4,'k');set(cx-6,cy+4+(ey==='a'?-1:0),'k');set(cx-5,cy+5,'k');set(cx-4,cy+5,'k');set(cx-3,cy+4+(ey==='a'?-1:0),'k');}
     const mo=H.mo,jm=i=>cy-3+Math.round(i*i/14);for(let i=-6;i<=6;i++){const mh=Math.max(1,Math.round(mo*(1-(i/7.5)*(i/7.5)))),top=jm(i);if(mo<=1||mh<=1){set(cx+i,top,'k');set(cx+i,top-1,(i+6)%2?'c':'k');set(cx+i,top-2,'k');continue;}set(cx+i,top,'k');set(cx+i,top-1,(i+6)%2?'c':'k');for(let j=2;j<mh+1;j++)set(cx+i,top-j,j===mh-1&&mh>3?'z':'k');set(cx+i,top-mh,(i+7)%2?'c':'k');set(cx+i,top-mh-1,'k');}
     if(mo>=4){const tb=jm(2)-Math.max(1,Math.round(mo*(1-(2/7.5)*(2/7.5))));for(let k=0;k<3+(mo>4?1:0);k++){set(cx+2,tb-k,k?'p':'m');set(cx+3,tb-k,'m');}set(cx+2,tb-3-(mo>4?1:0),'p');}}}
   const u=Math.min(1,s.age/1.2)*(dead&&dn>1.9?Math.max(0,1-(dn-1.9)/1.4):1);c.save();c.globalAlpha=s.p;fxBlob(c,x,rim,Q,fxFade(m,u));
   /* the eyes glow */
   if(!dead&&p2){c.globalAlpha=s.p*.45;const gc='y';for(const H of HP){if(H.ey==='s')continue;const ex=H.d?[[-6,4],[2,3]]:[[-6,4],[1,4]];for(const[e0,w]of ex)for(let j=-2;j<=4;j++)for(let i=-1;i<=w;i++){if((i>=0&&i<w&&j>=0&&j<=2)||FBY[((i+8)&3)*4+((j+8)&3)]/16>.5)continue;fxR(c,x+(H.cx+e0+i)*Q,rim-(H.cy+j)*Q,Q,gc);}}}
   c.restore();},
  ev(s,n,o,A,g){if(n!=='twins'||!s.l.p||s.dnt!=null||!s.h)return;const Q=fxBP(g),x=FXS.B_twins.x(g),rim=fxRim(g);let d=o.x>x?1:0;const bz=h=>h.st==='spit'||h.st==='rec';if(bz(s.h[d])&&!bz(s.h[1-d]))d=1-d;const h=s.h[d],sd=d?1:-1;h.st='spit';h.tm=0;h.tx=o.x;s.snt=null;
   const lean=Math.sign(o.x-(x+sd*11*Q))||sd,R0=10+(s.p2t!=null?1:0),mx=x+(sd*11+lean*2)*Q,my=rim-(R0-3)*Q;A.burst(mx,my,['r','q','w','R'],9,{v:130,vy:-20,T:.4});
   const T1=.28,G=1500,tx=o.x,ty=g.top+4;A.add({k:'fn',x:mx,y:my,vx:(tx-mx)/T1,vy:(ty-my-.5*G*T1*T1)/T1,g:G,T:T1,fa:1,d:(c,q,g)=>drawEvil(c,q.x,q.y,g.P*3.4,q.t),end:(A)=>A.burst(tx,ty,['R','r','k'],6,{v:90,T:.35})});}},
 /* The Miser (v1.114, the user's design: a goblin horde, one big goblin in the middle and lots of others around): a fat goblin chief sits on his sacks of loot behind the jar in a crude crown, hugging a glass jar of stolen sparks; his eyes follow your fruit. Goblins stand on the rim: every time your tools would charge, a spark flies up out of the tool bar, a goblin leaps to catch it and tosses it into the chief's jar. Every 6 drops (4 in phase 2) a goblin runs off the rim, comes back with one of your coins and throws it to the chief, who bites it and cackles. A goblin army waits on the horizon with torches and spears. The jar becomes their cave. Phase 2: the chief roars, slams an iron lid with a padlock on his jar, more goblins pour in and the horde goes into a frenzy with red eyes. Beaten: the jar smashes and the sparks fly home, the goblins flee in every direction and the chief sinks behind the jar */
 B_miser:{
  /* the goblins: 13x15 letter grids (S stand, W walk, J jump, C carry), recoloured per goblin */
  GB:{S:`
k...........k
kk.........kk
kpk.kkkkk.kpk
.kpkglllgkpk.
..kgllgggGk..
..kgyygyyGk..
..kgkyNkyGk..
..kggNNNgGk..
..kGwkwkwGk..
...kGGGGGk...
..knnnnnnnk..
.kgknnnnnkgk.
.kkknnnnnkkk.
...kgk.kgk...
...kkk.kkk...`,W:`
k...........k
kk.........kk
kpk.kkkkk.kpk
.kpkglllgkpk.
..kgllgggGk..
..kgyygyyGk..
..kgkyNkyGk..
..kggNNNgGk..
..kGwkwkwGk..
...kGGGGGk...
..knnnnnnnk..
.kgknnnnnkgk.
.kkknnnnnkkk.
..kgk...kgk..
..kkk...kkk..`,J:`
k...........k
kk.........kk
kpk.kkkkk.kpk
.kpkglllgkpk.
..kgllgggGk..
..kgyygyyGk..
..kgkyNkyGk..
..kggNNNgGk..
..kGwRRRwGk..
k..kGGGGGk..k
gk.knnnnnk.kg
kgknnnnnnnkgk
.kknnnnnnnkk.
...kgggggk...
....kkkkk....`,C:`
k...........k
kk.........kk
kpk.kkkkk.kpk
.kpkglllgkpk.
..kgllgggGk..
..kgyygyyGk..
..kgkyNkyGk..
..kggNNNgGk..
..kGwkwkwGk..
...kGGGGGk...
..kngkkkgnk..
..kknnnnnkk..
...knnnnnk...
...kgk.kgk...
...kkk.kkk...`,K:`
k...........k
kk.........kk
kpk.kkkkk.kpk
.kpkGgggGkpk.
..kGgggggGk..
kkkGgggggGk..
kgkkGGGGGkk..
kgkknnnnnnk..
.kgnnnnnnnkk.
..knnnnnnnngk
..knnnnnnnkgk
..kknnnnnkkk.
...kgk.kgk...
..kgk...kgk..
..kkk...kkk..`},
  GV:[['#6abf3a','#9be05a','#3d7a24','#7a4a24','#4a2c14'],['#8fa83a','#bccc5c','#5a6a20','#8a2c2c','#561818'],['#4fae7a','#86d8a4','#2e6e4c','#5a3a7a','#36224a'],['#7cb83a','#a8dc6a','#4a7a20','#6a5a3a','#3e3420']],
  gbI(k,v,red){const C=FXS.B_miser,key=k+v+(red?'r':''),H=C.gc||(C.gc={});if(!H[key]){const q=C.GV[v];H[key]=fxGrid(C.GB[k],Object.assign({},FXP,{g:q[0],l:q[1],G:q[2],n:q[3],N:'#3d7a24',y:red?'#ff3030':'#ffe14a',p:'#e8838f',R:'#a3202c',w:'#f4ecd0'}));
    const cv=H[key],x=cv.getContext('2d'),rows=C.GB[k].replace(/^\n/,'').split('\n');
    /* the tunic's dark trim: n cells on the edge of the tunic take the dark tunic colour */for(let j=0;j<rows.length;j++)for(let i=0;i<rows[j].length;i++)if(rows[j][i]==='n'&&(rows[j][i-1]==='k'||rows[j][i+1]==='k'||(rows[j+1]||'')[i]==='k')){x.fillStyle=q[4];x.fillRect(i,j,1,1);}}return H[key];},
  gbD(c,b,x,y,P,red,t){const C=FXS.B_miser,k=b.fr||'S',im=C.gbI(k,b.v,red),w=im.width*P,h=im.height*P;c.save();c.imageSmoothingEnabled=false;if(b.a!=null)c.globalAlpha*=b.a;c.translate(fq(x,P),fq(y,P));if(b.fl)c.scale(-1,1);c.drawImage(im,-fq(w/2,P),-h,w,h);
   /* a dagger in one hand */if(b.dg&&k!=='C'&&k!=='K'){const hx=k==='J'?-6:-5,hy=k==='J'?-5:-4;c.fillStyle='#2a1a3a';c.fillRect((hx-1)*P-fq(w/2,P)+6*P,(hy-6)*P,3*P,7*P);c.fillStyle='#c9c3d4';c.fillRect((hx)*P-fq(w/2,P)+6*P,(hy-5)*P,P,4*P);c.fillStyle='#ffffff';c.fillRect((hx)*P-fq(w/2,P)+6*P,(hy-5)*P,P,P);c.fillStyle='#6e4420';c.fillRect((hx)*P-fq(w/2,P)+6*P,(hy-1)*P,P,P);}
   c.restore();},
  pal(p2,t){return{G:'#6abf3a',L:'#9be05a',D:'#3d7a24',d:'#24501a',X:'#4f8f2a',P:'#e8838f',W:'#f4ecd0',w:'#ffffff',y:'#ffd43b',Y:'#e09600',Z:'#fff3a0',E:p2?'#ff3030':'#ffe14a',e:p2?'#a3202c':'#e09600',I:'#1d1020',N:'#6e4420',n:'#9a6232',B:'#4a2c14',S:'#b8864a',s:'#7a5226',T:'#dcb070',R:'#a3202c',r:'#5a0e18',J:'#bfefff',j:'#7fc8e0',c:'#35c2b4',C:'#b8fff4',i:'#5f5a6b',h:'#8f8a99',H:'#c9c3d4'};},
  /* where the chief is this frame, in cells from the jar centre on the rim (j up) */
  pose(s,g,t){const Q=fxBP(g),x0=fq(g.L+(g.R-g.L)*.5,Q),rim=fq(fxRim(g),Q),l=s.l,dead=s.dnt!=null,dn=dead?s.dnt:0,p2=s.p2t!=null&&!dead,ea=v=>v<=0?0:v>=1?1:v*v*(3-2*v),
    rs=s.rs||0,sk=dead&&dn>1.1?Math.min(1,(dn-1.1)/1.5):0,dy=Math.round(Math.pow(1-rs,2)*52+sk*sk*58),roar=p2&&s.p2t<1.3,ck=!dead&&s.ck>0,bt=!dead&&s.bt!=null&&s.bt>=0?s.bt:-1,
    bob=RMO||dead?0:ck?fst(t,8)%2:fst(t,1.3)%2,so=bob+(roar?1:0),shk=((roar&&s.p2t>.15&&s.p2t<.9)||(dead&&dn<.4))&&!RMO?(fst(t,12)%2?1:-1):0,hc=26,
    tw=l.hx!=null?l.hx:g.W/2,look=dead?0:Math.max(-1,Math.min(1,Math.round((tw-x0)/Q/12)));
   let LH=[-17,4+(RMO?0:fst(t,2)%2)];const Hc=[-16,11],Hm=[-4,hc-7];
   if(s.cw>0)LH=[LH[0]+(Hc[0]-LH[0])*ea(1-s.cw/.3),LH[1]+(Hc[1]-LH[1])*ea(1-s.cw/.3)];
   if(bt>=0){LH=bt<.3?[Hc[0]+(Hm[0]-Hc[0])*ea(bt/.3),Hc[1]+(Hm[1]-Hc[1])*ea(bt/.3)]:bt<.7?Hm:[Hm[0]+(LH[0]-Hm[0])*ea((bt-.7)/.4),Hm[1]+(LH[1]-Hm[1])*ea((bt-.7)/.4)];}
   if(roar)LH=[-19,14];if(dead){const a=ea(dn/.3);LH=[LH[0]+(-20-LH[0])*a,LH[1]+(22-LH[1])*a];}
   const RH=dead?[20,22]:[10,5+(roar&&s.p2t>.4&&s.p2t<.6?2:0)];
   const mo=dead&&dn<1.6?'shock':roar?'roar':bt>=.25&&bt<.7?'bite':ck?'cackle':'grin';
   return{Q,x0,rim,dead,dn,p2,dy,so,shk,hc,look,LH,RH,mo,sk,hot:p2||(dead&&dn<.3&&s.p2t!=null),coin:bt>=0&&bt<.55||(s.cw>0)};},
  /* the goblin army on the horizon: two rows of silhouettes with yellow eyes, spears and torches, cached in two frames */
  horde(c,g,s,t){const P=fxBP(g),W=g.W,w=Math.ceil(1.7*W/P),key=w+','+P;if(s.hk!==key){s.hk=key;s.hcv=[0,1].map(f=>{const cv=document.createElement('canvas');cv.width=w;cv.height=24;const x=cv.getContext('2d'),R=(a,b,ww,hh,col)=>{x.fillStyle=col;x.fillRect(a,b,ww,hh);};
     for(const[row,step,sz,col,ey]of[[0,7,6,'#4a2c52','#d8a828'],[1,9,8,'#24142c','#ffe14a']]){for(let i=2+row*3;i<w-6;i+=step+Math.floor(fhs(i,row+3)*3)){const b=f&&((i/step|0)%2)?1:0,h=sz+Math.floor(fhs(i,7)*2),y0=24-h-(row?0:5)-b,e=sz>5?2:1;
       R(i,y0+2,sz,h-2,col);R(i+1,y0+1,sz-2,1,col);R(i-e,y0+1,e,1,col);R(i+sz,y0+1,e,1,col);R(i-e-1,y0,1,1,col);R(i+sz+e,y0,1,1,col);
       if(!(f&&fhs(i,9)>.75)){R(i+1,y0+2+(row?1:0),1,1,ey);R(i+sz-2,y0+2+(row?1:0),1,1,ey);}
       const it=fhs(i,11);if(it>.72){R(i+sz,y0-6,1,h+4,'#5a3a24');R(i+sz,y0-8,1,2,'#c9c3d4');}else if(it<.12&&row){R(i-1,y0-3,1,h+1,'#5a3a24');}}}return cv;});}
   const hz=fq(fxRim(g)+6,fxBP(g)),f=RMO?0:fst(t,3)%2,x0=-.35*W;c.save();c.imageSmoothingEnabled=false;c.drawImage(s.hcv[f],x0,hz-24*P,w*P,24*P);
   /* torch flames, live */for(let i=2+3;i<w-6;i+=8+Math.floor(fhs(i,4)*3)){if(fhs(i,11)>=.12)continue;const fx2=x0+(i-1)*P,fy=hz-24*P+(24-7-Math.floor(fhs(i,7)*2)-3)*P,fl=fst(t+fhs(i,2),8)%3;fxR(c,fx2-P,fy-P,P,'k',3,3);fxR(c,fx2,fy-(fl===1?2:1)*P,P,'o',1,2+(fl===1?1:0));fxR(c,fx2,fy,P,'y');}
   c.restore();},
  /* the chief and his sacks, behind the jar (fx.arena calls bg before the jar is drawn): only what is above the rim shows */
  bg(c,g,s,t){if(!(s.p>0))return;const F=FXS.B_miser,u=fxArU(s);if(u>0){c.save();c.globalAlpha=Math.ceil(u*3)/3;F.horde(c,g,s,t);c.restore();}
   if(!(s.rs>.02))return;const tq=Math.floor(t*12)/12;if(s.bq===tq&&s.bo){c.save();c.globalAlpha=s.p;fxBlobI(c,s.bP[0],s.bP[1],s.bP[2],s.bo,s.cvb);c.restore();return;}s.bq=tq; /* v1.144.11: built at 12 fps and kept as one image between */const P0=F.pose(s,g,t),{Q,x0,rim,dy,so,shk,hc,look,dead,dn,mo,p2}=P0,pl=F.pal(P0.hot,t),m=new Map(),
    setT=(i,j,r)=>m.set(Math.round(i)+','+(-Math.round(j-dy)),r),set=(i,j,r)=>m.set(Math.round(i)+','+(-Math.round(j+so-dy)),r),hx=shk;
   /* the body: a fat belly, an open leather vest, a belt with a gold buckle */
   for(let j=-3;j<=18;j++){const w=Math.round(Math.max(j>=12?12.5:0,15.2*Math.sqrt(Math.max(0,1-((j-6)/12.5)**2)))),op=4+(17-j)*.28;for(let i=-w;i<=w;i++){const a=Math.abs(i);let r;
     if(j>=0&&j<=1)r=a<=2?(a===0&&j===0?'Y':'y'):a===3?'Y':'B';
     else if(a>op+1)r=i===-w||i===-w+1?'n':i>=w-1?'B':(i*3+j*7+99)%11===0?'B':'N';else if(a>op)r=j%2?'n':'B';
     else r=(i+3)*(i+3)+(j-10)*(j-10)<14?'L':i>op-2.2||(j<4&&i>0)?'D':(i===0&&j===4)?'d':'G';set(i,j,r);}}
   /* the arms' shoulders (the arms themselves are drawn over the jar) */for(const sd of[-1,1])for(let j=13;j<=17;j++)for(let i=11;i<=14;i++)set(sd*i,j,j===17||i===14?'D':'G');
   /* the head: a wide jowly goblin head, long ears, a crude crown */
   for(let dj=-10;dj<=9;dj++){const rx=dj<0?11.5-Math.max(0,-dj-6)*.9:10.5*Math.sqrt(Math.max(0,1-(dj/9.6)**2)),rw=dj<0?rx*Math.sqrt(Math.max(0,1-(dj/10.6)**2))*1.04:rx;for(let i=-12;i<=12;i++){if(Math.abs(i)>rw+.45)continue;
     let r=i>=rw-1.3?'D':i<=-rw+1.4&&dj>-4?'L':'G';if((i+4)*(i+4)+(dj-5)*(dj-5)<=6)r='L';if(dj<-6&&i>-4)r='D';if((i===-7&&dj===-2)||(i===8&&dj===4))r='X';set(i+hx,hc+dj,r);}}
   for(const sd of[-1,1]){const tip=[sd*25,hc+7],b0=[sd*9,hc+4],b1=[sd*9,hc-2];for(let k=0;k<=16;k++){const v=k/16,cx=b0[0]+(tip[0]-b0[0])*v,top=b0[1]+(tip[1]-b0[1])*v,bot=b1[1]+(tip[1]-1-b1[1])*v+Math.sin(v*Math.PI)*1.2;for(let j=Math.round(bot);j<=Math.round(top);j++){const e=j===Math.round(top)||j===Math.round(bot);set(cx+hx,j,e?'D':(j<top-1&&j>bot+1&&v<.8)?'P':'G');}}
    if(sd<0){for(const[i,j]of[[-14,hc-2],[-14,hc-3],[-13,hc-4],[-12,hc-3],[-12,hc-2]])set(i+hx,j,'y');set(-13,hc-3,'Y');}}
   const E=(i,j,r)=>set(i+hx,hc+j,r);
   /* the face: heavy brows angled down, slit-pupil eyes, a big hooked nose, a wide grin of jagged teeth and one gold tooth */
   for(const sd of[-1,1]){const ex=sd*4;if(mo==='shock'){for(let a=2;a<=6;a++)for(let j=-1;j<=2;j++)E(sd*a,j,'W');E(ex,0,'I');E(ex,1,'I');for(let a=1;a<=6;a++)E(sd*a,5,'d');}
    else if(mo==='cackle'){for(let a=2;a<=6;a++)E(sd*a,a===2||a===6?0:1,'d');for(let a=1;a<=7;a++)E(sd*a,3+(a>4?1:0),'d');}
    else{for(let a=2;a<=6;a++){E(sd*a,0,'E');E(sd*a,1,a===2||a===6?'D':'E');}const pc=ex+look;E(pc,0,'I');E(pc,1,'I');if(P0.p2){E(pc,2,'e');}E(sd*6,0,'e');
     for(let a=1;a<=7;a++)E(sd*a,2+Math.round((a-1)*.4)+(mo==='roar'?0:0),'d');for(let a=2;a<=6;a++)E(sd*a,3+Math.round((a-1)*.4),'D');}}
   for(const[i,j,r]of[[0,1,'D'],[0,0,'G'],[1,0,'D'],[-1,-1,'G'],[0,-1,'G'],[1,-1,'D'],[-2,-2,'G'],[-1,-2,'L'],[0,-2,'G'],[1,-2,'G'],[2,-2,'D'],[-2,-3,'D'],[-1,-3,'d'],[0,-3,'G'],[1,-3,'d'],[2,-3,'D'],[-1,-4,'D'],[0,-4,'D'],[1,-4,'D']])E(i,j,r);
   if(mo==='shock'){for(let i=-2;i<=2;i++)for(let j=-9;j<=-6;j++)E(i,j,Math.abs(i)===2||j===-6||j===-9?'r':'R');E(0,-8,'r');}
   else if(mo==='roar'||mo==='cackle'){const h=mo==='roar'?5:3,hw=mo==='roar'?8:7;for(let i=-hw;i<=hw;i++){const top=-5-(Math.abs(i)>hw-2?0:0),bot=-5-Math.round(h*Math.sqrt(Math.max(0,1-(i/(hw+.5))**2)));for(let j=bot;j<=top;j++)E(i,j,j===top?((i+40)%2?'W':'d'):j===bot?((i+41)%2&&Math.abs(i)<hw-1?'W':'d'):j<bot+2?'r':'R');}E(2,-5,'y');if(mo==='roar')for(const i of[-5,5]){E(i,-6,'W');E(i,-7,'W');}}
   else if(mo==='bite'){for(let i=-3;i<=3;i++)for(let j=-8;j<=-5;j++)E(i,j,Math.abs(i)===3||j===-8?'r':j===-5?'W':'R');E(2,-5,'y');}
   else{for(let i=-8;i<=8;i++){const a=Math.abs(i),y=-6+(a>=6?(a-5):0);E(i,y+1,'d');if(a<7){E(i,y,a%2===0?'W':(a===1&&i>0?'y':'W'));E(i,y-1,a%3===0?'d':'W');}E(i,y-2,'d');}E(2,-6,'y');E(2,-7,'Y');E(-8,-4,'d');E(8,-4,'d');}
   /* the crown: a dented band, uneven spikes, a cracked red gem */
   for(let i=-7;i<=7;i++){E(i,9,'Y');E(i,10,(i+40)%3===0?'Y':'y');E(i,11,i<0?'Z':'y');}E(0,10,'R');E(0,11,'R');
   for(const[p,h]of[[-6,4],[-3,6],[1,5],[5,3]]){for(let k=1;k<=h;k++){const w=k<h-1?1:0;for(let q=-w;q<=w;q++)E(p+q+(p===5&&k>2?1:0),11+k,q<0?'Z':q>0?'Y':'y');}}
   /* the loot: lumpy sacks tied at the neck, gold heaped between them */
   const sack=(cx,cj,rx,ry)=>{for(let j=-Math.ceil(ry);j<=Math.ceil(ry)+2;j++)for(let i=-Math.ceil(rx);i<=Math.ceil(rx);i++){const d=(i/rx)**2+((j-.5)/ry)**2;if(j>ry-1){if(Math.abs(i)<=(j>ry+1?1:0.6)+(j===Math.ceil(ry)+2?1:0))setT(cx+i,cj+j,j===Math.ceil(ry)?'B':'T');continue;}if(d>1)continue;setT(cx+i,cj+j,d>.72&&i>0?'s':(i-1+j*2+40)%7===0?'s':i<-rx*.4&&j>0?'T':'S');}};
   for(const sd of[-1,1]){sack(sd*20,2,6,5.5);sack(sd*28,0,5,4.5);for(let j=-2;j<=3;j++)for(let i=11;i<=16;i++){const d=((i-13.5)/3)**2+((j+1)/4.5)**2;if(d<=1)setT(sd*i,j,(i+j*2+20)%3===0?'Y':(i+j)%4===0?'Z':'y');}}
   const o=new Map();for(const[k,v]of m){if(+k.split(',')[1]>2)continue;o.set(k,pl[v]||v);}
   c.save();c.globalAlpha=s.p;fxBlobI(c,x0,rim,Q,s.bo=fxFade(o,Math.min(1,s.age/.9)*(P0.sk>0?Math.max(0,1-P0.sk*1.15):1)),s.cvb=s.cvb||{keep:1});s.bP=[x0,rim,Q];c.restore();},
  /* the jar becomes the goblins' cave: rough stone, scratched tallies and a goblin face, a heap of coins and bones on the floor */
  back(c,g,s,t){const u=fxArU(s);if(u<=0)return;const P=g.P,w=Math.ceil((g.R-g.L)/P),h=Math.ceil((g.bot-g.top)/P),key=w+','+h;
   if(s.lk!==key){s.lk=key;const cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d'),R=(a,b,ww,hh,col)=>{x.fillStyle=col;x.fillRect(a,b,ww,hh);};R(0,0,w,h,'#6a5a48');
    for(let j=0;j<h;j+=5)for(let i=(j/5%2)*4;i<w;i+=9){const ww=6+Math.floor(fhs(i,j)*3),hh=4;R(i,j,ww,hh,fhs(i+1,j)>.5?'#7a6a56':'#5e4f3e');R(i,j+hh,ww,1,'#46392c');}
    for(let k=0;k<4;k++){const tx=6+k*3;for(let q=0;q<5;q++)R(tx+(q===4?-2:0)+(q===4?q:0),8+(q===4?2:0),q===4?5:1,q===4?1:5,'#2a2018');}
    const fx2=Math.floor(w*.7),fy=Math.floor(h*.22);for(const[a,b]of[[0,0],[6,0],[1,1],[5,1],[-1,-2],[7,-2],[0,4],[1,5],[2,5],[3,5],[4,5],[5,5],[6,4],[2,1],[4,1]])R(fx2+a,fy+b,1,1,'#2a2018');
    for(let i=0;i<w;i++){const hh=Math.max(0,Math.round(5-Math.abs(i-w*.5)/(w*.12))+(fhs(i,3)>.6?1:0));for(let j=0;j<hh;j++)R(i,h-1-j,1,1,(i+j)%3===0?'#e09600':(i*7+j)%5===0?'#fff3a0':'#ffd43b');}
    for(const bx of[Math.floor(w*.15),Math.floor(w*.84)]){R(bx,h-3,6,1,'#efe6d0');R(bx-1,h-4,2,3,'#efe6d0');R(bx+5,h-4,2,3,'#efe6d0');}
    s.tcv=cv;}
   c.save();c.globalAlpha=Math.ceil(u*3)/3*.32;c.imageSmoothingEnabled=false;c.drawImage(s.tcv,g.L,g.top,w*P,h*P);c.restore();},
  /* the spark jar and the chief's arms over the rim, then the goblins */
  front(c,g,s,t){const F=FXS.B_miser,P=g.P,rim0=fxRim(g),red=s.p2t!=null&&s.dnt==null;
   if(s.rs>.5&&s.fq===Math.floor(t*12)/12&&s.fo){c.save();c.globalAlpha=s.p;fxBlobI(c,s.fP[0],s.fP[1],s.fP[2],s.fo,s.cvf);c.restore();}else if(s.rs>.5){s.fq=Math.floor(t*12)/12;const P0=F.pose(s,g,t),{Q,x0,rim,dy,so,LH,RH,dead,dn,sk}=P0,pl=F.pal(P0.hot,t),m=new Map(),set=(i,j,r)=>m.set(Math.round(i)+','+(-Math.round(j+so-dy)),r),
     disc=(cx,cj,r,f)=>{const ri=Math.ceil(r);for(let jj=-ri;jj<=ri;jj++)for(let ii=-ri;ii<=ri;ii++)if(ii*ii+jj*jj<=r*r+.3)set(cx+ii,cj+jj,typeof f==='function'?f(ii,jj):f);},
     seg=(a,b2,r,f)=>{const n=Math.max(2,Math.round(Math.hypot(b2[0]-a[0],b2[1]-a[1])*1.5));for(let k=0;k<=n;k++)disc(a[0]+(b2[0]-a[0])*k/n,a[1]+(b2[1]-a[1])*k/n,r,f);},
     ik=(S,Hh,L1)=>{let dx=Hh[0]-S[0],dz=Hh[1]-S[1],d=Math.hypot(dx,dz)||1;if(d>2*L1-.3){const k=(2*L1-.3)/d;dx*=k;dz*=k;d=2*L1-.3;}const a=d/2,h=Math.sqrt(Math.max(0,L1*L1-a*a)),nx=-dz/d,ny=dx/d,E1=[S[0]+dx/2+nx*h,S[1]+dz/2+ny*h],E2=[S[0]+dx/2-nx*h,S[1]+dz/2-ny*h];return[(Math.abs(E1[0])>Math.abs(E2[0]))!==!!ik.inw?E1:E2,[S[0]+dx,S[1]+dz]];},
     skin=(ii,jj)=>jj>.7?'L':jj<-.7?'D':'G',arm=(S,Hh)=>{const[E,H2]=ik(S,Hh,9.5),Wr=[H2[0]-(H2[0]-E[0])*.3,H2[1]-(H2[1]-E[1])*.3],Wb=[H2[0]-(H2[0]-E[0])*.5,H2[1]-(H2[1]-E[1])*.5];seg(S,E,2.6,'d');seg(E,H2,2.1,'d');seg(S,E,1.8,skin);seg(E,Wr,1.4,skin);disc(E[0],E[1],1.6,skin);seg(Wb,Wr,1.5,(ii,jj)=>jj>.5?'n':(ii+jj+9)%3===0?'B':'N');return[H2,E];},
     claw=(H2,up)=>{disc(H2[0],H2[1],1.6,skin);for(const f of[-1.5,0,1.5]){set(H2[0]+f,H2[1]+(up?2:-2),'G');set(H2[0]+f,H2[1]+(up?3:-3),'W');}set(H2[0]+(up?2.3:-2.3),H2[1]+(up?.5:-.5),'G');};
    /* the spark jar: glass, a glowing heap of your sparks rising with what he has stolen, a cork (an iron lid and a padlock in phase 2) */
    if(!dead||dn<.12){const jc=17,j0=-1,j1=12,lv=Math.min(10,3+Math.floor((s.n||0)/2)),gl=s.jg>0,lid=s.lid||0;for(let j=j0;j<=j1+1;j++){const hw=j>=j1?3:j===j1-1?4:j===j0?4:6;for(let i=-hw;i<=hw;i++){const a=Math.abs(i),fill=j-j0<lv&&j<j1-1;let r=a===hw||j===j0?'j':fill?((i*3+j*5+fst(t,8)+40)%7===0?'w':(i+j+fst(t,6))%4===0?'C':'c'):i===-hw+1&&j>j0+1?'w':i===-hw+2&&j>j0+2&&j<j1-1?'C':'J';if(gl&&!fill&&a<hw)r='C';set(jc+i,j,r);}}
     if(lid<1){for(let i=-2;i<=2;i++){set(jc+i,j1+2,i<0?'n':'N');set(jc+i,j1+3,'N');}}
     if(lid>0){const ly=Math.round((1-lid)*8);for(let i=-4;i<=4;i++){set(jc+i,j1+2+ly,i<-2?'H':'h');set(jc+i,j1+3+ly,Math.abs(i)===4?'i':'h');}set(jc,j1+4+ly,'i');set(jc-1,j1+4+ly,'i');set(jc+1,j1+4+ly,'i');
      if(lid>=1){for(const[i,j,r]of[[-1,j1,'i'],[1,j1,'i'],[-1,j1-1,'i'],[1,j1-1,'i'],[-2,j1-2,'y'],[-1,j1-2,'y'],[0,j1-2,'Y'],[1,j1-2,'y'],[2,j1-2,'Y'],[-2,j1-3,'y'],[-1,j1-3,'y'],[0,j1-3,'I'],[1,j1-3,'y'],[2,j1-3,'Y'],[-2,j1-4,'Y'],[-1,j1-4,'Y'],[0,j1-4,'Y'],[1,j1-4,'Y'],[2,j1-4,'Y']])set(jc+i,j,r);}}}
    ik.inw=!dead;const[RH2]=arm([12,15],RH);ik.inw=0;claw(RH2,0);
    const[LH2]=arm([-12,15],LH);claw(LH2,1);if(P0.coin)disc(LH2[0],LH2[1]+3.4,1.6,(ii,jj)=>ii<0&&jj>0?'Z':ii>0||jj<0?'Y':'y');
    const o=new Map();for(const[k,v]of m){if((dead||s.rs<1)&&+k.split(',')[1]>2)continue;o.set(k,pl[v]||v);}
    c.save();c.globalAlpha=s.p;fxBlobI(c,x0,rim,Q,s.fo=fxFade(o,Math.min(1,s.age/.9)*(sk>0?Math.max(0,1-sk*1.4):1)),s.cvf=s.cvf||{keep:1});s.fP=[x0,rim,Q];c.restore();
    s.jm=[x0+17*Q,rim-(14+so-dy)*Q];s.lh=[x0+LH2[0]*Q,rim-(LH2[1]+so-dy)*Q];}
   /* the goblins, back to front by x */
   if(s.gb){const GP=fxBP(g);c.save();c.globalAlpha=s.p;for(const b of s.gb.filter(b=>!b.rn).concat(s.gb.filter(b=>b.rn))){if(b.st==='gone')continue;F.gbD(c,b,b.x,rim0-(b.j||0)-(b.up||0)*GP,GP,red||b.red,t);
     if(b.it&&b.it!=='wait'){const P=GP,ix=b.x,iy=rim0-(b.j||0)-(b.fr==='C'?6:16)*P;F.tok(c,ix,iy,P,b.it==='coin'?'coin':'spark',t);}}c.restore();}},
  /* a spark or a coin in flight */
  fly(A,x,y,tx,ty,T,k,end,dl){const G=900;A.add({k:'fn',x,y,vx:(tx-x)/T,vy:(ty-y-.5*G*T*T)/T,g:G,T,fa:1,dl:dl||0,d:(c,q,g)=>FXS.B_miser.tok(c,q.x,q.y,fxBP(g),k,q.t,q.vx,q.vy),end});},
  tok(c,x,y,P,k,t,vx,vy){x=fq(x,P);y=fq(y,P);if(k==='coin'){fxR(c,x-2*P,y-2*P,P,'k',5,5);fxR(c,x-P,y-P,P,'y',3,3);fxR(c,x+P,y,P,'Y',1,2);fxR(c,x,y+P,P,'Y',2,1);fxR(c,x-P,y-P,P,'w');return;}
   if(vx!=null){c.save();c.globalAlpha*=.45;fxR(c,fq(x-vx*.03,P),fq(y-vy*.03,P),P,'t');c.globalAlpha*=.6;fxR(c,fq(x-vx*.06,P),fq(y-vy*.06,P),P,'t');c.restore();}const f=fst(t||0,12)%2;fxR(c,x-2*P,y-P,P,'k',5,3);fxR(c,x-P,y-2*P,P,'k',3,5);fxR(c,x-P,y,P,'t',3,1);fxR(c,x,y-P,P,'t',1,3);fxR(c,x,y,P,f?'w':'b');},
  /* the runners: goblins that dart round the outside of the jar, along the rim, down the wall, across the floor and up the other side, in dashes and pauses */
  rnN(k,u){return{rn:1,u,v:(k+1)%4,dr:k%2?-1:1,sp:0,dt:Math.random()*.6,st:'lap',fr:'S',fl:false,j:0,t:0,a:0,dg:k===2};},
  lap(b,g,dt,p2){const GP=fxBP(g),rim=fxRim(g),W=g.R-g.L,H2=Math.max(10,g.bot-rim),Pm=2*W+2*H2;b.a=Math.min(1,(b.a||0)+dt*2);b.dt-=dt;
   if(b.dt<=0){if(b.sp>0){b.sp=0;b.dt=.2+Math.random()*(p2?.25:.55);if(Math.random()<.3)b.dr=-b.dr;}else{b.sp=(p2?330:250)+Math.random()*120;b.dt=.35+Math.random()*.7;}}
   if(RMO)b.sp=0;let d=((b.u*Pm+b.dr*b.sp*g.K*dt)%Pm+Pm)%Pm;b.u=d/Pm;const run=b.sp>0;b.t+=dt;
   if(d<W){b.x=g.L+d;b.y=rim;b.fr=run?(fst(b.t,12)%2?'W':'S'):'S';b.fl=run?b.dr>0:b.fl;}
   else if(d<W+H2){b.x=g.R+2*GP;b.y=rim+(d-W);b.fr='K';b.fl=run?fst(b.t,10)%2===1:b.fl;}
   else if(d<2*W+H2){b.x=g.R-(d-W-H2);b.y=g.bot;b.fr=run?(fst(b.t,12)%2?'W':'S'):'S';b.fl=run?b.dr<0:b.fl;}
   else{b.x=g.L-2*GP;b.y=g.bot-(d-2*W-H2);b.fr='K';b.fl=run?fst(b.t,10)%2===1:b.fl;}
   b.j=rim-b.y;},
  tick(s,g,dt,A){bossT(s,dt);const F=FXS.B_miser,l=s.l,dead=s.dnt!=null,P=g.P,rim=fxRim(g),p2=s.p2t!=null&&!dead,W=g.R-g.L;
   if(s.a0==null||s.age<s.a0){s.rs=0;s.n=0;s.jg=0;s.lid=0;s.ck=0;s.cw=0;s.bt=-1;s.pk=null;s.ff={};s.hf=0;s.fl=0;
    s.gb=[.05,.14,.23,.8,.885,.97].map((h,k)=>({h,x:g.L+W*h+(k<3?-1:1)*W*.6,side:k<3?-1:1,st:'run',v:k%4,dg:k===1||k===4,fr:'S',fl:k>=3?false:true,j:0,t:Math.random()*3,a:1}));for(let k=0;k<3;k++)s.gb.push(F.rnN(k,k/3));}s.a0=s.age;
   s.rs=fxA(s.rs,1,dt/1.3);if(s.jg>0)s.jg-=dt;if(s.ck>0){s.ck-=dt;s.hf-=dt;if(s.hf<=0&&!RMO){s.hf=.3;const P0=F.pose(s,g,A.t),hp=[P0.x0+(Math.random()<.5?-8:8)*P0.Q,P0.rim-(P0.hc+4+P0.so-P0.dy)*P0.Q];A.add({k:'fn',x:hp[0],y:hp[1],vx:(Math.random()-.5)*40,vy:-50,T:.9,fa:.4,ly:1,d:(c,q)=>{T(c,'HEH',q.x+1,q.y+1,16,'#2a1a3a','center',FD);T(c,'HEH',q.x,q.y,16,'#7cd65a','center',FD);}});}}
   if(s.cw>0)s.cw-=dt;if(s.bt>=0){s.bt+=dt;if(s.bt>=.45&&!s.bit){s.bit=1;if(s.lh)A.burst(s.lh[0],s.lh[1],['y','Y','w'],8,{v:110,T:.4});}if(s.bt>1.1){s.bt=-1;s.ck=1.3;}}
   if(p2)s.lid=fxA(s.lid,s.p2t>.5?1:0,dt*4);
   const sx=fxSE(g),sl=g.sw?g.sw(0,0)[0]:0;
   /* phase 2: four more goblins pour in from the screen edges, the lid slams */
   if(p2&&!s.ff.p2){s.ff.p2=1;for(const[h,sd,v]of[[.1,-1,1],[.19,-1,3],[.84,1,0],[.93,1,2]])s.gb.push({h,x:sd<0?sl-30:sx+30,side:sd,st:'run',v,fr:'S',fl:sd<0,j:0,t:Math.random(),a:1,dg:v===3,up:7,ex:1});s.gb.sort((a,b)=>(b.up||0)-(a.up||0));s.gb.push(F.rnN(3,.15),F.rnN(4,.65));}
   if(p2&&s.lid>=1&&!s.ff.sl){s.ff.sl=1;if(!RMO){A.jsA=3*g.K;A.jsT=.35;}if(s.jm)A.burst(s.jm[0],s.jm[1],['h','i','w'],12,{v:150,T:.5});}
   /* beaten: the jar smashes and your sparks fly home, gold bursts from the sacks */
   if(dead&&!s.ff.br){s.ff.br=1;const jm=s.jm||[g.L+W*.62,rim-60],z=fxTgT('z',g)||[g.W*.62,g.H+40];A.burst(jm[0],jm[1],['#bfefff','#7fc8e0','#ffffff','#35c2b4'],20,{v:220,T:.7});if(!RMO){A.jsA=2*g.K;A.jsT=.3;}for(let k=0;k<Math.min(12,3+s.n);k++)F.fly(A,jm[0],jm[1],z[0]+(Math.random()-.5)*80,z[1],.7+Math.random()*.3,'spark',null,k*.05);
    const P0=F.pose(s,g,A.t);for(const sd of[-1,1]){const sp=[P0.x0+sd*20*P0.Q,P0.rim-6*P0.Q];A.burst(sp[0],sp[1],['y','Y','w'],10,{v:160,vy:-120,T:.7});}}
   /* the goblins */
   for(const b of s.gb){b.t+=dt;if(b.rn&&!dead){F.lap(b,g,dt,p2);continue;}const home=g.L+W*b.h;
    if(dead){if(b.st!=='flee'&&b.st!=='gone'){b.st='flee';b.t=-Math.random()*.4;b.vx=(b.x<g.L+W/2?-1:1)*(200+Math.random()*90);b.jmp=b.rn?b.j>4:Math.random()<.4;b.a=1;b.vy=b.jmp?-260:0;}
     if(b.st==='flee'&&b.t>0){b.x+=b.vx*dt;b.fl=b.vx>0;b.fr=fst(b.t,12)%2?'W':'J';if(b.jmp){b.vy+=900*dt;b.j-=b.vy*dt;if(b.j<-140)b.st='gone';}if(b.x<sl-40||b.x>sx+40)b.st='gone';}continue;}
    if(b.st==='run'){const d=(b.tx!=null?b.tx:home)-b.x;b.fl=d>0;if(Math.abs(d)<2){b.x=b.tx!=null?b.tx:home;b.st=b.nx||'idle';b.nx=null;b.tx=null;b.t=0;b.fr='S';}else{b.x+=Math.sign(d)*Math.min(Math.abs(d),dt*(p2?210:160));b.fr=fst(b.t,10)%2?'W':'S';b.j=(fst(b.t,10)%2)*P;}}
    else if(b.st==='idle'){b.j=0;b.fr='S';b.fl=(l.hx!=null?l.hx:g.W/2)>b.x;const per=p2?.7:3.2+fhs(b.h*100,1)*2;if(((b.t+fhs(b.h*50,2)*per)%per)<.36&&!RMO){const v=((b.t+fhs(b.h*50,2)*per)%per)/.36;b.j=Math.round(Math.sin(v*Math.PI)*(p2?16:10)*g.K);b.fr='J';}}
    else if(b.st==='catch'){const v=Math.min(1,b.t/.3);b.j=Math.round(Math.sin(v*Math.PI)*16*g.K);b.fr='J';if(b.t>=.18&&b.it==='spark'){b.it=null;F.fly(A,b.x,rim-b.j-14*fxBP(g),s.jm?s.jm[0]:g.L+W*.62,s.jm?s.jm[1]:rim-60,.4,'spark',()=>{s.n++;s.jg=.25;});}if(b.t>=.3){b.st='idle';b.t=0;}}
    else if(b.st==='leap'){const v=Math.min(1,b.t/.35);b.x=b.lx+(-30*g.K)*v;b.j=Math.round(-Math.pow(v,2)*90*g.K+Math.sin(v*Math.PI)*14*g.K);b.fr='J';b.a=1-Math.max(0,(v-.6)/.4);if(v>=1){b.st='away';b.t=0;b.a=0;}}
    else if(b.st==='away'){if(b.t>=.4){b.st='back';b.t=0;b.it='coin';b.a=1;}}
    else if(b.st==='back'){const v=Math.min(1,b.t/.35);b.x=b.lx-30*g.K*(1-v);b.j=Math.round(-Math.pow(1-v,2)*90*g.K+Math.sin(v*Math.PI)*14*g.K);b.fr='C';b.fl=true;b.a=Math.min(1,v/.3);if(v>=1){b.st='toss';b.t=0;b.j=0;}}
    else if(b.st==='toss'){b.fr=b.t<.15?'C':'J';b.j=Math.round(Math.sin(Math.min(1,b.t/.3)*Math.PI)*10*g.K);if(b.t>=.15&&b.it==='coin'){b.it=null;const tx=s.lh?s.lh[0]:g.L+W*.3,ty=s.lh?s.lh[1]:rim-40;s.cw=.45;F.fly(A,b.x,rim-b.j-8*fxBP(g),tx,ty-3*P,.45,'coin',()=>{s.bt=0;s.bit=0;});}if(b.t>=.35){b.st='run';b.t=0;b.tx=null;}}}
   /* a pickpocket run: the leftmost free goblin runs to the corner, leaps off and comes back with your coin */
   if(s.pk&&!dead){const b=s.pk;if(b.st==='idle'&&b.pq){b.pq=0;b.st='run';b.tx=g.L+2*P;b.nx='lp';}if(b.st==='lp'){b.st='leap';b.t=0;b.lx=b.x;}if(b.st==='idle'&&!b.pq)s.pk=null;}},
  ev(s,n,o,A,g){if(!s.l.p||s.dnt!=null||!s.gb)return;const F=FXS.B_miser,P=g.P,rim=fxRim(g);
   if(n==='charge'){const z=fxTgT('z',g)||[g.W*.62,g.H+40],free=s.gb.filter(b=>b.st==='idle'&&b.side>0&&!b.it);if(free.length&&!RMO){const b=free[Math.floor(Math.random()*free.length)];b.it='wait';F.fly(A,z[0],z[1],b.x,rim-19*fxBP(g),.45,'spark',()=>{b.st='catch';b.t=0;b.it='spark';});}
    else F.fly(A,z[0],z[1],s.jm?s.jm[0]:g.L+(g.R-g.L)*.62,s.jm?s.jm[1]:rim-60,.6,'spark',()=>{s.n++;s.jg=.25;});}
   if(n==='pick'){const b=s.gb.filter(b=>b.side<0&&b.st==='idle').sort((a,b)=>a.x-b.x)[0];if(b){b.pq=1;s.pk=b;}else{const tx=s.lh?s.lh[0]:g.L+(g.R-g.L)*.3,ty=s.lh?s.lh[1]:rim-40;F.fly(A,g.L,rim+60,tx,ty,.5,'coin',()=>{s.bt=0;s.bit=0;});}}},
  },
 /* The Quarry (v1.116, the user's pick of four: the mine cart line): a cliff of layered rock rises behind the jar with a timbered mine entrance high on its left, a lantern swinging over the dark shaft. Rails run out of the mine along a ledge and swoop down a wooden trestle to a platform behind the jar's right side, where a grumpy foreman (hard hat with a lamp, a bushy grey moustache, a plaid shirt and braces) stands by the brake lever with his arms crossed, tapping his boot. When a rock is next, a loaded ore cart rattles out of the mine and down the track, sparks off the rails, and slams into the buffer; he grabs the lever. When you drop, he yanks it, the cart tips and the rock is flung into your hand, then the empty cart is hauled back up. Phase 2: he roars, goes red in the face with steam from his ears, his lamp and the mine lantern turn red, the carts come heaped, TNT crates pile on the platform and each dump shakes the jar. Beaten: the lever snaps off in his hand, a runaway cart smashes through the buffer and tumbles off the platform, the mine entrance caves in with a cloud of dust, and he throws his hat down and stomps on it. The jar becomes a mine shaft with timber props and rails */
 B_stone:{
  /* where everything sits, in boss cells from the jar centre on the rim (j up); cached per jar size */
  geo(g){const Q=fxBP(g),hw=Math.round((g.R-g.L)/2/Q),x0=fq((g.L+g.R)/2,Q),rim=fq(fxRim(g),Q),k=[Q,hw,x0,rim].join('|');if(this._g&&this._g.k===k)return this._g;
   const pi=-Math.round(hw*.74),ei=Math.round(hw*.42),lj=29,ej=4,pts=[];
   for(let i=pi-4;i<=pi+9;i+=.5)pts.push([i,lj]);const a0=pi+9.5,a1=ei-2;for(let i=a0;i<=a1;i+=.5){const u=(i-a0)/(a1-a0);pts.push([i,ej+(lj-ej)*(1+Math.cos(Math.PI*u))/2]);}for(let i=a1+.5;i<=ei+1;i+=.5)pts.push([i,ej]);
   const L=[0];for(let n=1;n<pts.length;n++)L.push(L[n-1]+Math.hypot(pts[n][0]-pts[n-1][0],pts[n][1]-pts[n-1][1]));
   const cl=i=>{const v=i<pi+14?41+Math.round(3*fhs(Math.round(i/3),2))+(i<pi-6?Math.round((pi-6-i)*.2):0):Math.max(2,Math.round(37-(i-pi-14)*.95+2*fhs(Math.round(i/2),5)));return Math.min(46,v);}; /* the cliff's height at column i */
   return this._g={k,Q,hw,x0,rim,pi,ei,lj,ej,pts,L,len:L[L.length-1],lx:ei+6,fx:ei+15,pl:[ei-7,ei+22],cl,s0:L[pts.findIndex(p=>p[0]>=pi+1)]};},
  /* a point on the track at distance d: [i, j, angle] */
  at(o,d){const L=o.L,p=o.pts;d=Math.max(0,Math.min(o.len,d));let n=1;while(n<L.length-1&&L[n]<d)n++;const u=(d-L[n-1])/((L[n]-L[n-1])||1),a=p[n-1],b=p[n];return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,Math.atan2(b[1]-a[1],b[0]-a[0])];},
  /* the cliff, the mine entrance, the track and the trestle: cached, one cell to a pixel */
  scen(g,o){const k=o.k+'|'+g.W;if(this._s&&this._s.k===k)return this._s;const Q=o.Q,i0=Math.floor(-.42*g.W/Q-o.hw),i1=Math.ceil(.42*g.W/Q+o.hw),w=i1-i0+1,H=50,cv=document.createElement('canvas');cv.width=w;cv.height=H+4;const x=cv.getContext('2d'),R=(i,j,col)=>{x.fillStyle=col;x.fillRect(i-i0,H-j,1,1);};
   const ST=['#9a6440','#86553a','#a8744a','#74482f','#b88a5c','#8e5c3c'],T=new Set();for(const p of o.pts)T.add(Math.round(p[0])+','+Math.round(p[1]));
   for(let i=i0;i<=i1;i++){const h=o.cl(i);for(let j=-3;j<=h;j++){const b=Math.floor((j+2*Math.sin(i*.09)+3*fhs(Math.floor(i/7),1))/4),c0=ST[((b%6)+6)%6];let col=c0;
     if(j===h)col='#c99a68';else if(j===h-1)col='#a8744a';else if(fhs(i,j)>.93)col='#5a3624';else if((i+j*3)%17===0&&fhs(i,j+7)>.5)col='#c08a5a';
     const crev=Math.abs(Math.sin(i*.31+Math.floor(j/9)*1.7))<.06;if(crev&&j<h-2)col='#4a2c1c';if(i>o.pi+12&&j>o.cl(i+1)+0&&j===h)col='#c99a68';R(i,j,col);}
    if(fhs(i,9)>.86&&o.cl(i)>6){const h=o.cl(i);R(i,h+1,'#5f8a3a');if(fhs(i,10)>.5)R(i,h+2,'#7bb04a');}} /* strata, cracks, tufts of scrub on top */
   const pi=o.pi;for(let i=pi-12;i<=pi+14;i++)for(let j=o.lj-2;j<o.lj;j++)R(i,j,j===o.lj-1?'#c99a68':'#7a4a30'); /* the ledge the mine stands on */
   for(let j=o.lj;j<=o.lj+10;j++)for(let i=pi-5;i<=pi+5;i++){const r=Math.abs(i-pi)<=3+(j<o.lj+8?1:0)-(j>o.lj+8?1:0);R(i,j,r?(j>o.lj+7?'#241410':'#140a08'):'#5a3624');} /* the shaft, dark inside */
   for(const[a,b,c2]of[[pi-9,o.lj,4],[pi+8,o.lj,3],[pi-11,o.lj,2]]){for(let j=0;j<c2;j++)for(let i=-c2+j;i<=c2-j;i++)R(a+i,b+j,(i+j)%3?'#8f8a99':'#5f5a6b');} /* spoil heaps */
   for(let k2=0;k2<6;k2++){R(pi+11,o.lj+k2,'#6e4420');}R(pi+12,o.lj+5,'#c9c3d4');R(pi+13,o.lj+5,'#c9c3d4');R(pi+10,o.lj+5,'#c9c3d4');R(pi+12,o.lj+4,'#8f8a99'); /* an old pickaxe leaning on the rock */
   for(let n=0;n<o.pts.length;n+=1){const[a,b]=o.pts[n],ia=Math.round(a),jb=Math.round(b);if(a<pi-3)continue;
    if(jb>o.cl(ia)+1&&ia%4===0)for(let j=jb-2;j>=-3;j--){R(ia,j,'#6e4420');if((jb-j)%5===0){R(ia-1,j,'#4a2c14');R(ia+1,j,'#4a2c14');}} /* trestle legs where the track leaves the cliff */
    if(n%5===0){const d=o.pts[Math.min(n+1,o.pts.length-1)],e=o.pts[Math.max(n-1,0)],an=Math.atan2(d[1]-e[1],d[0]-e[0]);for(let q=-1;q<=0;q++)R(Math.round(a+Math.sin(an)*q*1),Math.round(b-1-Math.cos(an)*q),'#6e4420');}}
   for(const p of o.pts){const ia=Math.round(p[0]),jb=Math.round(p[1]);R(ia,jb-1,'#4a2c14');}for(const p of o.pts){const ia=Math.round(p[0]),jb=Math.round(p[1]);R(ia,jb,'#c9c3d4');} /* sleepers under the rail, the rail on top */
   for(let i=o.pl[0];i<=o.pl[1];i++){R(i,o.ej-1,(i%3)?'#a0703e':'#6e4420');R(i,o.ej-2,'#4a2c14');if(i%5===0)for(let j=o.ej-3;j>=-3;j--)R(i,j,'#6e4420');} /* the platform deck on stilts */
   return this._s={k,cv,i0,H};},
  /* the cart: rusty iron, riveted, two wheels, heaped with rock when loaded (m = map to fill, cx, cy = cell centre of its base, a = tilt) */
  cart(m,cx,cy,a,load,p2,wf){const loc=new Map(),S=(di,dj,col)=>loc.set(di+','+dj,col);
   for(let dj=2;dj<=7;dj++){const hw=5+(dj>=6?1:0);for(let di=-hw;di<=hw;di++){let col=dj===7?'#b06a3a':Math.abs(di)===hw?'#6a3420':dj===2?'#6a3420':(di+dj)%4===0&&dj%2?'#d4a070':'#9a5530';if(dj===4&&Math.abs(di)%3===1)col='#e0c090';S(di,dj,col);}}
   if(load){const hh=p2?4:3;for(let di=-5;di<=5;di++){const h=Math.round(hh*Math.sin(Math.PI*(di+6)/12)+(fhs(di,3)>.6?1:0));for(let dj=1;dj<=h;dj++)S(di,7+dj,(di+dj)%3===0?'#5f5a6b':(di*2+dj)%5===0?'#c9c3d4':'#8f8a99');}}
   for(const di of[-3,3]){const r=wf?1:0;for(const[p,q]of[[-1,0],[1,0],[0,-1],[0,1],[0,0],[-1,1],[1,1],[-1,-1],[1,-1]])S(di+p,1+q,p===0&&q===0?'#c9c3d4':(r&&(p+q)%2===0)?'#8f8a99':'#3a3040');}
   if(Math.abs(a)<.02){for(const[k2,v]of loc){const p=k2.indexOf(',');m.set(Math.round(cx+ +k2.slice(0,p))+','+(-Math.round(cy+ +k2.slice(p+1))),v);}return;}
   const ca=Math.cos(a),sa=Math.sin(a),bi=Math.round(cx),bj=Math.round(cy),fx0=cx-bi,fy0=cy-bj;for(let j=-14;j<=14;j++)for(let i=-14;i<=14;i++){const x=i-fx0,y=j-fy0,di=Math.round(x*ca+y*sa),dj=Math.round(-x*sa+y*ca),v=loc.get(di+','+dj);if(v)m.set((bi+i)+','+(-(bj+j)),v);}}, /* drawn by inverse mapping so a tilted cart has no holes */
  /* the foreman, facing left: a cell map from a pose, cached */
  man(pose,fr,p2,bl,nh){const F=FXS.B_stone,key=pose+fr+(p2?'r':'')+(bl?'b':'')+(nh?'h':''),C=F._mc||(F._mc={});if(C[key])return C[key];const m=new Map(),S=(i,j,c)=>m.set(Math.round(i)+','+(-Math.round(j)),c),D=(x,y,r,c)=>fxMD(m,x,-y,r,(i,j,ai,aj)=>typeof c==='function'?c(ai,-aj):c),seg=(x0,y0,x1,y1,r,c)=>{const n=Math.ceil(Math.hypot(x1-x0,y1-y0)*2);for(let k=0;k<=n;k++)D(x0+(x1-x0)*k/n,y0+(y1-y0)*k/n,r,c);};
   const sk=p2?'#f08a6a':'#f6c79b',SK=p2?'#c8503a':'#d98f5c',pl=(i,j)=>((Math.floor(i/2)+Math.floor(j/2))&1)?'#c8323c':'#7a1a24',lean=pose==='yank'?2:pose==='shock'?1:0,ft=pose==='idle'&&fr%2?1:0,stomp=pose==='stomp'&&fr%2;
   /* boots and trousers */for(const[lx,up]of[[-3,stomp?2:0],[2,ft]]){for(let j=0;j<=2;j++)for(let i=-2;i<=2;i++)S(lx+i-(j===0&&i===-2?1:0),j+up,j===0?'#2a1a14':'#4a2c14');for(let j=3;j<=9;j++)for(let i=-1;i<=2;i++)S(lx+i+(j>6?lean*.3:0),j+(j<6?up:0),i===2?'#4a3020':'#6e4a30');}
   const bx=lean;for(let j=10;j<=19;j++){const w=j===10?5:Math.round(5+1.4*Math.sin(Math.PI*(j-9)/11)),fb=j>=11&&j<=16?1:0;for(let i=-w-fb;i<=w;i++){let col=j===10?(Math.abs(i+1)<=1?'#ffd43b':'#2a1a14'):pl(i,j);if(j>10&&(i===-3||i===2))col='#3a2a5a';if(j>10&&j<19&&i<-w+1)col=fxHx(col,'#000000',.2);S(i+bx*(j-9)/10,j,col);}} /* a belly in a plaid shirt, a belt, braces */
   const hx=-1+lean,hy=20;
   /* arms behind the body first */const sh=[[-5+lean*.9,18],[4+lean*.9,18]],AR={idle:[[-7,13,-1,13],[6,13,0,14]],grab:[[-8,13.5,-6.5,10],[6,13,0,14]],yank:[[-6,12,-2.5,7.5],[7,14,3,15]],rage:[[-8,23,-7,28],[7,23,7,28]],shock:[[-9,21,-10,25],[8,21,9,25]],stomp:[[-9,24,-8+(fr%2?1:-1),31],[6,13,0,14]]}[pose];
   const arm=(s0,a,front)=>{seg(s0[0],s0[1],a[0],a[1],1.6,pl);seg(a[0],a[1],a[2],a[3],1.4,(i,j)=>front?sk:SK);D(a[2],a[3],1.9,(i,j)=>i+j>a[2]+a[3]?'#6e4420':'#9a6232');};
   arm(sh[1],AR[1],0);
   /* the head: a ruddy face, an ear, small mean eyes under bushy brows, a bulb nose, a big moustache, stubble */
   for(let dj=-4;dj<=5;dj++){const rw=Math.round(4.6*Math.sqrt(Math.max(0,1-((dj-.5)/5.4)**2)));for(let i=-rw;i<=rw;i++){let col=i>=rw-1?SK:sk;if(dj<=-2&&(i+dj)%2===0)col=SK;S(hx+i,hy+dj+4,col);}}
   S(hx+3,hy+5,SK);S(hx+4,hy+5,SK);S(hx+4,hy+4,'#b8705a');
   const ey=hy+6,brow=p2||pose==='rage'||pose==='stomp'||pose==='yank';if(pose==='shock'){D(hx-2,ey,1.2,'#ffffff');S(hx-2,ey,'#2a1a3a');D(hx+1,ey,1.2,'#ffffff');S(hx+1,ey,'#2a1a3a');}else if(bl){S(hx-3,ey,'#2a1a3a');S(hx-2,ey,'#2a1a3a');S(hx,ey,'#2a1a3a');S(hx+1,ey,'#2a1a3a');}else{S(hx-2,ey,'#2a1a3a');S(hx+1,ey,'#2a1a3a');S(hx-3,ey,'#ffffff');S(hx,ey,'#ffffff');}
   for(let i=-4;i<=2;i++)S(hx+i,ey+1+(brow?(i<-1?0:i>0?0:-1)+(i===-4||i===2?1:0):(i===-4?-1:0)),'#c9c3d4');for(let i=-3;i<=1;i++)S(hx+i,ey+2+(brow&&(i===-3||i===1)?0:0),'#8f8a99');
   D(hx-4,hy+4,1.6,p2?'#e63946':'#e8838f');S(hx-5,hy+5,'#ffb0b8');
   const mo=pose==='rage'||pose==='yank'||pose==='stomp'?'open':pose==='shock'?'o':'flat';
   for(let i=-6;i<=2;i++){const d=Math.abs(i+2),h=d<2?2:d<4?2:1;for(let j=0;j<h;j++)S(hx+i,hy+2-j+(d>3?-1:0),(i+j)%3===0?'#c9c3d4':'#ffffff');} /* the moustache */
   if(mo==='open'){for(let i=-4;i<=0;i++)for(let j=-3;j<=-1;j++)S(hx+i,hy+1+j,j===-1?'#ffffff':'#5a0a14');}else if(mo==='o'){D(hx-2,hy-1,1.1,'#5a0a14');}else{for(let i=-3;i<=0;i++)S(hx+i,hy-1,'#7a3a2a');}
   for(let i=-3;i<=2;i++)if((i+40)%2)S(hx+i,hy-2,SK);
   if(nh){for(let dj=0;dj<=2;dj++){const rw=Math.round(4.4*Math.sqrt(Math.max(0,1-(dj/3)**2)));for(let i=-rw;i<=rw;i++)S(hx+i,hy+10+dj,i<-rw+2&&dj<2?'#ffe0c0':sk);}for(const i of[2,3,4])for(const j of[8,9,10])S(hx+i,hy+j,'#c9c3d4');S(hx-1,hy+13,'#c9c3d4');S(hx,hy+14,'#c9c3d4');S(hx+1,hy+13,'#c9c3d4');} /* bald once he has thrown his hat, a grey fringe and three hairs */
   else{/* the hard hat: a yellow dome, a brim, a headlamp */for(let dj=0;dj<=4;dj++){const rw=Math.round(5.6*Math.sqrt(Math.max(0,1-(dj/4.6)**2)));for(let i=-rw;i<=rw;i++)S(hx+i,hy+10+dj,dj===0?'#e09600':i<-rw+2&&dj<3?'#fff3a0':i>rw-2?'#e09600':'#ffd43b');}
   for(let i=-8;i<=6;i++)S(hx+i,hy+10,i<-6?'#c07800':'#e09600');S(hx,hy+15,'#e09600');
   for(const[i,j,c]of[[-5,12,'#5f5a6b'],[-6,12,'#5f5a6b'],[-5,13,'#5f5a6b'],[-6,13,p2?'#ff3030':'#fff6b8'],[-7,12,p2?'#ff6b6b':'#ffffff'],[-7,13,p2?'#ff3030':'#fff6b8']])S(hx+i,hy+j-1,c);}
   if(p2)for(const sd of[1]){S(hx+5,hy+7,'#ffffff');}
   arm(sh[0],AR[0],1);
   if(pose==='idle'){for(let i=-6;i<=4;i++)S(i,13+(i>-1?1:0),i<-2?sk:SK);D(-6,13,1.7,'#9a6232');D(4,14,1.7,'#6e4420');} /* arms crossed over the belly */
   return C[key]=m;},
  tick(s,g,dt,A){bossT(s,dt);const F=FXS.B_stone,o=F.geo(g),l=s.l,Q=o.Q,dead=s.dnt!=null,p2=s.p2t!=null;
   if(s.cs==null){s.cs='in';s.cd=o.s0-6;s.cv=0;s.tp=0;s.nx0=0;s.rk0=0;s.ld=0;s.gr=0;s.yk=0;s.bl=0;s.st=[];}
   const nx=!!l.nxr,rk=!!l.rock,go=()=>{s.cs='dn';s.ld=1;s.cv=10;};
   if(!dead){if(nx&&!s.nx0&&(s.cs==='in'||s.cs==='up'))go();
    const fire=(!nx&&s.nx0&&s.ld)||(rk&&!s.rk0&&s.ld&&!s.fy);if(fire){const wt=s.cs==='wt';if(wt){s.cs='tip';s.tp=0;s.yk=.5;}const[ci,cj]=F.at(o,s.cd);const sx=o.x0+(ci-2)*Q,sy=o.rim-(cj+9)*Q;s.fy={t:0,x0:sx,y0:sy};s.ld=0;A.burst(sx,sy,['d','s','D','n'],10,{v:110,vy:-60,T:.5,s:1});if(p2&&!RMO){A.jsA=2.2*g.K;A.jsT=.3;}}
    if(rk&&!s.rk0&&s.cs==='in'&&!s.fy)s.fy={t:.2,x0:o.x0+(o.ei-2)*Q,y0:o.rim-12*Q};}
   s.nx0=nx;s.rk0=rk;
   if(dead&&!s.run){s.run=1;s.cs='run';s.ld=1;s.cv=Math.max(s.cv,26);if(s.cd>=o.len-.5){s.cd=o.len-8;s.cv=20;}}
   if(s.cs==='dn'||s.cs==='run'){const[,,a]=F.at(o,s.cd);s.cv=Math.min(s.cs==='run'?60:40,s.cv+dt*(14+Math.max(0,-Math.sin(a))*40));s.cd+=s.cv*dt;
    if(s.cv>12&&Math.random()<dt*14){const[i,j]=F.at(o,s.cd);A.burst(o.x0+(i-3)*Q,o.rim-(j-.5)*Q,['y','o','h'],1,{v:70,vy:-50,T:.3,g:400});}
    if(s.cs==='dn'&&s.cd>=o.len){s.cd=o.len;s.cs=s.ld?'wt':'tip';if(!s.ld)s.tp=.6;s.cv=0;s.gr=s.ld?1:0;const[i,j]=F.at(o,o.len);A.burst(o.x0+(i+5)*Q,o.rim-(j+4)*Q,['n','N','c'],7,{v:80,vy:-40,T:.45});if(!RMO){A.jsA=Math.max(A.jsA||0,1.2*g.K);A.jsT=.18;}}
    if(s.cs==='run'&&s.cd>=o.len&&!s.fly){s.fly={t:0,i:F.at(o,o.len)[0],j:o.ej,vi:s.cv*.35,vj:20,a:0};s.cs='gone';const bx=o.x0+(o.ei+3)*Q,by=o.rim-(o.ej+4)*Q;A.burst(bx,by,['r','w','n','N'],14,{v:150,vy:-80,T:.7});for(let k=0;k<5;k++)A.add({k:'fn',x:bx,y:by-4*Q,vx:20+Math.random()*120,vy:-160-Math.random()*90,g:900,T:1.6,fa:.7,r:(4+Math.random()*4)*g.K,d:(c,q)=>{if(typeof drawStone==='function')drawStone(c,q.x,q.y,q.r);}});if(!RMO){A.jsA=2.6*g.K;A.jsT=.35;}}}
   if(s.fly){const f=s.fly;f.t+=dt;f.i+=f.vi*dt;f.j+=f.vj*dt;f.vj-=60*dt;f.a+=dt*4;}
   if(s.cs==='tip'){s.tp+=dt;if(s.tp>.9){s.cs='up';s.cv=0;}}
   if(s.cs==='up'){s.cv=Math.min(p2?16:11,s.cv+dt*10);s.cd-=s.cv*dt;if(s.cd<=o.s0-6){s.cd=o.s0-6;s.cs='in';}}
   if(s.fy){s.fy.t+=dt;if(s.fy.t>=.42){A.burst(l.hx!=null?l.hx:g.W/2,l.hy!=null?l.hy:g.top,['d','s','c'],8,{v:90,T:.4});s.fy=null;}}
   if(s.yk>0)s.yk-=dt;if(s.cs!=='wt'&&s.cs!=='tip')s.gr=0;
   s.bl=(s.age%3.1)<.12?1:0;if(p2&&!dead&&Math.random()<dt*3){s.st.push({t:0,sd:Math.random()<.5?-1:1});}for(const q of s.st)q.t+=dt;s.st=s.st.filter(q=>q.t<.8);
   if(dead&&s.dnt>.35&&!s.snap){s.snap=1;const lx=o.x0+o.lx*Q,ly=o.rim-(o.ej+10)*Q;A.add({k:'fn',x:lx,y:ly,vx:90,vy:-200,g:900,T:1.2,fa:.7,d:(c,q,g2)=>{const P=fxBP(g2);fxR(c,q.x-P,q.y-P,P,'k',3,3);fxR(c,q.x,q.y,P,'r');}});}
   if(dead&&s.dnt>1&&!s.cave){s.cave=1;const px=o.x0+o.pi*Q,py=o.rim-(o.lj+5)*Q;A.burst(px,py,['c','s','d','n'],22,{v:120,vy:-30,T:1.1,w:30*g.K});}
   if(dead&&s.dnt>1.5&&!s.hat)s.hat=1;},
  /* the cliff, the mine, the track, the cart, the foreman: all behind the jar */
  bg(c,g,s,t){if(!(s.p>0)||s.cs==null)return;const F=FXS.B_stone,o=F.geo(g),Q=o.Q,dead=s.dnt!=null,dn=dead?s.dnt:0,p2=s.p2t!=null&&!dead,u=fxArU(s),sk=dead&&dn>2?Math.min(1,(dn-2)/1):0,fade=Math.min(1,s.age/.9)*(1-sk);
   const sc=F.scen(g,o);c.save();c.globalAlpha=s.p*Math.ceil(Math.min(1,s.age/.9)*(dead?Math.max(0,1-Math.max(0,dn-1.8)/1):1)*3)/3;c.imageSmoothingEnabled=false;c.drawImage(sc.cv,o.x0+sc.i0*Q,o.rim-sc.H*Q,sc.cv.width*Q,sc.cv.height*Q);c.restore();
   if(fade<=0)return;const m=new Map(),S=(i,j,col)=>m.set(Math.round(i)+','+(-Math.round(j)),col);
   /* the cart on the track (or flying off the end once beaten) */
   const wf=(s.cs==='dn'||s.cs==='up'||s.cs==='run')&&!RMO&&fst(t,10)%2;
   if(s.fly){const f=s.fly;if(f.t<1.6)F.cart(m,f.i,f.j,-f.a,1,0,0);}
   else if(s.cd>o.s0-5.5){const[ci,cj,a]=F.at(o,s.cd),bob=(s.cv>8&&wf)?1:0;let ta=a;if(s.cs==='tip'){const v=s.tp<.15?s.tp/.15:s.tp<.55?1:Math.max(0,1-(s.tp-.55)/.35);ta=v*.75;}F.cart(m,ci+(s.cs==='tip'?-2*Math.min(1,s.tp/.15):0),cj+bob,ta,s.ld||(s.cs==='tip'&&s.tp<.12),p2,wf);}
   /* the portal's timber frame, drawn over the cart as it comes out, and its lantern */
   const pi=o.pi,lj=o.lj,cv=dead&&dn>1?Math.min(1,(dn-1)/.4):0;for(const sd of[-1,1])for(let j=lj;j<=lj+11;j++)for(let q=4;q<=6;q++)S(pi+sd*q,j,q===6&&sd>0||q===4&&sd<0?'#4a2c14':(j%4===0?'#5a3620':'#8a5a30'));
   for(let i=pi-8;i<=pi+8;i++)for(let j=lj+11;j<=lj+13;j++)S(i,j,j===lj+13?'#a06a3a':(i%5===0?'#4a2c14':'#7a4a28'));for(const i of[pi-7,pi+7])S(i,lj+12,'#c9c3d4');
   if(cv>0){const n=Math.round(cv*10);for(let j=lj;j<lj+n;j++)for(let i=pi-4;i<=pi+4;i++)S(i,j,(i*3+j*5)%4===0?'#5f5a6b':(i+j)%3===0?'#c9c3d4':'#8f8a99');}
   const sw=RMO?0:Math.round(Math.sin(t*2.2)*1.2),lit=p2?(fst(t,4)%2?'#ff3030':'#a3202c'):(fst(t,6)%5?'#ffd43b':'#fff3a0');if(cv<1){S(pi+2,lj+10,'#2a1a14');S(pi+2+sw*.5,lj+9,'#2a1a14');for(let j=6;j<=8;j++)for(let i=-1;i<=1;i++)S(pi+2+sw+i,lj+j,j===8||Math.abs(i)===1&&j===6?'#3a3040':i===0&&j===7?lit:fxHx(lit,'#000000',.25));}
   /* the buffer stop at the end of the track: red and white */for(let j=o.ej;j<=o.ej+5;j++)for(let i=o.ei+2;i<=o.ei+3;i++)if(!(s.cs==='gone'))S(i,j,(j+i)%2?'#e63946':'#ffffff');
   /* the brake lever: up while he waits, pulled back when he yanks it, snapped once beaten */
   const lx=o.lx,lb=o.ej,yk=s.yk>0||s.cs==='tip'&&s.tp<.5,ang=dead?(dn>.35?null:-.3):yk?-.75:s.gr?-.25:.15,lh=10;for(let i=-1;i<=1;i++)S(lx+i,lb,'#3a3040');if(ang!=null){for(let k=0;k<=lh;k++){const i=lx+Math.sin(ang)*-k,j=lb+Math.cos(ang)*k;S(i,j,'#5f5a6b');}const hi=lx-Math.sin(ang)*lh,hj=lb+Math.cos(ang)*lh;for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]])S(hi+a,hj+b,'#e63946');}else{for(let k=0;k<=4;k++)S(lx,lb+k,'#5f5a6b');}
   /* TNT crates in phase 2 */if(s.p2t!=null&&!(dead&&dn>2.2)){for(const[bi,bj]of[[o.fx+5,o.ej],[o.fx+5,o.ej+4],[o.fx+9,o.ej]])for(let j=0;j<4;j++)for(let i=0;i<4;i++)S(bi+i,bj+j,i===0||i===3||j===0||j===3?'#7a1a24':(j===2&&i>0&&i<3?'#ffffff':'#c8323c'));}
   /* the foreman: pose from what he is doing */
   let pose='idle';if(dead)pose=dn<.9?'shock':'stomp';else if(s.p2t!=null&&s.p2t<1.3)pose='rage';else if(s.cs==='tip'&&s.tp<.6||s.yk>0)pose='yank';else if(s.gr||s.cs==='wt')pose='grab';
   const fr=RMO?0:fst(t,pose==='stomp'?6:pose==='rage'?8:1.6)%2,mm=F.man(pose,fr,p2||(dead&&dn<.5&&s.p2t!=null),s.bl&&pose!=='shock',!!s.hat),sh=(pose==='rage'&&!RMO)?(fst(t,12)%2?1:-1):0;
   for(const[k2,v]of mm){const p=k2.indexOf(',');m.set((+k2.slice(0,p)+o.fx+sh)+','+(+k2.slice(p+1)-o.ej),v);}
   if(s.hat&&dead){const ht=dn-1.5,u=Math.min(1,ht/.45),hi=o.fx-1+(-4-(-1))*u,hj=o.ej+30-(30-1)*u*u+Math.sin(Math.PI*u)*4,fl=u>=1&&fr?1:0,hh=fl?1:3; /* the hat: thrown down in front of him, then stamped flat */
    for(let i=-5-fl;i<=5+fl;i++)S(hi+i,hj,i<-4?'#c07800':'#e09600');for(let dj=1;dj<=hh;dj++){const rw=Math.round(4*Math.sqrt(Math.max(0,1-(dj/(hh+.6))**2)))+fl;for(let i=-rw;i<=rw;i++)S(hi+i,hj+dj,i<-rw+2?'#fff3a0':'#ffd43b');}}
   const out=new Map();for(const[k2,v]of m){if(+k2.split(',')[1]>1)continue;out.set(k2,v);}
   c.save();c.globalAlpha=s.p;fxBlobI(c,o.x0,o.rim,Q,fxFade(out,fade),s.cvb=s.cvb||{});
   /* his headlamp casts a beam at the cart, dithered */if(!dead&&s.age>.9){const hx=o.x0+(o.fx-8)*Q,hy=o.rim-(o.ej+31.5)*Q,col=p2?'#ff5a5a':'#fff6b8';c.fillStyle=col;for(let k=1;k<=16;k++){const w=Math.round(k*.45);for(let q=-w;q<=w;q++){if(FBY[((k+64)&3)*4+((q+64)&3)]/16>.38-k*.012)continue;c.globalAlpha=s.p*.32;c.fillRect(hx-k*Q,hy+(q+k*.9)*Q,Q,Q);}}}
   /* steam from his ears in phase 2 */for(const q of s.st||[]){const r=Math.round(1+q.t*3),x=o.x0+(o.fx+3+q.sd*0+q.t*6)*Q,y=o.rim-(o.ej+27+q.t*8)*Q;c.globalAlpha=s.p*Math.ceil((1-q.t/.8)*3)/3*.8;fxR(c,fq(x,Q),fq(y,Q),Q,'w',r,r);}
   c.restore();},
  /* the jar becomes a mine shaft: timber props on the walls, a crossbeam, rough rock, rails on the floor */
  back(c,g,s,t){const u=fxArU(s);if(u<=0)return;const P=g.P,w=Math.ceil((g.R-g.L)/P),h=Math.ceil((g.bot-g.top)/P),key=w+','+h;
   if(s.lk!==key){s.lk=key;const cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d'),R=(a,b,ww,hh,col)=>{x.fillStyle=col;x.fillRect(a,b,ww,hh);};R(0,0,w,h,'#7a5a40');
    for(let j=0;j<h;j+=3)for(let i=0;i<w;i+=4){const v=fhs(i,j);R(i+Math.floor(v*3),j,3+Math.floor(fhs(i+1,j)*3),2,v>.6?'#8a6a4c':v<.25?'#5e4430':'#7a5a40');}
    for(let k=0;k<5;k++){const cx=Math.floor(fhs(k,4)*w),cy=Math.floor(fhs(k,5)*h*.7);for(let q=0;q<6;q++)R(cx+q,cy+Math.round(Math.sin(q)*1),1,1,'#3e2a1c');}
    for(const px of[0,w-3])R(px,0,3,h,'#6e4420');R(0,Math.floor(h*.12),w,3,'#6e4420');for(const px of[0,w-3])for(let j=0;j<h;j+=6)R(px+1,j,1,1,'#4a2c14');
    for(let i=0;i<w;i+=3)R(i,h-3,2,1,'#4a2c14');R(0,h-4,w,1,'#c9c3d4');
    s.tcv=cv;}
   c.save();c.globalAlpha=Math.ceil(u*3)/3*.3;c.imageSmoothingEnabled=false;c.drawImage(s.tcv,g.L,g.top,w*P,h*P);c.restore();},
  /* the rock flying from the cart into your hand */
  front(c,g,s,t){if(!s.fy||s.dnt!=null)return;const l=s.l,f=s.fy,u=Math.min(1,f.t/.42),tx=l.hx!=null?l.hx:g.W/2,ty=l.hy!=null?l.hy:g.top,x=f.x0+(tx-f.x0)*u,y=f.y0+(ty-f.y0)*u-Math.sin(Math.PI*u)*70*g.K,r=(l.hr||10*g.K)*(.55+.45*u);
   c.save();c.translate(x,y);c.rotate(RMO?0:Math.floor(u*8)*Math.PI/4);if(typeof drawStone==='function')drawStone(c,0,0,r);c.restore();}},
 /* The Mirror (v1.110, the user's design): a funhouse hall of mirrors fills the whole background: nothing but mirror panels joined edge to edge, and a mirrored ceiling overhead, no faces on it. Every mirror projects the fruit you are holding, warped (tall, wide, bulging, breathing) and some flipped, and now and then one glitches and shows the wrong fruit, so it is hard to tell where your fruit really is. The boss is a cheeky clown (rainbow curls, a little cone hat, rosy cheeks, a big painted smile, a two-tone polka-dot suit) who appears in the mirrors every so often, hopping from mirror to mirror: he laughs, points, waves, juggles your fruit, peeks round a frame. Every 6 drops (4 in phase 2) he bursts out of a mirror, dashes across the jar laughing, grabs one fruit and swaps it with another on the other side (engine swGo/swDo, events mswap and mswapd), and dives into a mirror on the far side. The shimmering axis and the ghost of your finger stay in the jar. Phase 2: the mirrors crack, the bulbs flicker red, his brows turn wicked and he shows up more often. Beaten: the mirrors shatter one by one from the edges in, he is caught shocked in the last one and it shatters with him */
 B_mirror:{
  /* the hall (the user's ask: nothing but mirrors, joined edge to edge, the ceiling mirrored too): a row of mirror panels along the back and a mirrored ceiling receding overhead towards them, cached in one image */
  geo(g){const Q=fxBP(g),rim=fxRim(g),hz=fq(rim+6,Q),hb=Math.max(g.sw?g.sw(0,62)[1]:-1e9,hz-70*Q),av=Math.round((hz-hb)/Q),k=[Q,g.W,g.L,g.R,hz,av].join('|');if(this._g&&this._g.k===k)return this._g;
   const H=Math.max(28,Math.min(42,Math.round(av*.7))),gw=Math.max(9,Math.round(av*.2)),pitch=2*gw+3,cx=fq((g.L+g.R)/2,Q),ct=hz-H*Q,ms=[];
   for(let n=-9;n<=9;n++){const x=cx+n*pitch*Q;if(x<-.5*g.W||x>1.5*g.W)continue;const gy=ct+Q,gh=H-1,p=new Path2D();p.rect(x-gw*Q,gy,(2*gw+1)*Q,gh*Q);ms.push({n,x,t:((n%4)+4)%4,fl:!!(n&1),rows:Array(gh).fill(gw),clip:p,gy,gh,gw});}
   return this._g={k,Q,hz,av,H,ct,Wd:2*gw+3,w2:gw,pitch,ms,cx,vy:hz-Math.round(H*.45)*Q};},
  hall(g,o){const k=o.k;if(this._h&&this._h.k===k)return this._h;const Q=o.Q,x0=fq(-.55*g.W,Q),x1=fq(1.55*g.W,Q),y0=o.hz-(o.av+30)*Q,w=Math.ceil((x1-x0)/Q),hh=Math.ceil((o.hz-y0)/Q),B=document.createElement('canvas');B.width=w*Q;B.height=hh*Q;const b=B.getContext('2d'),R=(i,j,col)=>{b.fillStyle=col;b.fillRect(i*Q,j*Q,Q,Q);},vx=o.cx,vy=o.vy,ct=o.ct,pw=o.pitch*Q,K6=Math.log(1.6);
   for(let j=0;j<hh;j++){const y=y0+j*Q+Q/2;for(let i=0;i<w;i++){const x=x0+i*Q+Q/2;let col;
    if(y<ct){const d=(vy-y)/(vy-ct),lx=(x-vx)/d/pw+.5,fx=lx-Math.floor(lx),rw=Math.log(d)/K6,n=Math.round(rw),yr=vy-(vy-ct)*Math.pow(1.6,n),sd=Math.min(fx,1-fx)*o.pitch*d,sr=Math.abs(y-yr)/Q;
     if(sd<1.1||sr<.9)col=sd<.5||sr<.4?'#e0b04a':'#9a6a1e';else{const c0=Math.floor(lx),r0=Math.floor(rw),dk=Math.min(1,rw/4);col=fxHx(((c0+r0)&1)?'#a59dcc':'#968ec2','#5e5690',dk*.6);if(((i+j*2+Math.round(x0/Q))%29)<2)col=fxHx(col,'#ffffff',.35);}} /* the mirrored ceiling, its seams running back to the panels */
    else{const c0=Math.round((x-vx)/pw),lc=(x-vx-c0*pw)/Q;if(Math.abs(lc)>o.w2+.5||y<ct+Q)col=Math.abs(Math.abs(lc)-o.w2-1.5)<.6&&y>=ct+Q?'#9a6a1e':'#e0b04a';else{const v=(y-ct)/(o.H*Q);col=v<.25?'#c8c2e2':v<.5?'#b7b0d9':v<.75?'#a29ac9':'#8d85bb';if(((i+j*2+Math.round(x0/Q))%23)<2)col='#ddd8f0';}} /* the mirror panels, gold seams between them */
    R(i,j,col);}}
   return this._h={k,B,x0,y0};},
  /* the clown, built from discs and limbs on the boss grid; poses cached (fl = mirrored, r = red pupils) */
  PO:{laugh0:{hd:[0,-1],mo:'open',ey:'sq',a:[[-6,9,-8,13,-3,15],[6,9,8,13,3,15]]},laugh1:{hd:[1,0],mo:'open',ey:'sq',a:[[-6,9,-8,13,-3,16],[6,9,8,13,3,16]]},
   point:{hd:[0,0],mo:'grin',ey:'n',a:[[-6,9,-9,13,-7,17],[6,9,10,8,13,6]],fg:[1,-.5]},wave0:{hd:[-1,0],mo:'grin',ey:'n',a:[[-6,9,-10,4,-9,-3],[6,9,7,14,6,18]]},wave1:{hd:[-1,0],mo:'grin',ey:'n',a:[[-6,9,-10,5,-12,-1],[6,9,7,14,6,18]]},
   jug0:{hd:[0,0],mo:'grin',ey:'n',a:[[-6,9,-8,13,-5,8],[6,9,8,13,6,12]]},jug1:{hd:[0,0],mo:'grin',ey:'n',a:[[-6,9,-8,13,-6,12],[6,9,8,13,5,8]]},
   peek:{hd:[1,1],mo:'grin',ey:'n',a:[[-6,9,-8,13,-8,18],[6,9,8,13,8,18]]},shock:{hd:[0,0],mo:'o',ey:'wide',a:[[-6,9,-10,4,-7,-3],[6,9,10,4,7,-3]]},
   run0:{hd:[3,0],mo:'open',ey:'n',a:[[-5,9,-9,12,-12,9],[6,9,10,8,14,7]],lg:[[-2,20,-6,25,-9,30],[2,20,6,23,10,26]]},run1:{hd:[3,1],mo:'open',ey:'n',a:[[-5,9,-7,13,-6,16],[6,9,9,11,11,13]],lg:[[-2,20,-2,25,-3,30],[2,20,3,24,4,30]]},run2:{hd:[3,0],mo:'open',ey:'n',a:[[-5,9,-8,8,-10,4],[6,9,8,13,9,17]],lg:[[-2,20,5,24,9,27],[2,20,-4,25,-8,30]]}},
  cl(pose,fl,red){const W=FXS.B_mirror,key=pose+(fl?'f':'')+(red?'r':''),C=W._cm||(W._cm={});if(C[key])return C[key];const o=W.PO[pose],m=new Map(),S=(i,j,c)=>m.set(Math.round(i)+','+Math.round(j),c),D=(x,y,r,c)=>fxMD(m,x,y,r,c),seg=(x0,y0,x1,y1,r,c)=>{const n=Math.ceil(Math.hypot(x1-x0,y1-y0)*2);for(let k=0;k<=n;k++)D(x0+(x1-x0)*k/n,y0+(y1-y0)*k/n,r,c);};
   const SU=['#e63946','#3a86ff'],SD=['#b02a36','#2a64c8'],DT=['#ffffff','#ffd43b'],[hx,hy]=o.hd,suit=(i,j,n)=>((i*3+j*5+80)%7===0||(i*5+j*3+90)%11===0)?DT[n]:(n?(i>3?SD[1]:SU[1]):SU[0]);
   if(o.lg)o.lg.forEach((l,n)=>{seg(l[0],l[1],l[2],l[3],2,SU[n]);seg(l[2],l[3],l[4],l[5],1.8,SU[n]);for(let i=-1;i<=3;i++)for(let j=-1;j<=0;j++)S(l[4]+i,l[5]+j,j<0&&i<2?'#ff5a6a':'#d81e2e');}); /* baggy legs, big red shoes */
   for(let j=8;j<=20;j++){const hw=Math.round(5+(j-8)*.15);for(let i=-hw;i<=hw;i++)S(i,j,suit(i,j,i>0?1:0));} /* a two-tone polka-dot suit */
   for(const y of[11,15,19])D(0,y,1,'#ffd43b');
   o.a.forEach((a,n)=>{seg(a[0],a[1],a[2],a[3],1.5,SU[n]);seg(a[2],a[3],a[4],a[5],1.4,SU[n]);});
   for(let x=-7.5,n=0;x<=7.6;x+=2.5,n++)D(x,7.6,1.6,(i,j)=>j>0?'#d8c8e8':n%2?'#ffd6e0':'#ffffff'); /* a frilly ruff */
   o.a.forEach(a=>{D(a[4],a[5],1.9,(i,j)=>i+j>1?'#dcd6ea':'#ffffff');});if(o.fg){const[a,b]=o.fg,h=o.a[1];for(let k=1;k<=3;k++)S(h[4]+a*(1.6+k),h[5]+b*(1.6+k),'#ffffff');}
   const HC=['#ff4d8d','#ffd43b','#4cc9f0','#7bc950'];[[-7.6,-1,2.6],[-8.4,2.4,2.1],[7.6,-1,2.6],[8.4,2.4,2.1],[-6,-5.6,1.9],[6,-5.6,1.9]].forEach(([dx,dy,r],n)=>D(hx+dx,hy+dy,r,(i,j)=>j<-r*.4&&i<0?fxHx(HC[n%4],'#ffffff',.45):HC[n%4])); /* rainbow curls */
   const cy=hy-1,fc=(i,j)=>((i-hx)/6)**2+((j-cy)/7)**2<=1;for(let j=cy-8;j<=cy+8;j++)for(let i=hx-7;i<=hx+7;i++)if(fc(i,j))S(i,j,(i-hx)+(j-cy)*.6>4?'#eadccf':'#fff4e8'); /* the white face */
   for(let k=0;k<6;k++){const u=k/5;D(hx+1+u*3,hy-8-u*6,2.4*(1-u)+.6,k%2?'#ffd43b':'#4cc9f0');}D(hx+4.4,hy-14.5,1.3,'#ff4d8d'); /* a little cone hat with a pompom */
   for(const sd of[-1,1]){D(hx+sd*4,hy+2,1.3,'#ff9fb5');} /* rosy cheeks */
   const ew=o.ey==='wide',sq=o.ey==='sq';for(const sd of[-1,1]){const ex=hx+sd*2.4,ey=hy-1.5;if(sq){for(let i=-1;i<=1;i++)S(ex+i,ey-(i?0:1),'#2a1a3a');}else{const er=ew?[1.7,2.3]:[1.3,1.9];for(let j=-3;j<=3;j++)for(let i=-2;i<=2;i++)if((i/er[0])**2+(j/er[1])**2<=1)S(ex+i,ey+j,'#ffffff');S(ex+(ew?0:sd>0?0:0),ey+(ew?0:1),'#2a1a3a');if(!ew)S(ex,ey,'#2a1a3a');}
    const by=red?[[ -1,-4],[0,-4.4],[1,-4.8]]:[[-1,-4.6],[0,-5],[1,-4.6]];for(const[a,b]of by)S(ex+a*sd*(red?-1:1),ey+b,'#2a1a3a');} /* white eyes, painted brows (cheeky in phase 2) */
   D(hx,hy+1.4,1.7,'#e63946');S(hx-.7,hy+.6,'#ff9a9a');
   if(o.mo==='o'){D(hx,hy+4.6,1.4,'#e63946');S(hx,hy+4.6,'#4a0a1a');S(hx,hy+5.2,'#4a0a1a');}else{const op=o.mo==='open';for(let i=-5;i<=5;i++){const y=Math.round(hy+4-(i/5)**2*2),h=op?Math.max(1,Math.round(3.6*(1-(i/6)**2))):Math.abs(i)<4?2:1;S(hx+i,y-1,'#e63946');for(let j=0;j<h;j++)S(hx+i,y+j,j===0?'#ffffff':op&&j>=h-2&&Math.abs(i)<3?'#ff6b8a':'#7a1a2a');S(hx+i,y+h,'#e63946');}for(const sd of[-1,1])S(hx+sd*6,hy+1.8,'#e63946');} /* a big painted smile */
   let r=m;if(fl){r=new Map();for(const[k2,v]of m){const p=k2.indexOf(',');r.set((-(+k2.slice(0,p)))+','+k2.slice(p+1),v);}}return C[key]=r;},
  /* where he is: s.cm = mirror index, s.cs = 0 entering, 1 in, 2 leaving, s.ct = time in the state, s.cp = pose name, s.cx = offset (peek) */
  pickM(s,g,o){const vis=o.ms.map((m,i)=>[m,i]).filter(([m])=>m.x>(g.sw?g.sw(0,0)[0]:0)+o.Wd*o.Q*.3&&m.x<(g.sw?g.sw(g.W,0)[0]:g.W)-o.Wd*o.Q*.3&&m.i!==s.cm);if(!vis.length)return -1;let best=-1;for(let k=0;k<6;k++){const i=vis[Math.floor(Math.random()*vis.length)][1];if(i!==s.cm){best=i;break;}}return best;},
  tick(s,g,dt,A){bossT(s,dt);const W=FXS.B_mirror,o=W.geo(g),Q=o.Q,dead=s.dnt!=null,p2=s.p2t!=null;
   if(s.age<=dt*1.01||!s.mm){s.mm=o.ms.map(()=>({wl:-1,wt:2+Math.random()*5,gl:0}));s.cm=-1;s.cs=0;s.ct=0;s.cw=1.5;s.ds=null;s.ch=0;}
   if(s.mm.length!==o.ms.length)s.mm=o.ms.map(()=>({wl:-1,wt:2+Math.random()*5,gl:0}));
   for(const m of s.mm){if(m.gl>0)m.gl-=dt;m.wt-=dt;if(m.wt<=0&&!dead){m.gl=.18;if(m.wl<0){m.wl=Math.floor(Math.random()*7);m.wt=1.6+Math.random()*2.2;}else{m.wl=-1;m.wt=(p2?1.5:3)+Math.random()*(p2?3:5);}}} /* now and then a mirror glitches to the wrong fruit */
   if(dead){if(s.dd==null){s.dd=1;const mid=o.ms.reduce((b,m,i)=>Math.abs(m.x-o.cx)<Math.abs(o.ms[b].x-o.cx)?i:b,0);s.cm=mid;s.cs=1;s.ct=0;s.cp='shock';s.cxo=0;s.ds=null;s.sht=o.ms.map((m,i)=>i===mid?1.5:.15+Math.max(0,1-Math.abs(m.x-o.cx)/(g.W*.9))*1.1);s.shd=o.ms.map(()=>0);}
    o.ms.forEach((m,i)=>{if(!s.shd[i]&&s.dnt>=s.sht[i]){s.shd[i]=1;const lx=g.sw?g.sw(0,0)[0]:0,rx=g.sw?g.sw(g.W,0)[0]:g.W;if(m.x>lx-o.Wd*Q&&m.x<rx+o.Wd*Q&&!RMO)for(let k=0;k<16;k++)A.add({k:'fn',x:m.x+(Math.random()-.5)*o.w2*2*Q,y:m.gy+Math.random()*m.gh*Q,vx:(Math.random()-.5)*160,vy:-40-Math.random()*120,g:520,T:1.4,fa:.7,ly:1,sd:Math.random()*9,d:(c,q,g)=>{const P=g.P,f=fst(q.t*10+q.sd,10)%3;fxR(c,q.x,q.y,P,f===0?'#ffffff':f===1?'#c8c2e2':'#9a92c8',f===2?2:1,f===1?2:1);}});if(i===s.cm&&!RMO)for(let k=0;k<8;k++)A.add({k:'fn',x:m.x,y:m.gy+12*Q,vx:(Math.random()-.5)*60,vy:-30-Math.random()*40,T:1.2,fa:.4,ly:1,d:(c,q,g)=>T(c,'ha',q.x,q.y,14,'#c9b3ff','center',FD)});}});return;}
   /* the clown hops from mirror to mirror */
   s.ct+=dt;if(s.ds){s.ds.t+=dt;if(s.ds.t>1.05){s.ds=null;s.cm=s.dm2;s.cs=0;s.ct=0;s.cp='laugh0';s.cxo=0;}}
   else if(s.cm<0){s.cw-=dt;if(s.cw<=0){s.cm=W.pickM(s,g,o);s.cs=0;s.ct=0;s.cp=['laugh0','point','wave0','jug0','peek'][Math.floor(Math.random()*5)];s.cxo=s.cp==='peek'?(Math.random()<.5?-1:1):0;s.hop=Math.random()<.6?1+Math.floor(Math.random()*2):0;if(s.cp.startsWith('laugh')&&!RMO)W.ha(A,o.ms[s.cm]||o.ms[0],Q);}}
   else{if(s.cs===0&&s.ct>.28){s.cs=1;s.ct=0;}else if(s.cs===1&&s.ct>(p2?1.3:1.9)){s.cs=2;s.ct=0;}else if(s.cs===2&&s.ct>.25){if(s.hop>0){s.hop--;s.cm=W.pickM(s,g,o);s.cs=0;s.ct=0;s.cp=['laugh0','point','wave0','jug0','peek'][Math.floor(Math.random()*5)];s.cxo=s.cp==='peek'?(Math.random()<.5?-1:1):0;if(s.cp.startsWith('laugh')&&!RMO)W.ha(A,o.ms[s.cm]||o.ms[0],Q);}else{s.cm=-1;s.cw=(p2?1.2:2.5)+Math.random()*(p2?2:3.5);}}}
   if(s.ds&&!RMO&&fst(s.ds.t,6)!==s.dhs){s.dhs=fst(s.ds.t,6);const p=W.dpos(s,g);A.add({k:'fn',x:p[0],y:p[1]-14*Q,vx:(Math.random()-.5)*40,vy:-50,T:.9,fa:.4,ly:1,d:(c,q,g)=>{c.globalAlpha*=.9;T(c,'HA',q.x+1,q.y+1,18,'#2a1a3a','center',FD);T(c,'HA',q.x,q.y,18,'#ff4d8d','center',FD);}});}}, /* laughs as he runs */
  ha(A,m,Q){for(let k=0;k<2;k++)A.add({k:'fn',x:m.x+(k?1:-1)*6*Q,y:m.gy+4*Q,vx:(k?1:-1)*14,vy:-26,dl:k*.25,T:1.3,fa:.5,ly:1,d:(c,q,g)=>{T(c,'ha',q.x+1,q.y+1,14,'#2a1a3a','center',FD);T(c,'ha',q.x,q.y,14,'#c9b3ff','center',FD);}});},
  /* the dash: out of a mirror, through fruit a, through fruit b, into a mirror on the far side; the engine swaps them at 0.62 s */
  dpos(s,g){const d=s.ds,t=d.t,pa=[d.sx,d.sy],A2=[d.a.f&&!d.a.f.dead?d.a.f.x:d.a.x,d.a.f&&!d.a.f.dead?d.a.f.y:d.a.y],B2=[d.b.f&&!d.b.f.dead?d.b.f.x:d.b.x,d.b.f&&!d.b.f.dead?d.b.f.y:d.b.y],pe=[d.ex,d.ey],L=(p,q,u)=>[p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u-Math.sin(u*Math.PI)*30*g.K];return t<.3?L(pa,A2,t/.3):t<.62?L(A2,B2,(t-.3)/.32):L(B2,pe,Math.min(1,(t-.62)/.38));},
  bg(c,g,s,t,A){const W=FXS.B_mirror,o=W.geo(g),Q=o.Q,h=W.hall(g,o),dead=s.dnt!=null,p2=s.p2t!=null,u=Math.min(1,s.age/.6)*s.p*(dead?Math.max(0,Math.min(1,(3.2-s.dnt)/.6)):1);if(u<=0||!s.mm)return;const l=s.l;c.save();c.globalAlpha=Math.ceil(u*3)/3;
   c.fillStyle='#5e5690';c.fillRect(-g.W,-400,3*g.W,h.y0+400);c.drawImage(h.B,h.x0,h.y0);
   o.ms.forEach((m,i)=>{const st=s.mm[i],sh=dead&&s.shd&&s.shd[i];c.save();c.clip(m.clip);
    if(sh){c.fillStyle='#1a0d26';c.fillRect(m.x-(o.w2+2)*Q,m.gy,(2*o.w2+4)*Q,m.gh*Q);m.rows.forEach((hw,j)=>{if(hw==null)return;for(const sd of[-1,1])for(let k=0;k<3;k++)if(fhs(i*7+j,k+sd*3)>.4+k*.2)fxR(c,m.x+sd*(hw-k)*Q,m.gy+j*Q,Q,k?'#7a72aa':'#c8c2e2');});c.restore();return;}
    const ph=(t*.35+i*.37)%1.6;if(ph<1)m.rows.forEach((hw,j)=>{if(hw==null)return;const x=m.x+Math.round((-hw-6+ph*(2*hw+12)-j*.5))*Q;c.globalAlpha=Math.ceil(u*3)/3*.35;c.fillStyle='#ffffff';c.fillRect(x,m.gy+j*Q,3*Q,Q);}); /* a shine sweeps the glass */
    c.globalAlpha=Math.ceil(u*3)/3;const isC=s.cm===i&&!s.ds;
    if(l.can&&!isC){const wl=st.wl>=0&&!dead?st.wl:(l.l||0),dx=(l.hx-(g.L+g.R)/2)*.42*(m.fl?-1:1),fx2=m.x+Math.max(-(o.w2-2)*Q,Math.min((o.w2-2)*Q,dx)),fy=l.hy,br=l.hr||12,wv=m.t===3?1+Math.sin(t*2.2+i)*.12:1,[sx,sy]=[[1,1],[1,1],[1,1],[wv,2-wv]][m.t]; /* the user's ask: true size, at the height of the fruit in your hand, moving as you move it, so it is hard to tell which is real */
     const gs=st.gl>0&&fst(t,20)%2;c.save();c.imageSmoothingEnabled=false;c.translate(fq(fx2+(gs?(fhs(i,fst(t,20))-.5)*10*g.K:0),Q),fq(fy,Q));c.scale(sx,sy);drawFruit(c,0,0,br,wl);c.restore();
     c.globalAlpha=Math.ceil(u*3)/3*.08;c.fillStyle='#c8c2e2';c.fillRect(m.x-(o.w2+2)*Q,m.gy,(2*o.w2+4)*Q,m.gh*Q);c.globalAlpha=Math.ceil(u*3)/3;} /* your fruit (and some of the time the wrong one) */
    if(isC){const P=W.PO[s.cp]?s.cp:'laugh0';let pose=P;if(P.startsWith('laugh'))pose='laugh'+(fst(t,6)%2);else if(P.startsWith('wave'))pose='wave'+(fst(t,3)%2);else if(P.startsWith('jug'))pose='jug'+(fst(t,4)%2);const mp=W.cl(pose,m.fl,p2),fu=s.cs===0?Math.min(1,s.ct/.28):s.cs===2?Math.max(0,1-s.ct/.25):1,cx2=m.x+(s.cxo||0)*(o.w2-1)*Q,cy2=m.gy+17*Q+(pose.startsWith('laugh')&&fst(t,6)%2?Q:0);
     fxBlobI(c,cx2,cy2,Q,fu<1?fxFade(mp,fu):mp,s['cb'+i]||(s['cb'+i]={}));
     if(pose.startsWith('jug')&&l.can){const n=fst(t,4);for(let k=0;k<3;k++){const a=Math.PI*(.15+.35*((k+n)%3)),jx=cx2+Math.cos(a+Math.PI)*6*Q*(m.fl?-1:1),jy=cy2-3*Q-Math.sin(a)*9*Q;drawFruit(c,fq(jx,Q),fq(jy,Q),2.4*Q,l.l||0);}} /* juggling your fruit */
     c.globalAlpha=Math.ceil(u*3)/3*.16;c.fillStyle='#c8c2e2';c.fillRect(m.x-(o.w2+2)*Q,m.gy,(2*o.w2+4)*Q,m.gh*Q);c.globalAlpha=Math.ceil(u*3)/3;}
    if(p2){const sd=i*3.7,ix=m.x+(fhs(sd,1)-.5)*o.w2*Q,iy=m.gy+(.2+fhs(sd,2)*.4)*m.gh*Q;for(let k=0;k<5;k++){const a=sd+k*1.26,len=(6+fhs(sd,k)*10)*Q,mx=ix+Math.cos(a)*len*.5+Math.sin(a)*2*Q,my=iy+Math.sin(a)*len*.5;fxLn(c,ix,iy,mx,my,Q,'#ffffff');fxLn(c,mx,my,ix+Math.cos(a)*len,iy+Math.sin(a)*len,Q,'#5a4a7a');}} /* phase 2: cracked */
    c.restore();});
   if(l.can&&!dead){c.save();c.beginPath();c.rect(-g.W,-400,3*g.W,o.ct+400-Q);c.clip();const pw=o.pitch*Q,dx=l.hx-(g.L+g.R)/2;for(let n=0;n<3;n++){const d=Math.pow(1.6,n+.5),y=o.vy-(o.vy-o.ct)*d;for(let k=-4;k<=4;k++){const x=o.cx+k*pw*d+dx*.42*d*(k&1?-1:1),r=(l.hr||12)*Math.min(1.6,.55*d);c.save();c.translate(fq(x,Q),fq(y,Q));c.scale(1,-.7);drawFruit(c,0,0,r,(s.mm[(k+40)%s.mm.length]||{}).wl>=0?s.mm[(k+40)%s.mm.length].wl:(l.l||0));c.restore();}}c.globalAlpha=Math.ceil(u*3)/3*.22;c.fillStyle='#968ec2';c.fillRect(-g.W,-400,3*g.W,o.ct+400-Q);c.restore();} /* the user's ask: the ceiling reflects your fruit too, upside down */
   const by=o.ct,ch=fst(t,8);for(let x=fq(-.45*g.W,Q),i=0;x<1.45*g.W;x+=4*Q,i++){const on=(i+ch)%3===0,rd=p2&&fst(t+i*.3,7)%3===0;fxR(c,x,by,Q,rd?'#ff3030':on?'#fff6b8':'#a86a1a');} /* marquee bulbs chasing along the valance */
   c.restore();},
  front(c,g,s,t,A){const W=FXS.B_mirror,P=g.P,u=Math.min(1,s.age/.8),dead=s.dnt!=null,l=s.l;c.save();
   if(!dead||s.dnt<.6){const a=(dead?1-s.dnt/.6:u)*.55;c.globalAlpha=a;const ax=fq(g.W/2,g.P),ph=fst(t,8);for(let y=fxRim(g)-60;y<g.bot;y+=g.P){const k=Math.round(y/g.P)+ph;if(k%4<2)fxR(c,ax,y,g.P,k%8<2?'w':'b');}} /* the mirror axis */
   if(l.can&&!dead){const gx=g.W-l.hx,gy=l.hy;c.globalAlpha=.35*u;drawFruit(c,gx,gy,l.hr,l.l||0);c.globalAlpha=.8*u;for(let k=1;k<12;k++){const v=k/12,x=gx+(l.hx-gx)*v,y=gy-Math.sin(v*Math.PI)*28-6;if(k%2)fxR(c,x,y,g.P,'b');}} /* the ghost of your finger */
   if(s.ds){const o=W.geo(g),Q=o.Q,d=s.ds,p=W.dpos(s,g),dir=d.ex>d.sx?1:-1,pose='run'+(fst(d.t,12)%3),mp=W.cl(pose,dir<0,s.p2t!=null);
    if(d.t>.3&&d.t<.62&&d.a.f){const fl=d.a.f;c.globalAlpha=1;drawFruit(c,p[0]+dir*13*Q,p[1]+6*Q,(d.a.r||10)*.7,fl.l||0);} /* carrying the first fruit */
    for(let k=3;k>=1;k--){const q=W.dpos(Object.assign({},s,{ds:Object.assign({},d,{t:Math.max(0,d.t-k*.05)})}),g);c.globalAlpha=.18*(4-k);fxBlobI(c,q[0],q[1]-12*Q,Q,mp,s['dg'+k]||(s['dg'+k]={}));} /* mirror afterimages */
    c.globalAlpha=1;fxBlobI(c,p[0],p[1]-12*Q,Q,mp,s.dcb||(s.dcb={}));}
   c.restore();},
  ev(s,n,o,A,g){if(!s.l.p||s.dnt!=null)return;const W=FXS.B_mirror,G=W.geo(g),Q=G.Q;
   if(n==='mswap'){const lx=g.sw?g.sw(0,0)[0]:0,rx=g.sw?g.sw(g.W,0)[0]:g.W,fromL=Math.random()<.5,[a,b]=fromL?[o.a,o.b]:[o.b,o.a],side=ms=>G.ms.filter(m=>m.x>lx&&m.x<rx&&(fromL?m.x<G.cx:m.x>G.cx)),side2=G.ms.filter(m=>m.x>lx&&m.x<rx&&(fromL?m.x>G.cx:m.x<G.cx)),m1=side()[0]||G.ms[0],m2=side2[side2.length-1]||G.ms[G.ms.length-1];
    s.ds={t:0,a,b,sx:m1.x,sy:m1.gy+20*Q,ex:m2.x,ey:m2.gy+20*Q};s.dm2=G.ms.indexOf(m2);s.cm=-1;s.dhs=-1;A.burst(m1.x,m1.gy+14*Q,['w','i','P'],14,{v:160,T:.5});}
   if(n==='mswapd')for(const f of[o.a,o.b]){A.burst(f.x,f.y,['w','i','P','m'],12,{v:150,T:.5});A.add({k:'fn',x:f.x,y:f.y,T:.35,ly:1,r:f.r,d:(c,q,g)=>{const P=g.P,rr=q.r+P*(2+Math.floor(q.t*10));for(let a=0;a<Math.PI*2;a+=P/rr)if(Math.floor(a*8)%2===0)fxR(c,q.x+Math.cos(a)*rr,q.y+Math.sin(a)*rr,P,'#ffffff');}});}}}});

/* ---------- bosses, batch 4 (v1.81) ---------- */
/* shared: a rim prop drops in with a bounce over its first 0.6 s (fxDrop = the y offset), fxPt = a cell painter at an origin, fxEl = a filled ellipse in cells (fn(i,j,edge) = its colour) */
const fxDrop=(s,P,T=.6)=>{const u=Math.min(1,(s.age||0)/T);return u<1?-Math.round(Math.pow(1-u,2)*40)*P:0;},fxPt=(c,x0,y0,P)=>(i,j,col,w,h)=>fxR(c,x0+i*P,y0+j*P,P,col,w,h);
function fxEl(c,x0,y0,P,rx,ry,fn){const d=(a,b)=>(a*a)/(rx*rx+rx*.7)+(b*b)/(ry*ry+ry*.7)<=1;for(let j=-ry-1;j<=ry+1;j++)for(let i=-rx-1;i<=rx+1;i++){if(!d(i,j))continue;const col=fn(i,j,!d(i+1,j)||!d(i-1,j)||!d(i,j+1)||!d(i,j-1));if(col)fxR(c,x0+i*P,y0+j*P,P,col);}}
Object.assign(FXD,{
oqA:`
......k.k.k......
.....kykykyk.....
.....kyyyyyk.....
.....kyrybyk.....
....kNNNNNNNk....
...kNNfffffNNk...
...kNfkfffkfNk...
...kNfffffffNk...
...kNffrrrffNk...
....kNfffffNk....
.....kkfffkk.....
..kPPkwwwwwkPPk..
.kPPkwkwwkwwkPPk.
.kPVkrrrgrrrkVPk.
kPVkrrrrgrrrrkVPk
kPVkrrrrrgrrrkVPk
kPVkRrrrrrgrrkVPk
kPVkRrrrrrrgrkVPk
kPVkRRrrrrrrrkVPk
kPVkRRrrrrrrRkVPk
kPVkRRRrrrrRRkVPk
kVVkkkkkkkkkkkVVk
.kkk.........kkk.`,
oqB:`
......k.k.k......
.....kykykyk.....
.....kyyyyyk.....
.....kyrybyk.....
....kNNNNNNNk....
...kNNfffffNNk...
...kNfkkfkkfNk...
...kNfffffffNk...
...kNffrrrffNk...
....kNfffffNk....
.....kkfffkk.....
..kPPkwwwwwkPPk..
.kPPkwkwwkwwkPPk.
.kPVkrrrgrrrkVPk.
kPVkrrrrgrrrrkVPk
kPVkrrrrrgrrrkVPk
kPVkRrrrrrgrrkVPk
kPVkRrrrrrrgrkVPk
kPVkRRrrrrrrrkVPk
kPVkRRrrrrrrRkVPk
kPVkRRRrrrrRRkVPk
kVVkkkkkkkkkkkVVk
.kkk.........kkk.`,
rtA:`
....kkkkk....
..kkrrwrrkk..
.krwwrrrrrrk.
krrwwrrrwwrrk
krrrrrrrwwrrk
krwwrrrrrrrrk
krwwrrrrrwrRk
.kccccccccck.
..kkkkkkkkk..
...kccccck...
...kckckck...
...kccccck...
...kckkkck...
...kccccck...
..kkkkkkkkk..`,
auS:`
...kkkkkk...
..kNNNNNNk..
.kNNNNNNNNk.
.kNfffffNNk.
.kkkkkkkkkk.
.kfkbbkbbkfk
.kfkkkfkkkfk
..kfffffffk.
..kffkrkffk.
...kffffffk.
....kwwwk...
..kkUwwwUkk.
.kUUUwrwUUUk
.kUUUwrwUUUk
.kUUUUrUUUUk
.kUUUUUUUUUk
..kUUUkUUUk.
..kUUk.kUUk.
.kkkk...kkkk`,
auA:`
...kkkkkk...
..kNNNNNNk..
.kNNNNNNNNk.
.kNfffffNNk.
.kkkkkkkkkk.
.kfkhhkhhkfk
.kfkkkfkkkfk
..kfffffffk.
..kffkkkffk.
...kffffffk.
....kwwwk...
..kkUwwwUkk.
.kUUUwrwUUUk
.kUUUwrwUUUk
.kUUUUrUUUUk
.kUUUUUUUUUk
..kUUUkUUUk.
..kUUk.kUUk.
.kkkk...kkkk`,
ldA:`
..k.....k..
...k...k...
...kkkkk...
...kwkwk...
..kkkkkkk..
kkqqrkrrRkk
.kqkrkrkRk.
kkrrrkrrRkk
.krkrkrkRk.
kkkrrkrRkkk
...kkkkk...`,
ldB:`
..k.....k..
...k...k...
...kkkkk...
...kwkwk...
k.kkkkkkk.k
.kqqrkrrRk.
kkqkrkrkRkk
.krrrkrrRk.
kkrkrkrkRkk
..krrkrRk..
...kkkkk...`,
ldC:`
..k.....k..
...k...k...
...kkkkk...
...kwkwk...
..kkkkkkk..
.kqqrkrrRk.
.kqgrkrgRk.
.krrrkrrRk.
.krgrkrgRk.
..krrkrRk..
...kkkkk...`});
FXD.rtV=FXD.rtA.replace(/r/g,'V').replace(/R/g,'x').replace(/w/g,'l');FXD.rtD=FXD.rtA.replace(/[rR]/g,'D').replace(/[wc]/g,'s'); /* the toadstool rotten (phase 2) and shrivelled (beaten) */
Object.assign(FXS,{
 /* The Glutton (v1.100, the user's pick of four: the Great Grub): a giant red caterpillar arches over the jar from behind, its tail behind the left of the glass, its front legs hooked over the right rim and its neck reared up like a cobra; a front-facing head with glowing eyes that follow the fruit in hand, curled horns and big serrated mandibles. The meals alternate (the user's ask): on one its head dives into the jar on the neck (it follows the engine's boss caterpillar, which is not drawn then: cat.gi), chews the fruit and pulls back, and a lump runs down its body to the tail, then a burp; on the next a small red caterpillar crawls in while it watches and laughs. Phase 2: it roars and shakes the jar, silk webs the top corners, its bristles grow red-tipped, its eyes go red. Beaten: it recoils, withers to a dry husk and crumbles from the tail. Built cell by cell each frame on the boss grid: bm = the arch, drawn behind the jar (bg), fm = the front legs, neck and head (front) */
 B_glut:{
  pal(p2,h){const L={C:'#d62f42',H:'#ff7262',S:'#8a1830',K:'#4e0c1e',Y:'#ffd43b',X:'#2a1a3a',T:p2?'#ff4d4d':'#ffd43b',h:'#7a1e2e',j:'#b03a48',q:'#4e1222',O:'#fb8500',E:p2?'#ff3030':'#ffe066',e:p2?'#ff8a5c':'#e09600',m:'#5a3018',n:'#c8803e',w:'#fff2d8',M:'#3a0814',G:'#b6e36a'},D={C:'#9a7a52',H:'#c8a878',S:'#6a5236',K:'#3e2e1e',Y:'#b8a070',X:'#3e2e1e',T:'#8a7050',h:'#5a4632',j:'#7a6446',q:'#3e2e1e',O:'#8a6a42',E:'#5a4a36',e:'#4a3a2a',m:'#4a3a2a',n:'#7a6446',w:'#c8b89a',M:'#3e2e1e',G:'#8a7a50'};if(h<=0)return L;const o={};for(const k in L)o[k]=fxHx(L[k],D[k],Math.min(1,h));return o;},
  /* the frame: cells from the jar's left edge on the rim; S = the front segment on the right rim, H0 = the head's centre at rest (its mouth is 9 cells below) */
  G(g){const Q=fxBP(g),Wc=Math.round((g.R-g.L)/Q);return{Q,x0:fq(g.L,Q),rim:fq(fxRim(g),Q),Wc,S:[Math.round(.87*Wc),-6],H0:[Math.round(.66*Wc),-24]};},
  /* where the engine's giant meal starts and ends: the mouth at rest, in px */
  home(g){const o=FXS.B_glut.G(g);return{x:o.x0+o.H0[0]*o.Q,y:o.rim+(o.H0[1]+12)*o.Q};},
  tick(s,g,dt,A){bossT(s,dt);const o=FXS.B_glut.G(g),Q=o.Q,l=s.l,ct=l.cat&&l.cat.gi?l.cat:null,dead=s.dnt!=null,p2=s.p2t!=null,dn=dead?s.dnt:0;if(s.p>0)fxRX('B_glut',.87,70,g,1);
   let tx=o.H0[0],ty=o.H0[1],md='idle';
   if(dead){md='dead';if(dn<.7)ty-=6;else{const u=Math.min(1,(dn-.7)/.9);tx=o.H0[0]+(o.S[0]-10-o.H0[0])*u;ty=o.H0[1]-6+(o.S[1]-4-(o.H0[1]-6))*u;}}
   else if(ct){md=ct.st==='eat'?'eat':ct.st==='out'?'back':'dive';tx=(ct.x-o.x0)/Q;ty=(ct.y-o.rim)/Q-12;}
   else if(p2&&s.p2t<1.6){md='roar';ty-=8;tx+=2;}
   else if(l.n===1&&l.gn){md='rear';ty-=6;tx+=3;}
   else if(s.lf>0)md='laugh';
   if(s.lf>0)s.lf-=dt;s.md=md;if(s.hx==null||!s.age||s.age<dt*1.5){s.hx=tx;s.hy=ty;}const sp=(ct?240:md==='dead'?14:30)*dt;s.hx=fxA(s.hx,tx,sp);s.hy=fxA(s.hy,ty,sp);
   const mx=o.x0+Math.round(s.hx)*Q,my=o.rim+(Math.round(s.hy)+13)*Q;
   /* the gulp: a lump runs from the head to the tail, a burp once it is down the neck */
   if(s.gl!=null){s.gl+=dt;if(s.gl>.9&&!s.bp){s.bp=1;FXS.B_glut.burp(A,mx,my-4*Q);}if(s.gl>3.2)s.gl=null;}
   /* drool drips from the mouth while it waits */
   if(!dead&&!ct&&!RMO&&(md==='idle'||md==='rear'||md==='laugh')){s.dr=(s.dr==null?1.5:s.dr)-dt;if(s.dr<=0){s.dr=(md==='rear'?1:2.2)+Math.random()*1.4;const dx=Math.random()<.5?-2:1;A.add({k:'fn',x:mx+dx*Q,y:my-Q,vx:0,vy:0,g:0,T:.5,d:(c,q,g2)=>{const P=fxBP(g2),n=1+Math.floor(q.t/.17);for(let k=0;k<n;k++)fxR(c,q.x,q.y+k*P,P,k===n-1?'G':'l');},end:(A2,g2,q)=>A2.add({k:'sq',x:q.x,y:q.y+3*fxBP(g2),vx:0,vy:40,g:520,T:1.1,col:'l',s:2,fy:g2.bot-6})});}}
   /* phase 2: the roar shakes the jar and it spits silk at the top corners */
   if(p2&&!dead&&s.p2t>.35&&!s.rr){s.rr=1;A.jsA=3*g.K;A.jsT=.5;A.burst(mx,my,['w','c','s'],16,{v:200,vy:-40,g:200,T:.7});}
   /* beaten: it crumbles from the tail, a puff of dust per segment */
   if(dead&&dn>1.7&&s.sg){const n=s.sg.length,k=Math.min(n,Math.floor((dn-1.7)/1.1*n));s.cr=s.cr||0;while(s.cr<k){const p=s.sg[s.cr];if(p)A.burst(p[0],p[1],['n','N','D','s'],s.cr===n-1?22:8,{v:s.cr===n-1?150:90,vy:-30,g:260,T:.8,w:p[2]});s.cr++;}}},
  burp(A,x,y){A.add({k:'fn',x,y,vy:-45,T:1.6,fa:.5,sw:6,sf:3,d:(c,q,g,t,x)=>{const P=fxBP(g),k=Math.min(3,1+Math.floor(q.t/.1));for(const[dx,dy,r]of[[-5,1,4],[4,0,5],[0,-4,4]].slice(0,k))fxEl(c,fq(x+dx*P,P),fq(q.y+dy*P,P),P,r,r-1,(i,j,e)=>e?'k':j<-r+2?'w':i+j>r?'g':'l');if(k>=3)T(c,'BURP!',x,q.y,18,'#2a1a3a','center',FD);}});},
  build(s,g,t){if(s.bf===t&&s.bv)return s.bv;const o=FXS.B_glut.G(g),Q=o.Q,Wc=o.Wc,dead=s.dnt!=null,dn=dead?s.dnt:0,p2=s.p2t!=null,md=s.md||'idle',hk=dead?Math.ceil(Math.max(0,Math.min(1,(dn-.7)/.9))*3)/3:0,C=FXS.B_glut.pal(p2,hk),l=s.l;
   const bob=RMO?0:fst(t,1.6)%2,tense=md==='rear'||md==='roar'||(dead&&dn<.7),ten=tense?-3:0,shr=dead?Math.min(1,Math.max(0,(dn-.7)/.9)):0,S=o.S,st=(m,i,j,v)=>m.set(Math.round(i)+','+Math.round(j),v);
   /* the arch: a cubic from the tail (behind the jar, left) over the sky to S */
   const T0=[.08*Wc,8],C1=[.05*Wc,-46+ten],C2=[.7*Wc,-58+ten-bob],bz=v=>{const a=1-v;return[a*a*a*T0[0]+3*a*a*v*C1[0]+3*a*v*v*C2[0]+v*v*v*S[0],a*a*a*T0[1]+3*a*a*v*C1[1]+3*a*v*v*C2[1]+v*v*v*S[1]];};
   const pts=[[T0[0],T0[1],0]];let Ls=0,pv=T0;for(let k=1;k<=90;k++){const p=bz(k/90);Ls+=Math.hypot(p[0]-pv[0],p[1]-pv[1]);pts.push([p[0],p[1],Ls]);pv=p;}
   const at=d=>{for(let k=1;k<pts.length;k++)if(pts[k][2]>=d){const a=pts[k-1],b=pts[k],u=(d-a[2])/((b[2]-a[2])||1);return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];}return S;};
   /* the neck: a quadratic from S to the head, bowing out to the right and up over the rim */
   const hx=Math.round(s.hx==null?o.H0[0]:s.hx),hy=Math.round(s.hy==null?o.H0[1]:s.hy),sh=(md==='roar'||(dead&&dn<.7))&&!RMO?(fst(t,12)%2?1:-1):0,lau=md==='laugh'&&!RMO?fst(t,9)%2:0,chw=md==='eat'&&!RMO&&fst(t,6)%2===0?1:0,X=hx+sh,Y=hy+lau+chw;
   const K1=[S[0]+4,Math.min(Y-3,-14)],qz=v=>{const a=1-v;return[a*a*S[0]+2*a*v*K1[0]+v*v*X,a*a*S[1]+2*a*v*K1[1]+v*v*Y];};let Ln=0,qp=S;for(let k=1;k<=24;k++){const p=qz(k/24);Ln+=Math.hypot(p[0]-qp[0],p[1]-qp[1]);qp=p;}
   const SP=7.2,nN=Math.max(4,Math.ceil(Ln/4.4)),all=[];for(let d=Ls-SP;d>-1;d-=SP)all.unshift({p:at(Math.max(0,d)),r:3.4+2.7*Math.min(1,d/(3*SP)),dh:Ln+Ls-d,b:1});all.push({p:S,r:6.2,dh:Ln,b:0,S:1});for(let k=1;k<nN;k++){const v=k/nN;all.push({p:qz(v),r:5.8-1.1*v,dh:(1-v)*Ln,b:0});}
   let lx=0,ly=0;{let tx2=null,ty2=null;if(md==='dive'||md==='eat'){ly=1;}else if(l.cat&&!l.cat.gi){tx2=l.cat.x;ty2=l.cat.y;}else if(l.hx!=null){tx2=l.hx;ty2=l.hy;}if(tx2!=null){const dx=(tx2-(o.x0+X*Q))/Q,dy=(ty2-(o.rim+Y*Q))/Q;lx=dx<-8?-1:dx>8?1:0;ly=dy>4?1:0;}}
   const gl=s.gl!=null?s.gl*62:-99,cr=dead?s.cr||0:0,Cc=[.45*Wc,-6],wig=RMO?0:fst(t,3),op=md==='dive'||md==='roar'?1:md==='eat'?(chw?0:.9):md==='rear'?(RMO||fst(t,6)%2?1:.5):md==='laugh'?(lau?.6:.15):md==='back'?0:md==='dead'?(dn<.7?1:.35):.2+.2*(RMO?0:fst(t,1.3)%2),sw=RMO?0:fst(t,2)%2,fl=dead&&dn<.7&&!RMO&&fst(t,10)%2,sr=Math.round(shr*6);
   /* rebuilt only when something in them changes, so a still pose makes no garbage (a map a frame cost 50 to 100 ms GC pauses) */const ak=[bob,ten,wig,p2,hk,cr,sr,gl>Ln-8?Math.round(gl):-1].join(),fk=[cr,hk,sr,p2,wig,ten,X,Y,md,op,sw,lx,ly,RMO?0:fst(t,4)%2,fl,gl<Ln+8?Math.round(gl):-1].join(),nA=s.ak!==ak,nF=s.fk!==fk,bm=nA?new Map():s.bm0,fm=nF?new Map():s.fm0;s.ak=ak;s.fk=fk;s.bm0=bm;s.fm0=fm;
   const disc=(m,q,k)=>{const r=Math.max(2,q.r*(1-shr*.18)+1.8*Math.max(0,1-Math.abs(q.dh-gl)/7)),cx=q.p[0],cy=q.p[1];
    fxMD(m,cx,cy,r,(i,j)=>{const dd=i*i+j*j;return dd>(r-1)*(r-1)?C.K:i+j<-r*.6?C.H:j>r*.42?C.S:C.C;});
    const sx=Math.round(cx-r*.25),sy=Math.round(cy+r*.12);if(r>=4.5){for(const[i,j]of[[0,-1],[-1,0],[1,0],[0,1]])st(m,sx+i,sy+j,C.Y);st(m,sx,sy,C.X);}else st(m,sx,sy,C.Y);
    if(r<3)return;let nx=cx-Cc[0],ny=cy-Cc[1];const nl=Math.hypot(nx,ny)||1;nx/=nl;ny/=nl;const Lb=((p2?6:4)+(tense?1:0))*(1-shr*.6),a0=Math.atan2(ny,nx);
    for(const da of[-.55,0,.55]){const a=a0+da+.12*Math.sin(k*1.7+wig),ca=Math.cos(a),sa=Math.sin(a);for(let d=r-1;d<=r+Lb;d+=.7)st(m,cx+ca*d,cy+sa*d,d>r+Lb-1.6?C.T:C.X);}};
   for(let k=cr;k<all.length;k++){const q=all[k];if(q.b){if(nA)disc(bm,q,k);}else if(nF){if(q.S){for(const lx of[-4,-1,2,5]){for(let j=S[1]+4;j<=2;j++)st(fm,S[0]+lx,j,C.X);st(fm,S[0]+lx-1,2,C.n);st(fm,S[0]+lx,3,C.n);}}disc(fm,q,k);}}
   if(dead){s.sg=all.map(q=>[o.x0+q.p[0]*Q,o.rim+q.p[1]*Q,q.r*Q]);s.sg.push([o.x0+X*Q,o.rim+Y*Q,16*Q]);}
   /* the head, facing out: horns, a capsule with an orange V, angry glowing eyes that follow the fruit, small eyes under them, serrated mandibles that open, chew and drool */
   if(nF&&cr<=all.length){ /* the head crumbles last */const bul=md==='back'?1:0,m=fm;
    for(const sd of[-1,1])[[4,-8],[5,-9],[5,-10],[6,-11],[7,-12],[8,-12+(sd>0?sw:1-sw)],[9,-11+(sd>0?sw:1-sw)]].forEach(([i,j],k)=>{const v=k>4?C.T:k%2?C.O:C.q;st(m,X+sd*i-(sd<0?1:0),Y+j+(dead?Math.round(shr*3):0),v);if(k<4)st(m,X+sd*(i+1)-(sd<0?1:0),Y+j+(dead?Math.round(shr*3):0),v);});
    const rx=10+bul,ry=9;for(let j=-ry;j<=ry;j++)for(let i=-rx-1;i<=rx;i++){const u=(i+.5)*(i+.5)/(rx*rx+.6)+j*j/(ry*ry+.5);if(u<=1)st(m,X+i,Y+j,u>.88?C.X:u>.72?C.q:(i+4)*(i+4)+(j+5)*(j+5)<6?C.j:C.h);}st(m,X-6,Y-6,C.H);st(m,X-5,Y-7,C.H);
    for(const[i,j]of[[0,-8],[-1,-8],[0,-7],[-1,-7],[0,-6],[-1,-6],[0,-5],[-1,-5],[-2,-4],[1,-4],[-3,-3],[2,-3],[-4,-2],[3,-2]])st(m,X+i,Y+j,C.O);
    const shut=hk>=.66,fl=dead&&dn<.7&&!RMO&&fst(t,10)%2;for(const sd of[-1,1]){const e=(i,j,v)=>st(m,X+(sd<0?i:-i-1),Y+j,v);
     for(let i=-9;i<=-5;i++)e(i,-3,C.X);e(-4,-2,C.X);e(-3,-1,C.X);
     if(shut){for(let i=-8;i<=-4;i++)e(i,-1,C.X);}else{const E=fl?C.w:C.E;for(let i=-8;i<=-5;i++)e(i,-2,E);for(let i=-8;i<=-4;i++)e(i,-1,E);for(let i=-7;i<=-4;i++)e(i,0,E);const pc=-6+(sd<0?lx:-lx);e(pc,ly?-1:-2,C.X);e(pc,ly?0:-1,C.X);if(!hk)e(-8,-2,p2?'#ffd0c0':C.w);}
     e(-9,2,shut?C.X:C.e);e(-8,3,shut?C.X:C.e);e(-9,4,shut?C.X:C.e);}
    if(op>.3){const mh=Math.round(op*3);for(let j=7;j<=9+mh;j++){const w=j===9+mh?2:j===7?3:4;for(let i=-w;i<w;i++)st(m,X+i,Y+j,C.M);}st(m,X-3,Y+9+mh,C.G);st(m,X-3,Y+10+mh,C.G);if(!RMO&&fst(t,4)%2)st(m,X-3,Y+11+mh,C.G);st(m,X+2,Y+9+mh,C.G);}
    const cl=[[-7,6],[-7,8],[-6,10],[-5,12],[-3,13],[-2,14]],on=[[-7,6],[-9,8],[-10,10],[-10,12],[-9,14],[-7,15]],wd=[3,3,3,2,2,1];for(const sd of[-1,1])for(let k=0;k<6;k++){const px=Math.round(cl[k][0]+(on[k][0]-cl[k][0])*op),py=Math.round(cl[k][1]+(on[k][1]-cl[k][1])*op),b=(i,j,v)=>st(m,X+(sd<0?i:-i-1),Y+j,v);for(let q=0;q<wd[k];q++)for(const dj of[0,1])b(px+q,py+dj,q===0||dj===1&&k<5?C.m:C.n);if(k>=1&&k<=4&&op>.15)b(px+wd[k],py+1,C.w);if(k===5)b(px,py+1,C.w);}}
   s.bf=t;return s.bv={bm,fm,x0:o.x0,rim:o.rim,Q};},
  /* behind the jar: the arch */
  bg(c,g,s,t){const V=FXS.B_glut.build(s,g,t),u=Math.min(1,s.age/1.4);c.save();c.globalAlpha=s.p;fxBlobI(c,V.x0,V.rim,V.Q,fxFade(V.bm,u),s.cb||(s.cb={keep:1}));c.restore();},
  /* in the jar: chewed leaves pressed on the glass, behind the fruit */
  back(c,g,s,t){const u=fxArU(s);if(u<=0)return;const Q=g.P,key='glutlf|'+g.L+'|'+g.R+'|'+g.top+'|'+g.bot+'|'+Q;let cv=FXSC[key];if(!cv){cv=document.createElement('canvas');cv.width=Math.ceil(g.W);cv.height=Math.ceil(g.bot+Q*4);const x=cv.getContext('2d'),top=fxRim(g)+10,H=g.bot-top,Wd=g.R-g.L;
    const leaf=(bx,by,an,len,wd,bites)=>{const ca=Math.cos(an),sa=Math.sin(an),R=len+wd+2;for(let dj=-R;dj<=R;dj++)for(let di=-R;di<=R;di++){const a=di*ca+dj*sa,b=-di*sa+dj*ca;let col=null;if(a<0&&a>-3&&Math.abs(b)<.8)col='#3c7a2a';else if(a>=0&&a<=len){const w=wd*Math.pow(Math.sin(Math.PI*Math.min(1,a/len+.04)),.7);if(Math.abs(b)<=w&&!bites.some(([ba,bb,br])=>(a-ba)*(a-ba)+(b-bb)*(b-bb)<br*br)){col=Math.abs(b)<.7?'#3c7a2a':Math.abs(b)>w-1.1?'#2a5a1e':((a-Math.abs(b)*.9)%5+5)%5<.8?'#4a8a32':b<0?'#7bc950':'#5aa83a';}}if(col){const px=bx+di*Q,py=by+dj*Q;if(px>=g.L&&px<g.R&&py<g.bot){x.fillStyle=col;x.fillRect(fq(px,Q),fq(py,Q),Q,Q);}}}};
    leaf(g.L+Q,top+H*.62,-.55,22,7,[[8,6.5,3],[15,-5,2.5]]);leaf(g.R-Q,top+H*.3,Math.PI+.6,18,6,[[10,-5,3]]);leaf(g.L+Wd*.62,g.bot-Q,-Math.PI+.25,24,7,[[6,6,3],[16,6,2.5],[12,-6,2]]);FXSC[key]=cv;}
   c.save();c.globalAlpha=Math.ceil(u*3)/3*.5;c.drawImage(cv,0,0);c.restore();},
  /* over the fruit: phase 2's silk in the top corners, then the front legs, neck and head */
  front(c,g,s,t){const V=FXS.B_glut.build(s,g,t),dead=s.dnt!=null,u=Math.min(1,s.age/1.4);c.save();
   if(s.p2t!=null){const sk=Math.min(1,Math.max(0,(s.p2t-.5)/.5))*(dead?Math.max(0,1-s.dnt/1.2):1);if(sk>0){const P=g.P,top=fxRim(g)+10,H=g.bot-top,Wd=g.R-g.L;c.globalAlpha=s.p*Math.ceil(sk*3)/3*.6;
    for(const sd of[0,1]){const cx=sd?g.R:g.L,f=sd?-1:1;for(const[a,b]of[[.12,.16],[.22,.27],[.34,.38]]){const ax=cx,ay=top+H*a,bx=cx+f*Wd*b,by=top,kx=cx+f*Wd*b*.32,ky=top+H*a*.32;for(let v=0;v<=1;v+=P/(Wd*b+H*a)*1.4){const w=1-v,px=w*w*ax+2*w*v*kx+v*v*bx,py=w*w*ay+2*w*v*ky+v*v*by;fxR(c,px,py,P,((v*40)|0)%3?'w':'s');}}
     for(let v=0;v<=1;v+=P/(Wd*.42)){fxR(c,cx+f*Wd*.42*v*.8,top+H*.4*v*.8,P,'c');}}}}
   c.globalAlpha=s.p;fxBlobI(c,V.x0,V.rim,V.Q,fxFade(V.fm,u),s.cf||(s.cf={keep:1}));c.restore();},
  ev(s,n,o,A,g){if(n!=='glut'||!s.l.p||s.dnt!=null)return;A.burst(o.x,o.y,['f','F','y'],10,{v:150,T:.5});if(o.gi){s.gl=0;s.bp=0;}else{s.lf=.9;FXS.B_glut.burp(A,o.x,o.y-(o.r||20)-4*g.P);}}},
 /* The Syrup (v1.87, a monster in the bottle, the user's ask): a big syrup bottle on the rim with a syrup creature living in it, glaring at the fruit in your hand through the glass, bubbles rising round it; a goo tendril curls out of the neck and flings a glob onto every Sticky fruit you are handed, and syrup oozes down the inside of the jar's walls. Phase 2: the glass cracks and leaks, the creature turns red-eyed and bares its teeth, a puddle spreads on the floor. Beaten: its eyes shut, the syrup drains away, the cap pops off and the bottle fades */
 B_sticky:{x(g){return fq(fxRX('B_sticky',.28,100,g),fxBP(g));},
  tick(s,g,dt,A){bossT(s,dt);const l=s.l;if(s.hp>0)s.hp-=dt;if(l.st&&!s.was&&s.dnt==null){s.hp=.5;const P=fxBP(g)*(s.sc||.9),x0=FXS.B_sticky.x(g)+(l.hx!=null&&l.hx<FXS.B_sticky.x(g)?-16:16)*P,y0=fxRim(g)-32*P,T1=.5;s.ct=0;s.tx=l.hx;A.add({k:'fn',x:x0,y:y0,vx:(l.hx-x0)/T1,vy:(l.hy-l.hr-y0-.5*900*T1*T1)/T1,g:900,T:T1,fa:1,d:(c,q,g)=>{const P=g.P;fxEl(c,fq(q.x,P),fq(q.y,P),P,2,2,(i,j,e)=>e?'k':i<0&&j<0?'y':'Y');},end:(A2,g)=>{s.ct=.01;A2.burst(l.hx,l.hy-l.hr,['Y','o','y'],8,{v:110,T:.4});}});}
   s.was=l.st;if(s.ct>0&&l.st)s.ct+=dt;if(!l.st)s.ct=0;if(s.dnt!=null&&!s.cp&&s.dnt>.9){s.cp=1;const P=fxBP(g)*(s.sc||.9),x=FXS.B_sticky.x(g);A.add({k:'fn',x,y:fxRim(g)-24*P,vx:-90,vy:-240,g:700,T:1.2,fa:.7,d:(c,q,g2)=>{const Q=fxBP(g2);fxBlob(c,fq(q.x,Q),fq(q.y,Q),Q,new Map([['-1,0','r'],['0,0','r'],['1,0','R'],['0,-1','r']]));}});}
   if(!RMO&&s.dnt==null&&Math.random()<dt*(s.p2t!=null?1.6:.7)){const P=g.P,sd=Math.random()<.5,wx=sd?g.L+2*P:g.R-3*P;A.add({k:'sq',x:wx,y:g.top+(10+Math.random()*30)*P,vy:30,g:260,T:1.4,col:'Y',ly:0,fy:g.bot-2*P});}},
  back(c,g,s,t){const P=g.P,jh=(g.bot-g.top)/P,gr=Math.min(1,s.age/6)*(s.p2t!=null?1:.55)*(s.dnt!=null?Math.max(0,1-s.dnt/1.5):1);if(gr<=0)return;c.save();c.globalAlpha=s.p;
   for(const sd of[0,1])for(let k=0;k<4;k++){const len=Math.round(jh*gr*(.25+.55*fhs(k,sd+2))),x=sd?g.R-(k===0?1:k===1?2:k===2?1:3)*P:g.L+(k===0?0:k===1?1:k===2?0:2)*P;if(k===3&&sd)continue;for(let j=0;j<len;j++)fxR(c,x,g.top+j*P,P,j===len-1?'o':(j%5===0?'y':'Y'));const bob=fst(t+k*.7,2)%3===0?1:0;fxR(c,x,g.top+(len+bob)*P,P,'o');}
   if(s.p2t!=null){const pw=Math.min(1,s.p2t/3);for(let x=g.L;x<g.R;x+=P){const h=Math.round(pw*(1.5+Math.sin(x*.07)+fhs(Math.round(x/P),9)*.8));for(let j=0;j<h;j++)fxR(c,x,g.bot-(j+1)*P,P,j===h-1?'y':'Y');}}c.restore();},
  front(c,g,s,t){const Q=fxBP(g),x=FXS.B_sticky.x(g),rim=fq(fxRim(g),Q)+fxDrop(s,Q),dead=s.dnt!=null,dn=dead?s.dnt:0,p2=s.p2t!=null,l=s.l;if(dead&&dn>2.6)return;c.save();c.globalAlpha=s.p;
   for(const f of l.sk||[]){const P=g.P;for(const k of[-1,1]){const len=2+(fst(t*.7+k+f.x*.01,3)%3);for(let j=0;j<len;j++)fxR(c,f.x+k*f.r*.45,f.y+f.r*.75+j*P,P,j===len-1?'o':'Y');}fxR(c,f.x-f.r*.3,f.y-f.r*.8,P,'y',2,1);}
   const m=new Map(),hp=s.hp>0,look=l.hx!=null?Math.sign(l.hx-x):1,BH=j=>j<=15?6:j===16?5:j===17?4:j<=21?2:j===22?3:0,mel=dead?Math.min(1,dn/1.1):0,rise=Math.min(1,s.age/1.6)*(1-mel);
   /* the bottle: glass walls, molasses inside, a label with a red drip; its cap lies on the rim */
   for(let j=1;j<=22;j++){const hw=BH(j);for(let i=-hw;i<=hw;i++){let col;if(Math.abs(i)===hw||j===1)col=i===-hw&&j>2&&j<16?'w':'j';else if(j<=13)col=j===13?'Y':i<=-hw+2?'Y':i>=hw-2?'N':'o';else col=j<=15&&i<-hw+3?'w':'i';m.set(i+','+(-j),col);}}
   for(let i=-4;i<=4;i++)for(let j=5;j<=9;j++)m.set(i+','+(-j),(j===5||j===9)?'s':'c');for(const[i,j,col]of[[0,-8,'r'],[-1,-7,'r'],[0,-7,'r'],[1,-7,'R'],[-1,-6,'R'],[0,-6,'R'],[1,-6,'R'],[-1,-7,'w']])m.set(i+','+j,col);m.set('-1,-7','w');
   if(p2&&!dead){for(const[i,j]of[[-5,-12],[-4,-11],[-4,-10],[-3,-9],[4,-14],[5,-13],[4,-12]])m.set(i+','+j,'k');const dl=1+fst(t,3)%3;for(let k=0;k<dl;k++)m.set('-7,'+(-10+k),'Y');}
   for(const[i,j,col]of[[-9,0,'R'],[-8,0,'r'],[-7,0,'r'],[-8,-1,'r']])m.set(i+','+j,col);
   /* the syrup genie: a body of syrup pouring up out of the neck, widening into a head with an evil grin; it sinks back in when beaten */
   const top=23,len=Math.round(19*rise),sway=RMO?0:t*1.7;if(len>1){for(let k=0;k<=len;k++){const v=k/19,hw=Math.round(1.5+v*v*(p2?9:8)),cx=Math.round(Math.sin(sway+v*3)*v*2.5);for(let i=-hw;i<=hw;i++){const col=i<=-hw+1?'y':i>=hw-1?'o':'Y';m.set((cx+i)+','+(-(top+k)),col);}if(k>4&&k%4===1&&hw>2){const dx=cx+((k>>2)%2?hw:-hw),dl=1+(fst(t+k,3)%3);for(let d=1;d<=dl;d++)m.set(dx+','+(-(top+k)+d),'o');}}
    const hk=len,hcx=Math.round(Math.sin(sway+hk/19*3)*hk/19*2.5),hy=-(top+hk),hw=p2?10:9;for(let j=0;j<=8;j++){const w=Math.round(hw*Math.sqrt(Math.max(0,1-Math.pow((j-3)/6,2))));for(let i=-w;i<=w;i++)m.set((hcx+i)+','+(hy-j),i<=-w+1?'y':i>=w-1?'o':'Y');}
    for(const dx of[-6,-1,4,7])m.set((hcx+dx)+','+(hy-9),'Y');
    if(rise>.6){const ey=hy-5,shut=dead&&dn>.2,pc=p2?'r':'w',pk=p2?'q':'k';for(const ex of[-5,2]){const sl=ex<0?1:-1;m.set((hcx+ex)+','+(ey-2+(ex<0?0:1)),'k');m.set((hcx+ex+1)+','+(ey-2),'k');m.set((hcx+ex+2)+','+(ey-2+(ex<0?1:0)),'k');if(shut){m.set((hcx+ex)+','+ey,'k');m.set((hcx+ex+1)+','+ey,'k');m.set((hcx+ex+2)+','+ey,'k');continue;}for(let i=0;i<3;i++){m.set((hcx+ex+i)+','+ey,pc);m.set((hcx+ex+i)+','+(ey+1),pc);}m.set((hcx+ex+1+(look>0?1:0))+','+ey,pk);m.set((hcx+ex+1+(look>0?1:0))+','+(ey+1),pk);}
     const my=hy-1,mo=hp?4:p2?3:2;for(let i=-6;i<=6;i++){const cur=Math.abs(i)>4?1:0;for(let j=0;j<mo;j++)m.set((hcx+i)+','+(my-j+cur),j===0||j===mo-1?'k':'R');if(i%2===0)m.set((hcx+i)+','+(my-mo+1+cur),'w');else m.set((hcx+i)+','+(my+cur),'w');}for(const dx of[-4,3]){const dl=1+(fst(t+dx,3)%3);for(let d=1;d<=dl;d++)m.set((hcx+dx)+','+(my+1+d),'o');}}
    /* arms: one braced on the rim, one reaching for your fruit (it flings the glob) */
    const ay=-(top+Math.round(hk*.55)),acx=Math.round(Math.sin(sway+.55*3)*.55*2.5);for(const sd of[-1,1]){const reach=sd===look||(!look&&sd>0);for(let k=0;k<=12;k++){const v=k/12,ex=reach?(hp?14:11):9,ey=reach?(hp?-6:-2):6,px=acx+sd*Math.round(4+v*ex+(reach?Math.sin(t*2+v*3)*v:0)),py=ay+Math.round(v*ey*(reach?1:1)+(reach?-Math.sin(v*Math.PI)*4:Math.sin(v*Math.PI)*-2));fxMD(m,px,py,k>10?1.2:1.7,(i,j)=>i*sd>0?'o':'Y');if(k===12)for(let f=-1;f<=1;f++){m.set((px+sd*2)+','+(py+f),'Y');m.set((px+sd*3)+','+(py+f),'o');}}if(!reach)for(let d=1;d<=2+(fst(t,3)%2);d++)m.set((acx+sd*13)+','+(ay+6+d),'o');}}
   const u=Math.min(1,s.age/1.2)*(dead&&dn>1.2?Math.max(0,1-(dn-1.2)/1.4):1);{const a=c.getTransform().a||1,Qs=Math.max(1,Math.round(Q*.9*a))/a;s.sc=Qs/Q;fxBlob(c,x,rim,Qs,fxFade(m,u));}c.restore();}, /* the user's ask (v1.99): 90% of the boss grid, one fixed size since v1.101's boss sky gives it room; the cell is rounded to whole device pixels so no seams show. s.sc is the scale, read by tick for where the glob is flung from */
  top(c,g,s,t){const l=s.l;if(!l.st||!(s.ct>0)||s.dnt!=null)return;const Q=g.P;c.save();c.globalAlpha=s.p;for(let k=0;k<4;k++){const a=Math.PI*(.2+k*.2),dx=Math.cos(a)*l.hr*.8,dy=Math.sin(a)*l.hr*.8,len=1+Math.min(3,Math.floor(s.ct*3+k)%4);fxR(c,l.hx+dx,l.hy+dy-Q,Q,'Y',2,1);for(let j=0;j<len;j++)fxR(c,l.hx+dx,l.hy+dy+j*Q,Q,j===len-1?'o':'Y');}fxR(c,l.hx-l.hr*.5,l.hy-l.hr*.7,Q,'y',2,1);fxR(c,l.hx-l.hr*.2,l.hy-l.hr*.9,Q,'Y',3,1);c.restore();}},
 /* The Swarm (v1.108, the user's design: just a swarm, no face or body): insects of every kind (gnats, flies, wasps, mosquitoes, moths, dragonflies, locusts, beetles) in a cloud that roams over the jar as the old gnat cloud did; a few carry the fruit in your hand and a stream dives after every drop. The score is its health: as it climbs, the swarm spreads out from the cloud over the whole screen, HUD and held fruit included, up to about 75% cover near the end. Never still: specks churn every frame step and gaps drift through, so you glimpse the jar between them. Beetles crawl over the glass and the HUD. Phase 2: the cloud swells, more wasps, red glints. Beaten: it scatters, a clearing blasting outward from the cloud */
 B_swarm:{tick(s,g,dt){bossT(s,dt);const l=s.l,Q=fxBP(g),p2=s.p2t!=null,dn=s.dnt,K=g.K;s.h=s.h==null?0:fxA(s.h,Math.min(1,l.hp||0),dt*.3);const H=s.hd=swHd(g,s,l);
   const n=dn!=null?(s.g?s.g.length:0):Math.min(150,Math.round(16+s.h*96+(p2?24:0)));s.g=s.g||[];while(s.g.length<n){const a=Math.random()*6.283,f=Math.sqrt(Math.random());s.g.push({x:H.x+Math.cos(a)*H.hw*1.3,y:H.y+Math.sin(a)*H.hh*1.2,vx:0,vy:0,ph:Math.random()*9,a,f,k:'gn',e:s.g.length<5,dv:0});}if(s.g.length>n+12)s.g.length=n;if(dn!=null&&!s.bu){s.bu=1;const sw=g.sw||((x,y)=>[x,y]),X0=sw(0,0)[0],X1=sw(g.W,0)[0],Y0=sw(0,0)[1];for(let i=0;i<160;i++){const x=X0+Math.random()*(X1-X0),y=Y0+Math.random()*(g.bot-Y0);if(Math.hypot(x-H.x,y-H.y)>H.hw*1.3+s.h*(g.bot-H.y))continue;s.g.push({x,y,vx:0,vy:0,ph:Math.random()*9,a:0,f:1,k:'gn',dv:0});}}if(dn==null)s.bu=0;
   const Rs=Math.max(H.hw*1.3,s.h*Math.hypot(g.R-g.L,g.bot-H.y)*1.1);for(const q of s.g){if(q.dv>0)q.dv-=dt;const jt=SWJ[q.k]||900;let tx,ty,sp=6;q.a+=dt*.35/(.35+q.f);
    if(dn!=null){const dx=q.x-H.x,dy=q.y-H.y,d=Math.hypot(dx,dy)||1;q.vx+=dx/d*(1300+q.ph*120)*K*dt;q.vy+=dy/d*(1300+q.ph*120)*K*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;continue;}
    if(q.dv>0){tx=q.dx;ty=q.dy;sp=9;}else if(q.e&&l.can){const a=q.ph+s.age*3;tx=l.hx+Math.cos(a)*(l.hr+6*g.P);ty=l.hy-l.hr*.4+Math.sin(a)*l.hr*.7;}else{tx=H.x+Math.cos(q.a)*q.f*Rs;ty=H.y+Math.sin(q.a)*q.f*Rs*.85;}
    q.vx+=((tx-q.x)*sp-q.vx*2.4)*dt+(Math.random()-.5)*jt*dt;q.vy+=((ty-q.y)*sp-q.vy*2.4)*dt+(Math.random()-.5)*jt*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.vx>25)q.r=1;else if(q.vx<-25)q.r=0;}
   swCr(g,s,dt);swFp(g,s,dt);},
  back(c,g,s,t){const u=s.p*.3*(s.h||0)*(s.dnt!=null?Math.max(0,1-s.dnt/1.8):1);if(u>0){c.save();c.globalAlpha=u;c.fillStyle='#140c1c';c.fillRect(-g.W,-400,3*g.W,g.H+800);c.restore();}},
  front(c,g,s,t){swCrD(c,g,s,t);},
  top(c,g,s,t){if(!s.g||!s.hd)return;const Q=fxBP(g),dn=s.dnt,fa=s.p*(dn!=null?Math.max(0,1-Math.max(0,dn-.9)/.5):1);if(fa<=0)return;const st=RMO?0:Math.floor(t*12);if(s.fs!==st||!s.fc){s.fs=st;swField(g,s,t);}
   c.save();c.globalAlpha=fa;const sm=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;c.drawImage(s.fc,0,0,s.fw,s.fh,s.fx,s.fy,s.fw*g.P,s.fh*g.P);
   const fw=fst(t,16),gP=g.P;c.fillStyle=FXP.k;for(const q of s.g)if(q.k==='gn')c.fillRect(fq(q.x,gP),fq(q.y,gP),2*gP,gP);c.fillStyle=FXP.j;for(const q of s.g)if(q.k==='gn')c.fillRect(fq(q.x,gP)+(fw%2?0:gP),fq(q.y,gP)-gP,gP,gP);for(const q of s.fp||[]){const im=swIm(q.k+((fw+(q.ph*3|0))%2?'A':'B'),q.d<0),w=im.width*Q,h=im.height*Q;c.drawImage(im,fq(q.x-w/2,Q),fq(q.yy-h/2,Q),w,h);}
   c.imageSmoothingEnabled=sm;c.restore();},
  ev(s,n,o,A,g){if(n!=='drop'||!s.g||s.dnt!=null)return;let k=0;for(const q of s.g){if(k>=8)break;if(q.e)continue;q.dv=.55;q.dx=o.x+(Math.random()-.5)*30;q.dy=g.top+40*g.K+Math.random()*30;k++;}}},
 /* The Rot (v1.89, the user's ask: a real leap across the jar, a swamp in the jar): a hulking fungus frog-ogre on the rim, mottled green with a pale belly, bruises and pustules, toadstools on its head, glowing eyes under a heavy brow and a fanged maw that breathes spores into the jar. The jar itself turns to murky swamp water with rubbish sunk in it (cans, a boot, a fish skeleton, a bottle, a tyre), scum on top, bubbles rising, mould creeping over the floor; every fruit that goes mouldy sprouts a mushroom. Every few seconds it crouches (thighs bunched, arms braced, eyes narrowed), leaps right over the jar to the other side of the rim (body stretched, arms thrown up, legs trailing, mouth open, slime dripping, its shadow sliding along the rim) and lands in a splat (arms slammed flat, legs splayed): the jar shakes (only the picture, no fruit moves), mud and spores fly. Phase 2: it swells, more toadstools, red eyes, it leaps and breathes more often and the water darkens. Beaten: it slumps and rots away */
 B_rot:{sx(g,sd){return fq(g.L+(g.R-g.L)*(sd?.8:.2),fxBP(g));},
  tick(s,g,dt,A){bossT(s,dt);if(s.side==null){s.side=0;s.st='idle';s.tm=0;}if(s.pf>0)s.pf-=dt;const Q=fxBP(g),p2=s.p2t!=null;
   if(s.st!=='air'){s.cx=FXS.B_rot.sx(g,s.side);fxRX('B_rot',s.side?.8:.2,150,g);}else fxRX('B_rot',s.side?.2:.8,150,g);
   if(s.dnt!=null||RMO){s.st='idle';s.hy=0;}else if(s.age>1.8){s.tm+=dt;
    if(s.st==='idle'&&s.tm>(p2?3:4.6)){s.st='crouch';s.tm=0;}
    else if(s.st==='crouch'&&s.tm>.45){s.st='air';s.tm=0;s.x0=s.cx;s.x1=FXS.B_rot.sx(g,1-s.side);}
    else if(s.st==='air'){s.x1=FXS.B_rot.sx(g,1-s.side);const u=Math.min(1,s.tm/.95),e=u<.5?2*u*u:1-2*(1-u)*(1-u);s.cx=s.x0+(s.x1-s.x0)*e;s.hy=Math.round(Math.sin(u*Math.PI)*24);
     if(Math.random()<dt*14)A.add({k:'sq',x:s.cx+(Math.random()-.5)*16*Q,y:fxRim(g)-(s.hy+2)*Q,vy:40,g:600,T:.9,col:Math.random()<.5?'l':'g',fy:g.bot-3});
     if(u>=1){s.st='land';s.tm=0;s.side=1-s.side;s.hy=0;A.jsA=Math.max(5*g.K,4);A.jsT=.55;const x=s.cx,y=fxRim(g);A.burst(x,y-Q,['N','n','g','l'],22,{v:220,vy:-120,g:600,T:.8,w:110});for(let k=0;k<10;k++)A.add({k:'sq',x:x+(Math.random()-.5)*140,y:y+4,vx:(Math.random()-.5)*80,vy:30+Math.random()*60,g:420,T:1.1,col:['g','l','N'][k%3],s:k%3?1:2,fy:g.bot-3,bo:.2,ly:0});for(let k=0;k<8;k++){const a=k/8*Math.PI*2;A.add({k:'sq',x:x+Math.cos(a)*30,y:y-6,vx:Math.cos(a)*160,vy:-30,g:200,T:.5,col:'s',fa:.3});}}}
    else if(s.st==='land'&&s.tm>.4){s.st='idle';s.tm=0;}}
   s.nt=(s.nt==null?1.5:s.nt)-dt;if(s.nt<=0&&s.dnt==null&&!RMO&&s.st==='idle'){s.nt=p2?1.3:2.6;s.pf=.5;const x=s.cx,y=fxRim(g)-(p2?16:14)*Q,dir=s.side?-1:1;for(let k=0;k<12;k++)A.add({k:'sq',x:x+dir*6*Q,y,vx:dir*(Math.random()*.9+.2)*90,vy:-10+Math.random()*50,g:30,T:2.4+Math.random(),col:['G','V','g','l'][k%4],s:k%3?1:2,sw:6,sf:2,ph:k,fa:.5,dr:.5});}
   if(!RMO&&s.p>0&&Math.random()<dt*(p2?5:3))A.add({k:'fn',ly:0,x:g.L+Math.random()*(g.R-g.L),y:g.bot-6,vy:-22-Math.random()*20,T:(g.bot-fxRim(g))/30,sw:3,sf:2,ph:Math.random()*6,fa:.9,d:(c,q,g2)=>{const P=g2.P;if(q.y<fxRim(g2)+P){q.T=q.t;return;}fxR(c,q.x,q.y,P,'l');fxR(c,q.x+P,q.y-P,P,'g');}});},
  back(c,g,s,t){const P=g.P,u=fxArU(s),p2=s.p2t!=null,top=fxRim(g),hgt=g.bot-top;if(u>0){c.save();
   const B=7;for(let k=0;k<B;k++){c.globalAlpha=Math.ceil(u*3)/3*(.32+k*.05+(p2?.06:0));c.fillStyle=fxHx('#5f7c34','#24300f',k/(B-1));const y=top+Math.floor(hgt*k/B);c.fillRect(g.L,y,g.R-g.L,Math.ceil(hgt/B)+1);}
   c.globalAlpha=u*.8;const TR=[[.14,.5,'can'],[.44,.3,'boot'],[.72,.58,'fish'],[.86,.28,'tyre'],[.3,.72,'bottle'],[.58,.48,'bone'],[.12,.2,'core'],[.8,.78,'can']],SP={can:[[0,0,'s'],[1,0,'d'],[2,0,'d'],[0,1,'r'],[1,1,'r'],[2,1,'R'],[0,2,'s'],[1,2,'d'],[2,2,'D'],[3,0,'D'],[3,1,'D'],[3,2,'D']],boot:[[0,-3,'n'],[1,-3,'N'],[0,-2,'n'],[1,-2,'N'],[0,-1,'n'],[1,-1,'N'],[0,0,'n'],[1,0,'n'],[2,0,'n'],[3,0,'N'],[0,1,'k'],[1,1,'k'],[2,1,'k'],[3,1,'k'],[0,-4,'E'],[1,-4,'E']],fish:[[0,0,'w'],[0,-1,'w'],[1,0,'s'],[2,0,'w'],[3,0,'w'],[4,0,'w'],[5,0,'w'],[2,-1,'s'],[3,-1,'s'],[4,-1,'s'],[2,1,'s'],[3,1,'s'],[4,1,'s'],[6,-1,'w'],[6,1,'w'],[-1,0,'k']],tyre:[[-2,0,'D'],[-1,-1,'D'],[0,-1,'k'],[1,-1,'D'],[2,0,'D'],[1,1,'D'],[0,1,'k'],[-1,1,'D'],[-2,-1,'k'],[2,-1,'k'],[-2,1,'k'],[2,1,'k']],bottle:[[0,0,'G'],[1,0,'G'],[2,0,'g'],[3,0,'G'],[4,0,'G'],[0,1,'G'],[1,1,'c'],[2,1,'c'],[3,1,'G'],[4,1,'G'],[5,0,'G'],[6,0,'N']],bone:[[0,0,'w'],[1,0,'w'],[2,0,'w'],[3,0,'w'],[-1,-1,'w'],[-1,1,'w'],[4,-1,'w'],[4,1,'w']],core:[[0,-1,'r'],[0,0,'c'],[0,1,'c'],[0,2,'r'],[-1,0,'E'],[1,1,'E'],[0,-2,'N']]};
   const TQ=fxBP(g);for(let x=g.L+2*P,i=0;x<g.R-2*P;x+=5*P,i++){const h=4+Math.floor(fhs(i,7)*8),sw=Math.round(Math.sin(t*1.2+i)*1);for(let j=0;j<h;j++)fxR(c,x+(j>h/2?sw*P:0),g.bot-(j+1)*P,P,j===h-1?'l':j%3===2?'g':'G');}
   for(const[fx,fy,k]of TR){const bob=Math.round(Math.sin(t*.7+fx*9)*1.4),m=new Map();for(const[i,j,col]of SP[k])m.set(i+','+(j+bob),col);fxBlob(c,fq(g.L+(g.R-g.L)*fx,TQ),fq(top+hgt*fy,TQ),TQ,m);}
   c.globalAlpha=u*.9;for(let x=g.L,i=0;x<g.R;x+=P,i++){const w=Math.round(Math.sin(i*.4+t*1.5)*.6);if(fhs(i,3)>.35)fxR(c,x,top+(1+w)*P,P,fhs(i,4)>.6?'l':'g');if(fhs(i,5)>.85)fxR(c,x,top+(2+w)*P,P,'G');}
   for(let k=0;k<14;k++){const x=g.L+((fhs(k,1)*(g.R-g.L)+t*6*(k%2?1:-1))%(g.R-g.L)+(g.R-g.L))%(g.R-g.L),y=top+hgt*(.2+fhs(k,2)*.75)+Math.sin(t+k)*4;fxR(c,x,y,P,'N');}
   c.restore();}
   const gr=Math.min(1,s.age/7)*(p2?1.7:1)*(s.dnt!=null?Math.max(0,1-s.dnt/1.6):1);if(gr<=0)return;c.save();c.globalAlpha=s.p;for(let x=g.L,i=0;x<g.R;x+=P,i++){const h=Math.round(gr*(2.4+1.6*Math.sin(i*.31)+1.2*Math.sin(i*.83+1)+fhs(i,4)));for(let j=0;j<h;j++){const y=g.bot-(j+1)*P,tp=j===h-1;if(tp&&FBY[(i&3)*4+(j&3)]>9)continue;fxR(c,x,y,P,tp?(fhs(i,j)>.5?'l':'s'):j>h-3?'u':'U');}if(fhs(i,7)>.85&&h>2)fxR(c,x,g.bot-2*P,P,'g');}c.restore();},
  front(c,g,s,t){const Q=fxBP(g),dead=s.dnt!=null,dn=dead?s.dnt:0,p2=s.p2t!=null,st=s.st||'idle',x=fq(s.cx!=null?s.cx:FXS.B_rot.sx(g,0),Q),rim=fq(fxRim(g),Q)+fxDrop(s,Q)-(s.hy||0)*Q;c.save();c.globalAlpha=s.p;
   for(const f of s.l.m||[]){const P=g.P,ty=f.y-f.r*.8;if(f.m>=1){const M=fxPt(c,fq(f.x,P),fq(ty,P),P);M(-1,-1,'k',3,2);M(0,-1,'c',1,2);M(-2,-3,'k',5,2);M(-3,-2,'k',7,1);M(-1,-4,'k',3,1);M(-2,-2,'V',5,1);M(-1,-3,'P',3,1);M(-1,-2,'l');M(1,-3,'w');}else for(let k=0;k<Math.ceil(f.m*4);k++)fxR(c,f.x+(k-1.5)*P*1.6,ty-((k*7)%3)*P,P,k%2?'l':'g');}
   if(dead&&dn>2.6){c.restore();return;}
   if(st==='air'){const sw=Math.max(4,Math.round(14-(s.hy||0)*.35)),ry=fq(fxRim(g),Q);c.globalAlpha=s.p*.45;for(let i=-sw;i<=sw;i++)if(FBY[((i+40)&3)*4]<10)fxR(c,x+i*Q,ry-Q,Q,'k');c.globalAlpha=s.p;}
   const PO={idle:{H:27,W:13,arm:'hang',leg:'fold',mo:3},crouch:{H:22,W:14,arm:'brace',leg:'crouch',mo:2,sq:1},air:{H:30,W:11,arm:'up',leg:'trail',mo:5},land:{H:20,W:16,arm:'slam',leg:'splay',mo:4}}[dead?'idle':st],H=PO.H+(p2?2:0),W0=PO.W+(p2?1:0),br=st==='idle'&&!RMO?fst(t,1.4)%2:0,shr=dead?Math.min(.75,dn/1.4):0,m=new Map(),Y=j=>-Math.round(j*(1-shr)),set=(i,j,col)=>m.set(i+','+(Y(j)-(j>H-12?br:0)),col),disc=(cx,cy,r,f)=>{const ri=Math.ceil(r);for(let j=-ri;j<=ri;j++)for(let i=-ri;i<=ri;i++)if(i*i+j*j<=r*r+.3)set(Math.round(cx)+i,Math.round(cy)+j,f(i,j));},look=st==='air'?(s.side?-1:1):(s.side?-1:1);
   /* legs (frog legs: thighs, shins, webbed feet) */
   for(const sd of[-1,1]){const shade=(i)=>i*sd>0?'x':'G';if(PO.leg==='fold'||PO.leg==='crouch'){const big=PO.leg==='crouch',tx=sd*(W0-2),ty=big?5:3,tr=big?5:3.5;disc(tx,ty,tr,(i,j)=>j>1?'x':i*sd>1?'x':i*sd<-1?'g':'G');for(let k=0;k<=5;k++)set(sd*(W0-1+k),0,k>3?'g':'G');for(const d of[0,2,4])set(sd*(W0+5)+sd*(d>>1),-1+(d>>1)*0,'g');set(sd*(W0+5),1,'g');set(sd*(W0+6),1,'g');}
    else if(PO.leg==='trail'){for(let k=0;k<=9;k++){const v=k/9;disc(sd*(W0-4+v*3),-v*9,2.6-v*1.1,(i)=>shade(i));}for(let d=-1;d<=1;d++){set(sd*(W0-1)+d*sd,-10,'g');set(sd*(W0-1)+d*sd*2,-11,'g');}}
    else{for(let k=0;k<=9;k++){const v=k/9;disc(sd*(W0-2+v*9),2-v,2.4-v*.9,(i,j)=>j>0?'x':'G');}for(let d=0;d<3;d++)set(sd*(W0+8+d),0,'g');}}
   /* the body, lit top left, a pale belly, bruises and pustules */
   const HW=j=>j<=4?W0-3+j*.6:j<=H*.4?W0:W0*Math.sqrt(Math.max(0,1-Math.pow((j-H*.4)/(H*.6+1),2)));
   for(let j=0;j<=H;j++){const hw=Math.round(HW(j));for(let i=-hw;i<=hw;i++){let col=i>hw-3||j<2?'x':i<-hw+3&&j>3?'g':'G';if(i<-hw+2&&j>H-8)col='l';const be=(i*i)/Math.pow(W0*.55,2)+Math.pow((j-H*.32)/(H*.28),2);if(be<=1)col=be<.5&&FBY[((i+40)&3)*4+((j+40)&3)]<8?'l':'g';set(i,j,col);}}
   for(const[bi,bj,r]of[[-W0+5,H*.25,2],[W0-6,H*.38,2.5],[W0-3,H*.12,1.5],[-W0+3,H*.45,1.5]])disc(bi,Math.round(bj),r,(i,j)=>i*i+j*j<=1?'P':'V');
   for(const[pi,pj]of[[-4,H*.33],[3,H*.2],[W0-4,H*.3],[-W0+3,H*.15]]){set(pi,Math.round(pj),'l');set(pi+1,Math.round(pj),'l');set(pi,Math.round(pj)+1,'w');}
   /* arms, from the shoulders: hanging, braced, thrown up or slammed flat, claws at the end */
   const sj=Math.round(H*.62);for(const sd of[-1,1]){const A0={hang:[W0+5,sj-6,W0+3,1],brace:[W0+8,sj-2,W0+6,1],up:[W0+5,sj+3,W0+7,H+3],slam:[W0+6,sj-3,W0+9,1]}[PO.arm],[cxp,cyp,ex,ey]=A0;for(let k=0;k<=14;k++){const v=k/14,px=(1-v)*(1-v)*sd*W0+2*v*(1-v)*sd*cxp+v*v*sd*ex,py=(1-v)*(1-v)*sj+2*v*(1-v)*cyp+v*v*ey;disc(px,py,2.5-v*.9,(i)=>i*sd>0?'x':i*sd<0?'g':'G');}
    const up=PO.arm==='up';for(let f=-1;f<=1;f++)for(let d=1;d<=3;d++){const fx=sd*(ex+(up?f*2:0)+(PO.arm==='slam'?sd*f:0)),fy=up?ey+d:(PO.arm==='hang'||PO.arm==='brace'?-d:-d+(f+1)*0);m.set((fx+(up?0:sd*f*2)+(d===3&&!up?sd:0))+','+(Y(fy)-(up?d>2?0:0:0)),d===3?'s':'c');}}
   /* the face */
   const fy=H-8,ec=p2?['q','r']:['y','l'],blink=st==='idle'&&!dead&&(t%3.7)<.12,sqz=PO.sq;for(let i=0;i<=5;i++){set(-8+i,fy+3-Math.round(i*.4)-(sqz?1:0),'x');set(-8+i,fy+2-Math.round(i*.4)-(sqz?1:0),'k');set(7-i,fy+3-Math.round(i*.4)-(sqz?1:0),'x');set(7-i,fy+2-Math.round(i*.4)-(sqz?1:0),'k');}
   for(const ex of[-7,2]){for(let i=0;i<5;i++)for(let j=-1;j<=(sqz?0:1);j++)set(ex+i,fy+j,'k');if(!blink&&!(dead&&dn>.3)){const lp=look>0?1:0;set(ex+1+lp,fy,ec[0]);set(ex+2+lp,fy,ec[0]);if(!sqz){set(ex+1+lp,fy+1,ec[1]);set(ex+2+lp,fy+1,ec[1]);}set(ex+(ex<0?3:1),fy,'w');}}
   const my=H-15,mo=(s.pf>0?2:0)+PO.mo;for(let i=-8;i<=7;i++){for(let j=0;j<mo;j++)set(i,my-j,j===0||j===mo-1?'k':'R');if((i+40)%2===0)set(i,my,'c');else set(i,my-1,'c');if((i+41)%2===0)set(i,my-mo+1,'c');else if(mo>3)set(i,my-mo+2,'c');}if(st==='air')for(let i=-2;i<=1;i++)set(i,my-mo+2,'p');
   for(const fx of[-7,6]){set(fx,my+1,'c');set(fx,my+2,'w');}for(const[dx,ph]of[[-6,0],[0,1.3],[5,.6]]){const len=1+(fst(t+ph,3)%3)+(st==='air'?2:0);for(let d=1;d<=len;d++)m.set(dx+','+(Y(my-mo+1)+d),'l');}
   /* toadstools */
   const CAPS=[[-8,H-4,4,'r'],[6,H-2,5,'V'],[-1,H+1,3,'r'],[W0-2,H-9,3,'r']].concat(p2?[[-W0+1,H-10,3,'V'],[2,H+4,3,'P']]:[]),wob=st==='air'?1:st==='land'?-1:0;CAPS.forEach(([ci,cj,r,cc],k)=>{for(let d=0;d<=2;d++){set(ci,cj+d,'c');set(ci+1,cj+d,'s');}const tp=cj+3+(k%2?wob:0);for(let j=0;j<=r;j++){const w=Math.round(Math.sqrt(Math.max(0,r*r+r-j*j)))+1;for(let i=-w;i<=w;i++){const spt=((i*3+j*5+k)%7===0)&&j>0&&j<r;set(ci+i,tp+j,j===0?'s':spt?'w':j===r||i===-w?cc==='r'?'R':'x':cc);}}});
   const u=Math.min(1,s.age/1.4)*(dead&&dn>1.2?Math.max(0,1-(dn-1.2)/1.4):1);fxBlob(c,x,rim,Q,fxFade(m,u));
   if(!dead&&s.age>1.2){const gy=rim-(fy-br)*Q,gc=p2?'r':'l';c.globalAlpha=s.p*.4;for(const ex of[-7,2])for(let j=-2;j<=2;j++)for(let i=-1;i<=5;i++){if((i>=0&&i<5&&j>=-1&&j<=1)||FBY[((i+8)&3)*4+((j+8)&3)]/16>.5)continue;fxR(c,x+(ex+i)*Q,gy-j*Q,Q,gc);}c.globalAlpha=s.p;}
   if(!dead&&!RMO&&st!=='air')for(let k=0;k<3;k++){const a=t*(2.2+k*.4)+k*2.1,fx=x+Math.cos(a)*(12+k*3)*Q,fy2=rim-(H+5+Math.sin(a*1.7)*3)*Q;fxR(c,fx,fy2,Q,'k');fxR(c,fx+(fst(t,16)%2?Q:-Q),fy2-Q,Q,'i');}
   c.restore();},
  ev(s,n,o,A,g){if(n!=='mould'||!s.l.p)return;A.burst(o.x,o.y-(o.r||20)*.6,['l','g','P'],10,{v:70,vy:-40,g:40,T:.9});}},
 /* The Tide (v1.87, reworked v1.89, the user's ask): a sea serpent lives in the waves; the jar itself turns to rough sea water (deep blue, darker going down, wave streaks sliding along, foam under the surface). Its body is one continuous wave of humps that rise out of the water and dip back under it, seen dimmed through the water in the jar, and its neck climbs out of the deep to a horned head that rears on the right, jaws working, eye on the jar, rising and falling with the line it drags up and down. The moon hangs behind it. Phase 2: a blood moon, tighter humps, red eyes, a glowing crest and taller waves. Beaten: the moon flashes white and bursts into smoke and shards, the serpent sinks with a splash and the water calms */
 B_tide:{tick(s,g,dt,A){bossT(s,dt);if(s.dnt!=null&&!s.mex&&s.dnt>.35&&s.mxy){s.mex=1;const[mx,my]=s.mxy,Q=fxBP(g);for(let k=0;k<14;k++){const a=k/14*Math.PI*2,v=40+Math.random()*60;A.add({k:'fn',x:mx+Math.cos(a)*8,y:my+Math.sin(a)*8,vx:Math.cos(a)*v,vy:Math.sin(a)*v-10,dr:1.2,T:1.8+Math.random()*.8,fa:.35,ph:k,d:(c,q,g2)=>{const P=fxBP(g2),uq=q.t/q.T,r=1+Math.floor(uq*3.5);for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r&&FBY[((i+8)&3)*4+((j+8)&3)]/16<.85-uq*.7)fxR(c,q.x+i*P,q.y+j*P,P,uq<.15?'w':j<0?'s':'d');}});}for(let k=0;k<10;k++){const a=Math.random()*Math.PI*2,v=120+Math.random()*120;A.add({k:'sq',x:mx,y:my,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:300,T:.9,col:s.p2t!=null?(k%2?'r':'q'):(k%2?'i':'w'),s:2});}A.add({k:'fn',x:mx,y:my,T:.4,fa:.2,d:(c,q,g2)=>{const P=fxBP(g2),R2=Math.round(6+q.t*40);for(let a=0;a<6.28;a+=.25)fxR(c,q.x+Math.round(Math.cos(a)*R2)*P,q.y+Math.round(Math.sin(a)*R2)*P,P,'w');}});}
   if(s.dnt!=null&&!s.spl&&s.dnt>.5){s.spl=1;const x=g.L+(g.R-g.L)*.8;A.burst(x,g.top-3*g.P,['b','i','w'],18,{v:220,vy:-160,g:500,T:.9,s:2});}},
  /* the serpent, built once a frame on a grid 1.3 times the boss grid: coils (whole loops) and the neck are chains of discs from fxMD, the head is built cell by cell; am = the cells above the water (front), bm = below it (back, seen through the rough water in the jar) */
  build(s,g,t0){const t=Math.floor(t0*12)/12;if(s.bf===t&&s.bv)return s.bv;const P=g.P,u=s.l.u||0,dead=s.dnt!=null,dn=dead?Math.min(1,s.dnt/1.4):0,p2=s.p2t!=null;
   const SQ=Math.round(fxBP(g)*1.3),x0=fq(g.L,SQ),y0=fq(g.top-2*P,SQ),Wc=Math.round((g.R-g.L)/SQ),m=new Map(),sink=Math.round(dn*30),bob=Math.round((u-.5)*4),body=(i,j)=>(((i*2+j*3+Math.floor(t*3))%7+7)%7===0)?'G':(((i+j*2)%11+11)%11===0?'B':'t');
   const coil=(cf,R,ph)=>{const cx=cf*Wc,h=1+u*.35;for(let a=0;a<Math.PI*2;a+=.12){const px=cx+Math.cos(a+Math.PI)*R,py=-Math.sin(a)*R*(a<=Math.PI?h:1)+sink-bob;fxMD(m,px,py,2.3,(i,j,ai,aj)=>(j>.5?'h':body(ai,aj)));if(Math.round(a/.12)%3===1&&py<-2){const nx=Math.round(px-Math.cos(a+Math.PI)*0),ny=Math.round(py-3.2);if(ny<0){m.set(nx+','+ny,p2&&fst(t,4)%2?'m':'P');m.set(nx+','+(ny-1),'V');}}}};
   const BX0=.06*Wc,BX1=.7*Wc,LAM=p2?11:14,AMP=(p2?9:8)*(1+u*.2);let last=[BX1,0];for(let xx=BX0;xx<=BX1;xx+=.35){const v=(xx-BX0)/(BX1-BX0),ph=(xx-BX0)/LAM*Math.PI*2-t*.9,py=-Math.sin(ph)*AMP+sink-bob,r=1.3+Math.min(1,v*2.2)*1.3;fxMD(m,xx,py,r,(i,j,ai,aj)=>j>r*.35?'h':body(ai,aj));if(Math.round(xx/.35)%5===0&&py<-2&&v>.1){const sx=Math.round(xx),sy=Math.round(py-r-.6);m.set(sx+','+sy,p2&&fst(t,4)%2?'m':'P');m.set(sx+','+(sy-1),'V');}last=[xx,py];}
   const nb=[last[0],last[1]],nt=[.8*Wc,-23-Math.round(u*3)],nc=[.6*Wc,-13],hs=RMO?0:Math.round(Math.sin(t*.9)*1.5);for(let k=0;k<=24;k++){const v=k/24,px=(1-v)*(1-v)*nb[0]+2*v*(1-v)*nc[0]+v*v*nt[0]+hs*v,py=(1-v)*(1-v)*nb[1]+2*v*(1-v)*nc[1]+v*v*nt[1]+sink-bob;fxMD(m,px,py,3.2-v*.6,(i,j,ai,aj)=>(i>.8?'h':body(ai,aj)));if(k%3===0&&k>2){const sx=Math.round(px-2.6),sy=Math.round(py-1.5);if(sy<0){m.set(sx+','+sy,'P');m.set((sx-1)+','+(sy-1),'V');}}}
   const hx=Math.round(nt[0]+hs),hy=Math.round(nt[1]+sink-bob-2),op=dead?3:Math.round(1+(.5+.5*Math.sin(t*1.3))*(p2?3:2));
   for(let j=-5;j<=4;j++)for(let i=-6;i<=6;i++)if((i*i)/40+(j*j)/22<=1&&hy+j<0)m.set((hx+i)+','+(hy+j),i+j<-4?'l':body(hx+i,hy+j));
   for(let j=-2;j<=1;j++)for(let i=-14;i<=-5;i++){const e=((i+9.5)*(i+9.5))/26+((j+.5)*(j+.5))/5;if(e<=1&&hy+j<0)m.set((hx+i)+','+(hy+j),j===1?'h':body(hx+i,hy+j));}
   for(let i=-13;i<=-4;i++)for(let j=2;j<=2+op;j++){const yy=hy+j;if(yy>=0)continue;m.set((hx+i)+','+yy,j===2||j===2+op?'k':'R');}for(let i=-13;i<=-5;i++){const yb=hy+3+op;if(yb<0)m.set((hx+i)+','+yb,'h');if(yb+1<0)m.set((hx+i)+','+(yb+1),'k');}
   for(let i=-13;i<=-5;i+=2){if(hy+2<0)m.set((hx+i)+','+(hy+2),'w');if(hy+2+op<0)m.set((hx+i+1)+','+(hy+2+op),'w');}
   m.set((hx-14)+','+(hy-1),'k');const ec=p2?['q','r']:['y','o'];if(!(dead&&dn>.3)){m.set((hx-3)+','+(hy-3),ec[0]);m.set((hx-2)+','+(hy-3),ec[1]);m.set((hx-3)+','+(hy-2),'k');m.set((hx-2)+','+(hy-2),ec[0]);}else{m.set((hx-3)+','+(hy-2),'k');m.set((hx-2)+','+(hy-2),'k');}m.set((hx-4)+','+(hy-4),'k');m.set((hx-3)+','+(hy-4),'k');
   for(const[i,j,col]of[[0,-6,'V'],[1,-7,'V'],[2,-8,'P'],[3,-7,'V'],[-2,-6,'P'],[-1,-7,'V'],[4,-6,'V'],[5,-5,'P'],[6,-4,'V']])if(hy+j<0)m.set((hx+i)+','+(hy+j),p2&&fst(t+i*.1,6)%2?'m':col);for(const[i0,j0,n]of[[-4,-6,6],[-1,-7,5]])for(let k=0;k<n;k++){const i=i0-Math.round(k*.6),j=j0-k;if(hy+j<0){m.set((hx+i)+','+(hy+j),k>n-3?'w':'c');m.set((hx+i+1)+','+(hy+j),k>n-3?'c':'s');}}if(!(dead&&dn>.3)){m.set((hx-4)+','+(hy-3),'k');m.set((hx-1)+','+(hy-3),ec[1]);}
   for(const[i,j]of[[6,0],[7,1],[6,2],[7,-1]])if(hy+j<0)m.set((hx+i)+','+(hy+j),'m');
   const am=new Map(),bm=new Map();for(const[k,v]of m){const aj=+k.split(',')[1];(aj>0?bm:am).set(k,v);}s.bf=t;return s.bv={am,bm,x0,y0,SQ};},
  /* the jar turns to rough sea water: deep blue going darker down, wave streaks sliding along, foam under the surface; the serpent's coils and neck carry on under it, dimmed */
  back(c,g,s,t){const u=fxArU(s);if(u<=0)return;const top=fxRim(g),hgt=g.bot-top,P=g.P,p2=s.p2t!=null;c.save();const B=7;for(let k=0;k<B;k++){c.globalAlpha=Math.ceil(u*3)/3*(.34+k*.05+(p2?.06:0));c.fillStyle=fxHx('#2f78b0','#0e2246',k/(B-1));c.fillRect(g.L,top+Math.floor(hgt*k/B),g.R-g.L,Math.ceil(hgt/B)+1);}
   const SV=FXS.B_tide.build(s,g,t),DM={t:'B',G:'x',h:'b',B:'x',P:'V',V:'x',l:'b',w:'b',R:'x',y:'b',o:'B',q:'R',r:'R',c:'b',s:'b',m:'V',k:'k'},dm=new Map();if(!SV.dm){SV.dm=dm;for(const[k,v]of SV.bm)dm.set(k,DM[v]||'B');}const uu=Math.min(1,s.age/1.4)*(s.dnt!=null&&s.dnt>1.4?Math.max(0,1-(s.dnt-1.4)/.8):1);c.globalAlpha=u*.8;c.save();c.translate(SV.x0,SV.y0);fxBlobI(c,0,0,SV.SQ,fxFade(SV.dm,uu),s.tbc=s.tbc||{keep:1});c.restore();
   c.globalAlpha=u*.3;c.fillStyle='#0e2246';c.fillRect(g.L,top,g.R-g.L,hgt);c.globalAlpha=u*.85;
   for(let k=0;k<22;k++){const yy=top+hgt*fhs(k,2)*.95,len=(4+Math.floor(fhs(k,3)*6))*P,sp=(p2?60:36)*(k%2?1:-1)*(.6+fhs(k,4)),xx=g.L+((fhs(k,1)*(g.R-g.L)+t*sp)%(g.R-g.L)+(g.R-g.L))%(g.R-g.L);c.fillStyle=k%3?'#4cc9f0':'#a8cfe8';c.fillRect(fq(xx,P),fq(yy+Math.sin(t*2+k)*3,P),len,P);}
   for(let x=g.L,i=0;x<g.R;x+=P,i++){const f=Math.sin(i*.5+t*3)+Math.sin(i*.17-t*2);if(f>.6)fxR(c,x,top+P*(1+(f>1.2?1:0)),P,'w');else if(f>.1)fxR(c,x,top+P,P,'i');}c.restore();},
  front(c,g,s,t){const P=g.P,Q=fxBP(g),u=s.l.u||0,dead=s.dnt!=null,dn=dead?Math.min(1,s.dnt/1.4):0,p2=s.p2t!=null,amp=(p2?2.4:1.4)*(1-dn)*Math.min(1,s.age/1.2),wv=fst(t,8);c.save();c.globalAlpha=s.p;
   const mx=fq(g.L+(g.R-g.L)*.14,Q),my=fq(fxRim(g)-(96+u*20)*g.K,Q),r=6+(dead&&s.dnt>.15&&s.dnt<.35?1:0),M=fxPt(c,mx,my,Q),mgo=dead&&s.dnt>.35;s.mxy=[mx,my];c.globalAlpha=mgo?0:s.p;
   for(let j=-r-3;j<=r+3;j++)for(let i=-r-3;i<=r+3;i++){const d=i*i+j*j;if(d>(r+3)*(r+3)||d<=(r+1)*(r+1))continue;if(FBY[((i+40)&3)*4+((j+40)&3)]<(d<(r+2)*(r+2)?7:3))M(i,j,p2?'q':'h');}
   if(!mgo)fxEl(c,mx,my,Q,r,r,(i,j,e)=>e?'k':dead&&s.dnt>.15?'w':p2?(fhs(i,j)>.82?'R':i+j<-4?'q':'r'):(fhs(i,j)>.82?'j':i+j<-4?'w':'i'));c.globalAlpha=s.p;
   const SV=FXS.B_tide.build(s,g,t),m=SV.am,x0=SV.x0,y0=SV.y0,SQ=SV.SQ;
   const uu=Math.min(1,s.age/1.4)*(dead&&s.dnt>1.4?Math.max(0,1-(s.dnt-1.4)/.8):1);c.save();c.translate(x0,y0);fxBlobI(c,0,0,SQ,fxFade(m,uu),s.tfc=s.tfc||{keep:1});c.restore();
   for(let x=g.L,i=0;x<g.R;x+=P,i++){const v=Math.sin(i*.33-wv*.7)+.5*Math.sin(i*.12+wv*.3),h=1+Math.max(0,Math.round(amp*(.8+.7*v)));for(let j=0;j<h;j++){c.globalAlpha=s.p*(j===h-1?.95:.85);fxR(c,x,g.top-(j+2)*P,P,j===h-1?(v>.9?'w':'b'):j===0?'B':'b');}}c.globalAlpha=s.p;
   const by=fq(g.top-2*P-Math.round(amp*(1+Math.sin(5*.33-wv*.7)))*P,P),bx=fq(g.L+7*P,P),Bb=fxPt(c,bx,by,P);Bb(-2,-1,'k',5,2);Bb(-1,-1,'B',3,1);Bb(-2,-6,'k',5,5);Bb(-1,-6,'r',3,2);Bb(-1,-4,'w',3,1);Bb(-1,-3,'r',3,1);Bb(-1,-8,'k',3,2);Bb(0,-8,fst(t,1.5)%2?'y':'D');
   c.restore();}},
 /* The Blackout (v1.92, the user's first idea: something huge with glowing eyes behind the bulb): a giant shadow beast lives behind the jar. A bare bulb hangs in front of it on its cord. When the lights go out it rises behind the glass: a horned head and hunched shoulders over the rim, long arms whose clawed hands grip the rim and drum their fingers; in the dark only its rim of violet light, its glowing slit eyes (following your hand) and its glowing grin show, and every few seconds one arm lifts off the rim and reaches for your fruit, claws opening and clutching. More eyes open between the fruit in the jar. When the bulb flicks on it is caught in the light: you see its grey-violet hide, bone horns and spines; it flinches down behind the jar, throws an arm over its face and clenches its teeth until the dark comes back. Phase 2: it swells, a third eye opens on its brow, the eyes burn red, it reaches more often, the bulb cracks and stutters. Beaten: the light holds steady; it screams and burns away from the top down into ash and embers, and moths come to the bulb */
 B_dark:{cx(g){return fq(g.L+(g.R-g.L)*.42,fxBP(g));},
  tick(s,g,dt,A){bossT(s,dt);const dk=s.l.dk==null?1:s.l.dk;if(dk<.3&&!s.drk){s.drk=1;s.ey=[];const n=s.p2t!=null?8:5,y0=Math.max(g.top+20,s.l.pt||g.top);for(let k=0;k<n;k++)s.ey.push({x:g.L+(.12+.76*Math.random())*(g.R-g.L),y:y0+(.1+.8*Math.random())*(g.bot-y0),ph:Math.random()*5,d:.2+Math.random()*1.2});}if(dk>.5)s.drk=0;
   const Q=fxBP(g),dead=s.dnt!=null,p2=s.p2t!=null,lit=dk>.5;if(s.rs==null){s.rs=0;s.rch=0;s.rt=2.5;s.lt=9;s.wk=0;}
   if(lit){if(s.lt>8&&s.rs>.3&&!dead){s.lt=0;if(!RMO)A.burst(FXS.B_dark.cx(g),fxRim(g)-24*Q,['V','P','x'],10,{v:120,vy:-60,g:-20,T:.6,w:60});}s.lt+=dt;}else{s.lt=9;s.wk=1;}
   const tgt=dead?1:!s.wk?0:lit?.62:1;s.rs=fxA(s.rs,tgt,dt*(tgt>s.rs?(lit?2:.9):2.6));
   if(!lit&&!dead&&s.rs>.9&&!RMO){s.rt-=dt;if(s.rt<=0&&s.rch<=0){s.rch=1.6;s.rt=(p2?2.2:3.8)+Math.random()*1.5;}}if(lit||dead)s.rch=0;if(s.rch>0)s.rch-=dt;
   if(dead&&s.dnt>.7&&!RMO){const bu=Math.min(1,(s.dnt-.7)/1.8),x=FXS.B_dark.cx(g),y=fxRim(g)-(34-bu*34)*Q;for(let k=0;k<3;k++)if(Math.random()<dt*14)A.add({k:'sq',x:x+(Math.random()-.5)*44*Q*(1-bu*.4),y:y+(Math.random()-.5)*4*Q,vx:(Math.random()-.5)*30,vy:-30-Math.random()*50,g:-20,T:1+Math.random(),col:k===0?(Math.random()<.5?'o':'y'):k===1?'D':'d',s:Math.random()<.3?2:1,fa:.4,ly:0});}},
  /* the beast's head and shoulders, behind the jar (fx.arena calls bg before the jar is drawn) */
  pal(dk,p2){const u=dk<.34?0:dk<.67?.5:1,L={B:'#4a3a5c',S:'#2e2140',H:'#7d6a96',R:'#9a88b3',K:'#1a1028',M:'#2a1a3a',T:'#fff2d8',O:'#d8d0e2',o:'#8f8a99',E:p2?'#ff6b6b':'#ffd43b',W:'#ffffff',C:'#fff2d8'},D={B:'#170e28',S:'#0d0817',H:'#24163c',R:'#6b3fb0',K:'#05030a',M:'#05030a',T:'#c9b8ee',O:'#2c2240',o:'#1c1530',E:p2?'#ff4d4d':'#ffd43b',W:p2?'#ffd0d0':'#fff6b8',C:'#b9a8de'},o={};for(const k in L)o[k]=u>=1?L[k]:u<=0?D[k]:fxHx(D[k],L[k],.5);return o;},
  pose(s,g){const dk=s.l.dk==null?1:s.l.dk,dead=s.dnt!=null,p2=s.p2t!=null,lit=dk>.5;return{dk,dead,p2,lit,dn:dead?s.dnt:0,dy:Math.round((1-(s.rs||0))*34),fl:lit&&!dead&&s.lt<5,cg:lit&&!dead&&s.lt<.16};},
  bg(c,g,s,t){if(!s.rs||s.rs<.02)return;const Q=fxBP(g),x0=FXS.B_dark.cx(g),rim=fq(fxRim(g),Q),P0=FXS.B_dark.pose(s,g),{dk,dead,p2,dn,dy,fl,cg}=P0,pl=FXS.B_dark.pal(dk,p2),m=new Map(),set=(i,j,r)=>m.set(Math.round(i)+','+(-Math.round(j-dy)),r),hx=s.l.hx!=null?s.l.hx:x0;
   const sc=dead&&dn>.2&&dn<2.6?1:0,sw=p2?1:0,br=RMO||fl?0:fst(t,1.2)%2,hc=23+sw+(sc?2:0)-(fl?3:0)+br,rx=14+sw,ry=12+sw,tilt=fl?2:0;
   for(let j=-2;j<=11;j++){const hw=Math.round(25+sw*2-j*j*.15);for(let i=-hw;i<=hw;i++)set(i,j,i>hw*.45&&j>2?'H':i<-hw*.5||j<2?'S':'B');}
   for(const sd of[-1,1])for(const[si,sh]of[[17,4],[23,3],[11,3]]){const bj=Math.round(11-si*si*.15)+(si===11?1:0);for(let k=0;k<sh;k++)for(let w=-(sh-1-k);w<=sh-1-k;w++)set(sd*si+w,bj+k,k===sh-1?'O':w*sd>0?'o':'O');}
   for(let j=8;j<=15;j++)for(let i=-9;i<=9;i++)set(i,j,i>3?'H':i<-4?'S':'B');
   for(let j=-ry-1;j<=ry+1;j++)for(let i=-rx-1;i<=rx+1;i++){const jj=j<0?j*.85:j;if((i*i)/(rx*rx+rx*.7)+(jj*jj)/(ry*ry+ry*.7)>1)continue;set(i+tilt,hc+j,i>rx*.4&&j>-3?'H':i<-rx*.45||j<-ry*.55?'S':'B');}
   for(const sd of[-1,1])for(let k=0;k<=14;k++){const v=k/14,w=1-v,a=[sd*9,hc+ry-3],b=[sd*20,hc+ry+2],e=[sd*(26+sw*2),hc+ry+3+Math.round(sw*2)],px=w*w*a[0]+2*v*w*b[0]+v*v*e[0],py=w*w*a[1]+2*v*w*b[1]+v*v*e[1],r=2.4-v*1.9;for(let jj=-2;jj<=2;jj++)for(let ii=-2;ii<=2;ii++)if(ii*ii+jj*jj<=r*r+.3)set(px+ii+tilt,py+jj,(k%4===1&&jj<0)||jj>0&&v>.5?'o':'O');}
   const ex=[-10,3],ey=hc+2,EC=[];for(const e0 of ex){const xi=e0+tilt,inr=e0>0?0:6,sl=i=>Math.round(Math.abs(i-inr)*-.0+(e0<0?i:6-i)*.3);for(let i=0;i<7;i++){for(let j=-2;j<=1;j++)set(xi+i,ey+j-sl(i),'K');set(xi+i,ey+2-sl(i),'S');}
    if(fl){for(let i=0;i<7;i++)set(xi+i,ey-sl(i),'M');continue;}if(dead&&dn>2.2)continue;const op=cg||sc;
    for(let i=1;i<6;i++){set(xi+i,ey-sl(i),'E');EC.push([xi+i,ey-sl(i)]);if(i>1&&i<5||op){set(xi+i,ey-1-sl(i),'E');EC.push([xi+i,ey-1-sl(i)]);}}
    const lk=Math.max(-1,Math.min(1,Math.round((hx-(x0+(xi+3)*Q))/(40*g.K)))),pi=xi+3+lk;if(!op){set(pi,ey-sl(pi-xi),'K');set(pi,ey-1-sl(pi-xi),'K');}set(xi+(e0<0?2:4),ey-1-sl(e0<0?2:4),'W');}
   for(let i=-9;i<=9;i++)set(i+tilt,ey+3+Math.round(Math.abs(i)*-.0)+(Math.abs(i)<3?-1:0),'S');
   if(p2&&!fl&&!(dead&&dn>2.2)){for(let j=0;j<6;j++){set(-1+tilt,hc+6+j,'K');set(tilt,hc+6+j,j>0&&j<5?'E':'K');set(1+tilt,hc+6+j,'K');if(j>0&&j<5)EC.push([tilt,hc+6+j]);}set(tilt,hc+8,'W');}
   const mo=sc?7:fl?1:(s.rch>0?4:3),mt=hc-4;for(let i=-9;i<=9;i++){const tp=mt+Math.round(i*i/20),mh=Math.max(1,Math.round(mo*(1-(i/10.5)*(i/10.5))));for(let j=0;j<=mh+1;j++){const yy=tp-j;let r=j===0||j===mh+1?'K':'M';if(j===1&&(i+20)%2===0)r='T';if(j===2&&(i===-5||i===5)&&mh>2)r='T';if(j===mh&&(i+21)%2===0&&mh>1)r='T';if(mo<=1&&j===1)r=(i+20)%2?'K':'T';set(i+tilt,yy,r);}}
   const keep=dead&&dn>.7?Math.max(0,1-(dn-.7)/1.8):1,u=Math.min(1,s.age/.8);let jmax=-99,jmin=99;for(const k of m.keys()){const jj=-+k.split(',')[1];if(jj>jmax)jmax=jj;if(jj<jmin)jmin=jj;}
   const o=new Map();for(const[k,r]of m){const[i,j]=k.split(',').map(Number);if(keep<1){const h=(-j-jmin)/(jmax-jmin+1);if(h>keep+(FBY[((i+64)&3)*4+((j+64)&3)]/16-.5)*.12)continue;}if(j>2)continue;let col=pl[r];if((r==='B'||r==='S'||r==='H')&&!m.has(i+','+(j-1))&&dk<.67)col=pl.R;o.set(k,col);}
   c.save();c.globalAlpha=s.p;fxBlob(c,x0,rim,Q,fxFade(o,u));
   if(EC.length&&dk<.67){c.globalAlpha=s.p*.32;const gc=pl.E,es=new Set(EC.map(([a,b])=>a+','+b)),dn2=new Set();for(const[a,b]of EC)for(const[da,db]of[[1,0],[-1,0],[0,1],[0,-1],[2,0],[-2,0]]){const k=(a+da)+','+(b+db);if(es.has(k)||dn2.has(k))continue;dn2.add(k);fxR(c,x0+(a+da)*Q,rim-(b+db-dy)*Q,Q,gc);}}
   c.restore();},
  /* the arms and hands, in front: hands grip the rim and drum their fingers; one reaches for your fruit in the dark; under the light the bulb-side arm is thrown over its face */
  arms(c,g,s,t){if(!s.rs||s.rs<.25)return;const Q=fxBP(g),x0=FXS.B_dark.cx(g),rim=fq(fxRim(g),Q),{dk,dead,p2,dn,dy,fl}=FXS.B_dark.pose(s,g),pl=FXS.B_dark.pal(dk,p2),m=new Map(),set=(i,j,r)=>m.set(Math.round(i)+','+(-Math.round(j)),r),hx=s.l.hx!=null?s.l.hx:x0,hy=s.l.hy!=null?s.l.hy:g.top-20,hr=s.l.hr||12,sw=p2?1:0;
   const off=dead&&dn>.25?Math.min(1,(dn-.25)/.6):0,ra=s.rch>0?Math.sin(Math.min(1,(1.6-s.rch)/1.6)*Math.PI):0,rsd=hx>x0?1:-1;
   for(const sd of[-1,1]){const hwx=Math.round(((sd<0?g.L+7*Q:g.R-7*Q)-x0)/Q),sh=[sd*(24-Math.min(6,Math.round(dy*.4))),Math.max(4,7-dy)];let hd=[hwx,2+Math.round(off*14)],cl=0,spr=0;
    if(fl&&sd===1){hd=[4,25-dy-1];spr=1;}
    else if(ra>0&&sd===rsd){const tx=(hx-x0)/Q,ty=(rim-(hy-hr-7*Q))/Q;hd=[hwx+(tx-hwx)*ra,2+(ty-2)*ra];spr=ra>.6?(fst(t,6)%2?1:2):1;}
    if(s.rs<.6&&!(fl&&sd===1)){hd=[hwx,2-Math.round((.6-s.rs)*30)];}
    const el=fl&&sd===1?[sd*30,Math.min(sh[1],hd[1])-2]:[(sh[0]+hd[0])/2+sd*10,Math.max(sh[1],hd[1])+11-Math.round(dy*.3)];
    for(let k=0;k<=18;k++){const v=k/18,w=1-v,px=w*w*sh[0]+2*v*w*el[0]+v*v*hd[0],py=w*w*sh[1]+2*v*w*el[1]+v*v*hd[1],r=3.2-v*1.4+sw*.4;for(let jj=-4;jj<=4;jj++)for(let ii=-4;ii<=4;ii++)if(ii*ii+jj*jj<=r*r+.3)set(px+ii,py+jj,jj>r*.4?'H':jj<-r*.3?'S':'B');if(k===8||k===12){set(px,py+Math.ceil(r)+1,'O');set(px+sd,py+Math.ceil(r)+2,'O');}}
    const[hxx,hyy]=hd;for(let jj=-2;jj<=2;jj++)for(let ii=-3;ii<=3;ii++)if(ii*ii/9+jj*jj/4<=1.1)set(hxx+ii,hyy+jj,jj>0?'H':'B');
    for(let f=0;f<4;f++){const fi=f-1.5,tap=!spr&&!fl&&!RMO&&!dead&&dk<.5&&((fst(t+sd*.7,8)+f*2)%11===0)?2:0;if(spr){const a=(fi*.45)+(spr===2?0:0),L2=spr===2?3:5,dx=Math.sin(a)*1,ox=hxx+fi*(spr===2?1.1:1.9);for(let k=1;k<=L2;k++){const yy=hyy-1-k+(spr===2&&k>2?k-2:0);set(ox+(spr===1?fi*k*.35:0),yy,k===L2?'C':'B');}}
     else{const ox=hxx+fi*1.7;set(ox,hyy-1+tap,'B');set(ox,hyy-2+tap,'B');set(ox+fi*.3,hyy-3+tap,'B');set(ox+fi*.3,hyy-4+tap,'C');}}}
   const o=new Map();for(const[k,r]of m){let col=pl[r];const[i,j]=k.split(',').map(Number);if((r==='B'||r==='S'||r==='H')&&!m.has(i+','+(j-1))&&dk<.67)col=pl.R;o.set(k,col);}
   const keep=dead&&dn>.7?Math.max(0,1-(dn-.7)/1.6):1;c.save();c.globalAlpha=s.p*keep;fxBlob(c,x0,rim,Q,fxFade(o,Math.min(1,s.age/.8)));c.restore();},
  /* the light (v1.92.1, the user's ask: like Limelight): while the bulb is on the jar is not fully lit, it stays dim outside a cone of warm light from the bulb that covers most of the jar; the beam shows in the air between the bulb and the rim; phase 2's stutter cuts it; beaten, the dim fades out */
  beam(c,g,s,t){const dk=s.l.dk==null?1:s.l.dk;if(dk<=.02)return;const dead=s.dnt!=null,fo=dead?Math.max(0,1-s.dnt/1.5):1;if(fo<=0)return;const P=g.P,BP=fxBP(g),bx=fq(g.L+(g.R-g.L)*.62,BP)+.5*BP,by=fq(fxRim(g)-62*g.K,BP),y0=Math.floor(by/P)*P,cw=Math.ceil((g.R-g.L)/P),ch=Math.ceil((g.bot-y0)/P),p2=s.p2t!=null,fl=p2&&!dead&&fst(t,14)%5===0;
   if(!s.bcv||s.bcv.width!==cw||s.bcv.height!==ch){s.bcv=document.createElement('canvas');s.bcv.width=cw;s.bcv.height=ch;s.bcx=s.bcv.getContext('2d');s.bim=s.bcx.createImageData(cw,ch);}
   const lit=Math.ceil(dk*3)/3*fo,sway=RMO?0:Math.sin(t*.9)*.05,lx=(bx-g.L)/P,ly=(by-y0)/P,tgx=((g.L+g.R)/2-g.L)/P+sway*cw*2,tgy=ch,ddx=tgx-lx,ddy=tgy-ly,dist=Math.hypot(ddx,ddy),ux=ddx/dist,uy=ddy/dist,tn=cw*.5/dist,jt=Math.floor((g.top-10-y0)/P),d=s.bim.data;
   for(let j=0;j<ch;j++)for(let i=0;i<cw;i++){const px=i+.5-lx,py=j+.5-ly,al=px*ux+py*uy,pe=Math.abs(px*uy-py*ux),w=al*tn+1.2;let k=0;if(!fl&&al>1){if(pe<w)k=2;else if(pe<w+2)k=(i+j)&1?2:0;}const o=(j*cw+i)*4,inJ=j>=jt;
    if(k){const core=pe<w*.45;d[o]=255;d[o+1]=core?226:236;d[o+2]=core?130:170;d[o+3]=(inJ?(core?46:30):(core?40:24))*lit;}else if(inJ){d[o]=18;d[o+1]=10;d[o+2]=30;d[o+3]=150*lit;}else d[o+3]=0;}
   s.bcx.putImageData(s.bim,0,0);c.save();c.globalAlpha=s.p;c.imageSmoothingEnabled=false;c.beginPath();c.rect(g.L,0,g.R-g.L,g.bot);c.clip();c.drawImage(s.bcv,g.L,y0,cw*P,ch*P);c.restore();},
  front(c,g,s,t){FXS.B_dark.beam(c,g,s,t);FXS.B_dark.arms(c,g,s,t);FXS.B_dark.bulb(c,g,s,t);},
  bulb(c,g,s,t){const BP=fxBP(g),x=fq(g.L+(g.R-g.L)*.62,BP),y0=fxRim(g)-150*g.K,yb=fq(fxRim(g)-62*g.K,BP),dk=s.l.dk==null?1:s.l.dk,p2=s.p2t!=null,dead=s.dnt!=null,fl=p2&&!dead&&dk>.5&&fst(t,14)%5===0;let lit=dead||(dk>.5&&!fl);c.save();c.globalAlpha=s.p*Math.min(1,s.age/.6);
   for(let y=fq(y0,BP);y<yb-6*BP;y+=BP)fxR(c,x,y,BP,'k');fxR(c,x+2*BP,yb-12*BP,BP,'d',1,4);fxR(c,x+2*BP,yb-8*BP,BP,'k');
   const B=fxPt(c,x,yb,BP);B(-2,-7,'k',5,1);B(-2,-6,'d',5,2);B(-2,-5,'D',5,1);B(-3,-4,'k',7,1);
   fxEl(c,x,yb,BP,3,3,(i,j,e)=>e?'k':lit?(i<0&&j<0?'w':i+j>2?'Y':'y'):(i<0&&j<0?'s':'D'));if(p2){B(1,-2,'k');B(0,-1,'k');B(1,0,'k');}if(lit)B(0,1,'y');
   if(lit){c.globalAlpha=s.p*.85;const r0=6;for(let k=0;k<8;k++){const a=k*Math.PI/4,L2=fst(t,4)%2?3:2;for(let q=0;q<L2;q++){const px=Math.round(Math.cos(a)*(r0+q)),py=Math.round(Math.sin(a)*(r0+q));B(px,py,q?'y':'o');}}}
   if(dead){c.globalAlpha=s.p;for(let k=0;k<2;k++){const a=t*(3+k)+k*3,mx=x+Math.cos(a)*(9+k*3)*BP,my=yb+Math.sin(a*1.3)*6*BP,w=fst(t+k,12)%2;fxR(c,mx,my,BP,'N');fxR(c,mx-BP,my-(w?BP:0),BP,'d');fxR(c,mx+BP,my-(w?BP:0),BP,'d');}}c.restore();},
  top(c,g,s,t){const dk=s.l.dk==null?1:s.l.dk;if(!s.ey||dk>.45||s.dnt!=null)return;const P=g.P,hx=s.l.hx!=null?s.l.hx:g.W/2;c.save();c.globalAlpha=s.p*Math.max(0,1-dk*2.2);
   const Q=fxBP(g);for(const e of s.ey){if(s.age<e.d)continue;const bl=((t+e.ph)%3.1)<.14,lk=hx<e.x-20?-1:hx>e.x+20?1:0,red=s.p2t!=null&&e.ph>3.5;for(const k of[-1,1]){const ex=fq(e.x+k*2*Q,Q),ey=fq(e.y,Q);if(bl){fxR(c,ex-Q,ey,Q,red?'r':'Y',2,1);continue;}fxR(c,ex-Q,ey-Q,Q,red?'q':'y',2,2);fxR(c,ex-Q,ey-Q,Q,red?'h':'h');fxR(c,ex+(lk>0?0:lk<0?-Q:(k<0?0:-Q)),ey,Q,'k');}}c.restore();}},
 /* The Collector (v1.94, the user's first idea: a many-armed curator): a gaunt six-armed curator looms behind the jar in a moth-eaten green tailcoat, its shoulders hunched up past its long neck: a narrow grey skull, white wisps of hair, a hooked nose, a needle-toothed grin, one slit eye glowing and the other huge behind a brass monocle on a chain. Two hands grip the rim with long drumming fingers. One holds up a bell jar on a wooden stand with a brass plaque: inside is the black shape of the fruit it wants, the plaque gives its size. One holds an open ledger and one a quill. The last holds a magnifying glass on brass lazy tongs: it peers through it (half its face becomes one giant veined eye), then the tongs shoot out over your biggest fruit and the lens magnifies it while it leans in, then it writes in the ledger. Made it: it cackles, head thrown back, the fruit flies into the bell jar with a sparkle and a rosette, and from then on it admires its prize through the lens. Phase 2: it rears up and roars, two spidery arms unfold from its back holding specimen pins, its eye burns red, its hair stands on end, more moth holes; if the fruit is not made yet the shape in the bell jar flips to a bigger one. The jar is lined with tufted velvet like a display case. Beaten: it throws up its hands, the monocle pops out and falls, the bell jar shatters and it comes apart from the head down into a cloud of moths */
 B_collect:{cx(g){return fq(g.L+(g.R-g.L)*.5,fxCQ(g));},
  pal(p2){return{A:'#2f5b4f',a:'#1d3a35',H:'#4f8a6e',L:'#8fc7a0',W:'#f4efe0',w:'#c9c0a8',C:'#c4313c',c:'#7a1e2a',S:'#cfd6c2',s:'#9aa38c',X:'#4a5246',Z:'#eef3e2',B:'#ffc94a',b:'#c98a1e',j:'#7a4f12',E:p2?'#ff4d4d':'#ffe066',e:p2?'#a3202c':'#e09600',O:'#fff8e6',v:'#e06070',T:'#fff2d8',M:'#3a0f1e',Q:'#ffffff',q:'#b8b8c8',N:'#6e4420',n:'#a9713a',P:'#fff2d8',p:'#d8c9a6',I:'#3a2a4a',V:'#6b2a3a',R:'#e63946',g:'#a8cfe8',G:'#e3f3ff',k:'#2a1a3a'};},
  /* where everything is this frame, in cells from the jar centre on the rim (j up) */
  pose(s,g,t){const pc=s.poC,k=g.L+','+g.top+','+g.P;if(pc&&!RMO&&t>=pc.t&&t-pc.t<1/15&&pc.k===k)return pc.P;const P=FXS.B_collect.pose0(s,g,t);s.poC={t,P,k};return P;}, /* v1.142: the pose steps at 15 fps, so bg and front redraw their cached images in between (it cost about 3 ms a frame) */
  pose0(s,g,t){const Q=fxCQ(g),x0=FXS.B_collect.cx(g),rim=fq(fxRim(g),Q),dead=s.dnt!=null,dn=dead?s.dnt:0,p2=s.p2t!=null,rg=p2&&!dead&&s.p2t<1.5?1:0,ck=s.gt&&!dead&&s.gtt<1.9?1:0,sh=dead?1:0,ra=s.ra||0,er=ra*ra*(3-2*ra);
   const rs=s.rs||0,dy=Math.round(Math.pow(1-rs,2)*48),bob=RMO||rg||sh||ck?0:fst(t,1.1)%2,shk=(ck||rg)&&!RMO?(fst(t,10)%2?1:-1):0,up=rg?3:sh?2:ck?1:0,hj=Math.floor((g.R-g.L)/2/Q);
   const big=s.mx!=null,bjx=-31,bjy=9+bob+(ck?3:0)+(rg?1:0)+(sh?4:0)+(ck?shk:0);
   /* the lens: in front of its eye, or over the target (the biggest fruit; once made, the bell jar's prize) */
   const tgx=s.gt?bjx:big?(s.mx-x0)/Q:12,tgy=s.gt?bjy+8:big?(rim-s.my)/Q:-20,wr=s.gt?1.5:big?Math.min(3,(s.mr||20)/Q*.22):0,wa=RMO?0:fst(t,5)*.9,ln=Math.round(er*2)*(tgx<0?-1:1);
   const hcx=ln+shk,hc=20+bob+up-Math.round(er*3)+(ck?2:0),ex=hcx+4,ey=hc+1;
   const lx0=ex,ly0=ey,lx1=tgx+Math.cos(wa)*wr,ly1=tgy+Math.sin(wa)*wr*.6,lx=lx0+(lx1-lx0)*er,ly=ly0+(ly1-ly0)*er,hx1=lx+7.5,hy1=ly-7.5;
   const uh=sh?[24,26]:[hx1+(14-hx1)*er,hy1+(3-hy1)*er];
   const wq=s.wq||0,scr=RMO?[0,0]:[fst(t,7)%3-1,fst(t,5)%2],qh=sh?[26,20]:[24+(-12+scr[0]-24)*wq,8+bob+(8+scr[1]-8-bob)*wq];
   const lh=sh?[-22,17]:[-17,2+bob],rh=sd=>sh?[sd*30,8]:[sd*(hj-5),rs<.85?Math.round((.85-rs)*60):0];
   const jw=sh?3:rg?3:ck?(fst(t,8)%2?3:1):0;
   const keep=dead&&dn>.7?Math.max(0,1-(dn-.7)/1.7):1;
   return{Q,x0,rim,dead,dn,p2,rg,ck,sh,er,dy,bob,shk,up,hj,bjx,bjy,hcx,hc,ex,ey,lx,ly,uh,qh,lh,rh,jw,keep,tgx,tgy,look:[Math.max(-1,Math.min(1,Math.round((tgx-ex)/12))),Math.max(-1,Math.min(1,Math.round((tgy-ey)/14)))]};},
  /* top-down dissolve when beaten: cells above the line go, with a dither edge */
  cut(m,keep){if(keep>=1)return m;const o=new Map();for(const[k,v]of m){const[i,j]=k.split(',').map(Number),h=(-j+4)/38;if(h<keep*1.1-.05+(FBY[((i+64)&3)*4+((j+64)&3)]/16-.5)*.1)o.set(k,v);}return o;},
  tint(m,pl,lit){const o=new Map();for(const[k,r]of m){const[i,j]=k.split(',').map(Number);let col=pl[r]||r;if(lit&&!m.has(i+','+(j-1))){if(r==='A'||r==='a'||r==='H')col=pl.L;else if(r==='S'||r==='s')col=pl.Z;}o.set(k,col);}return o;},
  tick(s,g,dt,A){bossT(s,dt);const l=s.l,dead=s.dnt!=null,Q=fxCQ(g),x0=FXS.B_collect.cx(g),rim=fxRim(g);if(s.cy==null){s.cy='peer';s.ct=1;s.ra=0;s.wq=0;s.wr=0;s.rs=0;}
   s.rs=fxA(s.rs,1,dt/1.3);s.ct+=dt;const D={peer:2.6,reach:.45,insp:2.4,back:.45,write:1.4},NX={peer:'reach',reach:'insp',insp:'back',back:'write',write:'peer'};
   if(!dead&&s.rs>=1&&s.ct>=D[s.cy]){s.ct=0;s.cy=NX[s.cy];if(s.cy==='peer')s.wr=Math.min(8,s.wr+1);}
   s.ra=fxA(s.ra,(s.cy==='reach'||s.cy==='insp')&&!dead&&s.rs>=1?1:0,dt*2.4);s.wq=fxA(s.wq,s.cy==='write'&&!dead?1:0,dt*4);
   const b=l.big;if(b){const k=Math.min(1,dt*2.5);s.mx=s.mx==null?b.x:s.mx+(b.x-s.mx)*k;s.my=s.my==null?b.y:s.my+(b.y-s.my)*k;s.mr=b.r;s.ml=b.l;}
   if(s.l0==null)s.l0=l.l;if(l.l!==s.l0){s.fl=.5;s.l0=l.l;}if(s.fl>0)s.fl-=dt;
   const bjX=x0-31*Q,bjY=rim-17*Q;
   if(l.got&&!s.gt){s.gt=1;s.gtt=0;s.gx=b?b.x:g.W/2;s.gy=b?b.y:g.top+60;}
   if(s.gt){const o=s.gtt;s.gtt+=dt;if(o<.7&&s.gtt>=.7){for(let k=0;k<10;k++)A.add({k:'star',x:bjX+(Math.random()-.5)*18*Q,y:bjY+(Math.random()-.5)*14*Q,T:.6,dl:k*.04,col:k%2?'y':'b'});A.burst(bjX,bjY,['y','w','B'],12,{v:150,T:.5});}}
   if(!s.sl&&s.rs>=.85){s.sl=1;for(const sd of[-1,1])A.burst(x0+sd*(Math.floor((g.R-g.L)/2/Q)-5)*Q,rim,['s','d','c'],7,{v:90,vy:-40,T:.4});if(!RMO){A.jsA=2*g.K;A.jsT=.2;}}
   if(s.p2t!=null&&!s.rr){s.rr=1;if(!RMO){A.jsA=3*g.K;A.jsT=.35;}A.burst(x0,rim-25*Q,['r','o','y'],14,{v:180,vy:-60,T:.6});}
   if(dead){const dn=s.dnt;
    if(!s.mp&&dn>=.2){s.mp=1;const mx=x0+4*Q,my=rim-23*Q;A.add({k:'fn',x:mx,y:my,vx:60,vy:-160,g:900,T:1.5,fa:.7,ph:0,d:(c,q,g2)=>{const P=fxCQ(g2),fr=Math.floor(q.t*10)%4,w=fr===1||fr===3?1:3;for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const d=(i*i)/(w*w+.5)+(j*j)/9.5;if(d<=1.15&&d>=.45)fxR(c,q.x+i*P*(w/3),q.y+j*P,P,i<0||j<0?'y':'Y');}}});}
    if(!s.gs&&dn>=.55){s.gs=1;A.burst(bjX,bjY,['i','j','w'],18,{v:220,vy:-80,g:700,T:.8});A.burst(bjX,bjY+6*Q,['n','N'],6,{v:120,g:700,T:.7});}
    if(dn>.7&&dn<2.6&&!RMO){const kp=Math.max(0,1-(dn-.7)/1.7),yy=rim-(kp*38-4)*Q;for(let k=0;k<3;k++)if(Math.random()<dt*9)A.add({k:'fn',x:x0+(Math.random()-.5)*(kp>.5?18:34)*Q,y:yy+(Math.random()-.5)*4*Q,vx:(Math.random()-.5)*70,vy:-40-Math.random()*60,g:-10,T:1.4+Math.random()*1.2,fa:.55,sw:6,sf:5,ph:Math.random()*6,d:(c,q,g2,t2,x)=>{const P=g2.P,f=Math.floor(q.t*12+q.ph)%2;fxR(c,x,q.y,P,'k',1,2);if(f){fxR(c,x-2*P,q.y,P,'s',2,1);fxR(c,x+P,q.y,P,'s',2,1);fxR(c,x-2*P,q.y+P,P,'d');fxR(c,x+2*P,q.y+P,P,'d');}else{fxR(c,x-P,q.y-P,P,'s');fxR(c,x+P,q.y-P,P,'s');}}});}}},
  /* the curator's body, behind the jar (fx.arena calls bg before the jar is drawn): only what is above the rim shows */
  bg(c,g,s,t){if(!(s.rs>.02))return;{const P=FXS.B_collect.pose(s,g,t);if(s.bgP===P&&s.bgO){c.save();c.globalAlpha=s.p;fxBlobI(c,P.x0,P.rim,P.Q,s.bgO,s.cvb);FXS.B_collect.glow(c,s,P);c.restore();return;}}const F=FXS.B_collect,P0=F.pose(s,g,t),{Q,x0,rim,dy,p2,rg,ck,sh,bob,up,hcx,hc,jw,keep,look}=P0,pl=F.pal(p2),m=new Map(),set=(i,j,r)=>m.set(Math.round(i)+','+(-Math.round(j-dy)),r),set2=(i,j,r)=>set(i,j-10,r),so=bob+up,sw=p2?1:0;
   /* phase 2: two spidery arms unfold from its back, holding specimen pins */
   if(p2){const xa=Math.min(1,s.p2t/1),ea=xa*xa*(3-2*xa),jab=RMO?0:(fst(t,3)%4===0?2:0);for(const sd of[-1,1]){const S=[sd*9,17+so],E=[sd*(11+15*ea),18+so+16*ea],H=[sd*(13+24*ea),20+so+9*ea+(sd>0?jab:0)];for(const[a,b2,r]of[[S,E,1.5],[E,H,1.1]])for(let k=0;k<=12;k++){const v=k/12,px=a[0]+(b2[0]-a[0])*v,py=a[1]+(b2[1]-a[1])*v;for(let jj=-2;jj<=2;jj++)for(let ii=-2;ii<=2;ii++)if(ii*ii+jj*jj<=r*r+.3)set2(px+ii,py+jj,jj>0?'A':'a');}
     set2(E[0],E[1]+2,'S');set2(E[0]+sd,E[1]+2,'s');for(let f=-1;f<=1;f++){set2(H[0]+sd+f,H[1]+1,'S');set2(H[0]+sd*2+f,H[1]+2+Math.abs(f),'s');}
     if(ea>.5)for(let k=1;k<=7;k++){set2(H[0]+sd*(1+k*.55),H[1]+2+k,k>5?'R':'s');if(k>5)set2(H[0]+sd*(2+k*.55),H[1]+2+k,'R');}}}
   /* the tailcoat: hunched shoulders rising past the neck, lapels, a white shirt and a red cravat, brass buttons, a watch chain, moth holes */
   for(let i=-17-sw;i<=17+sw;i++){const ai=Math.abs(i),top=Math.round(19+so+ai*.24-(ai>12+sw?(ai-12-sw)*1.5:0));for(let j=-3;j<=top;j++){const hw=11+sw+Math.max(0,j-7)*.55;if(ai>hw)continue;set2(i,j,i<-hw*.55&&j>top-7?'H':i>hw*.42?'a':'A');}}
   for(let j=8;j<=19+so;j++){const v=(j-8)*.42;for(let i=-Math.ceil(v+3);i<=Math.ceil(v+3);i++){const ai=Math.abs(i);if(ai<=v)set2(i,j,i>0?'w':'W');else if(ai<=v+2.5)set2(i,j,ai>v+1.8?'a':'H');}}
   for(let j=12;j<=19+so;j++){const w=j>=17+so?1:j>=14?0:(j%2?0:1);for(let i=-w;i<=w;i++)set2(i,j,j>=17+so&&i>0?'c':'C');}
   for(const bx of[-4,4])for(const by of[1,5]){set2(bx,by,'B');set2(bx,by-1,'b');}
   for(const[a,b2]of[[-5,4],[-6,3],[-7,3],[-8,3],[-9,4]])set2(a,b2,a%2?'b':'B');for(let i=-11;i<=-8;i++)set2(i,2,'a');
   for(const[a,b2]of[[7,10],[10,4],[-9,13],[12,15],[3,-1]].concat(p2?[[-13,7],[6,15],[-6,-2],[13,9]]:[])){set2(a,b2,'k');set2(a+1,b2,'k');set2(a,b2-1,'X');}
   /* the collar points and the long neck */
   const nb=[Math.round(hcx*.5),9+so];for(let k=0;k<=8;k++){const v=k/8,px=nb[0]+(hcx-nb[0])*v,py=nb[1]+(hc-8-nb[1])*v;for(let ii=-1;ii<=1;ii++)set(px+ii,py,ii<0?'S':ii>0?'s':(k>5?'X':'S'));}
   for(const sd of[-1,1])for(const[a,b2]of[[2,20],[3,20],[3,21],[4,21],[4,22],[2,21],[5,22]])set2(nb[0]+sd*a,b2+so-1,sd>0?'w':'W');
   /* the head: a narrow grey skull, pointed chin and ears */
   const rx=8,ry=9;for(let j=-ry;j<=ry;j++){const sc=j<0?1+j/ry*.55:1;for(let i=-rx;i<=rx;i++){if((i*i)/((rx*sc)*(rx*sc)+rx*.6)+(j*j)/(ry*ry+ry*.6)>1)continue;set(hcx+i,hc+j,i<-rx*.4&&j>1?'Z':i>rx*.45?'s':(j<=-1&&j>=-4&&Math.abs(i)>=3)?'s':'S');}}
   for(const sd of[-1,1])for(const[a,b2,r]of[[8,1,'S'],[9,1,'s'],[9,2,'S'],[10,3,'s'],[10,4,'s'],[8,0,'s']])set(hcx+sd*a,hc+b2,sd>0&&r==='S'?'s':r);
   /* white tufts of hair over the ears, standing on end in phase 2 */
   const fl=RMO?0:fst(t,3)%2;for(const sd of[-1,1])for(const[bx,by,L3,ang]of[[6,6,6,p2?1.4:.55],[7,3,5,p2?1.1:.05],[4,9,4,p2?2:1.3]]){for(let k=0;k<=L3;k++){const w=Math.max(0,Math.round((L3-k)*.45)),cx2=hcx+sd*(bx+k),cy2=hc+by+Math.round(k*ang)+(k===L3&&fl?1:0);for(let q=-w;q<=w;q++)set(cx2,cy2+q,q<0?'q':'Q');}}
   /* sockets, angry brows */
   for(const sd of[-1,1]){for(let i=-3;i<=3;i++)for(let j=-2;j<=2;j++)if(i*i/9+j*j/4<=1)set(hcx+sd*4+i,hc+1+j,'X');for(let k=0;k<=5;k++)set(hcx+sd*(1+k),hc+3+Math.round(k*.5),'X');}
   /* the slit eye */
   const sx=hcx-4;if(sh)for(let i=-1;i<=1;i++)for(let j=0;j<=2;j++)set(sx+i,hc+j,'E');else{for(let i=-2;i<=2;i++){set(sx+i,hc+1,'E');if(Math.abs(i)<2)set(sx+i,hc+2,i<0?'Q':'E');}set(sx+look[0],hc+1,'k');set(sx+look[0],hc+2,'k');}
   /* the monocle eye on a chain */
   const ex=hcx+4,ey=hc+1;for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++){const d=Math.sqrt(i*i+j*j);if(d>4.6)continue;if(d>3.7){if(!s.mp)set(ex+i,ey+j,i+j>0?'b':'B');}else if(d<=2.1&&!sh)set(ex+i,ey+j,d>1.5?'e':'E');else set(ex+i,ey+j,p2&&d>2.4&&((i*3+j*5)&3)===0?'v':'O');}
   if(!sh){for(const[a,b2]of[[0,0],[1,0],[0,1],[1,1]])set(ex+look[0]+a-(look[0]>0?1:0),ey+look[1]+b2-(look[1]>0?1:0),'k');set(ex-2,ey+2,'Q');}else{set(ex,ey,'k');}
   if(p2)for(const[a,b2]of[[1,3],[2,2],[2,1],[3,0]])set(ex+a,ey+b2,'G');
   if(!(s.mp))for(let k=0;k<7;k++)set(ex+5+Math.round(k*.3),ey-2-k*1.6,k%2?'b':'B');
   /* the hooked nose, the needle-toothed grin */
   for(let k=0;k<=3;k++){set(hcx,hc-k,'S');set(hcx+1,hc-k,k?'X':'s');set(hcx-1,hc-1-k,k<2?'Z':'S');}set(hcx-1,hc-4,'S');set(hcx,hc-4,'S');set(hcx+1,hc-4,'X');set(hcx,hc-5,'X');set(hcx-1,hc-5,'s');
   const my=hc-7;for(let i=-6;i<=6;i++){const ai=Math.abs(i),yy=my+Math.round(i*i/11),h=jw?Math.max(1,jw-Math.round(ai/3)):0;set(hcx+i,yy+1,'X');if(!h){set(hcx+i,yy,ai<=5?((i+20)%2?'T':'M'):'X');set(hcx+i,yy-1,ai<=5?'s':'S');}else{for(let q=0;q<=h+1;q++)set(hcx+i,yy-q,q===0?((i+20)%2?'T':'M'):q===h+1?((i+21)%2?'T':'X'):'M');set(hcx+i,yy-h-2,'X');}}
   const o=F.tint(F.cut(m,keep),pl,1),o2=new Map();for(const[k,v]of o){if(+k.split(',')[1]>2)continue;o2.set(k,v);}
   s.bgO=fxFade(o2,Math.min(1,s.age/.9));s.bgP=P0;s.bgG=[sx,hc,dy,pl.E,p2||rg];c.save();c.globalAlpha=s.p;fxBlobI(c,x0,rim,Q,s.bgO,s.cvb=s.cvb||{keep:1});F.glow(c,s,P0);c.restore();},
  glow(c,s,P0){const[sx,hc,dy,gc,hot]=s.bgG,{Q,x0,rim}=P0;
   /* the eyes glow */
   if(!(s.dnt!=null&&s.dnt>.9)&&s.age>.9){c.globalAlpha=s.p*(hot?.42:.26);for(let a=0;a<6.28;a+=.5){fxR(c,x0+Math.round(sx+Math.cos(a)*3.5)*Q,rim-Math.round(hc+1-dy+Math.sin(a)*2)*Q,Q,gc);}}},
  /* the jar becomes a display case: tufted velvet behind the fruit */
  back(c,g,s,t){const u=fxArU(s);if(u<=0)return;const P=g.P,w=Math.ceil((g.R-g.L)/P),h=Math.ceil((g.bot-g.top)/P),key=w+','+h+','+P;
   if(s.vk!==key){s.vk=key;const cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d'),cl=(i,j,col)=>{x.fillStyle=col;x.fillRect(i,j,1,1);};x.fillStyle='#4a1a2e';x.fillRect(0,0,w,h);const D=9;
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){const a=((i+j)%(2*D)+2*D)%(2*D),b=((i-j)%(2*D)+2*D)%(2*D);if(a===0||b===0)cl(i,j,'#36101f');else if(a===1||b===1)cl(i,j,'#5c2338');}
    for(let j=0;j<h+D;j+=D)for(let i=((j/D)%2?D:0);i<w+D;i+=2*D){cl(i,j,'#ffc94a');cl(i+1,j,'#c98a1e');cl(i,j+1,'#7a4f12');}
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){const e=Math.min(i,w-1-i,h-1-j);if(e<3&&FBY[(i&3)*4+(j&3)]/16>e/3){x.fillStyle='#24081a';x.fillRect(i,j,1,1);}}s.vcv=cv;}
   c.save();c.globalAlpha=Math.ceil(u*3)/3*.3;c.imageSmoothingEnabled=false;c.drawImage(s.vcv,g.L,g.top,w*P,h*P);c.restore();},
  /* the arms, hands and everything they hold, over the jar */
  front(c,g,s,t){if(!(s.rs>.6))return;const F=FXS.B_collect,P0=F.pose(s,g,t),{Q,x0,rim,dy,p2,ck,sh,bob,up,hj,bjx,bjy,lx,ly,uh,qh,lh,rh,er,keep,look,dead,dn}=P0,pl=F.pal(p2),m=new Map(),set=(i,j,r)=>m.set(Math.round(i)+','+(-Math.round(j-dy)),r),so=bob+up,l=s.l;
   if(s.frP!==P0||!s.frO){const disc=(cx,cy,r,f)=>{const ri=Math.ceil(r);for(let jj=-ri;jj<=ri;jj++)for(let ii=-ri;ii<=ri;ii++)if(ii*ii+jj*jj<=r*r+.3)set(cx+ii,cy+jj,f(ii,jj));},ln=(a,b2,col)=>{const n=Math.max(1,Math.round(Math.max(Math.abs(b2[0]-a[0]),Math.abs(b2[1]-a[1]))));for(let k=0;k<=n;k++)set(a[0]+(b2[0]-a[0])*k/n,a[1]+(b2[1]-a[1])*k/n,typeof col==='function'?col(k,n):col);};
   /* an arm: a sleeve from the shoulder to the elbow and on to a white cuff; hi = the elbow bends up (spider-like) */
   const arm=(S,H,L2,sd,hi,bare)=>{const dx=H[0]-S[0],dy2=H[1]-S[1],d=Math.hypot(dx,dy2)||1,a=L2/2,hh=d<L2?Math.sqrt(a*a-(d/2)*(d/2)):0,nx=-dy2/d,ny=dx/d,c1=[S[0]+dx/2+nx*hh,S[1]+dy2/2+ny*hh],c2=[S[0]+dx/2-nx*hh,S[1]+dy2/2-ny*hh],E=hi?(c1[1]>c2[1]?c1:c2):(c1[0]*sd-c1[1]*.3>c2[0]*sd-c2[1]*.3?c1:c2),W=[H[0]-(H[0]-E[0])*1.6/(Math.hypot(H[0]-E[0],H[1]-E[1])||1),H[1]-(H[1]-E[1])*1.6/(Math.hypot(H[0]-E[0],H[1]-E[1])||1)];
    for(const[p,q2,r]of[[S,E,bare?1.2:1.7],[E,W,bare?.9:1.3]]){const n=Math.max(2,Math.round(Math.hypot(q2[0]-p[0],q2[1]-p[1])));for(let k=0;k<=n;k++){const px=p[0]+(q2[0]-p[0])*k/n,py=p[1]+(q2[1]-p[1])*k/n;disc(px,py,r,bare?(ii,jj)=>jj<-r*.3?'s':'S':(ii,jj)=>jj>r*.35?'H':jj<-r*.35?'a':'A');}}if(bare){disc(E[0],E[1],1.6,(ii,jj)=>ii===0&&jj===0?'X':jj<0?'s':'S');disc(S[0],S[1],2,(ii,jj)=>jj>0?'H':'a');}else{disc(E[0],E[1],1.4,(ii,jj)=>jj>0?'H':'A');disc(W[0],W[1],1.2,(ii,jj)=>ii*sd>0?'w':'W');}return E;};
   const hold=(H,sd)=>{disc(H[0],H[1],1.5,(ii,jj)=>jj>0?'S':'s');set(H[0]+sd*2,H[1],'s');};
   /* the two hands on the rim, fingers hooked over the edge, drumming */
   for(const sd of[-1,1]){const H=rh(sd),S=[sd*11,0+so];arm(S,H,Math.abs(H[0]-S[0])+12,sd,1,1);for(let i=-2;i<=2;i++)for(let j=0;j<=1;j++)if(i*i/5+j*j<=1.2)set(H[0]+i,H[1]+1+j,j>0?'S':'s');
    for(let f=0;f<4;f++){const fx=H[0]+(f-1.5)*1.4*sd,tap=!sh&&!dead&&!RMO&&s.rs>=1&&((fst(t+sd*.8,7)+f*2)%12===0)?2:0,L3=sh?0:3-tap;for(let k=0;k<L3;k++)set(fx,H[1]-k,k===L3-1?'T':k?'S':'s');if(sh||tap){set(fx,H[1]+1,'S');set(fx,H[1]+2,'s');}}}
   /* the ledger hand: an open book, leather cover, spine, a red ribbon, lines filling up as it writes */
   {const S=[-12,4+so];arm(S,lh,14,-1,0,1);const bx=lh[0]+1,by=lh[1]+3;for(let i=-9;i<=9;i++)for(let j=-4;j<=4;j++){const ai=Math.abs(i),lift=ai>=2?Math.round((9-ai)*.18):0,e=ai===9||Math.abs(j)===4;set(bx+i,by+j+lift,e?(j<0?'N':'V'):ai<=1?(ai?'p':'N'):ai>=7?'p':'P');}
    for(let q=0;q<Math.min(12,4+(s.wr||0));q++){const pg=q%2?1:-1,row=Math.floor(q/2);for(let i=2;i<=7;i++)if((i*3+q)%7)set(bx+pg*i,by+3-row+Math.round((9-i)*.18),'I');}
    for(let k=1;k<=4;k++)set(bx+(k>3?1:0),by-4-k+1,'R');set(bx-1,by-6,'R');
    hold([bx-9,by+1],-1);}
   /* the magnifier hand: brass lazy tongs from the hand to the lens */
   const L0=[lx+5,ly-5],L1=[lx+7.5,ly-7.5];{const S=[14,9+so];arm(S,uh,19,1,0);ln(L0,L1,'N');const dx=uh[0]-L1[0],dy2=uh[1]-L1[1],d=Math.hypot(dx,dy2);if(d>2){const n=Math.max(2,Math.round(d/5)),sg=d/n,hw=Math.max(.6,3.6-sg*.38),ux=dx/d,uy=dy2/d,px=-uy,py=ux;for(let k=0;k<n;k++){const a=[L1[0]+ux*sg*k,L1[1]+uy*sg*k],b2=[L1[0]+ux*sg*(k+1),L1[1]+uy*sg*(k+1)],z=k%2?1:-1;ln([a[0]+px*hw*z,a[1]+py*hw*z],[b2[0]-px*hw*z,b2[1]-py*hw*z],'b');ln([a[0]-px*hw*z,a[1]-py*hw*z],[b2[0]+px*hw*z,b2[1]+py*hw*z],'B');set(a[0]+ux*sg/2,a[1]+uy*sg/2,'j');}}hold(uh,1);
    for(let jj=-8;jj<=8;jj++)for(let ii=-8;ii<=8;ii++){const dd=Math.sqrt(ii*ii+jj*jj);if(dd<=7.9&&dd>6.6)set(lx+ii,ly+jj,ii+jj>2?'b':ii+jj<-6?'B':'B');}}
   /* the quill hand: up by its side, or writing in the ledger */
   {const S=[12,4+so];arm(S,qh,16,1,0,1);const w=s.wq>.5,tip=w?[qh[0]-2,qh[1]-2]:[qh[0]-1,qh[1]-2];set(tip[0],tip[1],'k');set(tip[0]+1,tip[1]+1,'d');for(let k=1;k<=9;k++){const fx=qh[0]+k*(w?.55:.35),fy=qh[1]+k,bw=k<3?0:k<8?1:0;set(fx,fy,'Q');for(let q=1;q<=bw;q++){set(fx-q,fy-1+(k%2),'Q');set(fx+q,fy,'q');}if(k>3&&k<8)set(fx-2,fy-(k%2),k%3?'q':'Q');}hold(qh,1);}
   /* the bell jar on its stand, the plaque, a rosette once it holds the prize */
   {const S=[-14,9+so];arm(S,[bjx+3,bjy],20,-1,0);for(let i=-7;i<=7;i++){set(bjx+i,bjy+2,'n');set(bjx+i,bjy+1,'N');set(bjx+i,bjy,'N');set(bjx+i,bjy-1,'j');}for(let i=-3;i<=3;i++)for(let j=-1;j<=2;j++)set(bjx+i,bjy+j,Math.abs(i)===3||j===-1||j===2?'b':'B');set(bjx+3,bjy-1,'S');set(bjx+4,bjy-1,'s');
    if(!(dead&&dn>.55)){for(let j=3;j<=10;j++){set(bjx-6,bjy+j,'g');set(bjx+6,bjy+j,'g');}for(let a=0;a<=Math.PI+.01;a+=.08)set(bjx+Math.cos(a)*6,bjy+10+Math.sin(a)*5,'g');}if(!(dead&&dn>.55)){set(bjx,bjy+16,'B');set(bjx,bjy+17,'b');set(bjx-1,bjy+16,'b');set(bjx+1,bjy+16,'b');}
    if(s.gt&&s.gtt>.7){const gu=Math.min(1,(s.gtt-.7)/.3),ry=bjy+1+Math.round((1-gu)*4);for(const[a,b2,col]of[[5,0,'R'],[6,0,'R'],[7,0,'R'],[5,1,'R'],[6,1,'y'],[7,1,'R'],[5,2,'R'],[6,2,'R'],[7,2,'R'],[5,-1,'C'],[5,-2,'C'],[7,-1,'C'],[7,-2,'C']])set(bjx+a,ry+b2,col);}}
   /* the lens's bezel */
   s.frO=F.tint(F.cut(m,dead?keep:1),pl,1);s.frP=P0;}c.save();c.globalAlpha=s.p*(dead&&dn>2.2?0:1);const u=Math.min(1,s.age/1.1);fxBlobI(c,x0,rim,Q,fxFade(s.frO,u),s.cvf=s.cvf||{keep:1});
   if(!(dead&&dn>.55)&&keep>.15){
    /* inside the bell jar: the shape of the fruit it wants, or the prize */
    const bx=x0+bjx*Q+Q/2,byy=rim-(bjy+8-dy)*Q+Q/2,fr0=Math.round(4.6*Q);c.globalAlpha=s.p*.2*u;c.fillStyle=pl.G;c.beginPath();c.arc(bx,byy-Q,6*Q,Math.PI,0);c.rect(bx-6*Q,byy-Q,12*Q,7*Q);c.fill();c.globalAlpha=s.p*u;
    const sq=s.fl>0?Math.abs(Math.cos((1-s.fl/.5)*Math.PI)):1,fly=s.gt&&s.gtt<.7;if(sq>.1){c.save();c.translate(bx,byy);c.scale(sq,1);if(s.gt&&!fly)drawFruit(c,0,0,fr0,l.l);else c.drawImage(F.sil(l.l,fr0),-fr0*1.5,-fr0*1.5);c.restore();}
    c.globalAlpha=s.p*u*.85;for(let k=0;k<4;k++)fxR(c,bx-4*Q,byy-(4-k*1.5)*Q,Q,'w');c.globalAlpha=s.p*u;
    T(c,String(l.l+1),bx+Q/2,rim-(bjy+.5-dy)*Q+Q/2,Q*3.4,'#5a2e0a','center',FD);
    if(fly){const v=s.gtt/.7,e=v*v*(3-2*v),fx=s.gx+(bx-s.gx)*e,fy=s.gy+(byy-s.gy)*e-Math.sin(e*Math.PI)*120*g.K,rr=(s.mr||fr0)+(fr0-(s.mr||fr0))*e;drawFruit(c,fx,fy,rr,l.l);}
    /* inside the lens: a giant veined eye while it peers, your fruit magnified while it inspects */
    const lcx=x0+lx*Q+Q/2,lcy=rim-(ly-dy)*Q+Q/2,lr=6.6*Q;c.save();c.beginPath();c.arc(lcx,lcy,lr,0,7);c.clip();
    if(er<.5){const ex=Math.round(lx),ey=Math.round(ly),bl=!RMO&&!sh&&(t%3.7)<.14;for(let jj=-7;jj<=7;jj++)for(let ii=-7;ii<=7;ii++){const d=Math.sqrt(ii*ii+jj*jj);if(d>7)continue;const ix=ii-look[0]*1.6,iy=jj-look[1]*1.2,di=Math.sqrt(ix*ix+iy*iy);let col=d>6?pl.v:((ii*7+jj*13)&7)===0&&d>4.2?pl.v:pl.O;if(sh){if(di<=2.4)col=di<1.2?pl.k:pl.E;}else if(di<=3.4)col=di<=1.6?pl.k:di>2.8?pl.e:((ix*3+iy*5)&3)===0?pl.e:pl.E;if(!sh&&di>1.6&&di<=2.4&&ix<0&&iy<0)col='#ffffff';if(bl&&jj<(t%3.7<.07?3:0))col=jj<-5?pl.s:pl.S;fxR(c,x0+(ex+ii)*Q,rim-(ey+jj-dy)*Q,Q,col);}}
    else{c.globalAlpha=s.p*.85;c.fillStyle='#fff6e8';c.fillRect(lcx-lr,lcy-lr,lr*2,lr*2);c.globalAlpha=s.p;const M=1.45;if(s.gt){drawFruit(c,lcx+(bx-lcx)*M,lcy+(byy-lcy)*M,fr0*M,l.l);}else if(s.mx!=null&&s.ml!=null)drawFruit(c,lcx+(s.mx-lcx)*M,lcy+(s.my-lcy)*M,(s.mr||20)*M,s.ml);}
    c.restore();c.globalAlpha=s.p*.7;for(let k=0;k<3;k++)fxR(c,lcx-(4-k)*Q,lcy-(3+k*.0)*Q-(k)*Q,Q,'w');
    /* a ? or a ! over the lens as it judges */
    if(er>.9&&!s.gt&&(t%2.4)<1.1){const ok=s.ml!=null&&s.ml>=l.l;T(c,ok?'!':'?',lcx,lcy-lr-12,18,ok?'#38b000':'#ff6b6b','center',FD);}}
   c.restore();},
  /* the fruit as a black shape (cached per size) */
  sil(l,r){const k=l+','+r+','+(typeof SPR!=='undefined'&&SPR&&SPR[l]?1:0);FXSIL[k]=FXSIL[k]||(()=>{const cv=document.createElement('canvas');cv.width=cv.height=Math.ceil(r*3);const x=cv.getContext('2d');drawFruit(x,r*1.5,r*1.5,r,l);x.globalCompositeOperation='source-in';x.fillStyle='#120a1c';x.fillRect(0,0,cv.width,cv.height);return cv;})();return FXSIL[k];}},
 /* The Slick (v1.106, the user's pick of four: a tar leviathan; it was a wet floor sign). A hunched mound of living tar rises out of an oil spill behind the jar: an oily rainbow sheen sliding over it, one burning eye under a heavy brow that follows your fruit, a fanged maw strung with tar, drool running off its jaw into the jar. The jar fills with a tar pool, tar seeps down the glass and every fruit glints. Every few drops (the engine's tar) it rears back, lunges and spits a gob onto a fruit near the top: that fruit is Tarred, a black coat that runs off a drop at a time. Phase 2: it roars, grows, its eye turns red and two tar arms come over and clamp the rim; on each shake they wrench the jar. Beaten: the eye gutters out and it melts down into puddles that seep away */
 B_slick:{
  C:['#06040a','#130f1e','#241c35','#3a3052','#5c4f7e','#9d8fc4'], /* shade to wet glint */
  SH:['#3fb8c9','#5cdb95','#fee440','#f15bb5','#9b5de5'], /* the oil's rainbow */
  cx(g){return fq(g.L+(g.R-g.L)*.62,fxBP(g));},
  tick(s,g,dt,A){bossT(s,dt);const H=FXS.B_slick,Q=fxBP(g),P=g.P,l=s.l,dead=s.dnt!=null,p2=s.p2t!=null,t=s.age,mv=RMO?0:1,cx=H.cx(g),rim=fq(fxRim(g),Q);
   if(s.age<=dt*1.01||s.st==null){s.st=1;s.lean=0;s.hy=0;s.mo=2;s.pf=0;s.lid=0;s.yk=0;s.arm=0;s.r2=0;s.sp=null;s.tl=[];s.dph=[0,0,0,0];s.pool=0;s.bl=2;s.px=0;s.pop=0;s.M=null;s.MA=null;}
   const a0=p2?Math.min(s.p2t,s.age-1.4):-1; /* phase 2's clock, held until it has risen (Ripeness 8 starts in phase 2) */
   let tl=-3+Math.sin(t*.7)*1.5*mv,th=Math.sin(t*1.3)*mv,tm=4+Math.sin(t*1.9)*mv,tp=0,lid=0,k=4,look=l.hx;
   if(look!=null)tl+=Math.max(-3,Math.min(3,(look-cx)/Q*.06));
   const sp=s.sp;if(sp){sp.t+=dt;const f=sp.f;if(f&&!f.dead&&f.x!=null){sp.tx=f.x;sp.ty=f.y;}const u=sp.t;look=sp.tx;
    if(!dead){k=14;if(u<.35){th=-3;tm=0;tp=1;lid=1.5;tl-=1.5*Math.sign(sp.tx-cx);}else if(u<.62){th=4;tm=7;lid=-1;tl=Math.max(-6,Math.min(6,(sp.tx-cx)/Q*.12));}}
    if(u>1.25)s.sp=null;}
   if(p2&&a0>=0&&a0<1.1&&!dead){th=-2;tm=9;lid=-1.5;k=10;if(!s.r2){s.r2=1;if(!RMO){A.jsA=3*g.K;A.jsT=.6;}}}
   if(s.yk>0){s.yk-=dt;th=2;tm=5;k=12;}
   if(dead){tm=s.dnt<.5?6:3;th=0;tp=0;lid=s.dnt<.5?-1:2;k=8;}
   const e=Math.min(1,dt*k);s.lean+=(tl-s.lean)*e;s.hy+=(th-s.hy)*e;s.mo+=(tm-s.mo)*e;s.pf+=(tp-s.pf)*e;s.lid+=(lid-s.lid)*e;
   s.bl-=dt;if(s.bl<0)s.bl=3+Math.random()*3;
   /* the arms come up off its shoulders and slam onto the rim, half a second into phase 2 */
   const at=p2&&!dead?Math.max(0,Math.min(1,(a0-.5)/.7)):dead?Math.max(0,s.arm-(s.dnt>.15?dt/.8:0)):0;if(s.arm<1&&at>=1&&!dead&&!RMO){A.jsA=4*g.K;A.jsT=.45;for(const x of[g.L+(g.R-g.L)*.3,g.L+(g.R-g.L)*.93])A.burst(x,rim,H.C.slice(0,3),8,{v:120,vy:-80,g:500,T:.6,w:20});}s.arm=at;
   /* the pool in the jar rises as it leaks, and drains when it is beaten */
   s.pool=dead?Math.max(0,1-Math.max(0,s.dnt-.8)/1.4):Math.min(1,s.age/6)*(p2?1.35:1);s.hpx=(2+Math.round(4*s.pool))*P;
   {const fk=Math.floor(t*12)+'|'+g.W+'|'+g.H;if(fk!==s.bk||!s.M){s.bk=fk;H.build(s,g,t);}} /* rebuilt 12 times a second (stepped pixel motion, and far less garbage) */const ex=cx+s.E[0]*Q;if(look!=null){const v=Math.max(-2,Math.min(2,Math.round((look-ex)/(g.W*.09))));s.px=v;}
   /* drool: when a strand on its jaw lets go, the drop falls into the jar (or onto the rim beside it) */
   if(!dead&&s.J&&mv)for(let q=0;q<4;q++){const ph=(t*.42+fhs(q,3))%1;if(ph<s.dph[q]){const[jc,jb]=s.J[q],x=cx+jc*Q,y=rim+(jb+6)*Q,inj=x>g.L+P&&x<g.R-P;A.add({k:'fn',ly:inj?0:1,x,y,vy:30,g:700,T:inj?1.6:.7,fy:inj?g.bot-s.hpx:rim,fa:.75,d:H.drop});}s.dph[q]=ph;}
   if(mv&&s.dnt==null){s.sxp=s.sxp||{};for(const[x0,Lk]of H.sx(s,g)){const k2=Math.round(x0),ph=(t*.22+fhs(x0,2))%1;if(s.sxp[k2]!=null&&ph<s.sxp[k2]&&Lk>8*P)A.add({k:'fn',ly:0,x:x0,y:fxRim(g)+Lk,vy:40,g:700,T:1.4,fy:g.bot-s.hpx,fa:.75,d:H.drop});s.sxp[k2]=ph;}}
   /* Tarred fruit: each drop of tar that wears off runs down off the fruit */
   const cur=new Map();for(const q of l.tr||[])cur.set(q.o,q);
   for(const q of s.tl){const n=cur.get(q.o);if(!n||n.t<q.t){const x=n?n.x:q.x,y=n?n.y:q.y;for(let k2=0;k2<(n?2:4);k2++)A.add({k:'fn',ly:0,x:x+(Math.random()-.5)*q.r*1.2,y:y+q.r*.6,vy:20,g:600,T:1.4,fy:g.bot-s.hpx,fa:.7,d:H.drop});}}
   s.tl=[...cur.values()].map(q=>({o:q.o,t:q.t,x:q.x,y:q.y,r:q.r}));
   if(dead&&!s.pop&&s.dnt>=.5){s.pop=1;const[mx,my]=s.MP;A.burst(mx,my,H.C.slice(0,4),26,{v:260,vy:-160,g:700,T:1,w:60});A.burst(mx,my,H.SH,10,{v:180,vy:-120,g:600,T:.7});if(!RMO){A.jsA=3*g.K;A.jsT=.4;}}},
  /* tar seeping in over the rim and down the glass: under its jaw, and under its hands in phase 2; [x, length] */
  sx(s,g){const P=g.P,W=g.R-g.L,top=fxRim(g),yb=g.bot-(s.hpx||2*P),a2=s.p2t!=null&&s.dnt==null?s.p2t-1.2:-1,o=[];for(const[f,t0]of[[.78,1.2],[.88,2.6]].concat(a2>0?[[.27,a2],[.34,a2-.8]]:[])){const x0=g.L+W*f;let Lk=Math.min((yb-top)*(.2+fhs(f*9,5)*.16),Math.max(0,(f<.5?t0:s.age-t0)*24*g.K));if(s.dnt!=null)Lk*=Math.max(0,1-s.dnt/1.5);if(Lk>0)o.push([x0,Lk]);}return o;},
  /* a falling drop of tar */
  drop(c,q,g){const P=g.P,x=fq(q.x,P),y=fq(q.y,P),C=FXS.B_slick.C;c.fillStyle=C[0];c.fillRect(x-P,y-P,3*P,4*P);c.fillRect(x,y-2*P,P,P);c.fillStyle=C[2];c.fillRect(x,y-P,P,2*P);c.fillStyle=C[5];c.fillRect(x,y-P,P,P);},
  /* the leviathan as cells, from the rim (j < 0 is above it), rebuilt each frame: the head and its dropped jaw, the maw between, the hunched body behind, then the eye, the oil rings, drool, a rim light; it melts when beaten */
  build(s,g,t){const H=FXS.B_slick,Q=fxBP(g),C=H.C,SH=H.SH,dead=s.dnt!=null,p2=s.p2t!=null,dn=dead?s.dnt:0,mv=RMO?0:1,G=p2?1:0;
   const u0=Math.min(1,s.age/1.6),rise=Math.round((1-u0)*(1-u0)*46),sw=Math.sin(t*.9)*.8*mv,hx=s.lean+sw,hy=s.hy+rise-G,pf=s.pf,mo=Math.max(0,Math.round(s.mo));
   const hc=Math.round(-29+hy),rx=17+pf+G,ry=12.5+pf*.6+G*.5,jm=hc+4,jrx=rx*.9,mw=Math.round(jrx*.8);
   const D=[[sw*.3,8+rise,18+G],[sw*.5,-2+rise,16+G],[-11+sw*.6,-6+hy*.3,10+G],[11+sw*.6,-7+hy*.3,10+G],[s.lean*.5+1,-14+hy*.5,11+G],[s.lean*.8,-20+hy*.8,10+G]];
   const m=new Map(),ty=new Map(),SI=[],SJ=[];for(let k=0;k<8;k++){SI[k]=[];SJ[k]=[];for(let i=-36;i<=36;i++)SI[k][i+36]=mv?.55*Math.sin(i*.8+t*2.3+k):0;for(let j=-52;j<=14;j++)SJ[k][j+52]=mv?.45*Math.sin(j*.7-t*1.9+k*2):0;} /* the wobble of its surface, as tables */
   let i=0,j=0,best=-1,lv=0,nx=0,ny=0;const tst=(di,dj,ax,ay,k)=>{const e=(di/ax)**2+(dj/ay)**2;if(e>1.4)return 0;const r=1+(SI[k][i+36]+SJ[k][j+52])/Math.max(ax,ay),v=1-e/(r*r);if(v>best){best=v;nx=di/ax;ny=dj/ay;lv=-(nx+ny)/1.42;return 1;}return 0;};
   const PC=[[hx-8+Math.sin(t*.4)*4*mv,hc-6+Math.cos(t*.3)*2*mv],[-9+Math.sin(t*.35+2)*3*mv,-9+Math.cos(t*.5)*2*mv]],ri=p2?5.8:5.2;
   for(j=-52;j<=14;j++)for(i=-36;i<=36;i++){best=-1;lv=0;nx=0;ny=0;let typ=0,dk=-1;
    const di0=i-hx,inM=Math.abs(di0)<=mw,q2=(di0/mw)**2,tI=inM?jm-Math.round(2.4*q2):jm,gI=inM?Math.round(mo*(1-.5*q2)):Math.round(mo*.5); /* a grin: the corners curl up and close */
    if(j<=tI){if(tst(i-hx,j-hc,rx,ry,0))typ=1;}
    else if(j>tI+gI){if(tst(i-hx,j-gI-hc,jrx,ry,1))typ=2;}
    else if(inM){best=1;typ=3;}
    else if(tst(i-hx,jm-hc,rx,ry,0))typ=1; /* the corners of its mouth stretch open */
    if(best<0){for(let k=0;k<D.length;k++)if(tst(i-D[k][0],j-D[k][1],D[k][2],D[k][2],k+2)){typ=4;dk=k;}}
    if(best<0)continue;let col;
    if(typ===3){const di=Math.abs(i-hx),dj=j-tI,mo=gI;col=mo<2?C[0]:di>=mw-1||dj===mo?'#3a0814':'#6a1020';if(mo>=3&&di<mw-3&&dj>1&&dj<mo-1)col='#8e1426';if(mo>=4&&di<4&&dj>1&&dj<mo-1)col=fst(t,5)%2?'#d63a3a':'#b02a32';
     if(mo>=3&&mo<8)for(const sx of[-6,1,5])if(i-Math.round(hx)===sx&&dj!==Math.ceil(mo/2))col=C[1]; /* tar strung across its maw */
     if(mo>=2){const sc=mw/12;for(const[fx,ln]of[[-10,4],[-7,3],[-4,2],[-1,3],[2,2],[5,3],[8,2],[11,4]])if(i===Math.round(hx+fx*sc)&&dj>=1&&dj<=Math.min(ln,mo-1))col=dj===Math.min(ln,mo-1)?'#b8a888':'#e8dcc0';
      for(const[fx,ln]of[[-9,2],[-5,3],[0,2],[4,3],[9,2]])if(i===Math.round(hx+fx*sc)&&dj>mo-1-ln&&dj<mo&&mo>=4)col=dj===mo-ln?'#b8a888':'#e8dcc0';}}
    else{col=lv>.5?C[3]:lv>.05?C[2]:lv>-.45?C[1]:C[0];if(typ===4&&j>0)col=lv>.05?C[1]:C[0];
     if(typ!==4||dk===2||dk===3){const sd=Math.hypot(nx+.45,ny+.5);if(sd<.07)col=C[5];else if(sd<.17)col=C[4];}
     if(j<4&&lv>-.25)for(const[px,py]of PC){const d=Math.hypot(i-px,j-py);if(d>2.4&&d<ri&&FBY[((i+64)&3)*4+((j+64)&3)]<4)col=SH[Math.min(4,Math.floor((d-2.4)/((ri-2.4)/5)))];}
     if((typ===4||typ===2)&&col!==C[0]&&fhs(i,11)>.8){const q=((j-Math.floor(t*3*mv+fhs(i,12)*20))%9+9)%9;if(q===0)col=C[4];else if(q===8)col=C[3];}}
    m.set(i+','+j,col);ty.set(i+','+j,typ);}
   /* the jaw casts a dark line on the neck behind it */
   for(const[k2,v]of ty)if(v===4){const p=k2.indexOf(','),i=+k2.slice(0,p),j=+k2.slice(p+1),a=ty.get(i+','+(j-1));if(a===2||a===1)m.set(k2,C[0]);}
   /* the eye: socket, glowing sclera, a slit pupil that follows your fruit, a heavy brow pressed low in the middle */
   const ex=Math.round(hx-1),ey=hc-3,eRx=6.5+G*.5,eRy=5,bl=s.bl<.14&&!dead?eRy*2+1:0,EC=dead?(dn<.6?['#b07a20','#6b4a18','#d8a040']:['#2a2236','#1d1729','#2a2236']):p2?['#ff3b3b','#c81d25','#ffd6dc']:['#ffd43b','#f08c00','#fff2a8'];
   for(let j=-8;j<=8;j++)for(let i=-9;i<=9;i++){const d=(i/eRx)**2+(j/eRy)**2;if(d>1.4)continue;const key=(ex+i)+','+(ey+j);if(!m.has(key))continue;
    const lb=-1.8-i*.12+s.lid+bl; /* a heavy lid, half shut, sloping */let col;
    if(d>1){col=j<-2?C[3]:C[0];}else if(j<=lb){col=j>=lb-1?C[0]:C[2];}
    else{col=j>=Math.floor(eRy*.75)||d>.8&&j>0?EC[1]:EC[0];if(dn<.6){if(Math.abs(i-s.px)===1&&Math.abs(j)<=1)col=EC[1];if(i===s.px&&Math.abs(j)<=4)col=Math.abs(j)===4?EC[1]:C[0];if((i===-4||i===-3)&&j===-1)col=EC[2];}}
    m.set(key,col);}
   s.E=[ex,ey];s.EK=EC[0];
   /* a crown of tar tendrils along the top of its head, swaying, dripping at the tips */
   for(let q=0;q<5;q++){const an=-Math.PI*(.18+q*.16),bx=hx+Math.cos(an)*rx*.86,by=hc+Math.sin(an)*ry*.86,ln=(q===2?7:q%2?7:6)+G*2,a2=an+(q-2)*.06+Math.sin(t*1.6+q*1.3)*.22*mv-(dead?.6:0);let px=bx,py=by;for(let d=0;d<=ln;d++){const r=2.4-1.7*d/ln,cx2=px,cy2=py;fxMD(ty,cx2,cy2,r,(i2,j2,ai,aj)=>{if(!m.has(ai+','+aj)||ty.get(ai+','+aj)===5)m.set(ai+','+aj,i2+j2<-1?C[3]:i2+j2<1?C[2]:C[1]);return ty.get(ai+','+aj)||5;});const b=a2+Math.sin(d*.5+t*2+q)*.12*mv+d*.07*(q<2?-1:q>2?1:0);px+=Math.cos(b);py+=Math.sin(b);}}
   /* drool hanging off the jaw */
   s.J=[];for(const[q,fx]of[[0,-7],[1,-2],[2,3],[3,8]]){const jc=Math.round(hx+fx),jb=Math.round(hc+ry*Math.sqrt(Math.max(0,1-((jc-hx)/jrx)**2))+mo);s.J.push([jc,jb]);if(dead||!mv)continue;const ln=Math.floor(((t*.42+fhs(q,3))%1)*6);for(let d=1;d<=ln;d++){m.set(jc+','+(jb+d),d===1?C[3]:C[2]);for(const sd of[-1,1]){const kk=(jc+sd)+','+(jb+d);if(ty.get(kk)===4)m.set(kk,C[0]);}}if(ln>=2)m.set((jc+1)+','+(jb+ln),C[2]);}
   /* a rim light: violet on its top edges, the flare's orange down its right side */
   const rl=[];for(const k2 of m.keys()){const p=k2.indexOf(','),i=+k2.slice(0,p),j=+k2.slice(p+1);if(j>0||ty.get(k2)===3)continue;const up=!m.has(i+','+(j-1)),rt=!m.has((i+1)+','+j)&&j<-2;if(up||rt)rl.push([k2,up&&rt?'#ffb070':rt?'#e8743a':i>hx+4?'#c46a4a':'#5a4d78']);}for(const[k2,v]of rl)m.set(k2,v);
   s.MP=[H.cx(g)+hx*Q,fq(fxRim(g),Q)+(jm+mo/2)*Q];
   /* melting: every column slides down at its own speed, a few leave strings behind */
   let M=m;if(dead&&dn>.5){const o=new Map(),f=Math.pow(dn-.5,1.6),bot={};for(const[k2,v]of m){const p=k2.indexOf(','),i=+k2.slice(0,p),j=+k2.slice(p+1),dj=Math.round(f*(14+fhs(i,5)*16));o.set(i+','+(j+dj),v);if(bot[i]==null||j>bot[i][0])bot[i]=[j,dj];}for(const i in bot){const[j,dj]=bot[i];if(fhs(+i,6)>.66)for(let q=1;q<dj;q++)if(!o.has(i+','+(j+q)))o.set(i+','+(j+q),C[1]);}M=fxFade(o,1-Math.max(0,dn-1.3)/1.1);}
   else if(s.age<1)M=fxFade(m,s.age/1);
   s.M=M;
   /* the arms (phase 2): from each shoulder up and over, slammed onto the rim, the fingers hooked over its edge */
   s.MA=null;if(s.arm>0){const A2=new Map(),cx=H.cx(g),yk=s.yk>0?1:0,a=s.arm;
    for(const sd of[-1,1]){const S=[sd*12+sw*.6,-8+hy*.3],Hx=Math.round((g.L+(g.R-g.L)*(sd<0?.3:.93)-cx)/Q),Hy=-1+yk,u=a<.55?a/.55:1,v=a<.55?0:(a-.55)/.45,hxp=u<1?S[0]+sd*(4+6*u):S[0]+sd*10+(Hx-S[0]-sd*10)*v*v,hyp=u<1?S[1]-18*u:-26+(Hy+26)*v*v,ctl=[(S[0]+hxp)/2,Math.min(S[1],hyp)-9+yk*2];
     for(let n=0;n<=16;n++){const q=n/16,bx=(1-q)*(1-q)*S[0]+2*q*(1-q)*ctl[0]+q*q*hxp,by=(1-q)*(1-q)*S[1]+2*q*(1-q)*ctl[1]+q*q*hyp;const ar=(5.4-1.8*q)*(1+.13*Math.sin(q*13+t*2*mv+sd));fxMD(A2,bx,by,ar,(i,j,ai,aj)=>{const lv=-(i+j)/6;return j<-ar+1.2?C[4]:lv>.4?C[3]:lv>-.2?C[2]:C[1];});if(n%3===1&&n<15){const dl=1+Math.floor(((t*.5+fhs(n,sd+3))%1)*4*mv);for(let d=1;d<=dl;d++)A2.set(Math.round(bx)+','+Math.round(by+ar+d),d===dl?C[2]:C[1]);}}
     fxMD(A2,hxp,hyp-3,4.4,(i,j)=>j<-3?C[4]:i+j<-2?C[3]:C[2]);const dr=(fst(t,3)+(sd>0?1:0))%3,hy0=Math.round(hyp);for(const[fi,ln]of[[-4.5,3],[-1.5,5],[1.5,5],[4.5,3]]){const fx2=Math.round(hxp+fi*sd);for(let d=-1;d<=ln;d++){A2.set(fx2+','+(hy0+d),d<1?C[3]:d===ln?C[1]:C[2]);A2.set((fx2+1)+','+(hy0+d),d===ln?C[0]:C[1]);}if(a>=1&&Math.abs(fi)<2)for(let d=1;d<=dr;d++)A2.set(fx2+','+(hy0+ln+d),C[1]);}
     if(p2&&s.arm>=1)for(let d=0;d<5;d++){const kk=Math.round(S[0]+sd*(5+d*1.5))+','+Math.round(S[1]-6-d*2.2+Math.sin(t*3+d)*.6);if(A2.has(kk)&&FBY[d*3]<9)A2.set(kk,SH[d%5]);}}
    const MA=dead?fxFade(A2,Math.min(1,s.arm*2.5)):A2; /* beaten, they let go of the rim and draw back into it */
    s.MA=MA;}},
  /* behind the jar: the spill's rainbow ripples on the ground, the leviathan and the glow round its eye */
  bg(c,g,s,t){if(!s.M)return;const H=FXS.B_slick,Q=fxBP(g),P=g.P,cx=H.cx(g),rim=fq(fxRim(g),Q),hz=fq(fxRim(g)+6,Q);c.save();c.globalAlpha=s.p*fxArU(s);
   c.globalAlpha*=.4;for(let r=0;r<4;r++){const y=hz+(2+r*4)*Q,sp=(r%2?1:-1)*(8+r*3);for(let x=-g.W*.3,k=0;x<g.W*1.3;x+=(9+Math.floor(fhs(k,r)*9))*Q,k++){const xx=fq(x+((t*sp)%(18*Q)),Q),yy=y+(fhs(k,r+5)>.5?Q:0);c.fillStyle=H.SH[(k+r)%5];c.fillRect(xx,yy,Q*(1+(k%3)),Q);}}
   c.globalAlpha=s.p;fxBlobI(c,cx,rim,Q,s.M,s.BH||(s.BH={keep:1}));
   if(s.dnt==null&&s.p2t!=null){const[ex,ey]=s.E,X=cx+ex*Q,Y=rim+ey*Q;c.globalAlpha=s.p*(.22+.12*(fst(t,4)%2));c.fillStyle=s.EK;for(let j=-7;j<=7;j++)for(let i=-10;i<=10;i++){const d=(i/7.5)**2+(j/5.6)**2;if(d<1.05||d>1.9||FBY[((i+40)&3)*4+((j+40)&3)]/16>2.2-d*1.1)continue;c.fillRect(X+i*Q,Y+j*Q,Q,Q);}}
   c.restore();},
  /* over the glass, behind the fruit: an oily film sliding over it, tar seeping down the walls, the pool on the floor, and its arms on the rim */
  back(c,g,s,t){const H=FXS.B_slick,P=g.P,Q=fxBP(g),C=H.C,dead=s.dnt!=null,p2=s.p2t!=null,u=fxArU(s),top=fxRim(g),hp=s.hpx||2*P,yb=g.bot-hp;if(u<=0&&!s.MA)return;c.save();
   if(!RMO&&!dead){const ph=(t%4.5)/4.5,pos=g.L+ph*(g.R-g.L+(g.bot-top)*.45+10*P);c.globalAlpha=s.p*.16;for(let k=0;k<5;k++){c.fillStyle=H.SH[k];for(let y=top;y<g.bot;y+=P){const x0=Math.max(g.L,fq(pos+(top-y)*.45,P)+k*2*P),x1=Math.min(g.R,x0+2*P);if(x1>x0)c.fillRect(x0,y,x1-x0,P);}}} /* no clip: clipping stalled the canvas */
   c.globalAlpha=Math.ceil(u*3)/3;
   for(const[x0,Lk]of H.sx(s,g)){const x=fq(x0,P),n=Math.round(Lk/P);for(let k=0;k<n;k++){const y=fq(top,P)+k*P,w=Math.max(1,Math.round(3.2-2.2*k/n+.7*Math.sin(k*.45+x0))),xl=x-Math.floor(w/2)*P;c.fillStyle=C[0];c.fillRect(xl-P,y,(w+2)*P,P);c.fillStyle=C[1];c.fillRect(xl,y,w*P,P);if(w>1){c.fillStyle=C[3];c.fillRect(xl,y,P,P);}}
    const ey=fq(top,P)+n*P;if(n>2){c.fillStyle=C[0];c.fillRect(x-2*P,ey-P,5*P,3*P);c.fillRect(x-P,ey-2*P,3*P,5*P);c.fillStyle=C[2];c.fillRect(x-P,ey-P,3*P,3*P);c.fillStyle=C[4];c.fillRect(x-P,ey-P,P,P);} /* a fat drop gathering at the end */
    const by=fq(top+((t*.22+fhs(x0,2))%1)*Lk,P);if(!RMO&&n>8){c.fillStyle=C[0];c.fillRect(x-2*P,by-P,4*P,4*P);c.fillStyle=C[2];c.fillRect(x-P,by,2*P,2*P);c.fillStyle=C[5];c.fillRect(x-P,by,P,P);}}
   if(s.pool>0){c.globalAlpha=Math.ceil(u*3)/3*.94;for(let x=fq(g.L,P),i=0;x<g.R;x+=P,i++){const w=RMO?0:Math.round(Math.sin(i*.35+t*1.6)*.6),y0=fq(yb,P)+w*P;c.fillStyle=C[1];c.fillRect(x,y0,P,g.bot-y0);c.fillStyle=C[0];c.fillRect(x,y0+3*P,P,Math.max(0,g.bot-y0-3*P));c.fillStyle=(i+fst(t,3))%13<2?H.SH[Math.floor(i/13+t*.5)%5]:C[3];c.fillRect(x,y0,P,P);if(fhs(i,4)>.8){c.fillStyle=C[4];c.fillRect(x,y0+P,P,P);}}
    if(!RMO)for(let k=0;k<4;k++){const ph=(t*.6+fhs(k,1))%1,bx=fq(g.L+fhs(k,2+Math.floor(t*.6+fhs(k,1)))*(g.R-g.L),P);if(ph>.75){c.fillStyle=C[4];c.fillRect(bx-P,fq(yb,P)-P,P,P);c.fillRect(bx+P,fq(yb,P)-P,P,P);c.fillRect(bx,fq(yb,P)-2*P,P,P);}else{c.fillStyle=C[4];c.fillRect(bx,fq(g.bot-ph/.75*hp,P),P,P);}}}
   c.globalAlpha=s.p;if(s.MA)fxBlobI(c,H.cx(g),fq(fxRim(g),Q),Q,s.MA,s.AH||(s.AH={keep:1}));
   c.restore();},
  /* a Tarred fruit's coat, cached per size and drops left: three drops covers most of it, one leaves a cap */
  coat(r,n,P){const key='tar|'+Math.round(r)+'|'+n+'|'+P;if(FXSC[key])return FXSC[key];const N=Math.ceil(r/P)+2,cv=document.createElement('canvas');cv.width=cv.height=(2*N+1)*P;const x=cv.getContext('2d'),cvg=[0,.3,.52,.76][Math.min(3,n)],sd=Math.round(r),R=r/P;
   const base=i=>-R+2*R*(cvg+.05*Math.sin(i*.8+sd)),DR=[[-.62,.42],[.66,.34],[.15,.14]].slice(0,Math.min(3,n)).map(([a,l],k)=>[Math.round(a*R+fhs(k,sd)*2-1),Math.max(2,l*R*(n>1?.6+fhs(k,sd+1)*.6:.45))]); /* the coat's edge and three drips, each ending in a round drop */
   const ok=(i,j)=>{if(i*i+j*j>(R-.4)**2)return 0;if(j<=base(i))return 1;for(const[di,ln]of DR){const by=base(di)+ln;if(Math.abs(i-di)<=.6&&j<=by)return 1;if((i-di)**2+(j-by)**2<=2.6)return 1;}return 0;};
   for(let i=-N;i<=N;i++)for(let j=-N;j<=N;j++){if(!ok(i,j))continue;const nn=(i+j)/R,ed=!ok(i,j+1)||!ok(i-1,j)||!ok(i+1,j)||i*i+j*j>(R-1.6)**2,gl=Math.abs(Math.hypot(i+R*.3,j+R*.3)-R*.42)<.8&&i+j<-R*.25;
    x.fillStyle=ed?'#06040a':gl?(Math.abs(i-j)<2?'#9d8fc4':'#5c4f7e'):nn<-.6?'#241c35':'#16111f';x.fillRect((i+N)*P,(j+N)*P,P,P);}
   for(const[di,ln]of DR){const by=Math.round(base(di)+ln);if(ok(di,by)&&ok(di-1,by-1)){x.fillStyle='#5c4f7e';x.fillRect((di-1+N)*P,(by-1+N)*P,P,P);}}
   return FXSC[key]={c:cv,o:N*P};},
  /* over the fruit: glints sliding off every fruit, the Tarred coats, and the gob in flight */
  front(c,g,s,t){const H=FXS.B_slick,P=g.P,Q=fxBP(g),C=H.C,dead=s.dnt!=null;c.save();c.globalAlpha=s.p;
   if(!dead)(s.l.fr||[]).forEach((f,i)=>{const ph=(t*.55+fhs(i,5))%1;if(ph>.16)return;const k=Math.floor(ph/.16*4),gx=f.x-f.r*.42,gy=f.y-f.r*.42;for(let q=-1;q<=1;q++)fxR(c,gx+(q+k-1)*P,gy-(q+k-1)*P,P,'w');if(k===2)fxStar(c,gx,gy,P,1,'b');});
   for(const q of s.l.tr||[]){const d=H.coat(q.r,q.t,P);c.drawImage(d.c,fq(q.x,P)-d.o,fq(q.y,P)-d.o);const sx=fq(q.x-q.r*.5,P),sy=fq(q.y-q.r*.62,P);fxR(c,sx,sy,P,'#ffffff');fxR(c,sx+P,sy+P,P,H.SH[(fst(t,4)+Math.round(q.x))%5]);}
   const sp=s.sp;if(sp&&s.MP&&sp.t>=.42&&sp.t<.9&&sp.tx!=null){const v=(sp.t-.42)/.48,[mx,my]=s.MP,x=mx+(sp.tx-mx)*v,y=my+(sp.ty-sp.r*.7-my)*v-Math.sin(v*Math.PI)*28*g.K;
    if(v<.55){const n=Math.ceil(Math.hypot(x-mx,y-my)/Q);for(let k=1;k<n;k++)if(k%3||v<.3)fxR(c,mx+(x-mx)*k/n,my+(y-my)*k/n,Q,C[1]);}
    const M=fxPt(c,fq(x,Q),fq(y,Q),Q);M(-2,-1,C[0],5,3);M(-1,-2,C[0],3,5);M(-1,-1,C[2],3,3);M(-1,-1,C[4]);M(0,-1,H.SH[fst(t,8)%5]);M(-1,2,C[0],2,1);}
   c.restore();},
  ev(s,n,o,A,g){const H=FXS.B_slick;if(n==='tar'&&s.dnt==null)s.sp={t:0,f:o.f,tx:o.x,ty:o.y,r:o.r||20};
   else if(n==='tarhit'){A.burst(o.x,o.y-o.r*.6,H.C.slice(0,4),16,{v:170,vy:-130,g:600,T:.7,w:o.r});A.burst(o.x,o.y-o.r*.6,H.SH,6,{v:120,vy:-110,g:500,T:.5});}
   else if(n==='slick'&&s.dnt==null){s.yk=.5;if(!RMO){A.jsA=3.5*g.K;A.jsT=.5;}}}},
 /* The Lid (v1.104, the user's pick of four): a colossal stone hand comes down out of the sky along its arm and lays its palm flat on the jar's rim, pressing the jar down (the engine's lidK drops the line as it slams). Seen side on: the thumb in front, four fingers stacked behind it, an eye in the side of the hand that follows your fruit, glowing runes on a bracer; its fingers drum on the rim. Phase 2: it slides aside, a second hand slams down from the other side, the glass cracks and their eyes and runes turn red. Beaten: cracks of light run through the stone, the hands burst into rubble and the arms crumble away up into the sky */
 B_lid:{
  C:['#25272f','#474b5a','#6c7186','#959cb1','#c3c8d7'],M:['#2f4a26','#557f37','#8fbf55'],D:[.47,-.883],O:[40,-11],
  sc(g){const P=fxBP(g);return Math.max(.8,Math.round((g.R-g.L)/P*.5/46*20)/20);},
  /* the stone at a point of the hand (x,y in hand units: it points left, the palm on the rim at y 0, the wrist to the right): [part, u across it (-1 top or upper side), v along it, z depth (smaller is nearer), finger] or null */
  geo(x,y,lf,arm){const H=FXS.B_lid,[dx0,dy0]=H.D,nx=-dy0,ny=dx0,[ox,oy]=H.O;if(y>.5)return null;
   if(!arm){{const ax=33,ay=-4.6,bx=17,by=-2.4,dx=bx-ax,dy=by-ay,L2=dx*dx+dy*dy,q=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/L2)),r=4.6-2.2*q,px=ax+dx*q,py=ay+dy*q,d=Math.hypot(x-px,y-py);if(d<r)return['t',(y-py)/r,q,0,4];}
    const F=[[1,22,6],[-2.5,23.2,6],[0,24.4,5.6],[4.5,25.6,5]];for(let n=0;n<4;n++){const[tx,kx,th]=F[n],o=-3*n,ar=2.2,pv=o-th/2-ar;let X=x,Y=y;if(lf===n){const a=.34,ddx=x-kx,ddy=y-pv;X=kx+ddx*Math.cos(a)+ddy*Math.sin(a);Y=pv-ddx*Math.sin(a)+ddy*Math.cos(a);}
     if(X>=tx&&X<=kx+1){const v=Math.min(1,(X-tx)/(kx-tx)),t2=th*(.8+.2*v),py=o-t2/2-ar*v,u=(Y-py)/(t2/2);let ok=Math.abs(u)<=1;if(ok&&X<tx+t2/2){const k=(tx+t2/2-X)/(t2/2);ok=u*u+k*k<=1;}if(ok)return['f',u,v,1+n,n];}
     const ex=(X-(kx-1.4))/3,ey=(Y-(o-th-ar))/1.7;if(Y<=o-th-ar+.2&&ex*ex+ey*ey<1)return['k',-1+ey*.3,ex,1+n,n];}
    if(x>=20&&x<=44){const yb=x<38?0:-(x-38)*.6,yt=x<26?-10.2-(x-20)*.13:-11-(x-26)*.4;if(y>=yt&&y<=yb)return['b',(y-(yt+yb)/2)/((yb-yt)/2),(x-20)/21,1.5,0];}}
   const t=(x-ox)*dx0+(y-oy)*dy0,s=(x-ox)*nx+(y-oy)*ny,hw=6.8+Math.min(1.8,Math.max(0,t)*.05);if(arm?t<12:t<-4||t>14)return null;
   if(t>=7&&t<=12.5&&Math.abs(s)<=hw+1)return['r',s/(hw+1),(t-7)/5.5,4.9,0];if(Math.abs(s)<=hw&&(t>-1||(t+1)*(t+1)+s*s<hw*hw))return['w',s/hw,t,5,0];return null;},
  /* render cells to a canvas, shaded from a height map lit from the top left, a dark contact line where a nearer part covers a farther one */
  rend(g,m,cells0,box){const P=fxBP(g),cv=document.createElement('canvas'),[i0,i1,j0,j1]=box,w=i1-i0+5,h=j1-j0+5;cv.width=w*P;cv.height=h*P;fxBlobI(cv.getContext('2d'),(2-i0)*P,(2-j0)*P,P,cells0,{});return{c:cv,ox:(2-i0)*P,oy:(2-j0)*P};},
  shade(T,hv,C,M,arm){const cells=new Map(),gh=(a,b)=>{const q=hv.get(a+','+b);return q==null?-6:q;},gz=(a,b)=>{const q=T.get(a+','+b);return q?q[3]:99;};
   for(const[kk,[pt,u,v,z,n,an]]of T){const p=kk.indexOf(','),i=+kk.slice(0,p),j=+kk.slice(p+1),a=(gh(i+1,j+1)-gh(i-1,j-1))*.5+(gh(i+1,j)-gh(i-1,j))*.25+(gh(i,j+1)-gh(i,j-1))*.25+an;let lv=a>1.3?4:a>.45?3:a>-.35?2:a>-1.15?1:0,col=null;
    if(z>=2.5&&z<5&&lv>1)lv--;if(gz(i,j+1)<z-.4||pt!=='w'&&pt!=='r'&&(gz(i+1,j)<z-.4||gz(i-1,j)<z-.4))lv=0;
    const nl=pt==='f'?v>.1&&v<.27&&u<-.4:pt==='t'?v>.78&&u<-.35:0;if(nl&&lv){const e=pt==='f'?v>.24||u>-.55&&v>.21:v<.81;col=e?C[0]:u<-.75?'#e2e5ec':'#b3b9c9';}
    else{const q=fhs(Math.floor((i+256)/4)*1.37+Math.floor((j+256)/3)*7.13,11);if(q>.87&&lv<3&&lv>0)lv++;else if(q<.08&&lv>1)lv--;if(fhs(i*53.7+j*97.3,7)<.025&&lv>1&&lv<4)lv--;}
    if(pt==='r'&&lv&&(u<-.55&&fhs(Math.floor((j+256)/3)*2.3+Math.floor((i+256)/3),2)>.4))col=M[lv>=3?2:lv>=2?1:0];if(pt==='w'&&arm&&lv&&fhs(Math.floor((i+256)/5)*3.3+Math.floor((j+256)/4)*1.7,8)>.95)col=M[lv>=3?2:1];
    cells.set(kk,col||C[lv]);}return cells;},
  /* a pose: one hand (m 1 = mirrored: it comes from the left and points right; lf = the finger lifted, -1 none), cached */
  pose(g,m,lf){const H=FXS.B_lid,P=fxBP(g),S=H.sc(g),Sy=S*1.5,key='lidp|'+P+'|'+S+'|'+m+'|'+lf;if(FXSC[key])return FXSC[key];const T=new Map(),hv=new Map(),cy=(u,r)=>r*Math.sqrt(Math.max(0,1-u*u)),I=Math.ceil(54*S),J=Math.ceil(30*Sy);let b=[1e9,-1e9,1e9,-1e9];
   for(let j=-J;j<=0;j++)for(let i=-I;i<=I;i++){const x=(m?-i:i)/S,y=j/Sy,o=H.geo(x,y,lf,0);if(!o)continue;const[pt,u,v,z,n]=o;let h,an=-u*.25;
    if(pt==='f'){h=cy(u,3*S)-z*1.1*S;const kx=[22,23.2,24.4,25.6][n],tx=[1,-2.5,0,4.5][n];for(const vj of[.3,.62]){const d=(v-vj)*(kx-tx)*S;if(u<-.2)h+=.8*Math.exp(-((d-1)**2)/1.2);if(z<3&&Math.abs(u)<.5&&Math.abs(d)<.5)h-=2;}}
    else if(pt==='k')h=cy(.3,3*S)-z*1.1*S+1.2*S*Math.sqrt(Math.max(0,1-v*v));else if(pt==='t'){h=cy(u,3.2*S)+1.6*S;const d=(v-.55)*19.5*S;if(Math.abs(u)<.55&&Math.abs(d)<.5)h-=2;}
    else if(pt==='b')h=cy(u,5*S)-.6*S;else{h=cy(u,8*S)-3*S+(pt==='r'?1.2*S+(v<.2?1:0)-(v>.82?1:0):0);an=-(u*((m?-1:1)*-H.D[1]+H.D[0]))*.18;}
    T.set(i+','+j,[pt,u,v,z,n,an]);hv.set(i+','+j,h+(6-z)*2.5*S);b=[Math.min(b[0],i),Math.max(b[1],i),Math.min(b[2],j),Math.max(b[3],j)];}
   const cells=H.shade(T,hv,H.C,H.M,0);
   /* old cracks in the stone, a lit edge on their left */
   for(const L of[[[36,-13],[34,-10],[35,-8]],[[41,-14],[40,-11]]])for(let k=0;k<L.length-1;k++){const[a,c2]=[L[k],L[k+1]],n=Math.ceil(Math.hypot(c2[0]-a[0],c2[1]-a[1])*S*1.5);for(let q=0;q<=n;q++){const i=Math.round((a[0]+(c2[0]-a[0])*q/n)*S*(m?-1:1)),j=Math.round((a[1]+(c2[1]-a[1])*q/n)*Sy),kk=i+','+j;if(cells.has(kk)){cells.set(kk,H.C[0]);const l2=(i-1)+','+j;if(cells.has(l2)&&cells.get(l2)!==H.C[0])cells.set(l2,H.C[3]);}}}
   return FXSC[key]=H.rend(g,m,cells,b);},
  /* the forearm past the bracer, up into the sky behind the HUD */
  arm(g,m){const H=FXS.B_lid,P=fxBP(g),S=H.sc(g),Sy=S*1.5,key='lida|'+P+'|'+S+'|'+m;if(FXSC[key])return FXSC[key];const T=new Map(),hv=new Map(),[ox,oy]=H.O,[dx,dy]=H.D,L=200/S;let b=[1e9,-1e9,1e9,-1e9];
   const xa=Math.floor((ox-12)*S),xb=Math.ceil((ox+dx*L+12)*S),ya=Math.floor((oy+dy*L-12)*Sy),yb=Math.ceil((oy+12)*Sy);
   for(let j=ya;j<=yb;j++)for(let ii=xa;ii<=xb;ii++){const i=m?-ii:ii,x=ii/S,y=j/Sy,t=(x-ox)*dx+(y-oy)*dy;if(t<11.5||t>L)continue;const s=(x-ox)*-dy+(y-oy)*dx,hw=6.8+Math.min(1.8,t*.05);if(Math.abs(s)>hw)continue;const u=s/hw,bd=Math.floor(t*S)%26;
    T.set(i+','+j,['w',u,t,5,0,-u*.3+(bd===0?-2.5:bd===1?1.2:0)]);hv.set(i+','+j,8*S*Math.sqrt(Math.max(0,1-u*u)));b=[Math.min(b[0],i),Math.max(b[1],i),Math.min(b[2],j),Math.max(b[3],j)];}
   return FXSC[key]=H.rend(g,m,H.shade(T,hv,H.C,H.M,1),b);},
  /* where the hands are: [{x, y (the rim), m, lf}] */
  lay(g,s){const H=FXS.B_lid,P=fxBP(g),S=H.sc(g),cx=(g.L+g.R)/2,rim=fxRim(g)+2*P,p2=s.p2t!=null,a=Math.min(1,s.age),fall=q=>(1-q*q)*95*P,both=p2&&s.p2f,[dx,dy]=H.D;
   const h0={x:cx-21*S*P,y:rim,m:0,lf:s.lf0==null?-1:s.lf0,D:fall(a)};if(p2&&!both){const q=Math.min(1,s.p2t/.4),e=q*q*(3-2*q);h0.x+=22.5*S*P*e;h0.D+=Math.sin(Math.PI*q)*12*P;}else if(both)h0.x=cx+1.5*S*P;
   const o=[h0];if(p2){const q=both?a:Math.min(1,s.p2t/.5);o.push({x:cx-1.5*S*P,y:rim,m:1,lf:s.lf1==null?-1:s.lf1,D:fall(q)});}for(const h of o){h.x=fq(h.x+h.D*dx*(h.m?-1:1),P);h.y=fq(h.y+h.D*dy,P);}return o;},
  /* a point of the hand (hand units) on the screen */
  at(g,h,x,y){const P=fxBP(g),S=FXS.B_lid.sc(g);return[h.x+Math.round(x*S)*(h.m?-1:1)*P,h.y+Math.round(y*S*1.5)*P];},
  tick(s,g,dt,A){bossT(s,dt);const H=FXS.B_lid,l=s.l,P=fxBP(g),S=H.sc(g),dead=s.dnt!=null,p2=s.p2t!=null;
   if(s.age<=dt*1.01||s.k0==null){s.k0=0;s.dr=[2.4,3.6];s.dt=[9,9];s.bl=2;s.bk=0;s.pop=0;s.gr=2.6;s.cr=0;s.p2f=null;s.ac=0;s.lf0=s.lf1=-1;s.ex0=s.ex1=0;s.pq=0;}
   if(p2&&s.p2f==null)s.p2f=s.age<.3?1:0;const hs=H.lay(g,s),k=l.k||0;if(!dead&&s.age>.05&&(s.pq||0)<11){const q=s.pq||0;if(q<10)H.pose(g,q>4?1:0,q%5-1);else H.arm(g,1);s.pq=q+1;} /* builds the poses one a frame, so a finger's first drum never stalls */
   /* the slams: the jar shakes, dust bursts out from under the hand */
   const tips=h=>[[1,0],[-2.5,-2],[0,-4],[4.5,-6],[15,0]].map(([x,y])=>H.at(g,h,x,y)),slam=(hh,big)=>{if(!RMO){A.jsA=(big?4:3)*g.K;A.jsT=.45;}for(const h of hh){for(let q=0;q<9;q++){const[x,y]=H.at(g,h,q*4.5,0);A.burst(x,y,[H.C[3],H.C[2],'#d8cbb0'],3,{v:120,vy:-80,T:.6,g:200,dr:2,s:1.4});}}};
   if(k>.005&&s.k0<=.005)slam(hs.slice(0,1).concat(p2&&s.p2f?hs.slice(1):[]),0);if(k>.145&&s.k0<=.145){slam(hs,1);s.cr=1;}s.k0=k;
   /* drumming: each hand taps its fingers pinky to index now and then, dust at each tap */
   for(let n=0;n<2;n++){const h=hs[n];if(!h){s['lf'+n]=-1;continue;}s.dr[n]-=dt;if(s.dr[n]<=0&&!dead&&k>.005&&(n===0||s.p2t>1)){s.dr[n]=(p2?2.6:4.2)+Math.random()*1.4;s.dt[n]=0;}s.dt[n]+=dt;const d=s.dt[n],f=d<.6?3-Math.floor(d/.15):-1,on=f>=0&&d%.15<.09?f:-1;
    if(s['lf'+n]>=0&&on<0&&!RMO){const[x,y]=tips(h)[s['lf'+n]];A.burst(x,h.y,[H.C[3],'#d8cbb0'],3,{v:60,vy:-50,T:.4,g:150,s:1.2});}s['lf'+n]=dead?-1:on;
    const[ex]=H.at(g,h,30,-10.6),tg=l.hx==null?0:Math.max(-1,Math.min(1,(l.hx-ex)/(50*P)));s['ex'+n]+=(tg-s['ex'+n])*Math.min(1,dt*6);}
   s.bl-=dt;if(s.bl<=0){s.bk=.2;s.bl=2.4+Math.random()*2.2;}s.bk-=dt;
   /* phase 2: a grinding squeeze every few seconds */
   if(p2&&!dead&&k>.145){s.gr-=dt;if(s.gr<=0){s.gr=2.6+Math.random();if(!RMO){A.jsA=1.4*g.K;A.jsT=.3;}for(const h of hs)for(let q=0;q<4;q++){const[x,y]=H.at(g,h,q*10,0);A.burst(x,y,[H.C[2],'#d8cbb0'],2,{v:50,vy:-40,T:.4,g:150,s:1.2});}}}
   /* beaten: at .5 s the hands burst into rubble, then the arms crumble away up along themselves */
   if(dead){if(!s.pop&&s.dnt>=.5){s.pop=1;if(!RMO){A.jsA=4*g.K;A.jsT=.5;}const rim=fxRim(g);for(const h of hs){for(let q=0;q<30;q++){const[x,y]=H.at(g,h,Math.random()*44,-Math.random()*13),r=1+Math.floor(Math.random()*3);A.add({x,y,vx:(Math.random()-.5)*240,vy:-100-Math.random()*240,g:900,T:1.3+Math.random()*.5,fa:.75,fy:x>g.L&&x<g.R?rim:null,bo:.35,r,col:H.C[2+Math.floor(Math.random()*2)],d:H.rub});}const[bx,by]=H.at(g,h,22,-7);A.burst(bx,by,['#d8cbb0','#b8a88a','#8f8a99'],26,{v:200,vy:-60,w:40*S*P,T:1.1,g:30,dr:2.5,s:1.8});}}
    if(s.pop){s.ac=Math.min(1,(s.dnt-.5)/.9);if(!RMO)for(const h of hs){const tc=12+s.ac*190/S,[x,y]=H.at(g,h,H.O[0]+H.D[0]*tc,H.O[1]+H.D[1]*tc);for(let q=0;q<3;q++)A.add({x:x+(Math.random()-.5)*16*S*P,y:y+(Math.random()-.5)*6*P,vx:(Math.random()-.5)*60,vy:-20,g:700,T:.9,fa:.7,r:1+Math.floor(Math.random()*2),col:H.C[1+Math.floor(Math.random()*3)],d:H.rub});}}}},
  /* a rubble chunk: a little outlined stone */
  rub(c,q,g,t,x){const C=FXS.B_lid.C,P=fxBP(g),r=q.r,X=fq(x,P),Y=fq(q.y,P);if(r>1){c.fillStyle=FXP.k;c.fillRect(X+P,Y+r*P,r*P,P);c.fillRect(X+r*P,Y+P,P,(r-1)*P);}c.fillStyle=q.col;c.fillRect(X,Y,r*P,r*P);c.fillStyle=C[4];c.fillRect(X,Y,P,P);if(r>2){c.fillStyle=C[1];c.fillRect(X+P,Y+(r-1)*P,(r-1)*P,P);}},
  back(c,g,s,t){const H=FXS.B_lid,P=fxBP(g),S=H.sc(g),dead=s.dnt!=null,p2=s.p2t!=null,hs=H.lay(g,s),dn=dead?s.dnt:0,red=p2&&s.p2t>.5,gc=red?['#e63946','#ff6b7a','#ffd6d6']:['#fb8500','#ffd43b','#fff2a8'],sm=c.imageSmoothingEnabled;c.save();c.globalAlpha=s.p;c.imageSmoothingEnabled=false;
   /* glass cracks under the hands, once phase 2 slams */
   if(s.cr){c.fillStyle='#ffffffb0';const rim=fxRim(g)+3*P;for(const[x0,sd]of[[g.L+2*P,1],[g.R-3*P,-1],[(g.L+g.R)/2,1]])for(let b=0;b<3;b++){let x=x0,y=rim;for(let q=0;q<7+b*2;q++){c.fillRect(fq(x,P),fq(y,P),P,P);x+=sd*(fhs(b*7+q,x0)>.4?P:0)+(b-1)*P*.6;y+=P;}}}
   for(const h of hs){const A2=H.arm(g,h.m),mx=h.m?-1:1;
    if(s.pop&&dn>.5){if(s.ac<1){const tc=12+s.ac*190/S,[bx,by]=H.at(g,h,H.O[0]+H.D[0]*tc,H.O[1]+H.D[1]*tc),d=[H.D[0]*mx,H.D[1]],n=[-d[1],d[0]];c.save();c.beginPath();c.moveTo(bx+n[0]*900,by+n[1]*900);c.lineTo(bx-n[0]*900,by-n[1]*900);c.lineTo(bx-n[0]*900+d[0]*3000,by-n[1]*900+d[1]*3000);c.lineTo(bx+n[0]*900+d[0]*3000,by+n[1]*900+d[1]*3000);c.closePath();c.clip();c.drawImage(A2.c,h.x-A2.ox,h.y-A2.oy);c.restore();}continue;}
    const Pz=H.pose(g,h.m,h.lf);c.drawImage(A2.c,h.x-A2.ox,h.y-A2.oy);c.drawImage(Pz.c,h.x-Pz.ox,h.y-Pz.oy);
    /* runes on the bracer, pulsing */
    const pu=RMO?1:.55+.45*Math.sin(t*(red?6:2.6)+h.m*1.3);c.globalAlpha=s.p*(.45+.55*Math.round(pu*3)/3);for(let n=-2;n<=2;n++){const tt=9.75,ss=n*3,[rx,ry]=H.at(g,h,H.O[0]+H.D[0]*tt-H.D[1]*ss,H.O[1]+H.D[1]*tt+H.D[0]*ss);const gl=[[0,-1],[0,0],[0,1],[n&1?-1:1,-1],[n&1?1:-1,1]];c.fillStyle=gc[0];for(const[a,b]of gl)c.fillRect(rx+a*P,ry+b*P,P,P);c.fillStyle=gc[1];c.fillRect(rx,ry,P,P);}c.globalAlpha=s.p;
    H.eye(c,g,s,h,t,P,S,gc,red,dn,s['ex'+hs.indexOf(h)]||0);
    /* beaten: cracks of light run out from the eye */
    if(dead){const u=Math.min(1,dn/.45),[cx,cy]=H.at(g,h,30,-10.6);for(let b=0;b<8;b++){let x=cx,y=cy;const an=b*Math.PI/4+fhs(b,3)*.6,n=Math.round((8+fhs(b,5)*18)*S*u);for(let q=0;q<n;q++){x+=Math.cos(an+Math.sin(q*.9+b)*.6)*P;y+=Math.sin(an+Math.sin(q*.9+b)*.6)*P*.55;c.fillStyle=q%3?gc[1]:gc[2];c.fillRect(fq(x,P),fq(y,P),P,P);}}}}
   c.imageSmoothingEnabled=sm;c.restore();},
  /* the eye in the side of the hand: a stone socket, a burning iris with a slit, stone lids that blink */
  eye(c,g,s,h,t,P,S,gc,red,dn,eo){const H=FXS.B_lid,[ex,ey]=H.at(g,h,30,-10.6),w=Math.round(4.6*S),hh=Math.max(2,Math.round(2.6*S)),C=H.C,dead=s.dnt!=null,op=Math.min(1,Math.max(0,(s.age-1.1)/.4))*(dead?Math.max(0,1-dn/.3):1)*(s.bk>0?0:1)*(h.m&&s.p2t!=null&&!s.p2f?Math.min(1,Math.max(0,(s.p2t-.6)/.3)):1);
   const R=(i,j,col)=>{c.fillStyle=col;c.fillRect(ex+i*P,ey+j*P,P,P);},lid=Math.round((hh+1)*(1-op));
   for(let j=-hh-1;j<=hh+1;j++)for(let i=-w-1;i<=w+1;i++){const d=(i/(w+.5))**2+(j/(hh+.5))**2;if(d<=1.3&&d>1)R(i,j,C[0]);}
   for(let j=-hh;j<=hh;j++)for(let i=-w;i<=w;i++){const d=(i/(w+.5))**2+(j/(hh+.5))**2;if(d>1)continue;if(j<-hh+lid||j>hh-lid){R(i,j,j<0?C[3]:C[1]);if(j===-hh+lid-1||j===hh-lid+1)R(i,j,C[0]);continue;}
    const pxo=Math.round(eo*(w-2)),ir=hh,di=(i-pxo)**2+(j*1.15)**2;R(i,j,di<=ir*ir+.5?(i===pxo&&Math.abs(j)<hh?FXP.k:di<=(ir-1)*(ir-1)+.5?gc[1]:gc[0]):red?'#f2c0b8':'#ece0b0');if(i===pxo-1&&j===-1&&op>.6)R(i,j,gc[2]);}
   if(op>.5&&red&&!RMO){c.globalAlpha=.35*(.6+.4*Math.sin(t*7));for(let j=-hh-3;j<=hh+3;j++)for(let i=-w-3;i<=w+3;i++){const d=(i/(w+2.5))**2+(j/(hh+2.5))**2;if(d>1.15&&d<=1.7&&FBY[((i+64)&3)*4+((j+64)&3)]<8)R(i,j,gc[0]);}c.globalAlpha=1;}}},
 /* The Auditor (v1.111, the user's pick of four): a towering auditor rises behind the jar, peering over half-moon glasses on a bead chain, a steel-grey bun with two pencils through it, a grey suit with shoulder pads, a brooch and a lanyard badge. One hand holds her clipboard ledger over the rim, the other a red pen she taps on the rim, and her eyes follow your held fruit. Every merge whose Mult she cuts: she jabs the pen at it (the AUDITED stamp pops there), a red pen stroke crosses out the Mult in the HUD, then she writes a red cross on her ledger (4 to a page, then the sheet flips over). The jar becomes a ledger page. Phase 2: she slams the clipboard on the rim and draws herself up, face flushed red, brows down, huffing steam from her ears with her glasses flashing. Beaten: she throws up her hands, the clipboard bursts into a storm of paper, her glasses and pen fly off, and she sinks behind the jar */
 B_audit:{
  pal(p2){return{J:'#4b5670',j:'#333b4f',U:'#6f7c99',W:'#f3f0e8',w:'#c4bfb4',S:p2?'#ee947c':'#ebba96',s:p2?'#c25848':'#c78c69',Z:p2?'#f9b39c':'#f8d8be',R:'#e0584e',H:'#9ca2ac',h:'#686e7a',Y:'#d3d7dd',B:'#3b3f49',E:p2?'#ffe0d8':'#fbfbf4',I:'#1d2130',G:'#7a2c24',L:'#cfe6f2',l:'#93bdd8',Q:'#ffffff',q:'#ff6a6a',M:'#a82444',m:'#5a1020',O:'#f6f2fa',o:'#a9a2b8',C:'#e0b040',c:'#9a7020',P:'#f2c230',p:'#c8941a',X:'#f08aa0',T:'#3a2a1a',V:'#e8c79a',N:'#d8283a',n:'#8a1424',D:'#2a2e38',K:'#a8743a',b:'#6e4520',A:'#c8955a',F:'#fbf8ee',f:'#dcd6c4',r:'#a6c6e4',e:'#e8838f',g:'#c0c6ce',d:'#7e8590',i:'#56607c'};},
  /* where everything is this frame, in cells from the jar centre on the rim (j up; set() adds the bob and the rise) */
  pose(s,g,t){const Q=fxBP(g),x0=fq(g.L+(g.R-g.L)*.5,Q),rim=fq(fxRim(g),Q),l=s.l,dead=s.dnt!=null,dn=dead?s.dnt:0,p2=s.p2t!=null&&!dead,sl=p2&&s.p2t<1.4?s.p2t:-1,ea=v=>v<=0?0:v>=1?1:v*v*(3-2*v),
    rs=s.rs||0,sk=dead&&dn>1?Math.min(1,(dn-1)/1.6):0,dy=Math.round(Math.pow(1-rs,2)*52+sk*sk*50),bob=RMO||dead||sl>=0?0:fst(t,1.2)%2,up=p2?Math.round(Math.min(1,s.p2t/.4)*3):0,so=bob+up,
    rg=(sl>=.28&&sl<1.4)||(p2&&s.hz>0),shk=(rg||(dead&&dn<1))&&!RMO?(fst(t,12)%2?1:-1):0,
    lift=sl<0?0:sl<.28?Math.round(ea(sl/.28)*7):sl<.36?-1:0,cy=lift,hc=27,SR=[13,12],tap=RMO?0:(fst(t,3)%3===0?1:0),Hi=[2,6+tap],
    jt=s.st==='jab'?s.ct:-1,ja=jt<0?0:jt<.16?ea(jt/.16):jt<.32?1:1-ea((jt-.32)/.23);
   let Hj=Hi,u=[-.82,-.57];
   if(s.tx!=null){const ti=(s.tx-x0)/Q,tj=(rim-s.ty)/Q+dy-so,v=[ti-SR[0],tj-SR[1]],d=Math.hypot(v[0],v[1])||1,k=Math.min(1,19/d);Hj=[SR[0]+v[0]*k,SR[1]+v[1]*k];if(ja>0)u=[u[0]+(v[0]/d-u[0])*ja,u[1]+(v[1]/d-u[1])*ja];}
   const row=Math.max(0,Math.min(3,(s.na||0)-4*(s.pg||0))),wq=s.wq||0,scr=RMO?0:fst(t,10)%3-1,Hw=[-9.3+scr*.6,10-row*3+cy+3.9+(RMO?0:fst(t,7)%2)],uw=[-.8,-.6];
   let H=[Hi[0]+(Hj[0]-Hi[0])*ja,Hi[1]+(Hj[1]-Hi[1])*ja];H=[H[0]+(Hw[0]-H[0])*wq,H[1]+(Hw[1]-H[1])*wq+lift];u=[u[0]+(uw[0]-u[0])*wq,u[1]+(uw[1]-u[1])*wq];
   if(dead){const a=ea(dn/.25);H=[H[0]+(19-H[0])*a,H[1]+(26-H[1])*a];u=[.3,.95];}
   const un=Math.hypot(u[0],u[1])||1;u=[u[0]/un,u[1]/un];
   const tw=ja>.3&&s.tx!=null?s.tx:l.hx!=null?l.hx:g.W/2,look=dead?0:wq>.5?-1:Math.max(-1,Math.min(1,Math.round((tw-x0)/Q/12)));
   return{Q,x0,rim,l,dead,dn,p2,sl,dy,so,rg,shk,cy,hc,SR,H,u,row,wq,look,sk,fl:p2||(dead&&dn<1&&s.p2t!=null)};},
  /* her body, behind the jar (fx.arena calls bg before the jar is drawn): only what is above the rim shows */
  bg(c,g,s,t){if(!(s.rs>.02))return;const F=FXS.B_audit,P0=F.pose(s,g,t),{Q,x0,rim,dy,so,shk,hc,look,dead,dn,rg,p2,sl}=P0,pl=F.pal(P0.fl),m=new Map(),set=(i,j,r)=>m.set(Math.round(i)+','+(-Math.round(j+so-dy)),r),hx=shk;
   /* the suit: square shoulder pads, lapels with a notch, a white blouse, a brooch, a lanyard with her badge */
   for(let j=-3;j<=16;j++){const w=j>=13?(j>=16?15:17):Math.min(16,13+Math.floor((j+3)/4)),v=(j-5)*.55;for(let i=-w;i<=w;i++){const a=Math.abs(i);let r;
     if(j>=5&&a<=v)r=i===0&&j%2===0?'w':i>0&&a>=v-1?'w':'W';else if(j>=5&&a<=v+2.2)r=i<0?'U':'J';else if(j>=5&&a<=v+3.2)r='j';
     else r=i<=-w+1||(j>=15&&i<0)?'U':i>=w-1?'j':a===w-4&&j<13?'j':'J';set(i,j,r);}}
   for(const sd of[-1,1]){set(sd*7,13,'D');set(sd*8,13,'j');}
   for(const[j,a0,a1]of[[16,0,6],[17,3,5],[18,3,4]])for(let a=a0;a<=a1;a++)for(const sd of[-1,1])set(sd*a,j,a===a1||(sd>0&&a>a0+1)?'w':'W');
   set(9,11,'C');set(8,10,'C');set(10,10,'C');set(9,10,'N');set(9,9,'c');
   for(let k=0;k<=9;k++){const v=k/9;set(-3+2*v,15-9*v,'N');set(3-2*v,15-9*v,'N');}set(0,6,'g');
   for(let j=1;j<=5;j++)for(let i=-2;i<=2;i++)set(i,j,j===5?'N':'O');set(-1,4,'H');set(-1,3,'S');set(-1,2,'J');set(1,3,'o');set(2,3,'o');set(1,2,'o');
   for(let j=16;j<=19;j++)for(let i=-2;i<=2;i++)set(i+(j>17?hx:0),j,j===19||i===2?'s':'S');
   /* the head: a long jaw, steel-grey hair scraped back */
   for(let j=hc-8;j<=hc+8;j++){const dj=j-hc,rx=7*(dj<-3?1-(-3-dj)*.075:1),rw=rx*Math.sqrt(Math.max(0,1-(dj/8.3)**2));for(let i=-8;i<=8;i++){const a=Math.abs(i);if(a>rw+.5){if(dj>=1&&a<=Math.floor(rw)+1.5)set(i+hx,j,'h');continue;}
     const hl=dj>=5-(a>3?(a-3)*1.15:0);let r;if(hl)r=i===0&&dj>=6?'h':i<-2&&dj>=6?'Y':a>=rw-1.2?'h':(i*2+dj+40)%5===0?'h':'H';else r=i>=rw-1.6?'s':i<=-rw+1.6&&dj>-2?'Z':'S';set(i+hx,j,r);}}
   for(let i=-3;i<=3;i++)set(i+hx,hc+9,'H');
   for(const sd of[-1,1]){set(sd*8+hx,hc,'S');set(sd*8+hx,hc-1,sd>0?'s':'S');set(sd*8+hx,hc-2,'s');set(sd*8+hx,hc-3,'O');}
   /* the bun, two pencils through it */
   const by=hc+11,bd=(i,j)=>Math.hypot(i,j-by);{const A0=[6.5,by-2.5],B0=[-6.5,by+3.5];for(let k=0;k<=13;k++){const v=k/13,i=A0[0]+(B0[0]-A0[0])*v,j=A0[1]+(B0[1]-A0[1])*v;if(bd(i,j)<4.2)continue;const r=k===0?'T':k===1?'V':k===13?'X':k===12?'C':'P';set(i+hx,j,r);if(k>1&&k<12)set(i+hx,j-1,'p');}}
   for(let jj=-4;jj<=4;jj++)for(let ii=-4;ii<=4;ii++){const d=Math.hypot(ii,jj);if(d>3.9)continue;set(ii+hx,by+jj,d>2.9&&jj<0?'h':d>1.5&&d<2.4&&ii>=-jj?'h':ii<0&&jj>0&&d>1.8?'Y':'H');}
   /* the face: stern lids, brows, half-moon glasses low on the nose, a pursed frown */
   const E=(i,j,r)=>set(i+hx,hc+j,r),shock=dead&&dn<1.8,ag=p2||rg,gl=!dead||dn<.15,gli=s.gt>0?3+Math.floor((.35-s.gt)/.35*3.99):-9;
   for(const sd of[-1,1]){const p0=sd<0?-5:2;for(let a=2;a<=5;a++){E(sd*a,0,'E');E(sd*a,1,'E');E(sd*a,2,shock?'E':'s');}
    if(shock){E(sd*3,1,'I');}else{const st=p0+1+look;for(const q of[st,st+1]){E(q,0,'I');E(q,1,'I');}}
    for(let a=1;a<=6;a++){const rw=shock?(a===1||a===6?4:5)+(a>1&&a<6?0:0):3+(a>=3?1:0)+(a>=5?(ag?1:0):0)-(a<=2&&ag?1:0);E(sd*a,shock?rw+1:rw,'B');if(!shock&&a>=3&&a<=5&&!ag)E(sd*a,rw+1,'h');}
    if(gl){for(let a=2;a<=6;a++)E(sd*a,-1,'G');E(sd*2,-2,'G');E(sd*6,-2,'G');for(let a=3;a<=5;a++){E(sd*a,-2,s.hz>0&&p2?'q':a===gli?'Q':a===5?'l':'L');E(sd*a,-3,'G');}E(sd*7,-1,'G');
     for(const[a,b2,r]of[[7,-3,'C'],[8,-4,'c'],[8,-5,'C'],[8,-6,'c'],[8,-7,'C'],[7,-8,'c'],[6,-9,'C'],[5,-10,'c'],[4,-11,'C']])E(sd*a,b2,r);}
    E(sd*3,-5,'s');if(p2){E(sd*5,-4,'R');E(sd*6,-4,'R');}}
   if(gl)for(let i=-1;i<=1;i++)E(i,-1,'G');
   E(0,-2,'S');E(0,-3,'Z');E(1,-2,'s');E(1,-3,'s');E(1,-4,'s');E(0,-4,'S');E(-1,-4,'s');E(0,-5,'s');
   if(shock){for(const[i,j]of[[-1,-6],[0,-6],[1,-6],[-1,-7],[1,-7],[-1,-8],[0,-8],[1,-8]])E(i,j,'m');E(0,-7,'D');}
   else if(ag){for(let i=-3;i<=3;i++){E(i,-6,'M');E(i,-7,Math.abs(i)<3?'W':'m');}for(let i=-2;i<=2;i++)E(i,-8,'m');}
   else{for(let i=-2;i<=2;i++)E(i,-6,'M');E(0,-7,'s');E(-3,-7,'m');E(3,-7,'m');}
   const o=new Map();for(const[k,v]of m){if(+k.split(',')[1]>2)continue;o.set(k,pl[v]||v);}
   c.save();c.globalAlpha=s.p;fxBlobI(c,x0,rim,Q,fxFade(o,Math.min(1,s.age/.9)),s.cvb=s.cvb||{});c.restore();},
  /* the jar becomes a ledger page: blue rules, a red double margin, columns of faint figures */
  back(c,g,s,t){const u=fxArU(s);if(u<=0)return;const P=g.P,w=Math.ceil((g.R-g.L)/P),h=Math.ceil((g.bot-g.top)/P),key=w+','+h;
   if(s.lk!==key){s.lk=key;const cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d');x.fillStyle='#f6f0dc';x.fillRect(0,0,w,h);x.fillStyle='#8fb4dc';for(let j=6;j<h;j+=6)x.fillRect(0,j,w,1);x.fillStyle='#e0707c';x.fillRect(7,0,1,h);x.fillRect(9,0,1,h);
    x.fillStyle='#6a7a98';for(let j=6;j<h;j+=6)for(const c0 of[12,Math.floor(w*.45),Math.floor(w*.72)]){const n=2+Math.floor(fhs(j,c0)*5);for(let q=0;q<n;q++)x.fillRect(c0+q*2,j-3,1,2);}s.lcv=cv;}
   c.save();c.globalAlpha=Math.ceil(u*3)/3*.24;c.imageSmoothingEnabled=false;c.drawImage(s.lcv,g.L,g.top,w*P,h*P);c.restore();},
  /* the arms, the clipboard and the pen, over the jar */
  front(c,g,s,t){if(!(s.rs>.55))return;const F=FXS.B_audit,P0=F.pose(s,g,t),{Q,x0,rim,dy,so,cy,SR,H,u,row,dead,dn,sk}=P0,pl=F.pal(P0.fl),m=new Map(),set=(i,j,r)=>m.set(Math.round(i)+','+(-Math.round(j+so-dy)),r),
    disc=(cx,cj,r,f)=>{const ri=Math.ceil(r);for(let jj=-ri;jj<=ri;jj++)for(let ii=-ri;ii<=ri;ii++)if(ii*ii+jj*jj<=r*r+.3)set(cx+ii,cj+jj,typeof f==='function'?f(ii,jj):f);},
    seg=(a,b2,r,f)=>{const n=Math.max(2,Math.round(Math.hypot(b2[0]-a[0],b2[1]-a[1])*1.5));for(let k=0;k<=n;k++)disc(a[0]+(b2[0]-a[0])*k/n,a[1]+(b2[1]-a[1])*k/n,r,f);},
    ik=(S,Hh,L1,sd)=>{let dx=Hh[0]-S[0],dz=Hh[1]-S[1],d=Math.hypot(dx,dz)||1;if(d>2*L1-.3){const k=(2*L1-.3)/d;dx*=k;dz*=k;d=2*L1-.3;}const a=d/2,h=Math.sqrt(Math.max(0,L1*L1-a*a)),nx=-dz/d,ny=dx/d,E1=[S[0]+dx/2+nx*h,S[1]+dz/2+ny*h],E2=[S[0]+dx/2-nx*h,S[1]+dz/2-ny*h];return[E1[1]<E2[1]?E1:E2,[S[0]+dx,S[1]+dz]];},
    sleeve=(ii,jj)=>jj>.9?'U':jj<-.9?'j':'J',arm=(S,Hh,sd)=>{const[E,H2]=ik(S,Hh,11,sd),Wr=[H2[0]-(H2[0]-E[0])*.17,H2[1]-(H2[1]-E[1])*.17];seg(S,E,2,sleeve);seg(E,Wr,1.6,sleeve);disc(E[0],E[1],1.8,sleeve);disc(Wr[0],Wr[1],1.3,(ii,jj)=>jj<0?'w':'W');return H2;};
   /* the ledger: 5 rows, a red cross for every Mult she cut */
   if(!dead){const b0=-26,b1=-11,j0=-3+cy,j1=14+cy,fp=s.fp>0?1-s.fp/.45:-1,cur=Math.min(4,(s.na||0)-4*(s.pg||0)),wr=s.st==='note'&&!(s.fp>0)?Math.min(1,Math.max(0,(s.ct-.15)/.5)):0,XO=[[-1,1],[0,0],[1,-1],[1,1],[-1,-1]];
    for(let j=j0;j<=j1;j++)for(let i=b0;i<=b1;i++)set(i,j,i===b0||j===j1?'A':i===b1||j===j0?'b':'K');
    const sheet=(n,jc,pg)=>{for(let j=-1+cy;j<=12+cy;j++){if(j<jc)continue;for(let i=-24;i<=-13;i++){const rj=j-cy;set(i,j,i===-13||rj===-1?'f':rj%3===0&&rj<=9?'r':i===-18?'e':'F');}}
     for(let k=0;k<4;k++){const ej=10-3*k+cy;if(ej<jc)continue;const ln=2+Math.floor(fhs(k+pg*5,7)*3);for(let q=0;q<ln;q++)set(-23+q,ej+1,'i');set(-21,ej,'i');set(-20,ej,'i');if(fhs(k+pg*5,3)>.5)set(-22,ej,'i');
      const nx=k<n?5:k===n?Math.floor(wr*5.99):0;for(let q=0;q<nx;q++)if(ej+XO[q][1]>=jc)set(-15+XO[q][0],ej+XO[q][1],'N');}};
    if(fp>=0){sheet(0,-99,(s.pg||0)+1);const jc=Math.round(-1+cy+fp*14);sheet(4,jc,s.pg||0);if(jc<=12+cy)for(let i=-24;i<=-13;i++){set(i,jc,'f');set(i,jc-1,'o');}}else sheet(cur,-99,s.pg||0);
    for(const[j,a0,a1,r]of[[j1+2,-20,-17,'g'],[j1+1,-21,-16,'g'],[j1,-21,-16,'d'],[j1-1,-20,-17,'d']])for(let i=a0;i<=a1;i++)set(i,j,r);set(-19,j1+2,'d');set(-18,j1+2,'d');
    for(let k=0;k<4;k++)set(-10,4+k+cy,k%2?'s':'S');set(-13,6+cy,'S');set(-12,6+cy,'S');set(-12,7+cy,'Z');set(-13,7+cy,'S');set(-12,5+cy,'s');}
   else{const H2=arm([-13,12],[-19,26],-1);disc(H2[0],H2[1],1.7,(ii,jj)=>jj<0?'s':'S');for(let f=-1;f<=1;f++)set(H2[0]+f*1.2,H2[1]+2.4,f?'S':'s');}
   /* the pen arm, then the pen through her fist */
   const H2=arm(SR,H,1);if(!dead){const nr=[-u[1],u[0]];for(let k=-3;k<=7;k++){const px=H2[0]+u[0]*k,py=H2[1]+u[1]*k,r=k>=7?'D':k===6?'C':k<=-2?'C':'N';set(px,py,r);if(k>-3&&k<6)set(px+nr[0]*.9,py+nr[1]*.9,'n');}}
   disc(H2[0],H2[1],1.5,(ii,jj)=>jj<0?'s':'S');if(dead)for(let f=-1;f<=1;f++)set(H2[0]+f*1.2,H2[1]+2.4,f?'S':'s');
   const o=new Map();for(const[k,v]of m){if((dead||s.rs<1)&&+k.split(',')[1]>2)continue;o.set(k,pl[v]||v);}
   c.save();c.globalAlpha=s.p;fxBlobI(c,x0,rim,Q,fxFade(o,Math.min(1,s.age/.9)*(sk>0?Math.max(0,1-sk*1.4):1)),s.cvf=s.cvf||{});c.restore();},
  /* the red pen crosses out your Mult in the HUD */
  top(c,g,s,t){if(!(s.hs>0)||s.dnt!=null)return;const z=g.z||1,P=Math.max(2,Math.round(2*g.K/z)),el=1.1-s.hs,a=s.hs>.4?1:Math.ceil(s.hs/.4*3)/3,mp=(x,y)=>g.sw?g.sw(x,y):[x,y],W=g.W;c.save();c.globalAlpha*=a;
   for(const[x1,y1,x2,y2,t0]of[[W-82,22,W-14,13,0],[W-20,20,W-76,25,.12]]){const u=Math.min(1,Math.max(0,(el-t0)/.12));if(u<=0)continue;const a0=mp(x1,y1),a1=mp(x2,y2),n=Math.max(2,Math.round(Math.hypot(a1[0]-a0[0],a1[1]-a0[1])/P*u));
    for(let k=0;k<=n;k++){const v=k/n*u,x=a0[0]+(a1[0]-a0[0])*v,y=a0[1]+(a1[1]-a0[1])*v+Math.sin(v*7+t0*20)*P*.7;fxR(c,x,y,P,'#e8283c');fxR(c,x,y+P,P,'#7a1020');}}
   c.restore();},
  /* the pieces she loses when beaten */
  cbd(c,q,g){const P=fxBP(g),r=Math.floor(q.t*9)%2,w=r?10:9,h=r?9:10,x=fq(q.x-w*P/2,P),y=fq(q.y-h*P/2,P);c.fillStyle='#1d1020';c.fillRect(x-P,y-P,(w+2)*P,(h+2)*P);c.fillStyle='#a8743a';c.fillRect(x,y,w*P,h*P);c.fillStyle='#fbf8ee';c.fillRect(x+P,y+P,(w-2)*P,(h-2)*P);c.fillStyle='#a6c6e4';for(let k=3;k<h-1;k+=2)c.fillRect(x+P,y+k*P,(w-2)*P,P);c.fillStyle='#c0c6ce';c.fillRect(x+(r?0:3)*P,y+(r?3:0)*P,(r?1:3)*P,(r?3:1)*P);},
  tick(s,g,dt,A){bossT(s,dt);const l=s.l,dead=s.dnt!=null,F=FXS.B_audit;
   if(s.a0==null||s.age<s.a0){s.na=0;s.pg=0;s.q=0;s.st='idle';s.ct=0;s.rs=0;s.wq=0;s.fp=0;s.hs=0;s.hz=0;s.hf=1.2;s.gt=0;s.gn=1.5;s.tx=null;s.sm=0;s.ff={};}s.a0=s.age;
   s.rs=fxA(s.rs,1,dt/1.3);s.ct+=dt;if(s.hs>0)s.hs-=dt;if(s.hz>0)s.hz-=dt;if(s.gt>0)s.gt-=dt;s.gn-=dt;if(s.gn<=0){s.gn=2.6+Math.random()*2;s.gt=.35;}
   const pz=()=>F.pose(s,g,A.t),wp=(P0,i,j)=>[P0.x0+i*P0.Q,P0.rim-(j+P0.so-P0.dy)*P0.Q];
   if(!dead){if(s.st==='idle'){if(s.q>0&&s.rs>=1){s.q--;s.st='jab';s.ct=0;s.jh=0;}}
    else if(s.st==='jab'){if(s.ct>=.16&&!s.jh){s.jh=1;s.hs=1.1;const P0=pz(),tp=wp(P0,P0.H[0]+P0.u[0]*7,P0.H[1]+P0.u[1]*7);A.burst(tp[0],tp[1],['#e8283c','#9a1426','#1d1020'],8,{v:120,T:.4});}if(s.ct>=.55){s.st='note';s.ct=0;if(s.na-4*s.pg>=4)s.fp=.45;}}
    else if(s.st==='note'){if(s.fp>0){s.fp-=dt;s.ct=0;if(s.fp<=0){s.fp=0;s.pg++;}}else if(s.ct>=.8){s.na++;s.st=s.q>0?'jab':'idle';s.ct=0;s.jh=0;}}}
   s.wq=fxA(s.wq,s.st==='note'&&!dead?1:0,dt*5);
   /* phase 2: the slam, then a huff of steam every few seconds */
   if(s.p2t!=null&&!dead){if(!s.sm&&s.p2t>=.3){s.sm=1;if(!RMO){A.jsA=3*g.K;A.jsT=.35;}const P0=pz(),b=wp(P0,-17,-3+P0.cy);A.burst(b[0],b[1],['#f3f0e8','#dcd6c4','#9ca2ac'],16,{v:180,vy:-80,T:.6,w:60});}
    s.hf-=dt;if(s.p2t>.5&&s.hf<=0){s.hf=2.2+Math.random()*1.2;s.hz=.55;const P0=pz();for(const sd of[-1,1]){const e=wp(P0,sd*9,P0.hc);for(let k=0;k<6;k++)A.add({k:'sq',x:e[0],y:e[1],vx:sd*(40+Math.random()*60),vy:-50-Math.random()*70,g:-40,T:.6+Math.random()*.4,col:k%2?'#ffffff':'#d8dde3',s:2,dl:k*.05,fa:.5});}}}
   if(dead){const dn=s.dnt;
    if(!s.ff.go){s.ff.go=1;const P0=pz(),cb=wp(P0,-17,5+P0.cy),gl=wp(P0,P0.shk,P0.hc-2),pt=wp(P0,P0.H[0],P0.H[1]);
     A.add({k:'fn',x:cb[0],y:cb[1],vx:-40,vy:-300,g:700,T:.6,fa:.98,d:(c,q,g2)=>F.cbd(c,q,g2),end:(A2,g2,q)=>{const P=fxBP(g2);A2.burst(q.x,q.y,['#fbf8ee','#dcd6c4','#a6c6e4','#a8743a'],16,{v:220,T:.5});for(let k=0;k<34;k++)A2.add({k:'fn',x:q.x+(Math.random()-.5)*14*P,y:q.y+(Math.random()-.5)*12*P,vx:(Math.random()-.5)*300,vy:-60-Math.random()*240,g:260,dr:1.6,T:2.2+Math.random()*1.2,fa:.75,sw:6+Math.random()*10,sf:3+Math.random()*3,ph:Math.random()*6,d:(c2,q2,g3,t2,x)=>{const P2=Math.max(2,Math.round(g3.P*.67)),f=Math.floor(q2.t*7+q2.ph)%4,w=[4,3,1,3][f],X0=fq(x-w*P2/2,P2),Y0=fq(q2.y,P2);c2.fillStyle='#6a6478';c2.fillRect(X0-P2,Y0,(w+2)*P2,5*P2);c2.fillRect(X0,Y0-P2,w*P2,7*P2);c2.fillStyle=f===2?'#dcd6c4':f===1?'#efe9d8':'#fbf8ee';c2.fillRect(X0,Y0,w*P2,5*P2);if(w>1){c2.fillStyle='#a6c6e4';c2.fillRect(X0,Y0+P2,w*P2,P2);c2.fillStyle=k%3?'#a6c6e4':'#e8283c';c2.fillRect(X0,Y0+3*P2,w*P2,P2);}}});}});
     A.add({k:'fn',x:gl[0],y:gl[1],vx:80,vy:-240,g:800,T:1.5,fa:.7,d:(c,q,g2)=>{const P=fxBP(g2),f=Math.floor(q.t*8)%2,y=fq(q.y,P);for(const sd of[-1,1]){const x=fq(q.x+sd*4*P,P);c.fillStyle='#7a2c24';c.fillRect(x-2*P,y,5*P,P);c.fillRect(x-P,y+(f?-P:P),3*P,P);c.fillStyle='#cfe6f2';c.fillRect(x-P,y+(f?0:P)*0,3*P,P);}}});
     A.add({k:'fn',x:pt[0],y:pt[1],vx:120,vy:-200,g:800,T:1.4,fa:.7,d:(c,q,g2)=>{const P=fxBP(g2),f=Math.floor(q.t*10)%4,dx=[1,1,0,-1][f],dz=[0,1,1,1][f];for(let k=-3;k<=3;k++){fxR(c,q.x+k*dx*P,q.y+k*dz*P,P,k===3?'#2a2e38':k===-3?'#e0b040':'#d8283a');}}});}}},
  ev(s,n,o,A,g){if(n!=='audit'||!s.l.p||s.dnt!=null)return;s.q=Math.min(3,(s.q||0)+1);s.tx=o.x;s.ty=o.y;const m0=o.m0,m=o.m,P=g.P;A.add({k:'fn',x:o.x,y:o.y-(o.r||20)-14,vy:-18,T:1.5,fa:.65,d:(c,q,g)=>{const z=(q.t<.08?1.6:q.t<.14?.9:1)*1.45,w=60*z,h=34*z,x0=q.x-w/2,y0=q.y-h/2;c.save();c.translate(q.x,q.y);c.rotate(-.12);c.translate(-q.x,-q.y);c.strokeStyle='#e63946';c.lineWidth=3;c.strokeRect(fq(x0,P),fq(y0,P),fq(w,P),fq(h,P));T(c,'AUDITED',q.x,y0+9*z,10*z,'#e63946','center',FD);const a='×'+(m0<10?m0.toFixed(1):Math.round(m0)),b='×'+(m<10?m.toFixed(1):Math.round(m));T(c,a,q.x-12*z,y0+24*z,11*z,'#3b2346','center',FD);c.fillStyle='#e63946';c.fillRect(q.x-24*z,y0+23*z,24*z,2);T(c,b,q.x+14*z,y0+24*z,12*z,'#e63946','center',FD);c.restore();}});}},
 /* The Vise: steel jaws line both walls and a handwheel stands on each corner of the rim; every time the walls close in the wheels turn a notch and red arrows squeeze inward. Opening them (size 6+) spins the wheels back, sparks fly and teal arrows push out. Phase 2: the jaw teeth glow red-hot. Beaten: the wheels drop off */
 /* The Vise (v1.121, the user's pick of four: the stone colossi): two sandstone cliffs stand either side of the jar, each carved into a giant guardian's head in profile, facing the other across the top of the jar. The cliffs are the walls: every drop they grind in (rocks crumble off them, dust puffs along the glass, the glass cracks under the pressure, the jar shudders); a size 6+ fruit shoves them back and they recoil with a roar, a chunk breaking off and a new crack left in the face. Phase 2: lava seams glow in the strata and the cracks, red eyes, embers. Beaten: the cracks blaze, the eyes go out, the heads crumble and the cliffs sink away */
 B_vise:{
  gq(g){return Math.round(fxBP(g)*1.3);}, /* a grid 1.3 times the boss grid */
  C:{L:'#d98a5a',A:'#b8683c',B:'#9a5030',M:'#7c3f22',D:'#5e2e18',X:'#45200f',x:'#2e140a',m:'#6f8f3a',n:'#93b84a',h:'#ffe0b4',H:'#f2b27a',I:'#d8935a',J:'#b06e3e',G:'#8a4e2a'},
  /* the head's profile: inner edge per share of its height, from the crown down to the chin */
  PR:[[0,-10],[.04,-5],[.1,-1],[.2,1],[.3,2],[.33,7],[.37,7],[.39,2],[.47,2],[.5,4],[.6,10],[.64,10],[.66,5],[.69,6],[.715,6],[.725,1],[.745,1],[.76,6],[.8,7],[.88,7],[.94,3],[1,-2]],
  JT:-44,JB:-4,
  PB:[[0,-4],[.03,-10],[.08,-15],[.16,-18],[.3,-20],[.46,-20],[.6,-19],[.7,-17],[.8,-13],[.9,-10],[1,-9]], /* the back of the skull */
  po(u){const K=FXS.B_vise.PB;for(let k=1;k<K.length;k++)if(u<=K[k][0]){const a=K[k-1],b=K[k],v=(u-a[0])/((b[0]-a[0])||1);return Math.round(a[1]+(b[1]-a[1])*v);}return-9;},
  pe(u){const K=FXS.B_vise.PR;for(let k=1;k<K.length;k++)if(u<=K[k][0]){const a=K[k-1],b=K[k],v=(u-a[0])/((b[0]-a[0])||1);return Math.round(a[1]+(b[1]-a[1])*v);}return-2;},
  /* builds both maps for one side: the cliff with its plinth, and the head (moved on its own when it recoils); sd picks the crack pattern and the moss beard on the right one */
  build(Wd,Hd,ck,sd){const F=FXS.B_vise,C=F.C,JT=F.JT,JB=F.JB,hu=j=>(j-JT)/(JB-JT),ct=i=>Math.round(-24-5*Math.sin(i*.23+sd)-3*fhs(i,7+sd)),edge=j=>Math.round(fhs(3+sd,j>>2)*1.6)-1;
   const inHead=(i,j)=>{if(j<JT||j>=JB)return false;const u=hu(j),e=F.pe(u),o=F.po(u);return i<=e&&i>=o;},inCliff=(i,j)=>{if(i<-Wd)return false;if(j>=0)return i<=edge(j)&&j<=Hd;if(j>=JB)return i<=0;return i<=-14&&j>=ct(i);},fill=(i,j)=>inHead(i,j)||inCliff(i,j);
   const cl=new Map(),hd=new Map(),sm=new Map(),EY={},rd=(n,k)=>fhs(n*13+sd*7,k*5+3);
   for(let j=JT-12;j<=Hd;j++)for(let i=-Wd;i<=8;i++){const h=inHead(i,j);if(!h&&!inCliff(i,j))continue;const up=!fill(i,j-1),dn=!fill(i,j+1),rt=!fill(i+1,j),z=fhs(i,j);let r;
    if(h){const u=hu(j),e=F.pe(u),d=e-i;r=d<=0?'h':d<=2?'H':d<=8?'I':d<=13?'J':'G';if(u<.16&&d>3)r=(i+40)%2?'J':'I';if(up)r='h';if(dn)r='X';if(z>.95&&r==='I')r='J';
     if(u>.16&&u<.23&&d<=16)r=(i+40)%3===0?'X':'G';
     if(u>=.37&&u<.4&&d<=7&&d>=0)r='X';if(u>=.4&&u<.48&&d>=1&&d<=6)r=d===1?'G':'X';
     if(u>=.64&&u<.67&&d>=2&&d<=4)r='X';if(u>.66&&u<.8&&Math.abs(d-(5+(u-.66)*30))<.6)r='J';if(u>=.725&&u<.745&&d>=0&&d<=7)r='x';
     const er=Math.hypot(d-14,(u-.52)*(JB-JT));if(er<3.4)r=er<1.3?'X':er>2.5?'G':'J';
     if(sd>0&&u>.8&&d<=4&&d>=0&&(i+j)%2===0)r=z>.5?'m':'n';
     if(z>.93&&r==='B')r='M';hd.set(i+','+j,r);continue;}
    const band=Math.floor((j+60+Math.floor(fhs(i>>3,9+sd)*3))/5);r=['B','M','B','A','M'][band%5];if(z>.9)r='D';else if(z<.05)r='A';
    if((j+60+Math.floor(fhs(i>>3,9+sd)*3))%5===0&&j<-1){r='D';if(z<.7)sm.set(i+','+j,1);}
    if(rt)r='L';if(dn&&j<0)r='X';if(up)r=z<.55&&j<0?(z<.25?'n':'m'):'L';cl.set(i+','+j,r);}
   EY.i=F.pe(.44)-4;EY.j=Math.round(JT+.44*(JB-JT));EY.mj=Math.round(JT+.73*(JB-JT));EY.me=F.pe(.73);EY.gi=F.pe(.195)-1;EY.gj=Math.round(JT+.195*(JB-JT));
   /* cracks: random walks down the face and the cliff, two to start and one more each time it is shoved back */
   const ckc=[];for(let n=0;n<2+ck;n++){let i=n<2?-6-Math.floor(rd(n,1)*14):F.pe(.3+rd(n,2)*.5)-1-Math.floor(rd(n,3)*4),j=n<2?-30+Math.floor(rd(n,4)*40):Math.round(JT+(.25+rd(n,5)*.5)*(JB-JT));const len=8+Math.floor(rd(n,6)*10);for(let k=0;k<len;k++){const key=i+','+j;if(hd.has(key)){hd.set(key,'x');ckc.push(key);}else if(cl.has(key)){cl.set(key,'x');ckc.push(key);}j++;const w=rd(n,k+9);i+=w<.33?-1:w>.66?1:0;}}
   for(const k of ckc)sm.set(k,1);for(const[k,v]of cl)if(C[v])cl.set(k,C[v]);for(const[k,v]of hd)if(C[v])hd.set(k,C[v]);return{cl,hd,sm,EY};},
  /* one map baked into a canvas at a pixel a cell (outline included), drawn later at any spot and scale */
  bake(m,nol){let i0=1e9,j0=1e9,i1=-1e9,j1=-1e9;for(const k of m.keys()){const p=k.indexOf(','),i=+k.slice(0,p),j=+k.slice(p+1);if(i<i0)i0=i;if(i>i1)i1=i;if(j<j0)j0=j;if(j>j1)j1=j;}const cv=document.createElement('canvas');cv.width=i1-i0+3;cv.height=j1-j0+3;fxBlobI(cv.getContext('2d'),1-i0,1-j0,1,m,{},nol);return{cv,ox:i0-1,oy:j0-1};},
  sideM(s,g,sd){const F=FXS.B_vise,P=FXS.B_vise.gq(g),rim=fxRim(g),L0=g.L-(s.l.vz||0)*g.W,Wd=Math.ceil((L0+.15*g.W-(g.sw?g.sw(0,0)[0]:0))/P/4)*4+8,Hd=Math.ceil((g.H+80-rim)/P),ck=s.ck||0,key=P+','+Wd+','+Hd+','+ck;s.M=s.M||{};const o=s.M[sd];if(o&&o.key===key)return o;
   const b=F.build(Wd,Hd,ck,sd),sm=new Map();for(const k of b.sm.keys())sm.set(k,'#ff6a1f');const n={key,b,cl:F.bake(b.cl),hd:F.bake(b.hd),lv:F.bake(sm,1)};s.M[sd]=n;return n;},
  tick(s,g,dt,A){bossT(s,dt);const F=FXS.B_vise,v=s.l.vz||0,P=FXS.B_vise.gq(g),rim=fxRim(g),dead=s.dnt!=null,K=g.K;
   if(s.v0!=null&&v>s.v0+1e-4&&!dead){s.gr=.4;A.jsA=1.4*K;A.jsT=.25;for(const sd of[-1,1]){const xi=sd<0?g.L-3*K:g.R+3*K;for(let k=0;k<4;k++)A.add({k:'fn',x:xi+sd*(4+Math.random()*16)*P,y:rim-(20+Math.random()*22)*P,vx:sd*(20+Math.random()*60),vy:-40-Math.random()*60,g:900,T:1.3,fa:.8,ph:Math.random()*4,d:(c,q,g2)=>{const P2=fxBP(g2);const x=fq(q.x,P2),y=fq(q.y,P2);c.fillStyle='#2e140a';c.fillRect(x-P2,y,P2*4,P2*2);c.fillRect(x,y-P2,P2*2,P2*4);c.fillStyle=q.ph>2?'#b8683c':'#9a5030';c.fillRect(x,y,P2*2,P2*2);c.fillStyle='#e8a070';c.fillRect(x,y,P2,P2);}});
     for(let k=0;k<3;k++)F.puff(A,xi,g.top+Math.random()*(g.bot-g.top)*.9,sd,g);}}
   s.v0=v;for(const k of['gr','ro','rc'])if(s[k]>0)s[k]-=dt;
   if(!s.th&&s.age>1.05){s.th=1;A.jsA=2.6*K;A.jsT=.35;for(const sd of[-1,1]){const xi=sd<0?g.L-3*K:g.R+3*K;for(let k=0;k<6;k++)F.puff(A,xi,g.top+(g.bot-g.top)*k/6,sd,g);}}
   if(!dead&&!RMO){s.pb=(s.pb==null?1:s.pb)-dt;if(s.pb<=0){s.pb=.9+Math.random()*1.4;const sd=Math.random()<.5?-1:1,xi=sd<0?g.L-3*K:g.R+3*K;A.add({k:'fn',x:xi+sd*(2+Math.random()*12)*P,y:rim-(22+Math.random()*6)*P,vx:0,vy:0,g:700,T:1.4,fa:.8,d:(c,q,g2)=>{const P2=fxBP(g2);c.fillStyle='#7c3f22';c.fillRect(fq(q.x,P2),fq(q.y,P2),P2,P2);}});}}
   if(s.p2t!=null&&!dead&&!RMO&&Math.random()<dt*4){const sd=Math.random()<.5?-1:1,xi=sd<0?g.L-3*K:g.R+3*K;A.add({k:'fn',x:xi+sd*(Math.random()*20)*P,y:rim-(Math.random()*40)*P,vx:(Math.random()-.5)*20,vy:-40-Math.random()*40,T:1.2,fa:.4,d:(c,q,g2)=>{const P2=Math.max(2,Math.round(fxBP(g2)*.5));c.fillStyle=q.t<.4?'#ffd166':'#ff6a1f';c.fillRect(fq(q.x,P2),fq(q.y,P2),P2,P2);}});}
   if(dead&&!s.cb&&s.dnt>.6){s.cb=1;A.jsA=3.2*K;A.jsT=.5;for(const sd of[-1,1]){const xi=sd<0?g.L-3*K:g.R+3*K;for(let k=0;k<8;k++)F.puff(A,xi+sd*(Math.random()*16)*P,rim-Math.random()*30*P,sd,g,1);}}
   s.wl=fxRX('viseL',.02,30,g,1);s.wr=fxRX('viseR',.98,30,g,1);},
  puff(A,x,y,sd,g,big){A.add({k:'fn',x,y,vx:-sd*(10+Math.random()*30),vy:-10-Math.random()*20,T:big?1.4:.9,fa:.3,ph:Math.random()*6,d:(c,q,g2)=>{const P=g2.P,r=(big?2:1)+Math.floor(q.t/q.T*(big?5:3));for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r&&FBY[((i+8)&3)*4+((j+8)&3)]/16<.8-q.t/q.T*.7)fxR(c,q.x+i*P,q.y+j*P,P,j<0?'#e8b88a':'#c9946a');}});},
  ev(s,n,o,A,g){if(n!=='viseo'||!s.l.p||s.dnt!=null)return;const F=FXS.B_vise,P=FXS.B_vise.gq(g),rim=fxRim(g),K=g.K;s.ro=.9;s.rc=.95;s.ck=Math.min(4,(s.ck||0)+1);A.jsA=2*K;A.jsT=.3;
   for(const sd of[-1,1]){const xi=sd<0?g.L-3*K:g.R+3*K,nx=xi-sd*(F.pe(.6)*-1)*P;for(let k=0;k<5;k++)A.add({k:'fn',x:xi-sd*9*P,y:rim+(F.JT+.62*(F.JB-F.JT))*P,vx:-sd*(20+Math.random()*70),vy:-80-Math.random()*90,g:900,T:1.4,fa:.8,ph:k,d:(c,q,g2)=>{const P2=fxBP(g2),w=q.ph%2?2:3;c.fillStyle='#3a1a10';c.fillRect(fq(q.x,P2)-P2,fq(q.y,P2)-P2,P2*(w+2),P2*(w+1));c.fillStyle='#c0703e';c.fillRect(fq(q.x,P2),fq(q.y,P2),P2*w,P2*(w-1));c.fillStyle='#f2b07a';c.fillRect(fq(q.x,P2),fq(q.y,P2),P2*w,P2);}});
    for(let k=0;k<5;k++)F.puff(A,xi,g.top+Math.random()*(g.bot-g.top),sd,g);A.burst(xi,g.top+(g.bot-g.top)*.4,['y','o','w'],8,{v:200,vx:-sd*80,T:.4});}},
  /* the colossi, behind the jar: the jar's frame sits over their inner edge */
  bg(c,g,s,t,A){const F=FXS.B_vise,P=FXS.B_vise.gq(g),rim=fxRim(g),K=g.K,dead=s.dnt!=null,dn=dead?s.dnt:0,p2=s.p2t!=null,ar=Math.min(1,s.age/1.05),off=Math.round(Math.pow(1-ar,3)*34),gj=s.gr>0&&!RMO?(fst(t,20)%2?1:-1):0;
   const rcU=s.rc>0?(s.rc>.8?(.95-s.rc)/.15:s.rc/.8):0,rx=-Math.round(rcU*4),ry=-Math.round(rcU*1.5),sink=dead&&dn>.6?Math.pow(dn-.6,2)*260*K:0,so=dead&&dn>.6?Math.round(Math.pow(dn-.6,2)*14):0;
   c.save();c.globalAlpha=s.p;const sm=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;
   for(const sd of[-1,1]){const M=F.sideM(s,g,sd),EY=M.b.EY,xi=Math.round(sd<0?g.L-3*K:g.R+3*K);c.save();c.translate(xi+gj*sd,Math.round(rim));if(sd>0)c.scale(-1,1);
    const dr=(b,dx,dy)=>c.drawImage(b.cv,(b.ox+dx)*P,(b.oy+dy)*P+(dx===dx?0:0),b.cv.width*P,b.cv.height*P);
    c.save();c.translate(0,sink);dr(M.cl,-off-so,0);
    if(p2||dead){const pu=dead?Math.min(1,dn/.4)*(dn>1.6?Math.max(0,1-(dn-1.6)/.6):1):.35+.3*Math.sin(t*4);c.globalAlpha=s.p*Math.max(0,pu);dr(M.lv,-off-so,0);c.globalAlpha=s.p;}c.restore();
    /* the head: recoils when shoved back, crumbles when beaten */
    const hx=-off+rx-so,hy=ry;if(!(dead&&dn>.6))dr(M.hd,hx,hy);else{const u0=(dn-.6)/1.6,o2=new Map();for(const[k,v]of M.b.hd){const p=k.indexOf(','),i=+k.slice(0,p),j=+k.slice(p+1),u=u0*1.25-(j-F.JT)/(F.JB-F.JT)*.35+(fhs(i,j)-.5)*.25;if(u>1)continue;if(u<=0){o2.set(k,v);continue;}if(FBY[((i+64)&3)*4+((j+64)&3)]/16<u*.9)continue;o2.set(Math.round(i+(fhs(j,i)-.5)*u*10)+','+Math.round(j+u*u*60),v);}fxBlobI(c,hx*P,hy*P,P,o2,s['cvh'+sd]=s['cvh'+sd]||{});}
    /* the eye, the gem in its headband, the mouth */
    const out=dead&&dn>.45;if(!out){const ex=(EY.i+hx)*P,ey=(EY.j+hy)*P,fl=s.gr>0||s.ro>0,ec=p2||dead?'#ff3b1f':'#ffb000',wide=s.ro>0;c.globalAlpha=s.p*(fl?.45:p2?.35:.22);for(let a=0;a<6.28;a+=.35){const rr=fl?6:4.5;c.fillStyle=ec;c.fillRect(fq(ex+Math.cos(a)*rr*P,P),fq(ey+Math.sin(a)*rr*.7*P,P),P,P);}
     c.globalAlpha=s.p*(dead&&fst(t,12)%2?.4:1);c.fillStyle=ec;c.fillRect(ex-P,ey-(wide?P:0),P*3,P*(wide?2:1));c.fillStyle=p2?'#ffd166':'#fff2a8';c.fillRect(ex,ey,P,P);
     const gx=(EY.gi+hx)*P,gy=(EY.gj+hy)*P;c.globalAlpha=s.p;c.fillStyle='#3a1a10';c.fillRect(gx-P,gy-P,P*3,P*3);c.fillStyle=p2?'#ff3b1f':'#35c2b4';c.fillRect(gx,gy,P,P);c.globalAlpha=s.p*(.5+.4*Math.sin(t*3));c.fillStyle='#ffffff';c.fillRect(gx,gy,Math.max(1,P/2),Math.max(1,P/2));c.globalAlpha=s.p;}
    if(s.ro>0&&!dead){const mx=(EY.me+hx)*P,my=(EY.mj+hy)*P,op=Math.min(3,Math.ceil((.9-Math.max(0,s.ro-.0))*12)),h2=s.ro<.25?Math.ceil(s.ro/.25*3):op;for(let k=0;k<7;k++){const xx=mx-(k+1)*P;c.fillStyle='#3a1a10';c.fillRect(xx,my,P,P*(h2+1));if(k%2===0&&k<6){c.fillStyle='#f2b07a';c.fillRect(xx,my,P,P);c.fillRect(xx,my+h2*P,P,P);}if(p2&&h2>1){c.fillStyle='#ff6a1f';c.fillRect(xx,my+P,P,P*(h2-1));}}}
    c.restore();}
   c.imageSmoothingEnabled=sm;c.restore();},
  /* the jar: sandstone grit drifts down the glass and gathers on the floor */
  back(c,g,s,t){const u=fxArU(s);if(u<=0)return;const P=g.P;c.save();c.globalAlpha=Math.ceil(u*3)/3*.85;for(let x=fq(g.L+P,P),k=0;x<g.R-P;x+=P,k++){const h=1+Math.round(fhs(k,3)*1.6+(fhs(k>>2,5)>.7?1:0));for(let j=0;j<h;j++)fxR(c,x,g.bot-P*(j+1),P,j===h-1?'#e8b88a':fhs(k,j)>.5?'#c9946a':'#a2582f');}
   c.globalAlpha=Math.ceil(u*3)/3*.35;for(let k=0;k<14;k++){const x=g.L+(g.R-g.L)*fhs(k,11),y=g.top+((t*(14+fhs(k,2)*12)+fhs(k,4)*(g.bot-g.top))%(g.bot-g.top));fxR(c,x,y,P,'#c0703e');}c.restore();},
  /* the glass cracks under the pressure, more the further the walls have come in */
  front(c,g,s,t){if(s.dnt!=null)return;const v=s.l.vz||0,n=Math.min(5,Math.floor(v/.15*5.5)),P=g.P;if(!n)return;c.save();c.globalAlpha=s.p*.9;for(const sd of[-1,1])for(let k=0;k<n;k++){const y0=g.top+(g.bot-g.top)*(.14+k*.17+fhs(k,sd+5)*.05);let x=sd<0?g.L+P:g.R-2*P,y=y0;const len=4+Math.floor(fhs(k,sd+9)*5);for(let q=0;q<len;q++){fxR(c,x,y,P,'#4a3a5a');fxR(c,x,y-P,P,'#ffffff');x-=sd*P;const w=fhs(k*7+q,sd+2);y+=w<.3?-P:w>.7?P:0;if(q===2&&fhs(k,q+sd)>.4){let x2=x,y2=y;for(let r=0;r<3;r++){x2-=sd*P;y2+=P;fxR(c,x2,y2,P,'#4a3a5a');}}}}c.restore();}},
 /* The Leech (v1.103): a giant blood leech rises from behind the jar under a blood moon and latches its sucker onto the score panel, right under the end of your score bar; gulps run down its body and it bloats with every point it drains. With nothing to drink it hovers, sucker opening and closing. Phase 2: it rips free and rears with a lamprey mouth of tooth rings, then latches back on redder, drinking twice as fast. Baby leeches inch up the glass. Beaten: it tears free, bursts, and the shrivelled husk sinks behind the jar */
 B_vamp:{
  PAL:[['#1c1a10','#2f2d1a','#4a4826','#77733c'],['#5a0c18','#8e1426','#c8283e','#ff6b7a'],['#2a1410','#4a2018','#723224','#a8503a'],['#2e2420','#4a3c32','#6a5848','#8e7a64']], /* shade, shadow, mid, light: normal (olive, like a real leech), a gulp, phase 2 (engorged), shrivelled */
  disc(r,v,P){const key='lch|'+r+'|'+v+'|'+P;if(FXSC[key])return FXSC[key];const C=v<0?null:FXS.B_vamp.PAL[v],n=2*r+5,cv=document.createElement('canvas');cv.width=cv.height=n*P;const x=cv.getContext('2d'); /* v -1: the outline disc, drawn under every fill so only the silhouette is outlined */
   for(let j=-r-2;j<=r+2;j++)for(let i=-r-2;i<=r+2;i++){const d=i*i+j*j;let col;if(!C){if(d>(r+1.2)*(r+1.2))continue;col=FXP.k;}else{if(d>(r+.3)*(r+.3))continue;const l=-(i+j)/(r*1.42),hx=(i+r*.42)**2+(j+r*.42)**2;col=hx<(r*.22)**2+.6?C[3]:l>.3?C[2]:l>-.45?C[1]:C[0];}x.fillStyle=col;x.fillRect((i+r+2)*P,(j+r+2)*P,P,P);}
   return FXSC[key]={c:cv,o:(r+2)*P};},
  tick(s,g,dt,A){bossT(s,dt);const H=FXS.B_vamp,P=fxBP(g),l=s.l,dead=s.dnt!=null,p2=s.p2t!=null,t=s.age;
   if(s.age<=dt*1.01||s.lift==null){s.lift=14;s.mo=1;s.pu=[];s.nt=.5;s.pop=0;s.hx=null;s.ro=0;}
   if(p2&&s.p2t<dt*1.5&&!dead){s.ro=1.1;if(!RMO){A.jsA=2.5*g.K;A.jsT=.5;}}if(s.ro>0)s.ro-=dt;
   const on=!!l.on&&!dead&&s.ro<=0&&s.age>1.1,tl=dead?(s.dnt<.4?16:20):s.ro>0?12:on?0:7+Math.sin(t*2.1)*2,tm=dead?(s.dnt<.5?1:0):s.ro>0?1:on?0:.55+.45*Math.sin(t*3.2);
   s.lift+=(tl-s.lift)*Math.min(1,dt*(on?9:5));s.mo+=(tm-s.mo)*Math.min(1,dt*6);
   if(on&&!RMO){s.nt-=dt;if(s.nt<=0){s.nt=p2?.38:.75;s.pu.push(0);}}for(let i=0;i<s.pu.length;i++)s.pu[i]+=dt*.55;s.pu=s.pu.filter(u=>u<1.05);
   /* the body: a curve from behind the jar's right side up to the panel, sampled into discs from the head down */
   const sw=g.sw||((x,y)=>[x,y]),hb=l.hb||[54,26,g.W-158,20],[tx,hy]=sw(hb[0]+hb[2]*Math.max(.05,Math.min(.95,l.pg||0)),54);s.hx=s.hx==null?tx:s.hx+(tx-s.hx)*Math.min(1,dt*2.5);
   const rim=fxRim(g),u0=Math.min(1,s.age/1.3),ar=(1-u0)*(1-u0)*80*P,dk=dead&&s.dnt>.7?(s.dnt-.7)**2*260*g.K:0,wr=dead&&s.dnt<.7?3:s.ro>0?2:1,X0=g.L+(g.R-g.L)*.86,hx=s.hx,ty=hy+s.lift*P+ar+dk;
   const B=[[X0,rim+16*P+ar+dk],[X0+8*P+Math.sin(t*.9)*3*P*wr,rim-(rim-hy)*.5+ar+dk],[hx+(X0-hx)*.1+Math.sin(t*1.3+1)*2*P*wr,ty+26*P],[hx,ty+6*P]],bz=q=>{const a=1-q;return[0,1].map(k=>a*a*a*B[0][k]+3*a*a*q*B[1][k]+3*a*q*q*B[2][k]+q*q*q*B[3][k]);};
   const sm=[];let L=0,pv=null;for(let i=0;i<=80;i++){const p=bz(1-i/80);if(pv)L+=Math.hypot(p[0]-pv[0],p[1]-pv[1]);sm.push([p[0],p[1],L]);pv=p;}
   const k=Math.max(0,Math.min(1,(l.dr||0)/.3)),R=6+Math.round(6*k)+(p2?1:0),shr=dead&&s.dnt>.4?Math.max(.45,1-(s.dnt-.4)/.3*.55):1,pts=[],st=1.7*P;let j=0;
   for(let d=0;d<=L;d+=st){while(j<sm.length-2&&sm[j+1][2]<d)j++;const a=sm[j],b=sm[j+1],f=(d-a[2])/Math.max(1e-6,b[2]-a[2]),x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f,u=d/L,dx=b[0]-a[0],dy=b[1]-a[1],dl=Math.hypot(dx,dy)||1;
    let r=u<.1?4+(R*.65-4)*u/.1:u<.28?R*.65+R*.35*(u-.1)/.18:R+2*k*Math.exp(-(((u-.6)/.18)**2)),gp=0;for(const q of s.pu){const e=Math.exp(-(((u-q)/.05)**2));r+=2*e;if(e>.4)gp=1;}
    pts.push({x,y,u,nx:-dy/dl,ny:dx/dl,r:Math.max(2,Math.round(r*shr)),v:dead&&s.dnt>.4?3:gp?1:p2?2:0});}
   s.G={pts,hx,ty,hy,tx:sw(hb[0]+hb[2]*Math.max(.05,Math.min(.95,l.pg||0)),46),k};
   if(dead&&!s.pop&&s.dnt>=.4){s.pop=1;const b=pts[Math.floor(pts.length*.6)]||pts[0];if(b){A.burst(b.x,b.y,['r','R','q','m'],44,{v:320,vy:-140,T:1.1});A.burst(b.x,b.y,['R','z'],16,{v:160,vy:-60,T:1.4});}if(!RMO){A.jsA=3*g.K;A.jsT=.4;}}},
  /* the body behind the jar (the jar hides its base), striped and segmented by the discs' outlines */
  body(c,g,s,n){const G=s.G,P=fxBP(g),H=FXS.B_vamp;if(!G)return;const pts=G.pts,m=Math.min(pts.length,n);for(const pass of[0,1])for(let i=m-1;i>=0;i--){const p=pts[i],d=H.disc(p.r,pass?p.v:-1,P);c.drawImage(d.c,fq(p.x,P)-d.o,fq(p.y,P)-d.o);}
   for(let i=3;i<m;i+=3){const p=pts[i];if(p.u<.1)continue;const C=H.PAL[p.v];for(let q=-p.r+1;q<=p.r-2;q++)if(q>-p.r*.55||p.v===3)fxR(c,p.x+p.nx*q*P,p.y+p.ny*q*P,P,C[0]);} /* the rings of its body */
   for(let i=2;i<m;i+=2){const p=pts[i];if(p.u<.12||p.v===3)continue;for(const sd of[.5,-.62]){const x=p.x+p.nx*p.r*sd*P,y=p.y+p.ny*p.r*sd*P;fxR(c,x,y,P,sd>0?(p.v===1?'y':'o'):'#8e2e47');}}},
  bg(c,g,s,t){if(!s.G)return;const dead=s.dnt!=null,a=dead?(s.dnt<1.4?1:Math.max(0,Math.ceil((2.2-s.dnt)/.8*3)/3)):1;if(a<=0)return;c.save();c.globalAlpha=s.p*a;FXS.B_vamp.body(c,g,s,999);c.restore();},
  /* over the HUD: the neck, the head with its five pairs of eyespots, and the sucker on the panel (or a lamprey mouth when it lets go) */
  top(c,g,s,t){const G=s.G;if(!G||!G.pts.length)return;const H=FXS.B_vamp,P=fxBP(g),dead=s.dnt!=null,p2=s.p2t!=null,a=dead?(s.dnt<1.4?1:Math.max(0,Math.ceil((2.2-s.dnt)/.8*3)/3)):1;if(a<=0)return;c.save();c.globalAlpha=s.p*a;
   H.body(c,g,s,9);const h=G.pts[0],shr=dead&&s.dnt>.4;
   for(let e=0;e<5;e++){const p=G.pts[e+1];if(!p)break;for(const sd of[-.45,.45]){const x=p.x+p.nx*p.r*sd*P,y=p.y+p.ny*p.r*sd*P;fxR(c,x,y,P,shr?'#2a1a3a':(p2||s.ro>0)&&fst(t,8)%2?'#ffffff':'#ff3b3b');}}
   const rs=5+Math.round(G.k*2),tx=fq(G.hx,P),ty=fq(G.ty,P);
   if(s.mo<.3&&!shr){/* latched: the flared lip pressed flat on the panel, and your score sucked down into it */
    for(let j=0;j<=3;j++){const w=rs-(j>1?j-1:0);for(let i=-w-1;i<=w+1;i++){const e=Math.abs(i)>w||j===3;fxR(c,tx+i*P,ty+j*P,P,e?'k':j===0?'#ff8fab':i<-w/2?'#e0566a':'#c2405a');}}
    if(s.l.on){const[sx,sy]=G.tx,x=fq(sx,P),y0=fq(sy,P);for(let y=y0;y<ty;y+=P){fxR(c,x,y,P,((y-y0)/P+fst(t,12))%3?'#e63946':'#ffd6dc');}}}
   else{/* a lamprey mouth: lip, two rings of hooked teeth, a dark throat with a red glow */
    const r=Math.round((rs+5)*(shr?.55:.55+.45*Math.min(1,s.mo))),cy=ty+Math.round(r*.6)*P,rings=[r-2.6,r-5.2,r-7.8].filter(v=>v>2.6);
    for(let j=-r-1;j<=r+1;j++)for(let i=-r-1;i<=r+1;i++){const d=Math.sqrt(i*i+j*j);if(d>r+.5)continue;const an=Math.atan2(j,i);let col;
     if(d>r-.6)col='k';else if(d>r-1.7)col=shr?'#6a5848':(i+j<0?'#ff8fab':'#c2405a');else if(d<2.4)col=d<1.2?(fst(t,6)%2?'#a3202c':'#6d1424'):'#1a0408';
     else{col=shr?'#4a3c32':d>r*.6?'#8e2e47':'#5a1428';if(!shr)rings.forEach((rv,ri)=>{const nt=Math.max(6,Math.round(rv*1.6)),ph=((an/(Math.PI*2))*nt+ri*.5+100)%1;if(Math.abs(d-rv)<1.05&&Math.abs(ph-.5)<.3)col=d>rv?'#ffffff':'#c9c3d4';});}
     fxR(c,tx+i*P,cy+j*P,P,col);}}
   c.restore();},
  /* baby leeches inching up the glass */
  back(c,g,s,t){if(s.dnt!=null&&s.dnt>1)return;const P=g.P,n=s.p2t!=null?6:3,w=g.R-g.L,Hh=g.bot-g.top;c.save();c.globalAlpha=s.p*Math.min(1,s.age/1.5)*(s.dnt!=null?1-s.dnt:1);
   for(let i=0;i<n;i++){const cyc=RMO?0:((t*1.2+fhs(i,2))%1),stp=Math.floor(t*1.2+fhs(i,2)),yc=g.bot-((stp*4*P+fhs(i,1)*Hh)%(Hh-30*g.K))-6*P,Lc=11-Math.round(5*Math.sin(cyc*Math.PI)),x=fq(g.L+3*P+fhs(i,4)*(w-8*P),P);
    for(let q=0;q<=Lc;q++){const ox=Math.round(Math.sin(Math.PI*q/Lc)*(11-Lc)*.45),y=fq(yc-(11-Lc)*P*(1-cyc)-q*P,P);fxR(c,x+(ox-1)*P,y,P,'k');fxR(c,x+(ox+2)*P,y,P,'k');fxR(c,x+ox*P,y,P,q===Lc?'#c2405a':q%3===1?'#e07020':'#4a4826');fxR(c,x+(ox+1)*P,y,P,q===Lc?'#c2405a':'#2f2d1a');if(q===Lc){fxR(c,x+ox*P,y-P,P,'k',2,1);}if(q===0)fxR(c,x+ox*P,y+P,P,'k',2,1);}}
   c.restore();}},
 /* The Reaper (final boss; v1.81.1 bigger and darker; v1.121 the user's ask: an animation pass to match the newer bosses, keeping its whole body): a towering hooded reaper hangs in the sky over the right of the jar. It breathes (hood and shoulders rise and fall), its tattered robe flows and its tails ripple into smoke, its hood leans to follow your fruit, its bony hand curls and reaches, and lost souls drift up out of the jar into its hem. Every merge that wins a drop back it reaps: it rears back with the scythe over its head, sweeps it down across the jar with a smear of steel and follows through, its robe whipping, then a soul floats down to your drops. Phase 2: red eyes, a glowing edge, ghost fire along the hem, lost souls circling. Beaten: its eyes gutter out, the scythe slips from its grip and falls, the robe crumples into a heap and dissolves into ash while the souls it held burst free */
 B_reaper:{x(g){return fq(fxRX('B_reaper',.74,118,g),fxBP(g));},
  /* the reap: wind up, sweep, follow through, recover (1.1 s), stepped at 12 fps */
  ang(s,t){const k=s.rp>0?1.1-s.rp:9;let a;if(k<.3){const u=k/.3;a=.05+.75*(1-Math.pow(1-u,2));}else if(k<.42){const u=(k-.3)/.12;a=.8-2.25*u*u;}else if(k<.6)a=-1.45+.15*((k-.42)/.18);else if(k<1.1){const u=(k-.6)/.5;a=-1.3+1.35*(1-Math.pow(1-u,2));}else a=.05+(RMO?0:Math.sin(t*1.1)*.05);return Math.round(a*12)/12;},
  lean(s){const k=s.rp>0?1.1-s.rp:9;return k<.3?-2*(k/.3):k<.42?-2+5*((k-.3)/.12):k<.6?3:k<1.1?3*(1-(k-.6)/.5):0;},
  tick(s,g,dt,A){bossT(s,dt);if(s.rp>0)s.rp-=dt;if(s.fl>0)s.fl-=dt;const P=fxBP(g),x=FXS.B_reaper.x(g),rim=fxRim(g),y0=rim-5*P,dead=s.dnt!=null,p2=s.p2t!=null;
   /* smoke dripping off the hem */
   if(!RMO&&!dead&&s.age>.8&&Math.random()<dt*9)A.add({k:'sq',x:x+(Math.random()*24-13)*P,y:y0+(2+Math.random()*4)*P,vx:(Math.random()-.6)*20,vy:14+Math.random()*16,T:1.1+Math.random()*.6,col:Math.random()<.5?'x':'V',s:Math.random()<.3?2:1,fa:.3,ly:1});
   /* lost souls drift up out of the jar into its hem */
   if(!RMO&&!dead&&s.age>1.4){s.sd=(s.sd==null?.5:s.sd)-dt;if(s.sd<=0){s.sd=(p2?.35:.7)+Math.random()*.6;const sx=g.L+(g.R-g.L)*(.1+Math.random()*.8),sy=g.top+(g.bot-g.top)*(.35+Math.random()*.6),tx=x+(Math.random()*10-5)*P,ty=y0+2*P,T1=2.4,ph=Math.random()*6;A.add({k:'fn',x:sx,y:sy,T:T1,fa:.7,ph,d:(c,q,g2)=>{const P2=g2.P,u=q.t/T1,e=u*u*(3-2*u),xx=sx+(tx-sx)*e+Math.sin(q.t*4+ph)*6*g2.K,yy=sy+(ty-sy)*e,a=u<.15?u/.15:1;c.globalAlpha*=.75*a;for(let k=3;k>=1;k--){const v=Math.max(0,e-k*.03);fxR(c,sx+(tx-sx)*v+Math.sin((q.t-k*.08)*4+ph)*6*g2.K,sy+(ty-sy)*v+k*P2*.6,P2,k>1?'g':'l');}fxR(c,xx-P2,yy-P2,P2,'k',3,3);fxR(c,xx,yy,P2,'w');fxR(c,xx,yy-P2,P2,p2?'q':'l');}});}}
   /* beaten: the souls it held burst free */
   if(dead&&!s.rel&&s.dnt>1){s.rel=1;for(let k=0;k<10;k++){const a=-Math.PI/2+(k-4.5)*.28,v=120+Math.random()*90,ph=Math.random()*6;A.add({k:'fn',x:x,y:y0-4*P,vx:Math.cos(a)*v,vy:Math.sin(a)*v,dr:1.2,T:1.8,fa:.5,ph,d:(c,q,g2)=>{const P2=g2.P;fxR(c,q.x-P2,q.y-P2,P2,'k',3,3);fxR(c,q.x,q.y,P2,'w');fxR(c,q.x,q.y+P2,P2,'l');fxR(c,q.x+Math.sin(q.t*9+q.ph)*P2,q.y+2*P2,P2,'g');}});}A.burst(x,y0-4*P,['x','V','s'],18,{v:140,vy:-60,g:100,T:1.2});}},
  back(c,g,s,t){if(s.p2t==null||s.dnt!=null)return;const P=g.P,a=Math.min(1,s.p2t/1.5);c.save();for(let y=g.top,j=0;y<g.bot;y+=P,j++)for(let i=0;i<5;i++){if(FBY[(i&3)*4+(j&3)]/16<(5-i)/6*a*.75){fxR(c,g.L+i*P,y,P,'x');fxR(c,g.R-(i+1)*P,y,P,'x');}}c.restore();},
  front(c,g,s,t){const F=FXS.B_reaper,P=fxBP(g),x=F.x(g),rim=fxRim(g),dead=s.dnt!=null,dn=dead?s.dnt:0,p2=s.p2t!=null;if(dead&&dn>3.3)return;
   const br=dead||RMO?0:Math.round(Math.sin(t*1.6)*1),bob=dead?0:Math.round(Math.sin(t*1.1)*1.4),vs=dead?Math.max(.15,1-Math.max(0,dn-.35)/.7*.85):1,y0=fq(rim-(dead?Math.round(5*(1-Math.min(1,dn/1.05))):5)*P+bob*P,P),hem=RMO?0:fst(t,7),lean=dead?0:F.lean(s),hx0=s.l.hx!=null?s.l.hx:g.W/2,look=dead?0:Math.max(-1,Math.min(1,Math.round((hx0-(x-4*P))/(60*g.K))));
   const ang=dead?Math.min(1.6,F.ang(s,t)+dn*2.4):F.ang(s,t),cs=Math.cos(ang),sn=Math.sin(ang),HX=7,HY=-17+(dead?0:-br),pt=(a,b)=>[HX+Math.round(a*cs-b*sn),HY+Math.round(a*sn+b*cs)];
   const m=new Map(),sq=dead?Math.round:v=>v,set=(i,j,col)=>m.set(Math.round(i)+','+Math.round(j*vs),col),top=-24,lx=j=>Math.round(lean*Math.max(0,-j)/24),fl=j=>j>-14&&!RMO?Math.round(Math.sin(t*2.2+j*.35)*Math.max(0,j+14)*.1):0;
   /* robe: breathing shoulders, a lean that follows the reap, a hem that flows and frays */
   for(let j=top-br;j<=0;j++){const jj=Math.max(j,top),hw=Math.round(7+(jj-top)*.38),ox=lx(j)+fl(j);for(let i=-hw;i<=hw;i++){if(j>-4&&fhs(i+hem*3,j)<(j+4)*.22)continue;const fold=jj>top+5&&((i+40)%5===0);set(i+ox,j,i<-hw+2?'#5a4478':fold?'#1b1029':i>hw-3?'#21172f':'#33244a');}}
   /* tattered tails ripple below the hem, ghost fire in phase 2 */
   for(let k=0;k<5;k++){const bx=-10+k*5,len=3+Math.round(fhs(k,3)*4);for(let q=1;q<=len;q++){if(RMO&&q>2)break;const ox=Math.round(Math.sin(t*3+k*1.7+q*.6)*(q*.45))+fl(0);set(bx+ox,q,q===len&&p2?(fst(t+k*.2,10)%2?'#7ee8c8':'#38c9a0'):'#33244a');if(q<len-1)set(bx+ox+1,q,'#21172f');}}
   /* the hood: leans with the body and tilts to follow your fruit; a void inside */
   const hlx=lean+look*.5,hc=-30-br;for(let j=-39;j<=top;j++)for(let i=-9;i<=8;i++){const dy=j-hc+br*0,dx=i+1,inH=(dx*dx)/56+((j-hc)*(j-hc))/64<=1||(j<hc-6&&i>=-4+(j-hc+9)&&i<=-1)||(j>=hc-6&&j<hc-5&&i>=-6&&i<=2);if(!inH)continue;set(i+Math.round(hlx),j-br*0,i<-5?'#5a4478':'#33244a');}
   for(let j=-34;j<=-23;j++)for(let i=-8;i<=2;i++){const dx=i+3,dy=j+28,e1=(dx*dx)/17+(dy*dy)/24,e2=(dx*dx)/27+(dy*dy)/36;if(e1<=1)set(i+Math.round(hlx),j-br,'#07040c');else if(e2<=1&&(i<-2||j<-31))set(i+Math.round(hlx),j-br,'#6b5590');}
   /* the jaw */
   if(!dead||dn<.3){const jx=Math.round(hlx);for(const[i,col]of[[-5,'s'],[-4,'c'],[-3,'s'],[-2,'c'],[-1,'s']])set(i+jx,-25-br,FXP[col]);set(-4+jx,-24-br,'#07040c');set(-2+jx,-24-br,'#07040c');}
   /* the reaching hand: the sleeve out towards the jar, long bony fingers that curl, reaching further as it reaps */
   if(!dead||dn<.35){const k0=s.rp>0?1.1-s.rp:9,rc=k0<.6?Math.round(3*Math.sin(Math.min(1,k0/.42)*Math.PI*.5)):k0<1.1?Math.round(3*(1-(k0-.6)/.5)):0,cl=RMO?0:fst(t,1.6)%2,sy=-br;for(let k=0;k<8;k++){const ax=-5-k-rc+lx(-21),ay=-21+Math.round(k*.55)+sy,w0=k>5?-2:-1,w1=k>5?3:2;for(let w=w0;w<=w1;w++)set(ax,ay+w,w===w0+1?'#5a4478':'#33244a');}
    const fx0=-13-rc+lx(-21),fy0=-18+sy,bn=[[0,0],[0,1],[0,2],[-1,0],[-1,1],[-1,2]];for(let f=0;f<3;f++){const fy=-1+f*2;for(let q=0;q<4;q++)bn.push([-2-q,fy+(cl&&q>1&&!(s.rp>0)?q-1:0)]);}bn.push([-1,4],[-2,5]);for(const[a,b]of bn)set(fx0+a,fy0+b,a<-4?'#ffffff':'#d8dde6');}
   /* the far sleeve and the hand gripping the snath */
   const gx=lx(-23);if(!dead||dn<.35)for(let k=0;k<6;k++){const ax=4+Math.round(k*.5)+gx,ay=-23+k-br;for(let w=0;w<=1;w++)set(ax+w,ay,w===0?'#5a4478':'#33244a');}
   /* the scythe, swung about the grip (it slips and falls when beaten) */
   const sfx=dead?Math.round(dn*dn*30):0,sfy=dead?Math.round(dn*dn*60):0,SC=(i,j,col)=>m.set(Math.round(i+gx+sfx)+','+Math.round(j+sfy),col);
   for(let k=-20;k<=26;k++){const[i,j]=pt(0,-k);SC(i,j,k%5===2?'#6b4a2a':'#8a5e38');}
   for(let k=0;k<=18;k++){const yb=-26+Math.round(k*k*.028),th=k<12?3:k<16?2:1;for(let q=0;q<th;q++){const[i,j]=pt(-1-k,yb+q);SC(i,j,q===th-1?(p2?(fst(t+k*.05,8)%2?'#ff3b1f':'#ffb000'):'#ffffff'):q===0?'#6b7385':'#c3c9d4');}}{const[i,j]=pt(0,-27);SC(i,j,'#6b7385');}
   if(!dead||dn<.35){for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if(Math.abs(i)<2||Math.abs(j)<2)set(HX+i+gx,HY+j,(i+j)<0?'#ffffff':'#d8dde6');}
   /* the blit: Bayer fade in on arrival, out as it dissolves */
   const fu=dead?Math.max(0,1-Math.max(0,dn-1.1)/1.9):Math.min(1,s.age/1.4);c.save();c.globalAlpha=s.p;fxBlobI(c,x,y0,P,fxFade(m,fu),s.cv=s.cv||{});
   /* the swing's smear of steel */
   const k1=s.rp>0?1.1-s.rp:9;if(!dead&&k1>=.3&&k1<.5){const a0=.8,a1=ang;for(let n=0;n<10;n++){const a=a1+(a0-a1)*n/10,c2=Math.cos(a),s2=Math.sin(a);c.globalAlpha=s.p*(.55-n*.05);for(let r=18;r<=24;r+=2){const i=HX+gx+Math.round(-r*.55*c2+r*s2),j=HY+Math.round(-r*.55*s2-r*c2);fxR(c,x+i*P,y0+j*P,P,n<3?'w':'s');}}c.globalAlpha=s.p;}
   /* eyes burning in the void, flaring on each reap */
   if(!dead||dn<.6){const flr=s.fl>0,ey=p2?['#ff3b1f','#a3202c','#ff9a8a']:['#7ee8c8','#2c8a6a','#e0fff4'],ea=Math.min(1,Math.max(0,(s.age-1)/.4))*(dead?(fst(t,14)%2?.3:.9)*(1-dn/.6):1),ex0=Math.round(hlx)+look,ey0=-29-br;if(ea>0){c.globalAlpha=s.p*ea*(flr?.4:.22);for(const ex of[-5,-2])for(let a=0;a<6.28;a+=.6)fxR(c,x+(ex+ex0+.5+Math.cos(a)*(flr?3:2))*P,y0+(ey0+Math.sin(a)*(flr?2.4:1.6))*P,P,ey[0]);c.globalAlpha=s.p*ea;for(const ex of[-5,-2]){fxR(c,x+(ex+ex0)*P,y0+ey0*P,P,ey[2]);fxR(c,x+(ex+ex0+1)*P,y0+ey0*P,P,ey[0]);fxR(c,x+(ex+ex0)*P,y0+(ey0+1)*P,P,ey[1]);if(flr){fxR(c,x+(ex+ex0)*P,y0+(ey0-1)*P,P,ey[0]);fxR(c,x+(ex+ex0+1)*P,y0+(ey0+1)*P,P,ey[0]);}}}}
   /* phase 2: lost souls circle it */
   if(p2&&!dead){for(let k=0;k<3;k++){const a=t*1.3+k*2.09,sx=x+Math.round(Math.cos(a)*18)*P,sy=y0+Math.round(-18+Math.sin(a)*9)*P;c.globalAlpha=s.p*.75;fxR(c,sx-P,sy-P,P,'k',3,3);fxR(c,sx,sy,P,'l');fxR(c,sx,sy-P,P,'w');fxR(c,sx-Math.round(Math.sin(a))*P*2,sy+P,P,'g');}}
   c.restore();},
  ev(s,n,o,A,g){if(n!=='reap'||!s.l.p||s.dnt!=null)return;s.rp=1.1;s.fl=.7;const x0=o.x,y0=o.y,T1=1.8,D=.42;A.add({k:'fn',x:x0,y:y0,T:T1+D,dl:D,fa:.75,d:(c,q,g)=>{const P=fxBP(g),tt=q.t-D,u=tt/T1,rise=Math.min(1,tt/.35),yy=u<.23?y0-rise*30:y0-30+(g.H+40-(y0-30))*Math.pow((u-.23)/.77,1.6),xx=fq(x0+Math.sin(tt*7)*8,P),y1=fq(yy,P),wv=fst(tt,8)%2,G=fxPt(c,xx,y1,P);
   c.globalAlpha*=.9;G(-2,-4,'k',5,1);G(-3,-3,'k',7,5);G(-2,-3,'w',5,4);G(-2,-3,'i',1,4);G(-1,-2,'k');G(1,-2,'k');G(0,0,'k');G(-3,2,'k',1,1);G(-2,2,wv?'k':'w');G(-1,2,'w');G(0,2,wv?'w':'k');G(1,2,'w');G(2,2,wv?'k':'w');G(3,2,'k');G(-2,3,wv?'.':'k');G(0,3,'k');G(2,3,wv?'k':'.');
   for(let k=1;k<4;k++)fxR(c,fq(x0+Math.sin((tt-k*.06)*7)*8,P),fq(yy-(u<.23?-k:k)*P*1.4-4*P,P),P,k<2?'l':'g');}});
   A.add({k:'fn',x:x0,y:y0-20,vy:-30,T:1+D,dl:D,fa:.5,d:(c,q,g)=>T(c,'+1',q.x+16,q.y,18,'#38862a','center',FD)});A.add({k:'fn',x:x0,y:y0,T:.5,dl:D-.02,d:(c,q,g)=>{const P=g.P,r=Math.round(2+q.t*24);c.globalAlpha*=Math.max(0,1-q.t/.5);for(let a=0;a<6.28;a+=.25)fxR(c,q.x+Math.cos(a)*r*P*.5,q.y+Math.sin(a)*r*P*.25,P,'w');}});}},
 /* The Pruner (v1.121, the user's pick of four: the shears demon, as big as The Syrup): a giant pair of rusty bypass shears come alive hovers over the right of the jar, its pivot bolt a leering face with one slit eye that follows your fruit, its serrated blades snipping at the air, red rubber grips on its handles. Every merge it zeroes, it winds up, lunges into the jar and snips the merge shut, the 0 falling in two halves with clippings that pile on the jar floor. Its garden shed stands behind the jar. Phase 2: its blade edges glow red-hot, it snips faster and sparks fly. Beaten: the bolt pops out and the two halves fall apart */
 B_prune:{
  LB:26,LH:22,gq(g){return Math.round(fxBP(g)*1.3);}, /* a grid 1.3 times the boss grid: as big as The Syrup */
  home(g,t){const P=FXS.B_prune.gq(g),rim=fxRim(g);return[g.L+(g.R-g.L)*.76,rim-17*P+(RMO?0:Math.sin(t*1.6)*1.5*P)];},
  /* the pose: where the bolt is, which way the blades point, how far they are open */
  pose(s,g,t){const F=FXS.B_prune,P=FXS.B_prune.gq(g),[hx,hy]=F.home(g,t),tx=g.L+(g.R-g.L)*.18,ty=g.top+(g.bot-g.top)*.12,th0=Math.atan2(ty-hy,tx-hx)+(RMO?0:Math.sin(t*.9)*.07),p2=s.p2t!=null,a0=RMO?.3:(fst(t,p2?4:2.6)%2?.55:.12);
   let x=hx,y=hy,th=th0,a=a0;const ar=Math.min(1,(s.age||0)/1.1),e=1-Math.pow(1-ar,3);if(ar<1){const sx=g.sw?g.sw(g.W,0)[0]+40*P:g.W+40*P;x=sx+(hx-sx)*e;y=-60*P+(hy+60*P)*e;th=th0+(1-e)*2.5;}
   const L=s.lg;if(L){const k=L.t,dx=L.x-hx,dy=L.y-hy,ang=Math.atan2(dy,dx),d=Math.hypot(dx,dy),reach=Math.max(0,d-F.LB*.72*P),bx=hx-Math.cos(ang)*5*P,by=hy-Math.sin(ang)*5*P,lx=hx+Math.cos(ang)*reach,ly=hy+Math.sin(ang)*reach;
    if(k<.18){const u=k/.18;x=hx+(bx-hx)*u;y=hy+(by-hy)*u;th=th0+(ang-th0)*u;a=a0+(1.05-a0)*u;}
    else if(k<.32){const u=(k-.18)/.14,v=u*u;x=bx+(lx-bx)*v;y=by+(ly-by)*v;th=ang;a=1.05;}
    else if(k<.5){x=lx;y=ly;th=ang;a=k<.38?1.05*(1-(k-.32)/.06):0;if(!RMO&&k<.44)x+=(fst(k,30)%2?1:-1)*P*.6;}
    else{const u=Math.min(1,(k-.5)/.5),v=1-Math.pow(1-u,2);x=lx+(hx-lx)*v;y=ly+(hy-ly)*v;th=ang+(th0-ang)*v;a=a0*v;}}
   return{x,y,th,a,p2};},
  /* the two halves, each a blade and a handle through the bolt, rasterised cell by cell at any angle */
  half(m,sd,cx,cy,phi,p2,pid,t){const F=FXS.B_prune,LB=F.LB,LH=F.LH,cs=Math.cos(phi),sn=Math.sin(phi),R=LB+3;
   for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const u=i*cs+j*sn,v=(-i*sn+j*cs)*sd;let col=null;
    if(u>=0&&u<=LB){const w=u<9?5:5*(1-Math.pow((u-9)/(LB-9),1.5))+.4;if(v>=-.5&&v<=w){if(v<.7&&u>5&&u<LB-2&&Math.floor(u)%3===0)continue;col=v<1.2?(p2?(fst(t+u*.03,8)%2?'#ff6b3d':'#ffb000'):'#eef1f6'):v>w-1.1?'#5a6070':fhs(Math.round(u)+pid*31,Math.round(v))>.78?(fhs(Math.round(u),pid+7)>.5?'#b5562a':'#8a3a1c'):(u<9?'#a4abba':'#c3c9d4');if(u>LB-3.2&&v<2.2)col=p2?'#ff3b1f':'#ffffff';}}
    else if(u<0&&u>=-LH){const c0=.6+.012*(u+3)*(u+3),w2=u<-LH+3?4:3;if(v>=c0&&v<=c0+w2){col=u<-8?(v>c0+w2-1?'#7a1424':v<c0+1?'#ff5c6c':'#c41e3a'):(v<c0+1?'#c3c9d4':'#7c8494');if(u<-8&&Math.floor(-u)%4===0)col='#7a1424';if(u<-LH+1.2)col='#5a6070';}}
    if(col)m.set(Math.round(cx+i)+','+Math.round(cy+j),col);}},
  /* the bolt: a leering face, one slit eye that follows your fruit, a grin of rivets */
  face(m,cx,cy,lx,ly,p2,wide,dead){const r=6.8,ec=p2?'#ff3b1f':'#ffd43b',K='#1b1029';for(let j=-7;j<=7;j++)for(let i=-7;i<=7;i++){const d=Math.hypot(i,j);if(d>r)continue;let col=d>r-1.2?'#5a6070':(i+j<-3?'#d8dde6':i+j>4?'#7c8494':'#a4abba');const ai=Math.abs(i),sd=i<0?-1:1;
    /* brows slant down to the middle */
    if(ai>=1&&ai<=5&&j===Math.round(-3-(ai-1)*.5))col=K;
    /* eyes: glowing, a slit pupil that follows your fruit (wide and round while it lunges, crosses when beaten) */
    const ex=sd*2.7,ey=-.6,ed=Math.hypot((i-ex)/(wide?1.5:1.6),(j-ey)/(wide?1.5:1.1));if(ai>=1&&ed<1.25){if(dead)col=(Math.abs(Math.abs(i-ex)-Math.abs(j-ey))<.6)?'#e63946':'#7c8494';else{col=ec;const px=ex+Math.round(lx*.8);if(Math.abs(i-px)<.6&&(!wide||Math.abs(j-ey)<1))col=K;if(ed>.9&&j<ey)col=K;}}
    /* a jagged leering grin */
    const tp=ai>3?2:1,bt=4-(ai>2?1:0)-(ai>4?1:0);if(ai<=5&&j>=tp&&j<=bt){col=K;if(j===tp&&(i+20)%2===0)col='#eef1f6';if(j===bt&&(i+21)%2===0&&bt>tp)col='#eef1f6';if(p2&&j>tp&&j<bt)col='#ff6b3d';}
    m.set(Math.round(cx+i)+','+Math.round(cy+j),col);}},
  tick(s,g,dt,A){bossT(s,dt);const F=FXS.B_prune,P=FXS.B_prune.gq(g),dead=s.dnt!=null;if(s.lg){s.lg.t+=dt;if(!s.lg.sn&&s.lg.t>=.32){s.lg.sn=1;const o=s.lg;A.burst(o.x,o.y,s.p2t!=null?['q','y','w']:['w','s','y'],10,{v:180,T:.35});A.jsA=1.2*g.K;A.jsT=.15;}if(s.lg.t>1){s.lg=null;if(s.q&&s.q.length)s.lg=Object.assign(s.q.shift(),{t:0});}}
   if(s.p2t!=null&&!dead&&!RMO&&Math.random()<dt*2){const p=F.pose(s,g,s.age);A.burst(p.x+Math.cos(p.th)*F.LB*.6*P,p.y+Math.sin(p.th)*F.LB*.6*P,['q','y'],3,{v:120,T:.3});}
   if(!dead&&!RMO){s.rf=(s.rf==null?1:s.rf)-dt;if(s.rf<=0){s.rf=.6+Math.random()*1.2;const p=F.pose(s,g,s.age),u=4+Math.random()*18;A.add({k:'sq',x:p.x+Math.cos(p.th)*u*P,y:p.y+Math.sin(p.th)*u*P,vx:(Math.random()-.5)*20,vy:10,g:200,T:1.4,col:Math.random()<.5?'#b5562a':'#8a3a1c',s:1});}}
   if(dead&&!s.pop&&s.dnt>.35){s.pop=1;const p=F.pose(s,g,s.age);s.dp=p;A.burst(p.x,p.y,['w','s','y','#b5562a'],18,{v:220,T:.6});A.jsA=2.4*g.K;A.jsT=.3;}},
  ev(s,n,o,A,g){if(n!=='prune'||!s.l.p||s.dnt!=null)return;const L={x:o.x,y:o.y,r:o.r||20};if(!s.lg)s.lg=Object.assign(L,{t:0});else{s.q=s.q||[];if(s.q.length<3)s.q.push(L);}const P=FXS.B_prune.gq(g),dl=s.lg===L?.34:.6;
   for(const sd of[-1,1])A.add({k:'fn',x:o.x+sd*4,y:o.y-(o.r||20)*.3,vx:sd*50,vy:-80,g:500,T:1+dl,dl,fa:.5,d:(c,q,g2,t,x)=>{c.save();c.beginPath();if(sd<0)c.rect(x-20,q.y-20,20,40);else c.rect(x,q.y-20,20,40);c.clip();T(c,'0',x,q.y,30,'#e63946','center',FD);c.restore();}});
   for(let k=0;k<5;k++)A.add({k:'sq',x:o.x,y:o.y,vx:(Math.random()-.5)*140,vy:-60-Math.random()*60,g:240,T:.9+dl,col:k%2?'g':'G',s:2,sw:5,sf:6,dl,end:k<2?()=>{s.cut=Math.min(40,(s.cut||0)+1);}:null});},
  /* the shears, over the jar: they lunge in to snip */
  front(c,g,s,t){if(!(s.p>0))return;const F=FXS.B_prune,P=FXS.B_prune.gq(g),dead=s.dnt!=null,dn=dead?s.dnt:0;let p=F.pose(s,g,t);if(dead&&s.dp)p=s.dp;const m=new Map(),hx=s.l.hx!=null?s.l.hx:g.W/2;
   if(!dead||dn<.35){const sh=dead&&!RMO?(fst(t,24)%2?.6:-.6):0,lk=s.lg?[Math.cos(p.th),Math.sin(p.th)]:[Math.max(-1,Math.min(1,(hx-p.x)/(80*g.K))),.4];F.half(m,1,sh,0,p.th+p.a/2,p.p2,1,t);F.half(m,-1,sh,0,p.th-p.a/2,p.p2,2,t);F.face(m,sh,0,lk[0],lk[1],p.p2,!!s.lg,dead&&dn>.15);}
   else{const u=dn-.35,g2=u*u*90;F.half(m,1,-2-u*14,g2,p.th+p.a/2+u*2.2,p.p2,1,t);F.half(m,-1,2+u*12,g2*1.1,p.th-p.a/2-u*2.6,p.p2,2,t);const fx2=u*20,fy2=-u*30+u*u*80;if(u<1.6)F.face(m,fx2,fy2,0,0,0,0,1);}
   c.save();c.globalAlpha=s.p*(dead?Math.max(0,1-Math.max(0,dn-1.8)/.6):1);fxBlobI(c,fq(p.x,P),fq(p.y,P),P,fxFade(m,Math.min(1,(s.age||0)/.5)),s.cvf=s.cvf||{});c.restore();},
  /* the garden shed, behind the jar on the left */
  bg(c,g,s,t){const u=fxArU(s);if(u<=0)return;const P=fxBP(g),rim=fxRim(g),key=P;if(s.shk!==key){s.shk=key;const m=new Map(),set=(i,j,col)=>m.set(i+','+j,col);
    for(let j=-30;j<=0;j++)for(let i=-18;i<=18;i++){const roof=j<-22,rw=18+Math.round((j+30)*.0),inR=roof&&Math.abs(i)<=Math.round((j+31)*2.4)&&Math.abs(i)<=20;if(roof){if(Math.abs(i)<=Math.min(20,Math.round((j+31)*2.6)))set(i,j,(j+i)%3===0?'#3a2a3a':(j%2?'#5a3e4e':'#4a3242'));continue;}
     if(j===-22){if(Math.abs(i)<=20)set(i,j,'#2e2030');continue;}let col=(i+40)%4===0?'#5a3a22':fhs(i,j)>.85?'#7a5232':'#8a5e38';if(i>=-13&&i<=-5&&j>=-17&&j<=0)col=j===-17||i===-13||i===-5?'#5a3a22':(i<-9?'#1b1029':'#2a1a32');if(i>=4&&i<=12&&j>=-18&&j<=-11)col=(i===8||j===-15)?'#5a3a22':(i===4||i===12||j===-18||j===-11)?'#5a3a22':(fhs(i,j)>.7?'#ffd166':'#e0a040');set(i,j,col);}
    for(let k=0;k<12;k++){set(-7+(k>6?0:0),-14+k,'#c3c9d4');}for(let i=-9;i<=-6;i++)set(i,-15,'#c3c9d4');for(let k=0;k<5;k++)set(15,-12+k,'#6b4a2a');for(let i=13;i<=17;i++)set(i,-13,'#a4abba');
    s.shc=FXS.B_vise.bake(m);}
   const b=s.shc,x0=fq(g.L+(g.R-g.L)*.14,P),sm=c.imageSmoothingEnabled;c.save();c.globalAlpha=Math.ceil(u*3)/3;c.imageSmoothingEnabled=false;c.drawImage(b.cv,x0+b.ox*P,fq(rim,P)+b.oy*P,b.cv.width*P,b.cv.height*P);c.imageSmoothingEnabled=sm;
   c.globalAlpha=Math.ceil(u*3)/3*(.55+.25*Math.sin(t*2.2));c.fillStyle='#ffd166';for(let a=0;a<6.28;a+=.5)c.fillRect(fq(x0+8*P+Math.cos(a)*7*P,P),fq(rim-14.5*P+Math.sin(a)*5*P,P),P,P);c.restore();},
  /* the jar: clippings pile up on its floor, one for each zeroed merge */
  back(c,g,s,t){const u=fxArU(s);if(u<=0)return;const n=s.cut||0,P=g.P;c.save();c.globalAlpha=Math.ceil(u*3)/3;for(let k=0;k<n;k++){const x=g.L+(g.R-g.L)*(.06+.88*fhs(k,3)),y=g.bot-P*(1+Math.floor(fhs(k,5)*2.5)),lf=fhs(k,7)>.4;if(lf){fxR(c,x,y,P,'#2f6b28');fxR(c,x+P,y,P,fhs(k,9)>.5?'#7bc950':'#38862a');fxR(c,x+P,y-P,P,'#7bc950');}else for(let q=0;q<4;q++)fxR(c,x+q*P,y-(q>1?P:0),P,q===3?'#7bc950':'#7a5232');}c.restore();}},
 /* The Orchard Queen (v1.115, the user's pick of four: The Living Orchard, no rule change): she is the orchard itself, framing the whole screen while her two rules play their own scenes in the middle. Two great bark arms rise up the side strips from below the jar and their twig hands grip the rim's corners; her canopy arches across the top, heavy with leaves, blossom and fruit, and hangs down both sides in leafy tresses; her face is carved in the bark at the top centre under a circlet of blossom with a golden apple, its glowing eyes following your fruit. Every time one of her rules strikes, her eyes flare, her mouth opens, her fingers flex on the rim and blossom shakes loose. Phase 2: the bark cracks and glows like embers, her eyes burn red and the leaves turn to autumn and fall. Beaten: her eyes go out, every leaf falls, her hands let go, the arms sink away and her golden apple drops into the jar. Her sky is taller (BSKYB.queen) so her face clears her two bosses, and she draws in bg0, before their bodies, so they stand in front of her */
 B_queen:{EVS:['tax','storm','freeze','wilt','cuckoo','twins','charge','mrock','glut','mould','viseo','reap','slick','prune','audit','pick','mswap','tar','drop'],
 /* the frame, in world units for her settled zoom (so it never moves while the zoom eases) */
 lay(g){const Q=fxBP(g),W=g.W,H=g.H,l0=g.l0!=null?g.l0:g.top,z=Math.min(g.z0||(typeof ZBS!=='undefined'?ZBS:1),H/(BSKYB.queen*W+H-l0)),sl=W/2-(W/2)/z,sr=W/2+(W/2)/z,st=H-H/z,hb=H+(60-H)/z,x0=fq(g.L+(g.R-g.L)*.5,Q),rim=fq(fxRim(g),Q);return{Q,z,sl,sr,st,hb,x0,rim,fy:fq(hb+21*Q,Q)};},
 CP:{g:{D:'#1f5a24',M:'#3d8a2a',L:'#7cc84a',H:'#b8ec74',p:'#ff9ec4',w:'#fff4f8',P:'#e8508a',y:'#ffd43b'},r:{D:'#6a1c0c',M:'#b8401a',L:'#ec7a26',H:'#ffb04a',p:'#e8a050',w:'#ffe0a0',P:'#c06020',y:'#ffd43b'}},
 /* the canopy, the tresses and the bark arms, painted once per size into four canvases (two sway frames, green and autumn) */
 build(g,s){const F=FXS.B_queen,Y=F.lay(g),{Q,sl,sr,st,hb,rim}=Y,ox=fq(sl-8*Q,Q),oy=fq(st-4*Q,Q),w=Math.ceil((sr-sl+16*Q)/Q),bot=g.bot+30*Q,h=Math.ceil((bot-oy)/Q),key=[w,h,ox,oy,g.L,g.R].join(',');if(s.ck===key)return;s.ck=key;s.cv={};s.ox=ox;s.oy=oy;s.cw=w;s.chh=h;
  const cx=xw=>Math.round((xw-ox)/Q),cy=yw=>Math.round((yw-oy)/Q),L=cx(g.L),R=cx(g.R),RM=cy(rim),HB=cy(hb),X0=cx(Y.x0),BT=cy(g.bot),cr=[];
  /* the arms' columns: centre and half width per row, an elbow bending out halfway up */
  const arm=(sd,j)=>{const v=Math.min(1,Math.max(0,(j-RM)/Math.max(1,(BT+8-RM)))),c0=sd<0?L:R;return[c0+sd*Math.round(3+4*v+4*Math.sin(v*Math.PI)),Math.round(3+3.5*v)];};
  for(let k=0;k<5;k++){const sd=k%2?1:-1,j0=RM+6+Math.floor(fhs(k,3)*Math.max(4,h-RM-14));let i=arm(sd,j0)[0]+Math.round((fhs(k,5)-.5)*3);const n=6+Math.floor(fhs(k,7)*8);for(let q=0;q<n;q++){cr.push([i,j0+q]);if(fhs(k,q)>.6)i+=fhs(k*3,q)>.5?1:-1;}}s.cr=cr;
  for(const sty of['g','r'])for(const f of[0,1]){const cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d'),pal=F.CP[sty],M=new Map(),put=(i,j,c)=>{if(i<0||j<0||i>=w||j>=h)return;M.set(i+','+j,c);};
    /* the arms: grain, knots, moss, twigs of blossom */
    for(const sd of[-1,1])for(let j=RM-1;j<h;j++){const[c0,hw]=arm(sd,j);for(let i=c0-hw;i<=c0+hw;i++){const di=(i-c0)*sd,gr=((i+Math.round(j*.45*sd))%4+4)%4===0;let c=di>=hw-.5?'#3a2416':di<=-hw+1?'#9a6a42':gr?'#4a3020':di<-hw+2.5?'#86603c':'#6e4a2e';if(fhs(Math.floor(i/2),Math.floor(j/3))>.86&&di>-1)c='#5a8a2a';const kn=(j+sd*7)%17;if(kn>=0&&kn<3&&Math.abs(di-1)<=1)c=kn===1&&di===1?'#1a0e08':'#3a2416';put(i,j,c);}
     for(let k=0;k<3;k++){const j=RM+8+k*Math.floor((h-RM-10)/3),[c0,hw]=arm(sd,j),bx=c0+sd*(hw+1);for(let q=0;q<3;q++)put(bx+sd*q,j-q,'#4a3020');put(bx+sd*3,j-3,pal.p);put(bx+sd*3,j-4,pal.w);put(bx+sd*2,j-4,pal.M);}}
    /* the canopy: a band of leaf clusters across the top, deeper toward the middle, a scalloped lower edge, tresses hanging down the side strips */
    const sw=f?1:0,aw=sd=>{let m=sd<0?1e9:-1e9;for(let j=RM;j<h;j++){const[c0,hw]=arm(sd,j);m=sd<0?Math.min(m,c0-hw):Math.max(m,c0+hw);}return m;},AL=aw(-1),AR=aw(1);for(let i=0;i<w;i++){const u=(i-X0)/Math.max(1,(R-L)/2),side=i<AL-1||i>AR+1;let yb=HB+Math.round(10+22*Math.pow(Math.max(0,1-Math.abs(u)*1.15),1.6)+2*Math.sin(i*.7+f)+(fhs(Math.floor(i/3),2)>.6?2:0));
     if(side){const tl=fhs(Math.floor(i/2),9);yb=tl<.22?HB+12+Math.floor(fhs(i,4)*4):HB+14+Math.floor((RM-HB-14)*(.35+tl*.6))+((i+sw)%2?1:0);}else if(i<L||i>R)yb=HB+12+Math.round(2*Math.sin(i*.9));
     for(let j=0;j<=yb;j++){const ii=side&&j>HB+8?i+((Math.floor(j/4)+f)%2?sw:0):i,cl=fhs(Math.floor(ii/3)+f*0,Math.floor(j/3)),e=j>=yb-1;let c=e?pal.D:cl>.72?pal.L:cl<.25?pal.D:pal.M;if(cl>.72&&fhs(ii,j)>.6)c=pal.H;const b=fhs(ii*3+1,j*5+2);if(b>.965)c=b>.985?pal.P:pal.p;else if(b>.955)c=pal.w;put(ii,j,c);}
     /* fruit hanging under the edge */if(!side&&fhs(i,11)>.86&&i%2===0){const fr=Math.floor(fhs(i,13)*3),col=sty==='r'?['#a3202c','#c8962a','#c85a14'][fr]:['#e63946','#c9d84a','#fb8500'][fr],hl=['#ffb0b0','#f4ffb0','#ffd08a'][fr];put(i,yb+1,'#4a3020');for(let a=-1;a<=1;a++)for(let b2=2;b2<=4;b2++)put(i+a,yb+b2,(a===-1&&b2===2)?hl:col);put(i+1,yb+1,pal.M);}}
    /* a dark outline round everything */const O=new Map();for(const[k,c]of M){const[i,j]=k.split(',').map(Number);for(const[a,b2]of[[1,0],[-1,0],[0,1],[0,-1]])if(!M.has((i+a)+','+(j+b2)))O.set((i+a)+','+(j+b2),'#1d1020');}
    for(const[k,c]of O){const[i,j]=k.split(',').map(Number);x.fillStyle=c;x.fillRect(i,j,1,1);}for(const[k,c]of M){const[i,j]=k.split(',').map(Number);x.fillStyle=c;x.fillRect(i,j,1,1);}s.cv[sty+f]=cv;}},
 /* her face, carved in the bark at the top centre */
 face(c,g,s,t,Y){const{x0,fy}=Y,Q=Math.round(Y.Q*1.2),l=s.l,dead=s.dnt!=null,dn=dead?s.dnt:0,p2=s.p2t!=null&&!dead,cm=s.cm>0&&!dead,m=new Map(),E=(i,j,r)=>m.set(Math.round(i)+','+(-Math.round(j)),r),au=s.p2t!=null,
   tw=l.hx!=null?l.hx:g.W/2,look=dead?0:Math.max(-1,Math.min(1,Math.round((tw-x0)/Q/14))),pl={B:'#6e4a2e',b:'#9a6a42',c:'#b88a5a',d:'#3a2416',k:'#1a0e08',g:'#5a8a2a',E:p2?'#ff3030':'#ffd86a',e:p2?'#a3202c':'#c88a20',w:'#fffbe0',O:'#ff8a2a',o:'#ffd040',p:au?'#e8a050':'#ff9ec4',P:au?'#c06020':'#e8508a',W:au?'#ffe0a0':'#fff4f8',M:au?'#b8401a':'#3d8a2a',L:au?'#ec7a26':'#7cc84a',D:au?'#6a1c0c':'#1f5a24',y:'#ffd43b',Y:'#e09600',Z:'#fff3a0'},
   rwf=j=>j>=0?11*Math.sqrt(Math.max(0,1-(j/13.2)**2)):11*Math.sqrt(Math.max(0,1-(j/16)**2))*(1-Math.max(0,-j-5)*.045);
  /* leafy hair framing the face, a crown of blossoming twigs */
  for(let j=-15;j<=13;j++){const rw=rwf(j);for(let a=Math.floor(rw)+1;a<=Math.floor(rw)+(j<-9?7+Math.round((j+9)*.6):7);a++)for(const sd of[-1,1]){const cl=fhs(Math.floor((sd*a+40)/2),Math.floor((j+40)/2));{const b2=fhs(sd*a*3+7,j*5);E(sd*a,j,b2>.94?(b2>.97?'P':'p'):cl<.25||a>=Math.floor(rw)+(j<-9?7+Math.round((j+9)*.6):7)?'D':cl>.7?'L':'M');}}}
  for(const[sd,tw2]of[[-1,0],[1,0],[-1,1],[1,1],[0,2]]){const base=[sd*(tw2===1?7:tw2===2?0:3),11+(tw2===2?2:0)],tip=[sd*(tw2===1?13:tw2===2?0:7),tw2===2?23:tw2===1?19:21];for(let k=0;k<=10;k++){const v=k/10;E(base[0]+(tip[0]-base[0])*v,base[1]+(tip[1]-base[1])*v,k%3===0?'d':'B');}
   const mid=[base[0]+(tip[0]-base[0])*.55,base[1]+(tip[1]-base[1])*.55];for(let k=1;k<=3;k++)E(mid[0]+sd*k*(tw2===2?0:1)+(tw2===2?k:0),mid[1]+k,'B');E(tip[0],tip[1]+1,'P');E(tip[0]-1,tip[1],'p');E(tip[0]+1,tip[1],'p');E(tip[0],tip[1]-1,'p');E(tip[0],tip[1],'W');}
  /* the bark face: a long oval, grain running down, lit from the left */
  for(let j=-16;j<=13;j++){const rw=Math.round(rwf(j));for(let i=-rw;i<=rw;i++){const gr=((i+Math.round(Math.sin(j*.3)*1.2))%3+3)%3===0;E(i,j,i>=rw-1?'d':i<=-rw+1?'b':gr&&Math.abs(i)>3?'d':i<-rw*.45&&j>-4&&j<8?'b':'B');}}
  for(const[i,j]of[[-8,-6],[-7,-7],[8,-8],[7,-9],[-6,8],[6,9],[-2,-15],[2,-14]])E(i,j,'g');
  /* brows, almond eye hollows with a glow that follows your fruit, cheekbones, a long nose */
  for(const sd of[-1,1]){for(let a=1;a<=8;a++){const bj=p2?4+Math.round((a-1)*.45):a<=1?5:a<=6?6:6-(a-6);E(sd*a,bj,'b');E(sd*a,bj-1,'d');}
   for(let a=2;a<=7;a++)for(let j=0;j<=3;j++)if(!((a===2||a===7)&&(j===0||j===3)))E(sd*a,j,'k');
   if(dead&&dn>.5){for(let a=2;a<=7;a++){E(sd*a,1,'d');E(sd*a,2,'B');}}
   else{const gc=sd*5+(sd<0?0:-1)+look;for(let a=0;a<=1;a++)for(let b=1;b<=2;b++)E(gc+a,b,dead?'e':'E');E(gc,1,dead?'e':p2?'o':'w');if(cm&&!RMO){E(gc-1,1,'e');E(gc+2,1,'e');E(gc-1,2,'e');E(gc+2,2,'e');E(gc,3,'e');E(gc+1,3,'e');E(gc,0,'e');E(gc+1,0,'e');}}
   for(let a=5;a<=8;a++){E(sd*a,-2,sd<0?'c':'b');E(sd*a,-3,'d');}}
  for(let j=-6;j<=2;j++){E(0,j,'c');E(1,j,'d');}E(-1,-6,'k');E(2,-6,'k');E(0,-7,'d');E(1,-7,'d');
  /* the mouth: a stern crack, open when she commands, splintered in phase 2 */
  if(cm||(dead&&dn<2)){const h=dead?2:3;for(let i=-5;i<=5;i++){const hh=Math.round(h*Math.sqrt(1-(i/5.6)**2));for(let j=-11-hh;j<=-11+hh;j++)E(i,j,cm&&Math.abs(j+11)<hh&&Math.abs(i)<4?'O':'k');}if(p2)for(const i of[-4,-2,0,2,4]){E(i,-11+h-1,'c');E(i,-11-h+1,'c');}}
  else{for(let i=-6;i<=6;i++){const dj=Math.abs(i)>=4?1:0;E(i,-11-dj,'k');E(i,-10-dj,'b');}if(p2)for(const i of[-5,-3,-1,1,3,5])E(i,-12,'c');}
  for(let i=-3;i<=3;i++)E(i,-14,'d');
  /* phase 2: glowing cracks in the bark */
  if(p2||(dead&&dn<.4&&s.p2t!=null)){const pu=RMO?1:fst(t,4)%2;for(const[i,j]of[[-9,2],[-9,1],[-8,0],[-8,-1],[-9,-2],[9,3],[9,2],[8,1],[8,0],[-4,10],[-3,9],[-3,8],[-2,7],[4,-13],[3,-14],[5,-12],[-5,-13]])E(i,j,pu?'o':'O');}
  /* the circlet: blossom and leaves across the brow, a golden apple at the front (gone once she is beaten: it falls into the jar) */
  for(let i=-10;i<=10;i++){const j=9+Math.round(Math.abs(i)*.25);E(i,j,(i+21)%3===0?'P':(i+21)%3===1?'p':'M');E(i,j+1,(i+22)%4===0?'W':'L');}
  if(!s.ap){for(let a=-2;a<=2;a++)for(let b=0;b<=3;b++)if(!((Math.abs(a)===2)&&(b===0||b===3)))E(a,10+b,a<0&&b===2?'Z':a>0||b===0?'Y':'y');E(0,14,'d');E(1,15,'M');E(2,15,'L');}
  const o=new Map();for(const[k,v]of m)o.set(k,pl[v]||v);const fa=dead&&dn>.8?Math.max(0,1-(dn-.8)/1.4):1;c.save();c.globalAlpha=s.p;fxBlobI(c,x0,fy,Q,fxFade(o,Math.min(1,s.age/1.1)*fa),s.cvF=s.cvF||{});c.restore();},
 /* the backdrop: arms, canopy, tresses and face, drawn before her two bosses' bodies */
 bg0(c,g,s,t){if(!(s.p>0))return;const F=FXS.B_queen,Y=F.lay(g);F.build(g,s);const dead=s.dnt!=null,dn=dead?s.dnt:0,u=Math.min(1,s.age/1.2),sty=s.p2t!=null?'r':'g',f=RMO?0:fst(t,1.4)%2,cv=s.cv[sty+f],dy=Math.round(Math.pow(1-u,2)*30+(dead&&dn>1?Math.pow(Math.min(1,(dn-1)/1.6),2)*40:0))*Y.Q,
   a=dead?Math.max(0,1-Math.max(0,dn-.5)/1.6):1;if(!cv)return;c.save();c.globalAlpha=s.p*Math.ceil(a*u*3)/3;c.imageSmoothingEnabled=false;
  /* the arms rise from below (dy), the canopy drops in from above */c.save();c.beginPath();c.rect(-g.W,Y.rim-2*Y.Q,3*g.W,3*g.H);c.clip();c.drawImage(cv,s.ox,s.oy+dy,s.cw*Y.Q,s.chh*Y.Q);
  if(s.p2t!=null&&!dead&&s.cr){const pu=RMO?1:fst(t,3)%2;for(const[i,j]of s.cr)fxR(c,s.ox+i*Y.Q,s.oy+j*Y.Q+dy,Y.Q,(i+j+pu)%2?'#ff8a2a':'#ffd040');}c.restore();
  c.save();c.beginPath();c.rect(-g.W,-g.H,3*g.W,Y.rim-2*Y.Q+g.H);c.clip();c.drawImage(cv,s.ox,s.oy-dy,s.cw*Y.Q,s.chh*Y.Q);c.restore();c.restore();
  if(!dead||dn<2.4){c.save();c.translate(0,-dy);F.face(c,g,s,t,Y);c.restore();}},
 /* the jar becomes an orchard floor: grass, small flowers and fallen apples along the bottom */
 back(c,g,s,t){const u=fxArU(s);if(u<=0)return;const P=g.P,w=Math.ceil((g.R-g.L)/P),h=12,key=w+','+(s.p2t!=null?1:0);if(s.lk!==key){s.lk=key;const cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d'),R=(a,b,ww,hh,col)=>{x.fillStyle=col;x.fillRect(a,b,ww,hh);},au=s.p2t!=null;
   for(let i=0;i<w;i++){const gh=3+Math.floor(fhs(i,4)*3);R(i,h-gh,1,gh,au?'#8a6a2a':'#4f8f2a');if(fhs(i,6)>.7)R(i,h-gh-1,1,1,au?'#c8962a':'#7cc84a');if(fhs(i,8)>.93){R(i,h-gh-2,1,1,'#ff9ec4');R(i,h-gh-1,1,1,'#3d8a2a');}}
   for(let k=0;k<6;k++){const ax=Math.floor(fhs(k,3)*(w-4))+1;R(ax,h-4,3,3,'#e63946');R(ax,h-4,1,1,'#ffb0b0');R(ax+1,h-5,1,1,'#4a3020');}s.fcv=cv;}
  c.save();c.globalAlpha=Math.ceil(u*3)/3*.4;c.imageSmoothingEnabled=false;c.drawImage(s.fcv,g.L,g.bot-h*P,w*P,h*P);c.restore();},
 /* her twig hands gripping the rim's corners, and the golden apple once it has fallen */
 front(c,g,s,t){const F=FXS.B_queen,Y=F.lay(g),{Q,rim}=Y,dead=s.dnt!=null,dn=dead?s.dnt:0,u=Math.min(1,s.age/1.2),cm=s.cm>0&&!dead,pl={B:'#6e4a2e',b:'#9a6a42',d:'#3a2416',g:'#5a8a2a',p:'#ff9ec4',M:'#3d8a2a',W:'#fff4f8'};
  if(s.ap){c.save();c.globalAlpha=s.p;const q=s.ap,P=fxBP(g),x=fq(q.x,P),y=fq(q.y,P);fxR(c,x-3*P,y-3*P,P,'k',6,6);fxR(c,x-2*P,y-2*P,P,'y',4,4);fxR(c,x+P,y-P,P,'Y',1,3);fxR(c,x-2*P,y+P,P,'Y',4,1);fxR(c,x-2*P,y-2*P,P,'w');fxR(c,x,y-4*P,P,'N');fxR(c,x+P,y-5*P,P,'g',2,1);c.restore();}
  if(u<.6)return;const sk=dead&&dn>.3?Math.min(1,(dn-.3)/1):0;
  for(const sd of[-1,1]){const m=new Map(),set=(i,j,r)=>m.set(Math.round(i*sd)+','+(-Math.round(j)),r),ex=sd<0?g.L:g.R,fl=cm?(RMO?1:Math.sin(Math.min(1,(.6-s.cm)/.25)*Math.PI)):0,tap=RMO||dead?0:(fst(t+(sd>0?.7:0),2)%4===0?1:0),let_=sk;
   /* the palm on the outside of the corner, the thumb down the glass */for(let j=-5;j<=3;j++)for(let i=-8;i<=-1;i++){const e=Math.abs(j+1)>3.5&&(i===-8||i===-1);if(e)continue;set(i,j,i<=-7?'b':i>=-2?'d':(i+j*2+40)%5===0?'d':'B');}for(let j=-10;j<=-6;j++){set(-3,j,'B');set(-2,j,'d');}set(-3,-11,'b');
   /* four twig fingers over the rim, curling down into the jar (they lift when she commands, open when she lets go) */
   for(let k=0;k<4;k++){const bj=2.5-k*2,len=6+(k===1||k===2?2:0),up=fl*(2.5+k*.6)+let_*3+(k===3?tap:0);for(let q=0;q<=len;q++){const cu=q<len-2?0:(q-len+3)*(1-Math.min(1,up/2.5)),y=bj-cu*1.2+up*q/len;set(q,y,q===len?'b':(q===3?'b':'B'));set(q,y-1,'d');}set(len+1,bj-4+up,'g');set(len,bj-4+up,'g');}
   if(!dead&&fst(t+sd,1)%5===0)set(1,3,'p');
   const o=new Map();for(const[k,v]of m)o.set(k,pl[v]||v);c.save();c.globalAlpha=s.p*(sk>0?Math.ceil((1-sk)*3)/3:1);fxBlobI(c,ex,rim+Math.round(sk*12)*Q,Q,o,(s.cvH=s.cvH||{})[sd]=(s.cvH[sd]||{}));c.restore();}},
 tick(s,g,dt,A){bossT(s,dt);const F=FXS.B_queen,dead=s.dnt!=null;if(s.a0==null||s.age<s.a0){s.cm=0;s.ap=null;s.ff={};s.lf=0;}s.a0=s.age;if(s.cm>0)s.cm-=dt;const Y=F.lay(g);
  /* leaves drift down from the canopy now and then, autumn leaves fast in phase 2 */
  s.lf-=dt;if(!RMO&&s.age>1&&(!dead||s.dnt<.3)&&s.lf<=0){s.lf=s.p2t!=null?.18:.55;const x=Y.sl+Math.random()*(Y.sr-Y.sl),y=Y.hb+8*Y.Q+Math.random()*6*Y.Q,au=s.p2t!=null,cl=au?['#b8401a','#ec7a26','#6a1c0c']:['#3d8a2a','#7cc84a','#ff9ec4'];A.add({k:'fn',x,y,vx:(Math.random()-.5)*30,vy:30+Math.random()*30,T:3,fa:.7,ly:0,ph:Math.random()*6,col:cl[Math.floor(Math.random()*3)],d:(c,q,g2)=>{const P=g2.P,sx=q.x+Math.sin(q.t*3+q.ph)*10,f=Math.floor(q.t*6+q.ph)%2;fxR(c,sx-P,q.y,P,'k',f?3:2,f?2:3);c.fillStyle=q.col;c.fillRect(fq(sx,P),fq(q.y,P),P*(f?2:1),P*(f?1:2));}});}
  if(s.p2t!=null&&!dead&&!s.ff.p2){s.ff.p2=1;if(!RMO){A.jsA=2.5*g.K;A.jsT=.4;}for(let k=0;k<26;k++)A.add({k:'sq',x:Y.sl+Math.random()*(Y.sr-Y.sl),y:Y.hb+Math.random()*14*Y.Q,vx:(Math.random()-.5)*60,vy:40+Math.random()*80,T:2+Math.random(),col:['#b8401a','#ec7a26','#ffb04a'][k%3],sw:6,sf:3,ph:k,fa:.7});}
  if(dead){if(!s.ff.go){s.ff.go=1;for(let k=0;k<70;k++)A.add({k:'sq',x:Y.sl+Math.random()*(Y.sr-Y.sl),y:Y.hb+Math.random()*16*Y.Q,vx:(Math.random()-.5)*70,vy:30+Math.random()*90,T:2.2+Math.random()*1.4,col:(s.p2t!=null?['#b8401a','#ec7a26','#ffb04a']:['#3d8a2a','#7cc84a','#ff9ec4','#fff4f8'])[k%(s.p2t!=null?3:4)],sw:6,sf:3,ph:k,fa:.75,dl:Math.random()*.6});}
   if(s.dnt>.5&&!s.ap){s.ap={x:Y.x0,y:Y.fy-10*Y.Q,vx:70,vy:-160};A.burst(s.ap.x,s.ap.y,['y','Y','w'],10,{v:150,T:.5});}}
  if(s.ap){const q=s.ap;q.vy+=900*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.y>g.bot-4*g.P){q.y=g.bot-4*g.P;q.vy*=-.4;q.vx*=.7;}if(q.x>g.R-4*g.P){q.x=g.R-4*g.P;q.vx=-Math.abs(q.vx)*.6;}}},
 ev(s,n,o,A,g){if(!s.l.p||s.dnt!=null||!FXS.B_queen.EVS.includes(n)||n==='drop')return;s.cm=.6;if(!RMO){const Y=FXS.B_queen.lay(g);for(let k=0;k<8;k++)A.add({k:'sq',x:Y.x0+(Math.random()-.5)*30*Y.Q,y:Y.hb+10*Y.Q,vx:(Math.random()-.5)*80,vy:20+Math.random()*60,T:1.6,col:['#ff9ec4','#fff4f8','#e8508a'][k%3],sw:6,sf:3,ph:k,fa:.7});}}}});

/* ---------- charm triggers (v1.82, the user's ask: every charm animated). A charm with no scene of its own still shows in the jar when it fires: its icon pops out where it fired
   (the merge, or under its header slot when it fires on its own: a tool use, a jar start, a pet meal), bobs, bursts into cells of its own colours and sends a token to the part of
   the screen it changes: points to the score, Mult to the Mult panel, coins down to the coin counter, charge down to the tool bar, drops to the drops bar, seeds up to the header.
   Pops from one moment fan out in an arc (FXPOP keeps the recent spots) and at most FXCAP icons show at once, so a combo never stacks them. FXT overrides a charm's tokens,
   FXSKIP lists the charms that already show in the jar (pets, the Passerby cat). ---------- */
const FXCHN=new Set(['lucky','fourleaf','scratch','mint','snake','dnoth','allin','alch','phil','gberry','cblast','foot']),FXSKIP=new Set(['pet','bee','mole','hog','lady','passer','frenzy','zoo','nectar','bfly','treat','magpie','hunter','chrys']),FXCAP=7;
const FXT={piggy:['c'],goose:['c'],bank:['c'],scratch:['c'],mint:['c'],gold:['c'],tjar:['c'],tpunch:['c'],pdirt:['c'],truffle:['c'],gdig:['c'],lchange:['c'],hfund:['c','a'],bag:['d'],horn:['x','d'],dom:['d'],aval:['d','a'],spark:['z'],dynamo:['z'],battery:['z'],juggle:['z'],tremor:['z'],jstart:['z'],csq:['z'],kindl:['z'],play:['a','z'],recyc:['z'],wshop:['z'],tsmith:['z'],citblast:['a','z'],gard:['s'],green:['s'],root:['s'],xpol:['s'],hcomb:['a','s'],packet:['s'],svault:['s'],sbank:['s'],cbin:['s'],coupon:['c'],leaf:['g'],phil:['g'],alch:['g'],gberry:['g'],geode:['g'],ccave:['g','p'],crowd:['p'],ash:['p'],fin:['p'],boom:['p'],volcano:['p','a'],show:['a'],drive:['a'],rfire:['a'],droll:['a'],lslide:['a'],bigbang:['a'],shortf:['p'],zbomb:['a'],bbomb:['p'],cblast:['p'],cluster:['p'],psq:['p'],net:['p'],phoenix:['x']};
function fxTok(id){if(FXT[id])return FXT[id];const c=(typeof CH!=='undefined'&&CH[id])||(typeof TL!=='undefined'&&TL[id])||{},d=(c.d||'').toLowerCase(),o=[];if(c.x)o.push('x');if(c.add)o.push('a');if(c.chip)o.push('p');if(/coin/.test(d))o.push('c');if(/charge/.test(d))o.push('z');if(/drop back|more drops|\+\d+ drops/.test(d))o.push('d');if(/seed/.test(d)&&!o.length)o.push('s');if(/gold/.test(d)&&!o.length)o.push('g');return FXT[id]=o.length?o.slice(0,2):['p'];}
const FXIC={};function fxIc(id){if(FXIC[id]!==undefined)return FXIC[id];const k=(typeof ICN!=='undefined'&&ICN[id])||id,gd=typeof PXD!=='undefined'&&PXD[k];if(!gd)return FXIC[id]=null;const cnt={};for(const ch of gd)if(/[a-zA-Z]/.test(ch)&&ch!=='k'&&FXP[ch])cnt[ch]=(cnt[ch]||0)+1;const cols=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]).slice(0,3);return FXIC[id]={im:fxGrid(gd,FXP),cols:cols.length?cols:['w']};}
/* a token's look, in cells around its centre: [di, dj, colour]; every token gets a dark outline */
const FXTG={x:[[-1,-1,'P'],[1,-1,'P'],[0,0,'V'],[-1,1,'P'],[1,1,'P']],a:[[0,-1,'m'],[-1,0,'m'],[0,0,'p'],[1,0,'m'],[0,1,'m']],p:[[0,0,'b'],[1,0,'B'],[0,1,'B'],[1,1,'b'],[0,0,'w']],c:[[-1,-1,'y'],[0,-1,'y'],[1,-1,'Y'],[-1,0,'y'],[0,0,'h'],[1,0,'Y'],[-1,1,'Y'],[0,1,'Y'],[1,1,'Y']],z:[[1,-2,'y'],[0,-1,'y'],[1,-1,'y'],[-1,0,'o'],[0,0,'y'],[0,1,'y'],[-1,2,'o']],d:[[0,-2,'b'],[0,-1,'b'],[-1,0,'b'],[0,0,'w'],[1,0,'B'],[0,1,'B']],s:[[0,-2,'g'],[1,-2,'l'],[-1,-1,'g'],[0,-1,'G'],[0,0,'G'],[0,1,'N']],g:[[0,-1,'y'],[-1,0,'y'],[0,0,'h'],[1,0,'y'],[0,1,'Y']]};
function fxTgD(c,x,y,P,k){const cs=FXTG[k]||FXTG.p,s=new Set(cs.map(([a,b])=>a+','+b));c.fillStyle=FXP.k;for(const[a,b]of cs)for(const[da,db]of[[1,0],[-1,0],[0,1],[0,-1]])if(!s.has((a+da)+','+(b+db)))c.fillRect(fq(x+(a+da)*P,P),fq(y+(b+db)*P,P),P,P);for(const[a,b,col]of cs){c.fillStyle=FXP[col];c.fillRect(fq(x+a*P,P),fq(y+b*P,P),P,P);}}
function fxSE(g){return g.sw?g.sw(g.W,0)[0]:g.W;} /* v1.107: the screen's right edge in the world (Rogue jars are drawn zoomed out), for things that fly in from off screen */
function fxTgT(k,g){const p=fxTgT0(k,g);return p&&g.sw?g.sw(p[0],p[1]):p;} /* v1.101: the targets are screen spots (HUD, coins, tools), mapped into a boss jar's zoomed world */
function fxTgT0(k,g){const W=g.W,H=g.H;return k==='x'||k==='a'?[W-48,22]:k==='p'?[(W-90)/2,36]:k==='c'?[26,H+40]:k==='z'?[W*.62,H+40]:k==='d'?[W*.3,H+24]:k==='s'?[W*.22,-24]:null;}
function fxToks(A,tk,px,py){const g=A.g,P=g.P;for(const k of tk){if(k==='p'||k==='x'||k==='a')continue; /* v1.82.2: points and Mult already pop under the header slots, so only coins, charge, drops, seeds and gold fly */const tg=fxTgT(k,g);if(!tg){A.burst(px,py,['y','h','Y'],8,{v:110,T:.5});continue;}const x0=px,y0=py-22*g.K,T1=.55+Math.random()*.1,bx=(Math.random()-.5)*60;A.add({k:'fn',x:x0,y:y0,T:T1,fa:.92,d:(c,q,g)=>{const u=Math.min(1,q.t/T1),e=u*u*(3-2*u),xx=x0+(tg[0]-x0)*e+Math.sin(u*Math.PI)*bx,yy=y0+(tg[1]-y0)*e-Math.sin(u*Math.PI)*30*g.K;for(let s2=3;s2>0;s2--){const v=Math.max(0,u-s2*.05),ev=v*v*(3-2*v);c.globalAlpha*=.6;c.fillStyle=FXP[k==='c'?'y':k==='z'?'y':k==='x'?'P':k==='a'?'m':k==='d'?'b':k==='s'?'g':'b'];c.fillRect(fq(x0+(tg[0]-x0)*ev+Math.sin(v*Math.PI)*bx,g.P),fq(y0+(tg[1]-y0)*ev-Math.sin(v*Math.PI)*30*g.K,g.P),g.P,g.P);}c.globalAlpha=1;fxTgD(c,xx,yy,g.P,k);}});}}
function fxPop(A,id,x,y){if(FXSKIP.has(id)||RMO&&0)return;const g=A.g;if(!g)return;const ic=fxIc(id),P=g.P,tk=fxTok(id);A.pops=(A.pops||[]).filter(q=>A.t-q.t<.18);let sp=A.pops.find(q=>Math.hypot(q.x-x,q.y-y)<36);if(!sp){sp={x,y,t:A.t,n:0};A.pops.push(sp);}const n=sp.n++,live=A.pp.filter(q=>q.pop&&q.t<q.T).length;
 const cw=64*g.K,cx=Math.max(g.L+cw*.5,Math.min(g.R-cw*.5,x)),md=cx<g.L+cw*2.2?1:cx>g.R-cw*2.2?-1:0,sd=md?md*n:n?(n%2?1:-1)*Math.ceil(n/2):0,c0=md>0?Math.max(g.L+cw*.5,Math.min(cx,g.R-cw*4.5)):md<0?Math.min(g.R-cw*.5,Math.max(cx,g.L+cw*4.5)):cx,px=Math.max(g.L+30*g.K,Math.min(g.R-30*g.K,c0+sd*cw)),py=Math.max(70,y-10*g.K),dl=n*.07,cols=ic?ic.cols:['w'];
 const toks=()=>fxToks(A,tk,px,py);
 {A.add({k:'fn',x:px,y:py,T:.01,dl,d:()=>{},end:()=>{toks();fxFl(A,id,x,y);}});return;} /* v1.83: no cards in the jar (the user's call: icons in the jar look messy and get in the way of quick play) */}
/* charm flourishes (v1.82): beside its card, each charm adds a touch of its own (honey drips, clover leaves, a bullseye's rings, a leaping fish, coins, flames, seedlings...).
   FXSP = small pixel sprites as [di, dj, colour] cells, drawn outlined by fxSpD; FXFL[id] = [kind, ...] read by fxFl. */
/* Feast: Doggy Bag and Well Fed share one laid table on the rim (one rim spot, 'feast'), lifted by fxFeL */
const fxFe=()=>{const S=FXC&&FXC.S;return !!(S&&S.dbag&&S.dbag.l&&S.dbag.l.fe&&S.dbag.p>0);},fxFeL=g=>fxFe()?6*fxBP(g):0;
function fxTable(c,g,s,t){const Q=fxBP(g),tx=fq(fxRX('feast',.5,124,g),Q),y=fq(fxRim(g),Q),m=new Map();c.save();c.globalAlpha=s.p;for(let i=-17;i<=17;i++){m.set(i+',-6',((i+40)>>1)&1?'r':'w');m.set(i+',-5',((i+41)>>1)&1?'r':'w');if(i%2===0)m.set(i+',-4',((i+40)>>1)&1?'R':'s');}for(const lx of[-14,13])for(let j=0;j<=3;j++)m.set(lx+','+(-j),j===0?'N':'n');fxBlob(c,tx,y,Q,m);
 const cx=tx-3*Q,cm=new Map([['0,-7','Y'],['0,-8','Y'],['-1,-7','Y'],['1,-7','Y'],['0,-9','Y'],['-2,-9','Y'],['-1,-9','Y'],['1,-9','Y'],['2,-9','Y'],['-2,-10','w'],['-2,-11','w'],['0,-10','w'],['0,-11','w'],['0,-12','w'],['2,-10','w'],['2,-11','w']]);fxBlob(c,cx,y,Q,cm);for(const[i,top,o2]of[[-2,12,0],[0,13,.3],[2,12,.6]]){const fh=fst(t+o2,9)%3;fxR(c,cx+i*Q,y-(top+(fh>1?1:0))*Q,Q,'o');fxR(c,cx+(i+(fh===1?1:0))*Q,y-(top+1+(fh>1?1:0))*Q,Q,'y');}
 const bn=new Map();for(const lx of[-17,16])for(let j=6;j<=23;j++)bn.set(lx+','+(-j),'N');for(let i=-16;i<=15;i++){const sag=Math.round(Math.sin((i+16)/31*Math.PI)*3);bn.set(i+','+(-23+sag),'k');if((i+16)%3===1){const col=['r','y','b','g','m'][((i+16)/3|0)%5];bn.set(i+','+(-22+sag),col);bn.set((i+1)+','+(-22+sag),col);bn.set(i+','+(-21+sag),col);}}fxBlob(c,tx,y,Q,bn);c.restore();}
/* a little bone (Doggy Bag) */
function fxBone(c,x,y,P){fxBlob(c,fq(x,P),fq(y,P),P,new Map([['-2,-1','w'],['-2,1','w'],['-1,0','w'],['0,0','w'],['1,0','s'],['2,-1','w'],['2,1','s']]));}
/* a curl of steam rising off a hot meal; big = a puff when it scores */
function fxSteam(A,x,y,big){A.add({k:'fn',x,y,T:big?.9:1.2,fa:.4,ph:Math.random()*6,d:(c,q,g)=>{const P=g.P,u=q.t/q.T,yy=y-u*(big?44:30)*g.K;for(let k=0;k<(big?4:3);k++){const j=k*2,xx=x+Math.round(Math.sin(q.ph+u*7+k*1.3)*1.6)*P;fxR(c,xx,yy+j*P,P,k?'u':'s',big?2:1,1);}}});}
/* Hallmark's punch: a steel punch drops onto the fruit, a flash, and a hallmark (a gold shield with a red crown) stays on the fruit a moment */
function fxPunch(A,x,y,r,done){fxAd(A,{k:'fn',x,y,T:.95,fa:.75,d:(c,q,g)=>{const P=g.P,t=q.t,top=y-r-30*g.K,hit=y-r*.15,py=t<.12?top+(hit-top)*(t/.12)**2:t<.3?hit:hit-(t-.3)*240*g.K;if(t>=.12&&!q.hd){q.hd=1;if(done)done();A.add({k:'star',x:x-r*.5,y:y-r*.2,T:.3,col:'y'});A.add({k:'star',x:x+r*.5,y:y-r*.3,T:.3,col:'w'});}
  if(t>=.12){const cs=new Map();for(const[i,j]of[[-2,-3],[-1,-3],[0,-3],[1,-3],[2,-3],[-2,-2],[-1,-2],[0,-2],[1,-2],[2,-2],[-2,-1],[-1,-1],[0,-1],[1,-1],[2,-1],[-1,0],[0,0],[1,0],[0,1]])cs.set(i+','+j,(i===2||j===1||(i===1&&j===0))?'Y':'y');cs.set('-1,-3','r');cs.set('0,-3','r');cs.set('1,-3','r');cs.set('0,-4','r');cs.set('-2,-4','r');cs.set('2,-4','r');cs.set('-1,-2','h');fxBlob(c,fq(x,P),fq(y,P),P,cs);if(t<.2){const R2=Math.round(r/P*.6+(t-.12)*80);for(let a=0;a<6.28;a+=.5)fxR(c,x+Math.round(Math.cos(a)*R2)*P,y+Math.round(Math.sin(a)*R2)*P,P,'w');}}
  if(t<.55){const cs=new Map();for(let j=-9;j<=0;j++)for(let i=-1;i<=1;i++)cs.set(i+','+j,j<-7?'d':i<0?'w':i>0?'d':'s');for(let i=-2;i<=2;i++)cs.set(i+',-10','D');fxBlob(c,fq(x,P),fq(py-6*P,P),P,cs);}}});}
/* a fish facing d (1 right, -1 left), pitch p (-1 nose up .. 1 nose down, in half steps), tail frame f; gold = a goldfish for the shoal */
function fxFish(c,x,y,P,d,p,f,gold){const B=gold?'Y':'B',b=gold?'o':'b',L=gold?'y':'i',src=new Map(),put=(i,j,col)=>src.set(i+','+j,col);
 for(let i=-1;i<=1;i++)put(i,-2,B);for(let i=-2;i<=3;i++)put(i,-1,i===3?b:B);for(let i=-3;i<=4;i++)put(i,0,b);for(let i=-2;i<=3;i++)put(i,1,L);for(let i=-1;i<=1;i++)put(i,2,L);put(0,-3,B);put(-1,0,'w');put(2,-1,'k');put(0,1,b);
 if(f){put(-4,0,B);put(-5,-1,B);put(-5,1,B);put(-6,-2,B);put(-6,2,B);}else{put(-4,0,B);put(-5,0,B);put(-6,-1,B);put(-6,1,B);put(-5,-1,B);put(-5,1,B);}
 /* p = pitch: a leaping fish uses a hand-drawn diagonal sprite (nose up and forward), flipped for the dive */
 const cs=new Map();if(!p){for(const[k,col]of src){const[i,j]=k.split(',').map(Number);cs.set((i*d)+','+j,col);}}else{const D=[[2,-4,B],[3,-4,b],[0,-3,B],[1,-3,B],[2,-3,b],[3,-3,b],[4,-3,b],[-1,-2,B],[0,-2,B],[1,-2,b],[2,-2,'k'],[3,-2,b],[4,-2,L],[-2,-1,B],[-1,-1,B],[0,-1,b],[1,-1,b],[2,-1,b],[3,-1,L],[4,-1,L],[-3,0,B],[-2,0,B],[-1,0,b],[0,0,'w'],[1,0,b],[2,0,L],[3,0,L],[-2,1,b],[-1,1,b],[0,1,b],[1,1,L],[2,1,L],[-2,2,B],[-1,2,b],[0,2,L],[1,2,L],[-3,2,B]].concat(f?[[-3,3,B],[-4,3,B],[-5,3,B],[-6,2,B],[-3,4,B],[-3,5,B],[-2,6,B],[-4,4,B]]:[[-3,3,B],[-4,3,B],[-3,4,B],[-4,4,B],[-5,4,B],[-4,5,B],[-6,4,B],[-4,6,B]]);for(const[i,j,col]of D)cs.set((i*d)+','+(p>0?-j:j),col);}
 fxBlob(c,fq(x,P),fq(y,P),P,cs);}
const FXSP={leaf:[[0,-1,'g'],[-1,0,'g'],[1,0,'g'],[0,1,'G'],[0,0,'l'],[1,1,'G']],drop:[[0,-1,'Y'],[-1,0,'Y'],[0,0,'y'],[1,0,'o'],[0,1,'o']],fish:[[-1,0,'o'],[0,0,'o'],[1,0,'y'],[-1,-1,'o'],[0,-1,'y'],[-1,1,'o'],[0,1,'o'],[2,-1,'o'],[2,1,'o'],[-1,0,'k']],berry:[[0,0,'m'],[1,0,'V'],[0,1,'V'],[1,1,'m'],[0,-1,'G'],[1,-1,'g']],flame:[[0,-2,'y'],[0,-1,'o'],[-1,0,'o'],[0,0,'y'],[1,0,'r'],[0,1,'r'],[-1,1,'r']],crys:[[0,-2,'i'],[0,-1,'b'],[-1,0,'b'],[0,0,'i'],[1,0,'B'],[0,1,'B']],heart:[[-1,-1,'m'],[1,-1,'m'],[-1,0,'m'],[0,0,'p'],[1,0,'m'],[0,1,'m']],paw:[[0,0,'N'],[1,0,'N'],[0,1,'N'],[1,1,'N'],[-1,-1,'N'],[1,-2,'N'],[2,-1,'N']],note:[[1,-3,'V'],[1,-2,'V'],[1,-1,'V'],[0,0,'V'],[1,0,'V'],[2,-3,'V']],tile:[[0,-2,'w'],[1,-2,'w'],[0,-1,'k'],[1,-1,'w'],[0,0,'w'],[1,0,'w'],[0,1,'w'],[1,1,'k']],ice:[[0,-1,'i'],[-1,0,'j'],[0,0,'w'],[1,0,'j'],[0,1,'i']],cheese:[[-1,0,'y'],[0,0,'Y'],[1,0,'y'],[0,-1,'y'],[-1,1,'Y'],[0,1,'y'],[1,1,'y']],candy:[[-1,0,'p'],[0,0,'w'],[1,0,'m'],[-2,-1,'p'],[2,1,'m']],petal:[[0,0,'p'],[1,0,'m'],[0,1,'m']],chip:[[0,0,'d'],[1,0,'s'],[0,1,'D']],crumb:[[0,0,'n'],[1,1,'N']],card:[[0,-1,'w'],[1,-1,'w'],[0,0,'r'],[1,0,'w'],[0,1,'w'],[1,1,'b']],arrow:[[-2,0,'n'],[-1,0,'n'],[0,0,'n'],[1,0,'s'],[2,0,'w'],[1,-1,'s'],[1,1,'s'],[-2,-1,'r'],[-2,1,'r']],ribbon:[[0,-1,'b'],[1,-1,'B'],[0,0,'b'],[-1,1,'B'],[1,1,'B']],vine:[[0,0,'G'],[1,-1,'g'],[0,-2,'G'],[-1,-1,'l']],coin:FXTG.c,bolt:FXTG.z,seed:FXTG.s,plus:FXTG.a,gold:FXTG.g};
function fxSpD(c,x,y,P,cs){const s=new Set(cs.map(([a,b])=>a+','+b));c.fillStyle=FXP.k;for(const[a,b]of cs)for(const[da,db]of[[1,0],[-1,0],[0,1],[0,-1]])if(!s.has((a+da)+','+(b+db)))c.fillRect(fq(x+(a+da)*P,P),fq(y+(b+db)*P,P),P,P);for(const[a,b,col]of cs){c.fillStyle=FXP[col];c.fillRect(fq(x+a*P,P),fq(y+b*P,P),P,P);}}
const fxMir=cs=>cs.map(([a,b,c2])=>[-a,b,c2]);
function fxSpray(A,x,y,k,n,o={}){const cs=FXSP[k]||FXSP.leaf;for(let i=0;i<n;i++){const a=o.a!=null?o.a+(Math.random()-.5)*(o.sp||1.2):Math.random()*Math.PI*2,v=(o.v||130)*(.55+Math.random()*.6),fl=Math.random()<.5,q={k:'fn',x:x+(Math.random()-.5)*(o.w||10),y,vx:Math.cos(a)*v,vy:Math.sin(a)*v+(o.vy||0),g:o.g==null?320:o.g,T:(o.T||.9)+Math.random()*.3,dl:(o.dl||0)+i*(o.st||0),fa:o.fa||.6,fy:o.fy,bo:.35,d:(c,q,g,t,x2)=>fxSpD(c,x2,q.y,g.P,fl?fxMir(cs):cs)};if(o.sw){q.sw=o.sw;q.sf=4;q.ph=i;}A.add(q);}}
function fxWd(A,x,y,s,col,o={}){A.add({k:'fn',x,y,vy:o.vy==null?-26:o.vy,T:o.T||1,fa:.6,dl:o.dl||0,d:(c,q,g)=>{const u=q.t-(o.dl||0),z=u<.06?.6:u<.12?1.25:1,sz=(o.sz||20)*z;for(const[dx,dy]of[[-2,0],[2,0],[0,-2],[0,2]])T(c,s,q.x+dx,q.y+dy,sz,'#2a1a3a','center',FD);T(c,s,q.x,q.y,sz,col,'center',FD);}});}
function fxRing(A,x,y,col,R,o={}){A.add({k:'fn',x,y,T:o.T||.45,dl:o.dl||0,fa:.4,d:(c,q,g)=>{const P=g.P,u=(q.t-(o.dl||0))/(o.T||.45),r=Math.max(1,Math.round(R*(.25+.75*u)/P));for(let a=0;a<Math.PI*2;a+=.9/r){const i=Math.round(Math.cos(a)*r),j=Math.round(Math.sin(a)*r);fxR(c,x+i*P,y+j*P,P,col);}}});}
/* the recipes: [kind, ...]. s = spray a sprite (sprite, count, options), w = a word, r = rings, b = a burst of cells, x = several of these */
const FXFL={honey:['s','drop',5,{a:Math.PI/2,v:40,g:260,T:1}],lucky:['x',['s','leaf',5,{v:140,g:120,sw:6}],['w','×3','#38862a']],fourleaf:['x',['s','leaf',7,{v:160,g:120,sw:6}],['w','×3','#38862a']],foot:['s','leaf',3,{v:100,g:200}],
 bull:['x',['r','r',30],['r','w',22,{dl:.08}],['r','r',14,{dl:.16}],['w','BULLSEYE','#e63946',{sz:16}]],sharp:['x',['r','r',30],['r','w',22,{dl:.08}],['w','×4','#e63946']],crit:['x',['r','k',34],['r','r',24,{dl:.06}],['w','SWEET SPOT ×5','#e63946',{sz:16}]],
 scratch:['x',['s','coin',3,{a:-Math.PI/2,v:180}],['w','WIN!','#e09600',{sz:16}]],mint:['s','coin',4,{a:-Math.PI/2,v:180}],gold:['s','coin',3,{a:-Math.PI/2,v:170}],tjar:['s','coin',2,{a:-Math.PI/2,v:150}],
 pdirt:['s','coin',5,{a:-Math.PI/2,v:190}],tpunch:['s','coin',4,{a:-Math.PI/2,v:180}],truffle:['s','coin',2,{a:-Math.PI/2,v:150}],gdig:['s','coin',3,{a:-Math.PI/2,v:160}],piggy:['s','coin',4,{a:-Math.PI/2,v:170}],goose:['s','coin',5,{a:-Math.PI/2,v:180}],wallet:['s','coin',2,{a:-Math.PI/2,v:140}],cint:['s','coin',2,{a:-Math.PI/2,v:140}],hfund:['s','coin',3,{a:-Math.PI/2,v:160}],gstd:['s','coin',2,{a:-Math.PI/2,v:140}],
 cider:['b',['r','y','o','R'],14],mill:['b',['r','y','o','R'],18],zest:['b',['y','o','h'],12],marm:['b',['y','o','h'],16],csq:['x',['b',['y','o'],10],['s','bolt',2,{a:-Math.PI/2,v:150}]],citblast:['x',['b',['y','o'],14],['s','bolt',2,{a:-Math.PI/2,v:150}]],
 picker:['s','berry',3,{a:-Math.PI/2,v:170}],bbowl:['s','berry',3,{a:-Math.PI/2,v:170}],jam:['s','berry',4,{a:-Math.PI/2,v:180}],pit:['s','chip',4,{v:150}],
 fin:['w','FINISH!','#fb8500'],gfin:['w','GRAND FINALE!','#fb8500',{sz:16}],dom:['s','tile',4,{a:-Math.PI/2,v:160,g:420}],aval:['s','tile',5,{a:-Math.PI/2,v:170,g:420}],
 ash:['b',['s','d','D'],12,{vy:-60,g:-40}],demo:['b',['s','d','o'],12,{vy:-40}],crowd:['b',['r','y','b','g','m'],18,{vy:-80}],show:['b',['y','h','w'],12],drive:['s','bolt',2,{a:-Math.PI/2,v:150}],
 fever:['s','flame',4,{a:-Math.PI/2,v:110,g:-60}],cmir:['b',['P','w','b','V'],10,{vy:-70}],ipact:['b',['s','d','y'],9,{vy:-60}],lout:['b',['V','P','k'],9,{vy:-50,g:-30}],tarot:['b',['V','y','P'],8,{vy:-70}],pcook:['b',['w','s','c'],12,{vy:-90,g:-40}],hstone:['b',['R','r','d'],9,{vy:-60}], /* v1.155 Cursed */mania:['s','flame',5,{a:-Math.PI/2,v:120,g:-60}],kindl:['s','flame',2,{a:-Math.PI/2,v:90,g:-50}],play:['x',['s','flame',2,{a:-Math.PI/2,v:90,g:-50}],['s','heart',2,{a:-Math.PI/2,v:100,g:-30}]],
 gard:['s','seed',3,{a:-Math.PI/2,v:110}],green:['s','seed',4,{a:-Math.PI/2,v:120}],root:['s','seed',3,{a:-Math.PI/2,v:110}],xpol:['s','seed',2,{a:-Math.PI/2,v:100}],hcomb:['s','seed',2,{a:-Math.PI/2,v:100}],sprout:['s','seed',2,{a:-Math.PI/2,v:90}],svault:['s','seed',3,{a:-Math.PI/2,v:100}],abacus:['s','seed',2,{a:-Math.PI/2,v:90}],poly:['s','seed',2,{a:-Math.PI/2,v:90}],hmoon:['x',['s','seed',2,{a:-Math.PI/2,v:90}],['w','HARVEST MOON','#7a2fe0',{sz:14}]],hfest:['s','seed',4,{a:-Math.PI/2,v:110}],ftree:['s','seed',2,{a:-Math.PI/2,v:90}],
 geode:['s','crys',5,{v:170}],ccave:['s','crys',6,{v:180}],ppol:['b',['w','i','b'],10],isculpt:['s','ice',4,{v:140}],fondue:['x',['s','ice',3,{v:130}],['s','cheese',2,{v:120}]],bcheese:['s','cheese',3,{a:-Math.PI/2,v:150}],stooth:['s','candy',3,{a:-Math.PI/2,v:150}],
 psq:['w','squeak!','#ff4d8d',{sz:14}],nurs:['s','heart',3,{a:-Math.PI/2,v:110,g:-40}],bbrk:['w','BIG BREAK ×3','#e63946',{sz:16}],skyscr:['w','BIG BREAK','#e63946',{sz:16}],sky:['b',['b','B','w'],10],lslide:['b',['d','D','s'],16,{vy:20}],bigbang:['x',['b',['d','D','y'],16],['w','BIG BANG','#fb8500',{sz:16}]],
 rfire:['s','bolt',3,{v:200,g:0,T:.5}],droll:['w','ba-dum!','#7a2fe0',{sz:15}],balc:['s','petal',5,{v:120,g:140,sw:6}],hall:['w','HALLMARK','#e09600',{sz:14}],garg:['s','chip',4,{v:150}],zen:['s','chip',4,{v:140}],
 ribbon:['s','ribbon',3,{a:-Math.PI/2,v:140}],pack:['s','paw',3,{a:-Math.PI/2,v:120}],alpha:['s','paw',4,{a:-Math.PI/2,v:130}],bowl:['s','paw',2,{a:-Math.PI/2,v:110}],dbag:['s','paw',2,{a:-Math.PI/2,v:110}],wfed:['s','paw',3,{a:-Math.PI/2,v:120}],feast:['s','paw',3,{a:-Math.PI/2,v:120}],pcount:['b',['y','h'],10],treats:['s','heart',2,{a:-Math.PI/2,v:100,g:-30}],collar:['s','paw',2,{a:-Math.PI/2,v:110}],
 alch:['s','gold',3,{v:140}],phil:['s','gold',4,{v:150}],leaf:['s','gold',4,{v:120}],gberry:['s','gold',3,{v:130}],vintage:['b',['y','Y','h'],10],keep:['b',['y','Y','h'],10],heir:['b',['y','Y','h'],14],
 hoard:['s','crumb',4,{v:110}],snack:['s','crumb',5,{v:120}],bite:['s','crumb',3,{v:100}],crumbs:['s','crumb',4,{v:100}],pip:['s','crumb',3,{v:100}],compost:['b',['N','n','G'],10],volcano:['s','flame',4,{a:-Math.PI/2,v:150,g:200}],boom:['b',['o','y','r'],12],
 trick:['s','arrow',1,{a:-Math.PI/2,v:160,g:0,T:.6}],ricochet:['s','arrow',2,{v:180,g:0,T:.5}],pinball:['b',['b','w','m'],12],lob:['s','arrow',1,{a:-Math.PI/2,v:150,g:0,T:.5}],cpult:['s','arrow',2,{v:170,g:0,T:.5}],curve:['s','arrow',1,{v:150,g:0,T:.5}],
 graft:['s','vine',3,{a:-Math.PI/2,v:110}],orch:['s','leaf',3,{a:-Math.PI/2,v:110,g:120,sw:5}],medley:['s','note',3,{a:-Math.PI/2,v:100,g:-40,sw:5}],fsalad:['s','berry',3,{v:150}],carnival:['x',['s','card',3,{v:150}],['b',['r','y','b','g','m'],12]],masq:['s','card',2,{v:130}],joker:['s','card',2,{v:130}],wcard:['s','card',2,{v:130}],fdeck:['s','card',4,{v:150}],
 juggle:['s','bolt',2,{a:-Math.PI/2,v:150}],dynamo:['s','bolt',2,{a:-Math.PI/2,v:150}],jstart:['s','bolt',3,{a:-Math.PI/2,v:170}],tremor:['b',['d','N','n'],10,{vy:20}],recyc:['s','bolt',2,{a:-Math.PI/2,v:150}],wshop:['s','bolt',2,{a:-Math.PI/2,v:150}],battery:['s','bolt',1,{a:-Math.PI/2,v:130}],
 horn:['s','berry',4,{a:-Math.PI/2,v:170}],bag:['s','drop',3,{a:-Math.PI/2,v:120}],spark:['s','bolt',3,{a:-Math.PI/2,v:160}],shortf:['b',['o','y','r'],10],bbomb:['s','petal',5,{v:150,g:120,sw:6}],zbomb:['b',['y','o'],12],cblast:['b',['o','r','y'],10],cluster:['b',['o','r','y'],14],shrap:['b',['d','s'],10],
 limbo:['w','LIMBO ×3','#7a2fe0',{sz:15}],stow:['b',['N','n','y'],10],flag:['b',['w','s'],10],grain:['s','gold',6,{v:160}],nova:['b',['y','h','w','o'],20],phoenix:['s','flame',6,{a:-Math.PI/2,v:180,g:-80}],net:['b',['t','w'],12],lady:null};
function fxFl(A,id,x,y){const r=FXFL[id];if(!r)return;const run=rc=>{const[k,...a]=rc;if(k==='x'){for(const q of a)run(q);return;}if(k==='s')fxSpray(A,x,y,a[0],a[1],a[2]||{});else if(k==='w'){A.wds=(A.wds||[]).filter(q=>A.t-q<.5);const n=A.wds.length;A.wds.push(A.t);fxWd(A,Math.max(A.g.L+60,Math.min(A.g.R-60,x)),Math.max(70,y-96*A.g.K-n*24*A.g.K),a[0],a[1],Object.assign({vy:-18},a[2]||{}));}else if(k==='r')fxRing(A,x,y,a[0],a[1]*A.g.K,a[2]||{});else if(k==='b'){const o=a[2]||{};A.burst(x,y,a[0],a[1],{v:o.v||150,vy:o.vy==null?-60:o.vy,g:o.g,T:o.T||.6});}};run(r);}

/* ---------- charm scenes, batch 5 (v1.82): passives you could not see before ---------- */
Object.assign(FXD,{
garg:`
..k.......k..
.kdk.....kdk.
.kddkkkkkddk.
.kdddddddddk.
kddkwkdddkwkk
kdddddddddddk
.kddkkkkkddk.
..kdddddddk..
.kDkdddddkDk.
kDDkdddddkDDk
kDk.kdddk.kDk
.k.kdkdkdk.k.
...kkk.kkk...`});
Object.assign(FXS,{
 /* Limbo: a bamboo limbo bar on two posts sits just above the line it lowered; every fruit that drops under it makes it wobble, and a merge it scores on sets it bouncing */
 limbo:{tick(s,g,dt){if(s.wb>0)s.wb-=dt;},
  front(c,g,s,t){const P=g.P,by=fq(g.top-4*P,P),a=Math.min(1,s.p),w=s.wb>0?Math.sin((1-s.wb/.6)*Math.PI*4)*(s.wb/.6)*3:0;c.save();c.globalAlpha=a;
   for(const sd of[-1,1]){const px=sd<0?g.L+P:g.R-3*P;fxR(c,px-P,by-5*P,P,'k',4,9);fxR(c,px,by-4*P,P,'N',2,8);fxR(c,px,by-4*P,P,'n',1,8);fxR(c,px-P,by-7*P,P,'k',4,2);fxR(c,px,by-7*P,P,'o',2,1);fxR(c,px,by-8*P,P,'y',2,1);}
   for(let x=g.L+3*P,i=0;x<g.R-3*P;x+=P,i++){const u=(x-g.L)/(g.R-g.L),sag=Math.round(Math.sin(u*Math.PI)*(1+w)+(s.wx!=null?Math.max(0,2-Math.abs(x-s.wx)/(20*g.K))*w*.5:0)),y=by+sag*P;fxR(c,x,y-2*P,P,'k');fxR(c,x,y+P,P,'k');fxR(c,x,y-P,P,i%7===0?'G':'l');fxR(c,x,y,P,i%7===0?'G':'g');}c.restore();},
  ev(s,n,o){if(n==='drop'){s.wb=.6;s.wx=o.x;}},
  hit(s,o,A,g){s.wb=.6;s.wx=o.x;A.burst(o.x,g.top-4*g.P,['l','g','y'],8,{v:110,vy:-80,T:.5});}},
 /* Metronome: a metronome on the rim; while a combo is alive its arm swings, the weight sliding down the arm as the combo window runs out, and it rings when a combo merge lands */
 metro:{x(g){return fq(fxRX('metro',.33,30,g),fxBP(g));},tick(s,g,dt){s.ph=(s.ph||0)+dt*(s.on?7:2*(s.sw||0));s.sw=fxA(s.sw||0,s.on?1:0,dt*(s.on?6:1.5));if(s.rg>0)s.rg-=dt;},
  front(c,g,s,t){const P=fxBP(g),x=FXS.metro.x(g),rim=fxRim(g),R=fxPt(c,x,rim,P);c.save();c.globalAlpha=s.p;for(let j=0;j<12;j++){const hw=Math.round(1.5+j*.33);for(let i=-hw;i<=hw;i++)R(i,-12+j,i===-hw||i===hw||j===0?'k':Math.abs(i)<=1&&j>1&&j<10?'c':i<0?'n':'N');}R(-5,-1,'k',11,1);R(-4,-2,'N',9,1);
   const a=RMO?0:Math.round(Math.sin(s.ph)*4)/4*.55*s.sw,cx=x,cy=rim-3*P,L2=12;for(let k=0;k<=L2;k++){const px=cx+Math.round(Math.sin(a)*k)*P,py=cy-Math.round(Math.cos(a)*k)*P;fxR(c,px,py,P,k===L2?'k':'d');}const wk=Math.round(4+(s.on?(1-(s.l.u||0))*6:6)),wx=cx+Math.round(Math.sin(a)*wk)*P,wy=cy-Math.round(Math.cos(a)*wk)*P;fxR(c,wx-P,wy-P,P,'k',3,3);fxR(c,wx,wy,P,s.rg>0?'w':'y');
   if(s.rg>0){fxStar(c,x+5*P,rim-15*P,g.P,2,'y');}c.restore();},
  hit(s){s.rg=.3;}},
 /* Safety Net: a rope net is strung across both top corners of the jar. When it saves you it flashes gold, snaps and falls away */
 net:{back(c,g,s,t){const P=g.P,a=s.p;c.save();c.globalAlpha=a*.85;for(const sd of[-1,1])for(let j=0;j<22;j++){const w=22-j;for(let i=0;i<w;i++){const k1=(i+j)%4===0,k2=(i-j+80)%4===0;if(!k1&&!k2)continue;const x=sd<0?g.L+i*P:g.R-(i+1)*P,y=g.top+(j+1)*P;fxR(c,x,y,P,k1&&k2?'k':i===w-1?'N':'n');}}c.restore();},
  ev(s,n,o,A,g){if(n!=='save'||o.k!=='net')return;const P=g.P;for(const sd of[-1,1])for(let k=0;k<26;k++){const x=sd<0?g.L+Math.random()*14*P:g.R-Math.random()*14*P,y=g.top+Math.random()*14*P;A.add({k:'sq',x,y,vx:(Math.random()-.5)*60,vy:-40-Math.random()*60,g:500,T:1+Math.random()*.4,col:k%3?'N':'y',fa:.5});}}},
 /* Phoenix: when it saves you a great phoenix bursts up out of the jar in flames, wings beating, and flies away over the top */
 phoenix:{ev(s,n,o,A,g){if(n!=='save'||o.k!=='phoenix')return;const x0=(g.L+g.R)/2,y0=o.cut||g.top+(g.bot-g.top)*.5,T1=2;A.add({k:'fn',x:x0,y:y0,T:T1,fa:.85,d:(c,q,g)=>{const P=fxBP(g),u=q.t/T1,e=u*u,x=x0+Math.sin(u*5)*20,y=y0-(y0+60)*e,up=fst(q.t,8)%2,R=(i,j,col)=>fxR(c,x+i*P,y+j*P,P,col);
    for(const sd of[-1,1])for(let k=1;k<=17;k++){const ty=up?-Math.round(k*.75):Math.round(k*.2)-1,th=Math.max(2,8-Math.floor(k*.42));R(sd*k,ty-1,'k');for(let w=0;w<th;w++)R(sd*k,ty+w,w===0?(k>12?'h':'y'):k>13?'y':k>7?(w<2?'y':'o'):(w<3?'o':'r'));R(sd*k,ty+th,(k+fst(q.t,10))%3?'r':'k');if(k%3===0&&th>2)R(sd*k,ty+th+1,'o');}
    for(let j=-3;j<=5;j++)for(let i=-3;i<=3;i++)if(i*i*1.4+j*j<=12)R(i,j,(i*i*1.4+j*j>8)?'k':j<0?'y':'o');for(let j=-7;j<=-4;j++)for(let i=-2;i<=2;i++)if(i*i+(j+5.5)*(j+5.5)<=3.5)R(i,j,(i*i+(j+5.5)*(j+5.5)>2)?'k':'y');R(-1,-6,'k');R(1,-6,'k');R(0,-4,'o');R(0,-3,'Y');for(const[i,j]of[[0,-8],[-1,-9],[1,-9],[0,-10]])R(i,j,fst(q.t,8)%2?'r':'o');
    for(let k=0;k<3;k++)for(let j=5;j<11+k*2;j++)R(k-1+Math.round(Math.sin(q.t*12+j+k)*.6),j,j>8+k?'r':'o');}});for(let k=0;k<30;k++)A.add({k:'sq',x:x0+(Math.random()-.5)*120,y:y0,vx:(Math.random()-.5)*80,vy:-80-Math.random()*160,g:-40,T:1.2+Math.random(),col:['y','o','r'][k%3],s:k%3?1:2,fa:.4});A.add({k:'fn',x:x0,y:y0+50,T:1.4,vy:-10,fa:.6,d:(c,q,g)=>{for(const[dx,dy]of[[-2,0],[2,0],[0,-2],[0,2]])T(c,'REBORN',q.x+dx,q.y+dy,24,'#2a1a3a','center',FD);T(c,'REBORN',q.x,q.y,24,'#fb8500','center',FD);}});}},
 /* Gargoyle: a stone gargoyle crouches on the rim. While there are rocks in the jar its eyes glow red; a merge it scores on, it flexes and stone chips fly */
 garg:{x(g){return fq(fxRX('garg',.06,44,g),fxBP(g));},tick(s,g,dt){if(s.fl>0)s.fl-=dt;},
  front(c,g,s,t){const P=fxBP(g),x=FXS.garg.x(g),rim=fxRim(g),n=s.l.n||0,fl=s.fl>0;c.save();c.globalAlpha=s.p;fxS(c,'garg',x,rim-(fl?P:0),P,{fl:1});const ey=rim-(fl?P:0)-9*P,lit=n>0,bl=(t%3.4)<.12;for(const ex of[-3,2]){fxR(c,x+ex*P,ey,P,bl?'d':lit?(fst(t,3)%2||fl?'r':'R'):'D');}if(lit&&!RMO&&fst(t,2)%2){c.globalAlpha=s.p*.4;fxR(c,x-4*P,ey,P,'q');fxR(c,x+3*P,ey,P,'q');}c.restore();},
  hit(s,o,A,g){s.fl=.3;const x=FXS.garg.x(g),y=fxRim(g)-6*fxBP(g);A.burst(x,y,['d','D','s'],8,{v:120,T:.5});}},
 /* Horseshoe: a lucky horseshoe hangs on a nail in the top corner of the glass; every time one of your chance charms comes good it flashes gold */
 /* v1.148 Hybrid Vigour: a grafted sapling on the rim, one cream bandage wrap round the graft for each level, beside a glass gauge: green fills it to the share of this jar's drops that were variants, a gold tick marks the ceiling. A variant drop sends a bubble up and pops a leaf; at the ceiling the top of the fill flashes */
 /* v1.158 Toolshed: a plank shed on the rim, front open on a pegboard with one hook for each copy you may hold (2, 3 or 4), the shed wider each tier, a gold weathervane on Toolshed III. Copies of your most-copied tool hang on the hooks in that tool's colour; empty hooks wait. A tool use bangs the door and swings its tool on the hook */
 tsh:{tick(s,g,dt){if(s.fl>0)s.fl-=dt;},ev(s,n,o){if(n==='tool'){s.fl=.5;s.id=o.id;}},
  back(c,g,s,t){const P=g.P,L=s.l||{},cap=L.cap||2,lv=L.lv||1,tl=L.tl||[],Wd=cap*4+5,x=fq(fxRX('tsh',.78,(Wd+4)*3,g),P),y=fq(fxRim(g),P),R=fxPt(c,x,y,P),i0=-Math.floor(Wd/2),fl=s.fl>0,fr=fst(t,10);c.save();c.globalAlpha=s.p;
   const cn={};for(const id of tl)cn[id]=(cn[id]||0)+1;let top=null,tn=0;for(const id in cn)if(cn[id]>tn||cn[id]===tn&&id===s.id){top=id;tn=cn[id];}
   const [rc,rC]=lv>=3?['P','V']:lv===2?['g','G']:['r','R'],H=10,ex=fl&&top===s.id?(fr%2?1:-1):0,dor=fl?[4,1,3,1,2][Math.min(4,Math.floor((.5-s.fl)*10))]:2;
   R(i0-1,-1,'k',Wd+2,1);R(i0,-2,'N',Wd,1);
   for(let j=-H-2;j<-2;j++){R(i0,j,'k');R(i0+Wd-1,j,'k');R(i0+1,j,(j+H)%4===0?'N':'n');R(i0+Wd-2,j,(j+H)%4===0?'N':'n');}
   for(let j=-H-2;j<-2;j++)for(let i=i0+2;i<i0+Wd-2;i++)R(i,j,(i-i0)%2===0&&((j+H)%3===1)?'e':'E');
   for(let i=i0+2;i<i0+Wd-2;i++)R(i,-H-2,'e');
   const col=id=>{const q=typeof PXD!=='undefined'&&PXD[typeof icn==='function'?icn(id):id];if(!q)return 's';const m={};for(const ch of q)if('kwc.\n '.indexOf(ch)<0)m[ch]=(m[ch]||0)+1;let b='s',bn=0;for(const k in m)if(m[k]>bn){b=k;bn=m[k];}return b;},DK={r:'R',b:'B',g:'G',y:'Y',p:'m',P:'V',s:'d',n:'N',t:'B',o:'R',u:'U',m:'R',d:'D',l:'G'};
   const SH=[['1.1','111','.1.','.1.','.1.','.2.'],['222','212','.n.','.n.','.n.','.N.'],['.1.','111','111','111','.n.','.N.'],['.12','112','112','12.','n..','N..']];
   const cT=top&&col(top),cD=cT&&(DK[cT]||'D'),sh=top?SH[[...top].reduce((a,ch)=>a+ch.charCodeAt(0),0)%4]:null;
   for(let h=0;h<cap;h++){const hx=i0+4+h*4,on=h<tn,sw=on&&ex?ex:0;R(hx,-H,'k');R(hx,-H+1,'s');
    const cells=[],gs=sh||SH[h%4];gs.forEach((row,r)=>[...row].forEach((ch,q)=>{if(ch!=='.')cells.push([hx-1+q+(r>1?sw:0),-H+2+r,ch]);}));const has=new Set(cells.map(([a,b])=>a+','+b));
    for(const[a,b]of cells)for(const[da,db]of[[1,0],[-1,0],[0,1],[0,-1]])if(!has.has((a+da)+','+(b+db))&&(on||(a+da+b+db)%2===0))R(a+da,b+db,on?'k':'N');
    if(on)for(const[a,b,ch]of cells)R(a,b,ch==='1'?cT:ch==='2'?cD:ch);} /* an empty hook shows a dotted outline of the tool it waits for */
   const rH=i=>Math.floor(Math.min(i,Wd-1-i)/2)+1;R(i0-1,-H-3,'k',Wd+2,1);for(let i=0;i<Wd;i++){const h=rH(i);for(let k=1;k<=h;k++)R(i0+i,-H-3-k,k===h?'k':i<Wd/2?rc:rC);if(i===0||i===Wd-1)R(i0+i,-H-4,'k');}
   const dx=i0+Wd;for(let j=-H-2;j<-2;j++)for(let k=0;k<dor;k++)R(dx+k,j,k===dor-1?'k':(j%4===0?'N':'n'));R(dx,-H-3,'k',dor,1);if(dor>1)R(dx+dor-2,-H/2-3,'y');
   if(fl&&s.fl>.2){const u=Math.floor((.5-s.fl)*10);R(dx+dor+u,-3-u,'d');R(dx+dor+1+u,-4,'s');R(i0-2-u,-3-u,'d');R(i0-3-u,-4,'s');}
   if(lv>=3){const px=i0+Math.floor(Wd/2),pt=-H-4-rH(Math.floor(Wd/2)),d=Math.floor(t/2)%2?1:-1;R(px,pt,'k');R(px,pt-1,'k');R(px,pt-2,'Y');R(px+d,pt-2,'y');R(px+2*d,pt-2,'y');R(px-d,pt-2,'Y');R(px+2*d,pt-3,'y');R(px,pt-3,'y');}
   c.restore();}},
 hvig:{tick(s,g,dt){if(s.fl>0)s.fl-=dt;},ev(s,n,o){if(n==='drop'&&typeof VSPS!=='undefined'&&VSPS.has(o.sp))s.fl=.5;},
  back(c,g,s,t){const P=g.P,x=fq(fxRX('hvig',.2,60,g),P),y=fq(fxRim(g),P),R=fxPt(c,x,y,P),L=s.l||{},lv=L.lv||1,H=14,cp=Math.max(1,Math.round((L.cap||.3)*H)),f=Math.min(H,Math.round(Math.min(1,L.sh||0)*H)),top=f>=cp,fr=fst(t,6),fl=s.fl>0;c.save();c.globalAlpha=s.p;
   for(let j=-11;j<0;j++){R(-9,j,'k');R(-5,j,'k');R(-8,j,'N');R(-7,j,j%3?'n':'E');R(-6,j,'N');}R(-10,-1,'k');R(-4,-1,'k');R(-10,-2,'N');R(-4,-2,'N');
   for(let k=0;k<lv;k++){const j=-4-k*2;R(-9,j,'k');R(-5,j,'k');R(-8,j,'c');R(-7,j,'c');R(-6,j,'s');}
   const CN=new Set();for(let j=-21;j<=-11;j++)for(let i=-14;i<=0;i++){const dx=(i+7.5)/5.6,dy=(j+16)/4.6,w=Math.sin(i*1.7+j)*.08;if(dx*dx+dy*dy<=1+w)CN.add(i+','+j);}for(const q of CN){const[i,j]=q.split(',').map(Number);for(const[a2,b2]of[[1,0],[-1,0],[0,1],[0,-1]])if(!CN.has((i+a2)+','+(j+b2)))R(i+a2,j+b2,'k');}for(const q of CN){const[i,j]=q.split(',').map(Number),d=(i+7)+(j+16)*1.3;R(i,j,d<-5?'l':d<3?((i*3+j*5)%7===0?'l':'g'):((i+j)%3===0?'g':'G'));}
   const fc=[['P','V'],['r','R'],['b','B'],['m','V']];for(let k=0;k<Math.min(4,lv);k++){const[i,j]=[[-10,-14],[-4,-15],[-7,-18],[-12,-17]][k];R(i,j,'k');R(i+1,j,'k');R(i,j+1,fc[k][0]);R(i+1,j+1,fc[k][1]);R(i,j+2,fc[k][1]);R(i+1,j+2,fc[k][1]);}
   if(fl){const u=1-s.fl/.5,j=-21-Math.round(u*3);R(-3+Math.round(u*2),j,'l');R(-2+Math.round(u*2),j,'g');}
   for(let j=-H-1;j<0;j++){R(0,j,'k');R(3,j,'k');}R(1,-H-2,'k');R(2,-H-2,'k');R(-1,-1,'k');R(4,-1,'k');R(0,0,'D',4,1);
   for(let j=1;j<=H;j++){const on=j<=f,tp=j===f;R(1,-j-1,on?(tp?(top&&fr%2?'w':'l'):'l'):'x');R(2,-j-1,on?(tp&&top&&fr%2?'w':'g'):(j===H?'i':'x'));}
   R(-1,-cp-1,'Y');R(4,-cp-1,'Y');R(5,-cp-1,'y');if(cp>f){R(1,-cp-1,'Y');R(2,-cp-1,'Y');}
   if(fl&&f>0){const u=1-s.fl/.5,j=Math.max(1,Math.round(u*f));R(1+(j%2),-j-1,'w');}
   if(top&&(t%2.2)<.25)fxStar(c,x+1.5*P,y-(H+3)*P,P,[1,2,1][Math.min(2,Math.floor((t%2.2)/.09))],'y');c.restore();}},
 shoe:{tick(s,g,dt){if(s.gl>0)s.gl-=dt;},
  back(c,g,s,t){const P=g.P,x=fq(g.L+8*P,P),y=fq(g.top+8*P,P),G=s.gl>0,R=fxPt(c,x,y,P);c.save();c.globalAlpha=s.p;R(0,-6,'d');R(0,-7,'k');
   const pts=[];for(let a=0;a<=Math.PI;a+=.18)pts.push([Math.round(Math.cos(a)*5),Math.round(Math.sin(a)*5)]);const S2=new Set();for(let w=0;w<2;w++)for(const[i,j]of pts)S2.add(i+','+(j+w));for(const k2 of S2){const[i,j]=k2.split(',').map(Number);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(!S2.has((i+a)+','+(j+b)))R(i+a,j+b-2,'k');}for(let j=-3;j<0;j++){for(const sd of[-5,4]){R(sd,j-2,'k');R(sd+1,j-2,'k');}}for(const k2 of S2){const[i,j]=k2.split(',').map(Number);R(i,j-2,G?(j>3?'y':'h'):(j>3?'d':'s'));}for(const sd of[-5,4])for(let j=-3;j<0;j++)R(sd+(sd<0?0:1),j-2,G?'y':'s');for(const[i,j]of[[-4,1],[4,1],[-2,3],[2,3]])R(i,j-2,'k');if(G)fxStar(c,x+5*P,y-4*P,P,2,'y');c.restore();}},
 /* Ballast: heavy fruit (Apples and up) fall with speed lines streaming off them */
 ball:{front(c,g,s,t){const P=g.P;c.save();c.globalAlpha=s.p*.8;for(const f of s.l.f||[]){for(const k of[-1,0,1]){const x=fq(f.x+k*f.r*.45,P),len=3+((Math.round(f.x/P)+k+fst(t,12))%3);for(let j=0;j<len;j++)fxR(c,x,f.y-f.r-(3+j+Math.abs(k))*P,P,j===len-1?'s':'d');}}c.restore();}},
 /* Fireworks and Volcano: after every Boom, rockets shoot up out of the blast and burst into stars in the sky (Volcano throws lava instead) */
 boom:{ev(s,n,o,A,g){if(n!=='boom'||!s.l.p||o.dp)return;if(s.l.sh){for(let i=0;i<10;i++){const a=i/10*Math.PI*2+Math.random()*.3,v=260+Math.random()*80;A.add({k:'fn',x:o.x,y:o.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,dr:2.2,T:.45,fa:.5,d:(c,q,g,t,x)=>{const P=g.P;fxR(c,x-P,q.y-P,P,'k',3,3);fxR(c,x,q.y,P,i%2?'s':'d');fxR(c,x-q.vx*.012,q.y-q.vy*.012,P,'d');}});}}if(!s.l.fw)return;const vol=!!(A.S.boom&&A.S.boom.l&&0),P=g.P,cols=[['r','y','R'],['b','B','w'],['g','G','l'],['m','V','p'],['o','y','r']];for(let k=0;k<2;k++){const tx=o.x+(k?1:-1)*(30+Math.random()*40),ty=fxRim(g)-50-Math.random()*70,T1=.55,cc=cols[Math.floor(Math.random()*cols.length)],x0=o.x,y0=o.y;
    A.add({k:'fn',x:x0,y:y0,T:T1,dl:k*.15,fa:1,d:(c,q,g)=>{const u=Math.min(1,(q.t-k*.15)/T1),e=1-(1-u)*(1-u),x=x0+(tx-x0)*e,y=y0+(ty-y0)*e;fxR(c,x-P,y-P,g.P,'k',3,3);fxR(c,x,y,g.P,'w');for(let j=1;j<6;j++)fxR(c,x-(tx-x0)*.03*j,y+j*P,g.P,j<3?'y':'o');},end:A2=>{for(let i=0;i<22;i++){const a=i/22*Math.PI*2,v=150+Math.random()*40;A2.add({k:'sq',x:tx,y:ty,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:110,dr:1.6,T:1,col:cc[i%3],s:i%2?2:1,fa:.5});}for(let i=0;i<10;i++){const a=i/10*Math.PI*2+.3;A2.add({k:'star',x:tx+Math.cos(a)*48,y:ty+Math.sin(a)*48,T:.35,dl:.35+Math.random()*.2,col:cc[i%2]});}A2.add({k:'star',x:tx,y:ty,T:.4,col:'y'});}});}}},
 /* White Flag: on a boss jar a white flag waves on a pole at the right end of the rim: the boss never reaches phase 2 */
 flag:{x(g){return fq(fxRX('wflag',.95,30,g),g.P);},front(c,g,s,t){if(s.o<=0)return;const P=g.P,px=FXS.flag.x(g)+6*P,base=fxRim(g),ph=24,fh=8,fw=12,wv=fst(t,7);c.save();c.globalAlpha=s.o;fxR(c,px-P,base-P,P,'k',3,1);for(let j=1;j<ph;j++){fxR(c,px-P,base-(j+1)*P,P,'k');fxR(c,px,base-(j+1)*P,P,'d');fxR(c,px+P,base-(j+1)*P,P,'k');}fxR(c,px-P,base-(ph+2)*P,P,'k',3,2);fxR(c,px,base-(ph+1)*P,P,'y');
   const fy=base-ph*P;for(let ci=0;ci<fw;ci++){const dy=Math.round(Math.sin(ci*.7-wv*.9)*(ci/fw*1.4+.2));for(let rj=-1;rj<=fh;rj++){const x=px-(ci+2)*P,y=fy+(rj+dy)*P;fxR(c,x,y,P,rj<0||rj===fh||ci===fw-1?'k':(ci+rj+wv)%5===0?'s':'w');}}c.restore();}}});


Object.assign(FXD,{
stwB:`
..kkkkkkkk..
.kNnnnnnnNk.
.kkkkkkkkkk.
kNnNnnnnNnNk
kNnNnnnnNnNk
kddddddddddk
kNnNnnnnNnNk
kNnNnnnnNnNk
kddddddddddk
.kNnNnnNnNk.
..kkkkkkkk..`});
Object.assign(FXS,{
 /* Curveball, Catapult and Lob: a thrown fruit leaves a trail in the air: dotted pink when it curves towards its match, white speed streaks when it is a Lob */
 curve:{tick(s,g,dt){s.tr=s.tr||new Map();const P=g.P,live=new Set();for(const q of s.l.f||[]){live.add(q.f);let a=s.tr.get(q.f);if(!a){a=[];s.tr.set(q.f,a);}const l=a[a.length-1];if(!l||Math.hypot(l[0]-q.x,l[1]-q.y)>3*P)a.push([q.x,q.y]);if(a.length>14)a.shift();}for(const k of[...s.tr.keys()]){if(!live.has(k)){const a=s.tr.get(k);a.shift();if(!a.length)s.tr.delete(k);}}},
  front(c,g,s,t){if(!s.tr)return;const P=g.P;c.save();c.globalAlpha=s.p;for(const a of s.tr.values())a.forEach(([x,y],i)=>{const u=i/a.length;if(s.l.cv){if(i%2)return;fxR(c,x-P,y-P,P,'k',3,3);fxR(c,x,y,P,u>.6?'m':'p');}else{c.globalAlpha=s.p*Math.ceil(u*3)/3;fxR(c,x,y,P,'w',2,1);fxR(c,x,y+P,P,'s',2,1);c.globalAlpha=s.p;}});c.restore();}},
 /* Quick Hands: every drop leaves speed lines where it left your hand */
 quick:{ev(s,n,o,A,g){if(n!=='drop'||!s.l.p)return;const P=g.P;for(let k=0;k<3;k++){const y=g.top-(14+k*8)*g.K,dir=k%2?1:-1;A.add({k:'fn',x:o.x,y,T:.3,fa:.3,d:(c,q,g)=>{const u=q.t/.3,P=g.P;for(let i=0;i<4;i++)fxR(c,q.x+dir*(10+i*3+u*18)*g.K,q.y,P,i<2?'d':'s');}});}}},
 /* Gold Plating and Fort Knox: gold fruit up by the line shine with a golden shield ring, safe from overflow */
 gplate:{front(c,g,s,t){const P=g.P;c.save();c.globalAlpha=s.p;for(const f of s.l.f||[]){const r=Math.round(f.r/P)+2,n=Math.max(8,r*3);for(let k=0;k<n;k++){const a=k/n*Math.PI*2+(RMO?0:fst(t,6)*.12);if(k%3===0)continue;fxR(c,f.x+Math.round(Math.cos(a)*r)*P,f.y+Math.round(Math.sin(a)*r)*P,P,k%3===1?'y':'Y');}fxStar(c,f.x+f.r*.6,f.y-f.r*.7,P,fst(t+f.x,3)%3?1:2,'y');}c.restore();}},
 /* Stowaway: a barrel stands on the rim with a little mouse hiding in it; every merge where it copies your rightmost charm, the mouse pops out and waves */
 stow:{x(g){return fq(fxRX('stow',.9,34,g),fxBP(g));},tick(s,g,dt){if(s.up>0)s.up-=dt;},
  front(c,g,s,t){const P=fxBP(g),x=FXS.stow.x(g),rim=fxRim(g),up=s.up>0?Math.round(Math.sin((1-s.up/.7)*Math.PI)*5):((t%4.2)<.5?1:0),R=fxPt(c,x,rim-11*P,P);c.save();c.globalAlpha=s.p;
   if(up>0){const y=-up;R(-2,y-1,'k',5,4);R(-1,y,'s',3,3);R(-2,y-2,'k');R(2,y-2,'k');R(-2,y-1,'p');R(2,y-1,'p');R(-1,y+1,'k');R(1,y+1,'k');R(0,y+2,'m');if(s.up>0&&fst(t,6)%2){R(3,y-1,'k');R(3,y,'s');}}
   fxS(c,'stwB',x,rim,P);c.restore();},
  hit(s){s.up=.7;}}});


Object.assign(FXD,{pigA:`
....kkkkkk......
...kppppppkkk...
..kppkkppppppk..
.kppppppppppppk.
kppkpppppppppmkk
kppppppppppppmmk
kppppppppppppmmk
.kpppppppppppmk.
..kpkkppppkkpk..
..kk..kkkk..kk..`});
Object.assign(FXS,{
 /* Piggy Bank and Golden Goose: when you clear a jar a piggy bank trots onto the rim and the coins it pays you drop into its slot one by one */
 piggy:{x(g){return fq(fxRX('piggy',.66,64,g),fxBP(g));},tick(s,g,dt,A){if(!s.l.done){s.dt=null;return;}if(s.dt==null){s.dt=0;s.dn=0;}s.dt+=dt;const n=s.l.n||3;if(s.dt>.5+s.dn*.32&&s.dn<n){const P=fxBP(g),x=FXS.piggy.x(g),y0=fxRim(g)-110,ty=fxRim(g)-10*P,k=s.dn++;A.add({k:'fn',x,y:y0,T:.38,fa:1,d:(c,q,g)=>{const u=q.t/.38,y=y0+(ty-y0)*u*u;fxSpD(c,x,y,g.P,FXSP.coin);},end:A2=>{s.wg=.2;A2.add({k:'star',x,y:ty,T:.3,col:'y'});}});}if(s.wg>0)s.wg-=dt;},
  front(c,g,s,t){if(!s.l.done||s.dt==null)return;const P=fxBP(g),x=FXS.piggy.x(g),u=Math.min(1,s.dt/.4),y=fxRim(g)-Math.round((1-u)*(1-u)*30)*P;c.save();c.globalAlpha=s.p;fxS(c,'pigA',x+(s.wg>0?(fst(s.wg,20)%2?P:-P):0),y,P);c.restore();}},
 /* Melon Fever and Melon Mania: a thermometer down the right wall of the jar; the red rises with every Mult it has grown and steams when a big fruit makes it jump */
 /* Melon Fever (v1.160, the user's idea): a watermelon on the rim on a stalk out of a soil mound; it grows a step every time the charm gains Mult (a green pulse runs up the stalk first), with no size limit. Melon Mania: its slice, standing on its rind */
 fever:{tg(s){return fxGrR((s.l.v||0)/(s.l.m?2:1.5));},
  tick(s,g,dt,A){const v=s.l.v||0,tg=FXS.fever.tg(s),m=!!s.l.m;if(s.rd==null||s.km!==m){s.rd=tg;s.km=m;}if(s.rd>tg)s.rd=tg;
   if(s.v0!=null&&v>s.v0){s.pu=m?.12:.42;if(!RMO&&s.o){const P=g.P;for(let k=0;k<10;k++){const a=-Math.PI*(.1+.8*Math.random()),r=s.o.r;A.add({k:'sq',x:s.o.x+Math.cos(a)*r,y:s.o.y+Math.sin(a)*r*.8,vx:Math.cos(a)*70,vy:Math.sin(a)*90-50,g:280,T:.9,col:k%3?'r':k%2?'k':'q',s:k%3?2:1,fa:.6});}}}
   s.v0=v;if(s.pu>0)s.pu-=dt;else if(s.rd<tg){s.ac=(s.ac||0)+dt;if(s.ac>=.08){s.ac=0;s.rd++;}}if(s.pl>0)s.pl-=dt;},
  front(c,g,s,t){const P=g.P,r=Math.max(2,s.rd|0),bob=s.pl>0?-P:0,gy=fq(fxRim(g),P);c.save();c.globalAlpha=s.p;
   if(s.l.m){const cv=fxGSp('slice',r),cx=fq(fxRX('fever',.63,cv.width*P/(g.K||1),g),P),x=cx-Math.floor(cv.width/2)*P,y=gy-(cv.height-1)*P+bob;c.translate(x,y+cv.height*P);c.scale(1,-1);fxImg(c,cv,0,0,P);s.o={x:cx,y:y+cv.height*P*.6,r:r*P};c.restore();return;} /* the slice stands on its rind */
   const mw=Math.max(5,Math.round(r*.7)+2),hm=Math.max(2,Math.round(r/6)),cx=fq(fxRX('fever',.63,(Math.max(2*mw+1,2*r+3))*P/(g.K||1),g),P),R=fxPt(c,cx,gy,P),sw=fst(t,6)%4;
   for(let i=-mw;i<=mw;i++){const hh=Math.max(1,Math.round(hm*Math.sqrt(Math.max(0,1-(i/(mw+1))**2))));R(i,-hh-1,'k');for(let j=1;j<=hh;j++)R(i,-j,(i*3+j)%7===0?'#4a2c14':j===hh?'n':'N');if(i%5===2&&Math.abs(i)<mw-1){const b=sw===1&&i%10===2?1:0;R(i+b,-hh-2,'G');R(i-1,-hh-2,'k');R(i+1+b,-hh-2,'k');R(i+b,-hh-3,'g');R(i+b,-hh-4,'k');}}
   const L=4+Math.round(r/5),b0=hm+1,ox=j=>Math.round(Math.sin(j*.9+.4)),pj=s.pu>0&&!s.l.m?Math.round((1-s.pu/.42)*(L+1)):-9,st=[];
   for(let j=0;j<=L;j++){const y=-b0-j,hot=Math.abs(j-pj)<=1;st.push([ox(j),y,hot?'#e8f7c4':'g'],[ox(j)+1,y,hot?'l':'G']);}
   const lf=(j,d)=>{const x=ox(j)+(d<0?-1:2),y=-b0-j,tp=sw===2?-1:sw===0?1:0,a=[[x,y,'G'],[x+d,y,'g'],[x+d,y-1,'g'],[x+2*d,y-1,'g'],[x+2*d,y-2,'l'],[x+3*d,y-2+(d>0?tp:0),'g'],[x+3*d,y-1,'G']];return a;};
   fxCells(R,st.concat(lf(Math.round(L*.25),-1),lf(Math.round(L*.6),1)));
   const cv=fxGSp('mel',r),x=cx-Math.floor(cv.width/2)*P,y=gy-(b0+L)*P-(cv.height-2)*P+bob;fxImg(c,cv,x,y,P);s.o={x:cx,y:y+cv.height*P/2,r:r*P};c.restore();},
  hit(s){s.pl=.25;}},
 /* Cornucopia: a horn of plenty lies on the rim spilling fruit; every merge that gives you a drop back, a fruit tumbles out of it and a drop flies to your drops bar */
 horn:{x(g){return fq(fxRX('horn',.7,64,g),fxBP(g));},
  front(c,g,s,t){const P=fxBP(g),x=FXS.horn.x(g),rim=fxRim(g),R=fxPt(c,x,rim,P);c.save();c.globalAlpha=s.p;const cells=new Map();
   for(let k=0;k<=20;k++){const u=k/20,cx=-9+13*u,cy=-11+9*u-Math.sin(u*Math.PI)*2.5,r=.9+u*4;for(let j=Math.floor(cy-r);j<=Math.ceil(cy+r);j++)for(let i=Math.floor(cx-r);i<=Math.ceil(cx+r);i++)if((i-cx)**2+(j-cy)**2<=r*r)cells.set(i+','+j,u);}
   for(const[k2]of cells){const[i,j]=k2.split(',').map(Number);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(!cells.has((i+a)+','+(j+b)))R(i+a,j+b,'k');}
   for(const[k2,u]of cells){const[i,j]=k2.split(',').map(Number);const up=!cells.has(i+','+(j-1));R(i,j,u>.95?'N':Math.floor(u*22)%3===0?'N':up?'E':(i+j)%2?'n':'e');}
   for(let j=-6;j<=-1;j++)for(let i=3;i<=5;i++)if((i-4)**2*2+(j+3.5)**2<=7)R(i,j,'N');
   const fr2=[[6,-3,4],[9,-2,1],[7,-1,0],[10,-1,2],[5,-6,3]];for(const[i,j,l]of fr2)if(typeof drawFruit==='function')drawFruit(c,x+i*P,rim+j*P,P*1.7,l);c.restore();},
  ev(s,n,o,A,g){if(n!=='hornd'||!s.l.p)return;const P=fxBP(g),x=FXS.horn.x(g)+8*P,y=fxRim(g)-4*P,l=Math.floor(Math.random()*4);A.add({k:'fn',x,y,vx:-30+Math.random()*60,vy:-160,g:600,T:.9,fa:.7,fy:fxRim(g)+40,d:(c,q,g,t,x2)=>{if(typeof drawFruit==='function')drawFruit(c,x2,q.y,P*1.6,l);}});fxToks(A,['d'],x,y+20);}},
 /* Golden Rain: when you use it, gold rains down over the whole jar */
 grain:{ev(s,n,o,A,g){if(n!=='act'||o.id!=='grain')return;const P=g.P;for(let k=0;k<60;k++)A.add({k:'fn',x:g.L+Math.random()*(g.R-g.L),y:g.top-120-Math.random()*80,vy:180+Math.random()*120,T:1.6,dl:Math.random()*.9,fa:.7,fy:g.bot,d:(c,q,g,t,x2)=>{k%3?(fxR(c,x2,q.y,g.P,'y'),fxR(c,x2,q.y-g.P,g.P,'Y')):fxSpD(c,x2,q.y,g.P,FXSP.coin);}});fxWd(A,(g.L+g.R)/2,g.top+60,'GOLDEN RAIN','#e09600',{sz:22,vy:-10,T:1.4});}},
 /* Supernova: when you use it, a star explodes in the middle of the jar in a white flash and a ring of fire */
 nova:{ev(s,n,o,A,g){if(n!=='act'||o.id!=='nova')return;const x=(g.L+g.R)/2,y=g.top+(g.bot-g.top)*.45;A.add({k:'fn',x,y,T:.25,fa:0,d:(c,q,g)=>{c.globalAlpha*=.6*(1-q.t/.25);c.fillStyle='#fff';c.fillRect(g.L,g.top-40,g.R-g.L,g.bot-g.top+40);}});for(let i=0;i<3;i++)fxRing(A,x,y,['y','o','r'][i],(140+i*30)*g.K,{dl:i*.08,T:.6});A.burst(x,y,['y','w','o','r'],36,{v:320,T:.9});A.add({k:'star',x,y,T:.5,col:'y'});fxWd(A,x,y-60,'SUPERNOVA','#fb8500',{sz:24,vy:-10,T:1.3});}}});

/* v1.82.1 (the user's note: many charms already had a merge effect, and cards crowded the jar). FXJFX = charms the engine's jfx already gives a merge effect of their own:
   they get no card. FXQ = charms that fire on nearly every merge: no card either; they fold into the merge itself as one ring around the new fruit, an arc per charm in its
   own colour (fxAura), and Honey Pot glazes the fruit with drips. Cards are left for moments: a chance coming good, a payout, a count landing. */
const FXJFX=new Set(['bull','sharp','lucky','fourleaf','snake','zest','marm','picker','jam','pit','cider','mill','medley','tiki','crit','heavy','mania','wall','ivy','low','still','sprout','chain','wildfire','encore','headline','tidy','trick','clutch','early','wire','cresc','bonfire','brink']);
const FXQ=new Set(['honey','hoard','snack','wallet','ribbon','pack','alpha','sky','skyscr','nurs','play','orch','graft','abacus','poly','bowl','dbag','pcount','hcomb','vintage','keep','heir','spender','cint','hfund','gstd','compost','volcano','pip','crumbs','bite','zen','ftree','hall','foot','wfed','feast','smoothie','juicer']);
function fxAura(A,x,y,r,ids,f){if(ids.includes('honey')||ids.includes('smoothie'))fxHoney(A,x,y,r,f);for(const id of ids)if(FXM[id])FXM[id](A,x,y,r,void 0,f);} /* v1.144.9: f (the fruit) goes to every effect, Vintage rides it */
/* Honey Pot (v1.82.3): honey pours over the top of the new fruit, oozes down its sides in thick drips with round bulbs, and one drop falls and splats */
function fxHoney(A,x,y,r,f){const fw=q=>{if(q.f){if(!q.f.dead&&(!A.live||A.live(q.f))){q.x=q.f.x;q.y=q.f.y;}else if(q.g0==null)q.g0=q.t;}return[q.x,q.y];},gf=q=>q.g0!=null?Math.max(0,1-(q.t-q.g0)/.15):1; /* v1.112.1: once its fruit merges again or is eaten, the honey goes with it (it hung in the air) */ /* v1.110.1: the honey sticks to its fruit as it rolls (the user's report) */const T1=1.7,R0=Math.max(5,Math.round(r/A.g.P)),nd=R0<8?2:3,DR=nd===2?[[-.35,.7,0],[.3,.45,.12]]:[[-.45,.55,0],[.05,.9,.1],[.45,.42,.2]];
 A.add({k:'fn',x,y,f,T:T1,fa:.8,d:(c,q,g)=>{const[x,y]=fw(q),gk=gf(q);if(!gk)return;const P=g.P,t=q.t,R=Math.round(r/P),pour=Math.min(1,Math.max(0,(t-.12)/.3)),cy=Math.round(-R+pour*R*.85),cells=new Map(),fl=t<.45;
   if(t<.42){const sy=-R-14,ey=t<.12?-R-14+Math.round(t/.12*14):cy;for(let j=sy;j<=ey;j++){cells.set('0,'+j,4);if(j>sy+4)cells.set('1,'+j,4);}}
   for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){if(i*i+j*j>R*R)continue;const edge=cy+Math.round(Math.sin(i*.7+t*2)*1.1+(Math.abs(i)<R*.3?1:0));if(j<=edge&&pour>0)cells.set(i+','+j,1);}
   if(pour>=1)DR.forEach(([dx,L,d0],k)=>{const i0=Math.round(dx*R),top=cy+Math.round(Math.sin(i0*.7+t*2)*1.1)+1,u=Math.min(1,Math.max(0,(t-.42-d0)/.75)),len=Math.round(u*u*(3-2*u)*L*R)+1,sw=Math.round(Math.sin(t*3+k)*.6);
     for(let j=0;j<len;j++){const w=j<len*.75?2:1,xo=j>len*.6?sw:0;for(let ww=0;ww<w;ww++)cells.set((i0+ww+xo)+','+(top+j),2);}const bx=i0+(len>2?sw:0),by=top+len;cells.set(bx+','+by,3);cells.set((bx+1)+','+by,3);cells.set(bx+','+(by+1),3);cells.set((bx+1)+','+(by+1),5);});
   c.save();c.globalAlpha=gk*(t>T1-.3?Math.ceil((T1-t)/.1)/3:1);for(const[k2,v]of cells){const[i,j]=k2.split(',').map(Number);const od=v===1?[[0,1]]:v===3||v===5?[[1,0],[-1,0],[0,1]]:[];for(const[a,b]of od)if(!cells.has((i+a)+','+(j+b)))fxR(c,x+(i+a)*P,y+(j+b)*P,P,'N');}
   c.globalAlpha*=.92;for(const[k2,v]of cells){const[i,j]=k2.split(',').map(Number),dn=!cells.has(i+','+(j+1));const lf=!cells.has((i-1)+','+j);fxR(c,x+i*P,y+j*P,P,v===4?'Y':v===5?'h':v===3?'o':v===2?(lf?'y':'Y'):dn?'o':j<cy-R*.5?'y':'Y');}
   c.globalAlpha=gk*(t>T1-.3?Math.ceil((T1-t)/.1)/3:1);if(pour>.5){const hx=Math.round(-R*.5),hy=Math.round(cy-R*.45);for(const[a,b]of[[0,0],[1,-1],[2,-1],[3,-2]])fxR(c,x+(hx+a)*P,y+(hy+b)*P,P,'h');fxR(c,x+Math.round(R*.35)*P,y+(cy-1)*P,P,'h');}c.restore();}});
 const k=nd===2?0:1,[dx,L,d0]=DR[k],T2=.5,dl=1.25+d0;A.add({k:'fn',x,y,f,T:T2,dl,fa:.75,d:(c,q,g)=>{const[x,y]=fw(q);if(!gf(q))return;const P=g.P,R=Math.round(r/P),u=(q.t-dl)/T2,x0=x+Math.round(dx*R)*P,y0=y+(Math.round(-R*.15)+Math.round(L*R)+2)*P,yy=y0+u*u*110*g.K;if(u<.8)fxSpD(c,x0,yy,P,FXSP.drop);else for(const kk of[-2,-1,0,1,2])fxR(c,x0+kk*P,yy+(Math.abs(kk)===1?0:P),P,Math.abs(kk)===2?'o':'Y');}});}


Object.assign(FXS,{
 /* gold in flight (v1.82.1): any gold fruit falling (Gold Leaf's first fruit, Prospector's, Golden Hour's, a Midas throw) trails gold flakes */
 gtrail:{front(c,g,s,t){const P=g.P;for(const f of s.l.f||[]){for(let k=0;k<5;k++){const j=fhs(Math.round(f.y/P)+k,k),x=f.x+(j-.5)*f.r*1.4,y=f.y-f.r-(2+k*3+fst(t,12)%3)*P;c.save();c.globalAlpha=s.p*(1-k/6);fxR(c,x,y,P,k%2?'y':'Y');if(k===1)fxStar(c,x,y-2*P,P,1,'y');c.restore();}}}}});

/* merge effects for the charms that work on nearly every merge (v1.83, the user's bar: each one its own crafted, detailed animation that shows what the charm counts;
   no icons in the jar, nothing that moves a fruit). FXM[id](A, x, y, r) runs once per merge the charm scored on; A.F = the fruit in the jar this frame, A.SD = run counts. */
/* fxAd: like A.add, but T is the time after the delay dl */
const fxAd=(A,q)=>A.add(Object.assign(q,{T:q.T+(q.dl||0)}));
const fxFrMine=(A,x,y)=>A.F.filter(f=>Math.hypot(f.x-x,f.y-y)>4);
const fxFC=l=>(typeof FRUIT!=='undefined'&&FRUIT[l]&&FRUIT[l][0])||FXP.r;
/* an outlined cell blob from a set of cells ("i,j" -> colour) at grid P */
const FXSIL={},FXRGB={}; /* fruit silhouettes (The Collector's bell jar); colours as [r,g,b] for fxBlobI */
/* fxBlob drawn through one ImageData (v1.94): the cells and their dark outline go into a small canvas at one pixel a cell, then it is drawn scaled up once. Same look as fxBlob, a fraction of the canvas calls; cv = a holder object kept by the scene */
function fxBlobI(c,x,y,P,cells,cv,nol){if(!cells.size)return;if(cv.keep&&cv.m===cells&&cv.P===P&&cv.x0===x&&cv.y0===y){const q=cv.q,sm=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;c.drawImage(cv.c,0,0,q[0],q[1],q[2],q[3],q[0]*P,q[1]*P);c.imageSmoothingEnabled=sm;return;} /* keep (v1.100): a holder that asks for it redraws the last image while it is handed the same map */let i0=1e9,i1=-1e9,j0=1e9,j1=-1e9;const L=[];for(const[k2,col]of cells){const p=k2.indexOf(','),i=+k2.slice(0,p),j=+k2.slice(p+1);L.push(i,j,col);if(i<i0)i0=i;if(i>i1)i1=i;if(j<j0)j0=j;if(j>j1)j1=j;}i0--;j0--;i1++;j1++;const w=i1-i0+1,h=j1-j0+1;
 if(!cv.c||cv.c.width<w||cv.c.height<h){cv.c=document.createElement('canvas');cv.c.width=w+8;cv.c.height=h+8;cv.x=cv.c.getContext('2d');}const W2=cv.c.width,H2=cv.c.height;if(!cv.d||cv.d.width!==W2||cv.d.height!==H2)cv.d=cv.x.createImageData(W2,H2);const d=cv.d.data;d.fill(0,0,W2*h*4);
 const rgb=col=>{let v=FXRGB[col];if(!v){const hx=FXP[col]||col;v=FXRGB[col]=[parseInt(hx.slice(1,3),16),parseInt(hx.slice(3,5),16),parseInt(hx.slice(5,7),16)];}return v;},K=rgb('k');
 if(!nol)for(let n=0;n<L.length;n+=3){const i=L[n]-i0,j=L[n+1]-j0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const o=((j+b)*W2+i+a)*4;if(!d[o+3]){d[o]=K[0];d[o+1]=K[1];d[o+2]=K[2];d[o+3]=255;}}}
 for(let n=0;n<L.length;n+=3){const i=L[n]-i0,j=L[n+1]-j0,v=rgb(L[n+2]),o=(j*W2+i)*4;d[o]=v[0];d[o+1]=v[1];d[o+2]=v[2];d[o+3]=255;}
 cv.x.putImageData(cv.d,0,0,0,0,w,h);const sm=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;c.drawImage(cv.c,0,0,w,h,fq(x,P)+i0*P,fq(y,P)+j0*P,w*P,h*P);c.imageSmoothingEnabled=sm;cv.m=cells;cv.P=P;cv.x0=x;cv.y0=y;cv.q=[w,h,fq(x,P)+i0*P,fq(y,P)+j0*P];}
function fxBlob(c,x,y,P,cells){for(const k2 of cells.keys()){const[i,j]=k2.split(',').map(Number);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(!cells.has((i+a)+','+(j+b)))fxR(c,x+(i+a)*P,y+(j+b)*P,P,'k');}for(const[k2,col]of cells){const[i,j]=k2.split(',').map(Number);fxR(c,x+i*P,y+j*P,P,col);}}
const FXHT=[[-2,-2,'m'],[-1,-2,'m'],[1,-2,'m'],[2,-2,'m'],[-3,-1,'m'],[-2,-1,'p'],[-1,-1,'m'],[0,-1,'m'],[1,-1,'m'],[2,-1,'m'],[3,-1,'m'],[-3,0,'m'],[-2,0,'m'],[-1,0,'m'],[0,0,'m'],[1,0,'m'],[2,0,'m'],[3,0,'m'],[-2,1,'m'],[-1,1,'m'],[0,1,'m'],[1,1,'m'],[2,1,'R'],[-1,2,'m'],[0,2,'m'],[1,2,'R'],[0,3,'R']];
const FXM={
 /* Hoarder and Snack Pack: a sack appears over the new fruit and a bit of every fruit in the jar, in its own colour, arcs into it; the sack bulges as it fills, then ties shut */
 hoard(A,x,y,r){const fs=fxFrMine(A,x,y).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y)).slice(0,18),n=fs.length,sx=x,sy=y-r-26*A.g.K,T0=1.5;let got=0;
  fxAd(A,{k:'fn',x:sx,y:sy,T:T0,fa:.8,d:(c,q,g)=>{const P=g.P,t=q.t,pop=t<.06?.5:t<.12?1.2:1,full=Math.min(1,got/Math.max(1,n)),w=Math.round((5+full*2)*pop),h=Math.round((4+full*2)*pop),tied=t>1.05,cells=new Map(),sq=got&&fst(t,12)%2&&!tied?1:0;
    for(let j=-h;j<=h;j++){const u=(j+h)/(2*h),ww=Math.round(w*(.55+.45*Math.sin(Math.min(1,u*1.25)*Math.PI*.5))+(j>h-2?0:sq));for(let i=-ww;i<=ww;i++){if(j===h&&Math.abs(i)>ww-2)continue;cells.set(i+','+j,(i>ww-2||j>h-2)?'N':(i<-ww+2&&j<h-1&&j>-h+1)?'E':'n');}}
    for(let i=-1;i<=1;i++)cells.set(i+','+(-h-1),'n');const fl=tied?2:3;for(let i=-fl;i<=fl;i++){cells.set(i+','+(-h-2),Math.abs(i)===fl?'N':'n');if(!tied)cells.set(i+','+(-h-3),'E');}for(let i=-2;i<=2;i++)cells.set(i+','+(-h-1),'r');if(tied){cells.set('3,'+(-h),'r');cells.set('4,'+(-h+1),'r');cells.set('-3,'+(-h),'r');}
    fxBlob(c,fq(sx,P),fq(sy,P),P,cells);if(tied&&t<1.2)fxStar(c,sx+(w+1)*P,sy-h*P,P,2,'y');}});
  fs.forEach((f,k)=>{const T1=.5,dl=.12+k*.035,x0=f.x,y0=f.y-f.r*.5,col=fxFC(f.l);fxAd(A,{k:'fn',x:x0,y:y0,T:T1,dl,fa:1,d:(c,q,g)=>{const u=(q.t-dl)/T1,e=u*u,bx=x0+(sx-x0)*e,by=y0+(sy-y0)*e-Math.sin(u*Math.PI)*36*g.K,P=g.P;fxBlob(c,fq(bx,P),fq(by,P),P,new Map([['0,-1',col],['-1,0',col],['0,0',col],['1,0',col],['0,1',col],['-1,-1','w'],['1,1',col],['0,-2','g']]));},end:()=>{got++;}});
   fxAd(A,{k:'fn',x:f.x,y:f.y,T:.25,dl,fa:.3,d:(c,q,g)=>{const P=g.P,R=Math.round(f.r/P);for(let a=-2.6;a<-1.6;a+=.2)fxR(c,f.x+Math.round(Math.cos(a)*(R-1))*P,f.y+Math.round(Math.sin(a)*(R-1))*P,P,'w');}});});},
 /* Nursery and Playground: a heart lifts off every Cherry and Strawberry, beats, and flies into the new fruit, where they join into one big heart that beats and bursts */
 nurs(A,x,y,r){const fs=fxFrMine(A,x,y).filter(f=>f.l<=1).slice(0,10),n=fs.length;if(!n)return;const hx=x,hy=y-r-20*A.g.K;
  fs.forEach((f,k)=>{const x0=f.x,y0=f.y-f.r-6*A.g.K,dl=k*.05,T1=1;fxAd(A,{k:'fn',x:x0,y:y0,T:T1,dl,fa:1,d:(c,q,g)=>{const t=q.t-dl,P=g.P;let bx,by;if(t<.35){bx=x0;by=y0-Math.min(1,t/.2)*8*g.K;}else{const u=Math.min(1,(t-.35)/.5),e=u*u*(3-2*u);bx=x0+(hx-x0)*e;by=y0-8*g.K+(hy-y0+8*g.K)*e-Math.sin(u*Math.PI)*30*g.K;}const big=t<.35&&fst(t,8)%2;fxSpD(c,bx,by,P,big?FXHT:FXHT.filter(([a,b])=>Math.abs(a)<3&&b<3));}});});
  const tA=.85+n*.05;fxAd(A,{k:'fn',x:hx,y:hy,T:.9,dl:tA,fa:.7,d:(c,q,g)=>{const t=q.t-tA,P=g.P*2+(t<.15||(t>.3&&t<.42)?Math.round(g.P/2):0);fxSpD(c,hx,hy,P,FXHT);},end:A2=>{for(let k=0;k<10;k++){const a=k/10*Math.PI*2;A2.add({k:'fn',x:hx,y:hy,vx:Math.cos(a)*140,vy:Math.sin(a)*140-40,g:200,T:.6,fa:.4,d:(c,q,g,t2,x2)=>fxSpD(c,x2,q.y,g.P,FXHT.filter(([a,b])=>Math.abs(a)<2&&b>-2&&b<2))});}}});},
 /* Pollen Count and Honeycomb: pollinated fruit flash gold and stream pollen into the new fruit, where a flower opens */
 pcount(A,x,y,r){const fs=fxFrMine(A,x,y).filter(f=>f.p).slice(0,8);if(!fs.length)return;fs.forEach((f,k)=>{fxAd(A,{k:'fn',x:f.x,y:f.y,T:.4,dl:k*.06,fa:.3,d:(c,q,g)=>{const P=g.P,R=Math.round(f.r/P)+1,N=R*6;for(let m=0;m<N;m++){if(m%2)continue;const a=m/N*Math.PI*2;fxR(c,f.x+Math.round(Math.cos(a)*R)*P,f.y+Math.round(Math.sin(a)*R)*P,P,'y');}}});
   for(let m=0;m<6;m++){const T1=.7,dl=k*.06+m*.06,x0=f.x+(Math.random()-.5)*f.r,y0=f.y-f.r*.3;fxAd(A,{k:'fn',x:x0,y:y0,T:T1,dl,fa:.85,d:(c,q,g)=>{const u=(q.t-dl)/T1,e=u*u*(3-2*u),bx=x0+(x-x0)*e+Math.sin(u*10+m)*12*g.K*(1-u),by=y0+(y-r*.5-y0)*e-Math.sin(u*Math.PI)*40*g.K,P=g.P;fxR(c,bx-P,by-P,P,'k',4,4);fxR(c,bx,by,P,'y',2,2);fxR(c,bx,by,P,'h');}});}});
  const tf=.75+fs.length*.06;fxAd(A,{k:'fn',x,y:y-r*.5,T:.9,dl:tf,fa:.6,d:(c,q,g)=>{const t=q.t-tf,P=g.P,o=t<.08?.5:t<.16?1.25:1,D=Math.round(3*o),cells=new Map();for(let k=0;k<5;k++){const a=k/5*Math.PI*2-Math.PI/2,ci=Math.round(Math.cos(a)*D),cj=Math.round(Math.sin(a)*D);for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){if(Math.abs(i)+Math.abs(j)>1&&D<3)continue;cells.set((ci+i)+','+(cj+j),i===-1&&j===-1?'w':(i+j>0?'p':'w'));}}for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)cells.set(i+','+j,i+j<0?'y':'Y');cells.set('0,0','o');
   fxBlob(c,fq(x,P),fq(y-r*.5,P),P,cells);}});},
 /* Skyline and Skyscraper: a little skyscraper rises off each fruit it counts (the biggest of every size from 6 up), its windows lighting floor by floor; the tallest blinks an antenna */
 sky(A,x,y,r){const by={};for(const f of A.F)if(f.l>=5&&(!by[f.l]||f.y<by[f.l].y))by[f.l]=f;const fs=Object.values(by).sort((a,b)=>a.l-b.l),top=fs[fs.length-1];
  fs.forEach((f,k)=>{const H=9+(f.l-5)*3,W2=f.l>=8?3:2,dl=k*.14;fxAd(A,{k:'fn',x:f.x,y:f.y,T:1.5,dl,fa:.8,d:(c,q,g)=>{const t=q.t-dl,P=g.P,rise=t<.3?t/.3:1,hh=Math.round(H*(rise<1?rise*1.12:1)),x0=fq(f.x,P),y0=fq(f.y-f.r*.72,P),lit=(t-.3)*22,cells=new Map();
    for(let j=0;j<=hh;j++){const wd=j>hh-2&&hh>4?W2-1:W2;for(let i=-wd;i<=wd;i++){let col=i===wd?'U':'u';if(i>-wd&&i<wd&&j>0&&j<hh-1&&(i+wd)%2===1&&j%2===1)col=lit>fhs(i*7+j,f.l)*H*1.4?(fst(t+i*3+j,2)%7?'y':'h'):'D';if(j===0)col='U';cells.set(i+','+(-j),col);}}
    if(f===top&&rise>=1){for(let j=1;j<=3;j++)cells.set('0,'+(-hh-j),'s');cells.set('0,'+(-hh-4),fst(t,3)%2?'r':'R');}
    fxBlob(c,x0,y0,P,cells);if(f===top&&rise>=1&&fst(t,3)%2)fxStar(c,x0,y0-(hh+4)*P,P,1,'r');}});});},
 /* Fat Wallet: coins tumble in from the coin counter's corner, spinning, and stack on the new fruit, then topple off; more coins held, more coins */
 wallet(A,x,y,r){const n=Math.max(2,Math.min(6,Math.round((A.SD.c||0)/3)));
  /* a spinning coin (face width sx cells of 3) and a coin lying in a stack (side view) */
  const spin=(c,bx,by,P,ph)=>{const cs=Math.cos(ph),sx=Math.max(.6,Math.abs(cs)*3.3),cells=new Map();for(let j=-3;j<=3;j++)for(let i=-4;i<=4;i++){const e=(i*i)/(sx*sx)+(j*j)/10.5;if(e>1)continue;const rim=(i+1)*(i+1)/(sx*sx)+(j*j)/10.5>1||e>.55;cells.set(i+','+j,sx<1.2?'Y':rim?'Y':'y');}if(sx>=1.6){cells.set('0,-1','Y');cells.set('0,0','Y');cells.set('0,1','Y');cells.set(Math.round(-sx/2)+',-2','h');}fxBlob(c,fq(bx,P),fq(by,P),P,cells);},
   lie=(c,bx,by,P)=>{const cells=new Map();for(let i=-3;i<=3;i++){cells.set(i+',0',Math.abs(i)<3?'y':'Y');cells.set(i+',1','Y');}cells.set('-2,0','h');fxBlob(c,fq(bx,P),fq(by,P),P,cells);};
  for(let k=0;k<n;k++){const x0=A.g.L+8,y0=A.g.bot-10,T1=.45,dl=k*.11,tx=x+(fhs(k,3)-.5)*2*A.g.K,ty=y-r-4*A.g.K,fall=n*.11+.5-dl+T1,ph0=k*1.7;fxAd(A,{k:'fn',x:x0,y:y0,T:fall+.65,dl,fa:.85,d:(c,q,g)=>{const t=q.t-dl,P=g.P,sy=ty-k*2*P;if(t<T1){const u=t/T1;spin(c,x0+(tx-x0)*u,y0+(sy-y0)*u-Math.sin(u*Math.PI)*140*g.K,P,ph0+t*16);}else if(t<fall){lie(c,tx,sy,P);if(t<T1+.08)fxStar(c,tx+4*P,sy-P,P,1,'y');}else{const u=(t-fall)/.65;spin(c,tx+(k%2?1:-1)*(u*50+k*4)*g.K,sy+u*u*90*g.K-Math.sin(Math.min(1,u*2.5)*Math.PI)*14*g.K,P,ph0+t*14);}}});}},
 /* Blue Ribbon: a pop of blue confetti bursts from the new fruit, five pieces for every charm you own (this one included); each piece tumbles, flashing light and dark as it turns, and flutters down */
 ribbon(A,x,y,r){const n=Math.max(1,Math.min(8,A.SD.nch||1))*5,K=A.g.K,S=[],CL=[['b','B'],['j','b'],['b','j'],['w','j']];for(let k=0;k<n;k++){const a=-Math.PI/2+(Math.random()-.5)*2.5,v=(340+Math.random()*360)*K;S.push({ox:Math.cos(a)*r*.6,oy:Math.sin(a)*r*.6,vx:Math.cos(a)*v,vy:Math.sin(a)*v,ph:Math.random()*6,sp:6+Math.random()*8,sw:(6+Math.random()*8)*K,cl:CL[k%7===6?3:k%3===2?2:k%2],T:.95+Math.random()*.35,vh:Math.random()<.5});}
  fxAd(A,{k:'fn',x,y,T:1.3,fa:.65,cv:{},d:(c,q,g)=>{const P=g.P,t=q.t,cx=fq(x,P),cy=fq(y,P),cells=new Map();
   for(const o of S){if(t>o.T)continue;const e=(1-Math.exp(-4*t))/4,px=o.ox+o.vx*e+Math.sin(t*5+o.ph)*o.sw*Math.min(1,t*3),py=o.oy+o.vy*e+95*K*t*t,i=Math.round(px/P),j=Math.round(py/P),f=RMO?0:Math.floor(t*o.sp+o.ph)%4,col=o.cl[f<2?0:1];
    const sh=o.vh^(f>1)?(f%2?[[-1,0],[0,0],[1,0]]:[[-1,0],[0,0],[1,0],[-1,1],[0,1],[1,1]]):(f%2?[[0,-1],[0,0],[0,1]]:[[0,-1],[0,0],[0,1],[1,-1],[1,0],[1,1]]);for(const[a2,b2]of sh)cells.set((i+a2)+','+(j+b2),col);}
   fxBlobI(c,cx,cy,P,cells,q.cv);if(t<.12)fxStar(c,x,y-r*.6,P,t<.06?1:2,'b');}});},
 /* Pack Leader and Alpha: paw prints trot across the new fruit and off it, one trail for every pet you hold */
 pack(A,x,y,r){const n=Math.max(1,Math.min(4,A.SD.np||1)),PW=[[0,0,'N'],[1,0,'N'],[-1,0,'N'],[0,1,'N'],[1,1,'N'],[-1,1,'n'],[-2,-2,'N'],[0,-3,'N'],[2,-2,'N']];for(let m=0;m<n;m++){const y0=y-r*.35+m*r*.32,dir=m%2?-1:1;for(let k=0;k<7;k++){const px=x-dir*r*1.2+dir*k*r*.42,py=y0+(k%2?-5:5)*A.g.K-Math.sin(k/6*Math.PI)*r*.35,dl=m*.15+k*.09;fxAd(A,{k:'fn',x:px,y:py,T:.6,dl,fa:.45,d:(c,q,g)=>{const s2=q.t-dl<.05?g.P+1:g.P;fxSpD(c,px,py,s2,dir<0?fxMir(PW):PW);}});}}},
 /* Vintage and Keepsake: an old photo frame with sprocket holes closes round the new fruit, sepia and scratched, then develops back to colour; Heirloom frames it in a gold locket */
 /* Vintage, Keepsake (gold 0) and Heirloom (gold 1), v1.144.9 (the user: like the honey, not a square): the scoring fruit develops like an old photo, a sepia tint washing down it from the top and keeping its own shading ('color' blend inside the fruit), film grain and a scratch flickering on it at 8 fps; it rides the fruit as it rolls and fades out in three dithered steps. Heirloom's tint is gold, with a glint */
 vintage(A,x,y,r,gold,f){const T1=1.3,fw=q=>{if(q.f){if(!q.f.dead&&(!A.live||A.live(q.f))){q.x=q.f.x;q.y=q.f.y;}else if(q.g0==null)q.g0=q.t;}return[q.x,q.y];};A.add({k:'fn',x,y,f,T:T1,fa:.8,d:(c,q,g)=>{const[x0,y0]=fw(q);if(q.g0!=null&&q.t-q.g0>.15)return;const P=g.P,t=q.t,x=fq(x0,P),y=fq(y0,P),R=Math.max(3,Math.round(r/P)),dv=Math.min(1,t/.35),ey=-R+Math.round(dv*(2*R+1)),fo=t>T1-.36?Math.ceil((T1-t)/.12)/3:1,fr=fst(t,8);
  const inn=(i,j)=>i*i+j*j<=R*R+.5,vis=(i,j)=>inn(i,j)&&!(fo<1&&FBY[((i+40)&3)*4+((j+40)&3)]/16>=fo);c.save();c.globalCompositeOperation='color';for(let j=-R;j<=Math.min(R,ey);j++)for(let i=-R;i<=R;i++)if(vis(i,j))fxR(c,x+i*P,y+j*P,P,gold?'#d9a520':'#a27a4e');c.globalCompositeOperation='source-over';
  c.globalAlpha=.22;for(let j=-R;j<=Math.min(R,ey);j++)for(let i=-R;i<=R;i++)if(vis(i,j))fxR(c,x+i*P,y+j*P,P,gold?'#fff1b0':j<-R*.3?'#f3dfb8':'#6b4a2c');
  if(dv<1){c.globalAlpha=.7;for(let i=-R;i<=R;i++)if(inn(i,ey))fxR(c,x+i*P,y+ey*P,P,gold?'#fff6b8':'#f6e7c8');}
  else if(!RMO){c.globalAlpha=.5*fo;for(let k=0;k<Math.max(2,R>>1);k++){const i=Math.round((fhs(fr*7+k,1)-.5)*2*R),j=Math.round((fhs(fr*7+k,2)-.5)*2*R);if(inn(i,j))fxR(c,x+i*P,y+j*P,P,gold?'#fff6b8':'#3b2614');}
   if(!gold&&fr%3===0){const sx=Math.round((fhs(fr,3)-.5)*R);for(let j=-R+1;j<R;j++)if(inn(sx,j))fxR(c,x+sx*P,y+j*P,P,'#f6e7c8');}
   if(gold){const gi=fr%6,gx=-R+1+gi,gy=-R+2+gi;for(const[a,b]of[[0,0],[1,-1],[-1,1]])if(inn(gx+a,gy+b))fxR(c,x+(gx+a)*P,y+(gy+b)*P,P,'#ffffff');}}c.restore();}});
  for(let k=0;k<6;k++)A.add({k:'sq',x:x+(Math.random()-.5)*r*1.6,y:y-r*.2,vy:-18-Math.random()*20,g:0,T:1+Math.random()*.4,col:gold?'h':k%2?'s':'c',fa:.4,sw:4,sf:3,ph:k,dl:.1});},
 /* Abacus and Polyculture: a two-rod abacus appears over the new fruit and its beads click across, one for every seed level (Polyculture: every seeded size) */
 abacus(A,x,y,r,poly){const n=Math.max(1,Math.min(16,poly?(A.SD.sz||1):(A.SD.n||1)));fxAd(A,{k:'fn',x,y,T:1.5,fa:.8,d:(c,q,g)=>{const P=g.P,t=q.t,W2=29,pop=t<.06?.6:t<.12?1.1:1,x0=fq(x-W2/2*P,P),y0=fq(y-r-18*g.K,P),R=(i,j,col,w=1,h=1)=>fxR(c,x0+i*P,y0+j*P,P,col,w,h);if(pop<1){c.save();c.translate(x,y0);c.scale(pop,pop);c.translate(-x,-y0);}
   R(-2,-7,'k',W2+4,16);R(-1,-6,'N',W2+2,14);R(1,-4,'c',W2-2,10);R(-1,-6,'n',W2+2,1);R(-1,7,'n',W2+2,1);R(-1,-6,'E',1,13);for(const j of[-2,3])R(1,j,'d',W2-2,1);for(const[i,j]of[[-1,-6],[W2,-6],[-1,7],[W2,7]])R(i,j,'Y');
   const cols=['r','o','y','g','t','b','P','m'],DK={r:'R',o:'N',y:'Y',g:'G',t:'G',b:'B',P:'V',m:'R'};for(let k=0;k<n;k++){const row=k<8?0:1,kk=k%8,st=Math.min(1,Math.max(0,(t-.18-k*.07)/.08)),home=W2-3-(7-kk)*0-kk*3,dest=2+kk*3,bx=Math.round(home+(dest-home)*st),by=row?3:-2,col=cols[kk];const cells=new Map([['0,-1',col],['-1,0',col],['0,0',col],['1,0',DK[col]],['0,1',DK[col]],['-1,-1','w'],['1,-1',col],['-1,1',col],['1,1',DK[col]]]);fxBlob(c,x0+bx*P,y0+by*P,P,cells);if(st>.99&&t-.26-k*.07<.06)fxStar(c,x0+(bx-2)*P,y0+(by-2)*P,P,1,'w');}if(pop<1)c.restore();}});}};
FXM.snack=FXM.hoard;FXM.play=FXM.nurs;FXM.hcomb=FXM.pcount;FXM.skyscr=FXM.sky;FXM.alpha=FXM.pack;FXM.keep=FXM.vintage;FXM.heir=(A,x,y,r,_,f)=>FXM.vintage(A,x,y,r,1,f);FXM.poly=(A,x,y,r)=>FXM.abacus(A,x,y,r,1);

/* The Padlock on the tool bar: chains cross the tools in an X, link by link, then the padlock drops onto them and the bar dims. Phase 2: it shakes and the charge bursts out of the tools in teal sparks. Beaten: a key flies in and turns, the padlock springs open and drops, and the chains fall away */
function fxLockBar(c,W,H,s,t){const P=3,BP=4,age=s.age||0,u=Math.min(1,age/.8),dead=s.dnt!=null,dn=dead?s.dnt:0;
 c.globalAlpha=(dead?Math.max(0,1-dn/.8):Math.min(1,age/.4))*.3;c.fillStyle=FXP.x;c.fillRect(0,0,W,H);
 const fall=dead&&dn>.6?(dn-.6)*(dn-.6)*900:0,sh=(s.p2t!=null&&s.p2t<.6)?(fst(t,20)%2?P:0):0;c.globalAlpha=dead?Math.max(0,1-(dn-.6)/.5):1;
 for(const[x0,y0,x1,y1]of[[2,5,W-2,H-5],[2,H-5,W-2,5]]){const len=Math.hypot(x1-x0,y1-y0),n=Math.floor(len/(2*P)),m=Math.round(n*u);for(let k=0;k<m;k++){const v=k/n,x=x0+(x1-x0)*v,y=y0+(y1-y0)*v+fall+sh;if(k%2){fxR(c,x-P,y-P,P,'k',3,3);fxR(c,x,y,P,'d');}else{fxR(c,x-P,y,P,'k',3,1);fxR(c,x,y-P,P,'k',1,3);fxR(c,x,y,P,'s');}}}
 c.globalAlpha=1;const lu=Math.min(1,Math.max(0,(age-.6)/.35)),ly=H/2+26-(lu<1?Math.round(Math.pow(1-lu,2)*70):0)+(dead&&dn>.65?Math.pow(dn-.65,2)*900:0),shk=s.p2t!=null&&s.p2t<.6?(fst(t,20)%2?BP:-BP)/2:0;
 if(lu>0&&ly<H+60)fxS(c,dead&&dn>.5?'lockO':'lock',W/2+shk,ly,BP);
 if(dead&&dn<.62){const k=Math.min(1,dn/.5),kx=-30+(W/2+18+30)*k;fxS(c,'key',kx,H/2-4,BP,{ay:.5,r:Math.min(3,Math.floor(dn*8))%4});}
 if(s.p2t!=null&&s.p2t<.9){const q=s.p2t/.9;for(let k=0;k<18;k++){const a=k*.35,x=W/2+Math.cos(a)*q*W*.48,y=H/2+Math.sin(a)*q*H*.7-q*q*30;c.globalAlpha=Math.max(0,1-q);fxR(c,x,y,P,k%3?'t':'w');}c.globalAlpha=1;}
 if(!dead&&lu>=1&&(t%3.3)<.2)fxStar(c,W/2-14,ly-46,P,[1,2,1][Math.min(2,Math.floor((t%3.3)/.07))],'y');}
function fxLockSync(){const g=G.g,S0=g&&g.fx&&g.fx.S,s=S0&&(S0.B_lock&&S0.B_lock.p>0?S0.B_lock:S0.M_lock),pw=document.getElementById('pw'),tb=document.getElementById('tb');let cv=document.getElementById('lkc');
 if(!s||!(s.p>0)||(G.state!=='play'&&G.state!=='pause')||!tb||!pw){if(cv)cv.hidden=true;return;}
 if(!cv){cv=document.createElement('canvas');cv.id='lkc';cv.style.cssText='position:absolute;pointer-events:none;z-index:5';pw.appendChild(cv);if(getComputedStyle(pw).position==='static')pw.style.position='relative';}
 cv.hidden=false;const r=tb.getBoundingClientRect(),pr=pw.getBoundingClientRect(),dp=devicePixelRatio||1,w=Math.round(r.width),h=Math.round(r.height);if(!w||!h)return;cv.style.left=(r.left-pr.left)+'px';cv.style.top=(r.top-pr.top)+'px';cv.style.width=w+'px';cv.style.height=h+'px';if(cv.width!==w*dp||cv.height!==h*dp){cv.width=w*dp;cv.height=h*dp;}
 const c=cv.getContext('2d');c.setTransform(dp,0,0,dp,0,0);c.clearRect(0,0,w,h);c.imageSmoothingEnabled=false;fxLockBar(c,w,h,s,g.fx.t);}
Object.assign(FXD,{swflA:`
...kk.kk..
..kiikiik.
..kijkijk.
..kjjkjjk.
.kkkkkkkkk.
kDdDdDDkrrk
kDDDDDDkrrk
.kkkkkkkkk.
..k.k..k...`,swflB:`
..........
..........
..........
kkkk......
kiijkkkkkk.
kjjDdDDkrrk
.kDDDDDkrrk
.kkkkkkkkk.
..k.k..k...`,swwsA:`
.......kk.kk..
......kiikiik.
......kijkijk.
.kkkkk.kjkjkk.
kYkykyykYYYkkk
kykykyykYYYkrk
.kykykkkkYkkk.
..kkkk.k.k.k..
.k............`,swwsB:`
..............
..............
..............
.kkkkk.kkk....
kYkykyykiijkkk
kykykyykjjYkrk
.kykykkkkYkkk.
..kkkk.k.k.k..
.k............`,swmqA:`
...kk.......
..kiik......
..kijk....k.
.kkkkk...k..
kddDdkkkkkkkk
.kkkkkk..k...
..k.k.k...k..
.k..k..k...k.
k...k...k....`,swmqB:`
............
............
............
..........k.
kkkkkk...k..
kddDdiikkkkkk
.kkkijkk.k...
..k.kkk...k..
.k..k..k...k.`,swmoA:`
..k.....k..
...k...k...
.kkkk.kkkk.
kEnEEkEEnEk
kEEnENEnEEk
.kEEENEEEk.
..kEkNkEk..
..kk.k.kk..`,swmoB:`
..k.....k..
...k...k...
....k.k....
...kEkEk...
..kEnNnEk..
..kEENEEk..
...kkNkk...
....k.k....`,swdrA:`
...kkk.kkk.....
..kijjkijjk....
...kkkkkkkkk.k.
kBtBtBtBtttkkbk
...kkkkkkkkk.k.
..kijjkijjk....
...kkk.kkk.....`,swdrB:`
...............
...kkkk.kkkk...
..kiijjkiijjk..
kBtBtBtBtttkkbk
..kiijjkiijjk..
...kkkk.kkkk...
...............`,swlcA:`
...kk..........
..kGGk.kkkk....
..kGgGkknnnk...
...kGgGknNnnk..
.kkkkGkkkkkkkk.
kgGgGgGgGgkggbk
.kGGGGGGGGkgggk
..kkkkkkkkkkkk.
....kk...k..k..`,swlcB:`
...kk..........
..kGGk.........
..kGgGk........
...kGgGkkkkkk..
.kkkkGknnNnnkk.
kgGgGgGgGgkggbk
.kGGGGGGGGkgggk
..kkkkkkkkkkkk.
....kk...k..k..`,swbtA:`
k.k...k.k
.k.kkk.k.
...kDk...
k.kbBbk.k
.kbtBBBk.
k.ktBBBk.k
.kktBBBkk.
k.kkBBkk.k
...kkk...`,swbtB:`
.k.....k.
k.kkkkk.k
...kDk...
.kkbBbkk.
k.btBBBk.k
.kktBBBkk
k.ktBBBk.k
.k.kBBk.k.
...kkk...`,swckA:`
k.........k
.k.......k.
..k.....k..
...k...k...
....kkk....
...kNNNk...
..k.knk.k..
...kNnNk...
.kkknNnkkk.
kEEkNnNkEEk
.kEkNnNkEk.
..kEkNkEk..
...kk.kk...
..k.....k..
.k.......k.`,swckB:`
k.........k
.k.......k.
..k.....k..
...k...k...
....kkk....
...kNNNk...
..k.knk.k..
...kNnNk...
...knNnk...
.kkkNnNkkk.
.kEkNnNkEk.
.kEkkNkkEk.
.kEk...kEk.
..k.....k..
..k.....k..`,swspA:`
.k.......k.
k.k..k..k.k
...k.k.k...
k...kkk...k
.kkkDDDkkk.
...kDrDk...
.kkkDDDkkk.
k..kDrDk..k
...kDDDk...
..k.kkk.k..
.k.......k.`,swspB:`
k.........k
.k...k...k.
..k..k..k..
.k..kkk..k.
k.kkDDDkk.k
...kDrDk...
k.kkDDDkk.k
.k.kDrDk.k.
...kDDDk...
.k..kkk..k.
k.........k`}); /* The Swarm (v1.108): fly, wasp, mosquito, moth, dragonfly and locust side-on facing right (frames A wings up, B down), beetle, cricket and spider top-down facing up */
/* The Swarm (v1.108): kinds (k = sprite key after 'sw', 'gn' a two-cell gnat), their jitter, the noise table and the field of specks */
const SWK=['gn','gn','gn','gn','fl','fl','fl','ws','ws','mq','mq','mo','mo','lc','dr'],SWK2=['gn','gn','gn','fl','fl','ws','ws','ws','ws','mq','mo','mo','lc','lc','dr'],SWJ={gn:1400,fl:1100,ws:900,mq:1000,mo:1300,lc:700,dr:500},SWN=(()=>{const a=new Float32Array(4096);for(let i=0;i<4096;i++)a[i]=Math.random();return a;})();
function swN(x,y){const xi=Math.floor(x),yi=Math.floor(y);let u=x-xi,v=y-yi;u=u*u*(3-2*u);v=v*v*(3-2*v);const i0=xi&63,i1=(xi+1)&63,j0=(yi&63)<<6,j1=((yi+1)&63)<<6,a=SWN[j0+i0],b=SWN[j0+i1],c=SWN[j1+i0],d=SWN[j1+i1];return a+(b-a)*u+(c-a+(a-b-c+d)*u)*v;}
function swC(h,a){return((a<<24)|(parseInt(h.slice(5,7),16)<<16)|(parseInt(h.slice(3,5),16)<<8)|parseInt(h.slice(1,3),16))>>>0;}
const SWC={b:[swC('#1a1320',240),swC('#1a1320',240),swC('#2b2116',240),swC('#24331a',235),swC('#3d2a52',235)],am:swC('#c98a1a',240),rd:swC('#c8243a',240),wg:swC('#d7e0ee',190)};
/* sprite cache with mirrored copies, drawn straight (no save/restore: 100+ a frame) */
const SWI={};function swIm(k,fl){const id=k+(fl?'f':'');if(SWI[id])return SWI[id];const im=fxI('sw'+k);if(!fl)return SWI[id]=im;const cv=document.createElement('canvas');cv.width=im.width;cv.height=im.height;const x=cv.getContext('2d');x.scale(-1,1);x.drawImage(im,-im.width,0);return SWI[id]=cv;}
/* the cloud: centre and size; it roams over the jar as the old gnat cloud did, bigger in phase 2 */
function swHd(g,s,l){const K=g.K,t=s.age||0,p2=s.p2t!=null,hw=(g.R-g.L)*(.2+.06*(s.h||0))*(p2?1.35:1);return{x:g.L+(g.R-g.L)*(.5+.3*Math.sin(t*.45)),y:fxRim(g)-85*K+Math.sin(t*.8)*18*K,hw,hh:hw*.6};}
/* the field: one speck per charm cell over the whole screen, redrawn 12 times a second into a small canvas and blitted at the cell size. Density = the face, then the invasion that spreads out from it with the score (s.h), times drifting noise so gaps open and close; each step every cell rolls again, so the swarm churns */
function swField(g,s,t){const P=g.P,K=g.K,sw=g.sw||((x,y)=>[x,y]),oy=typeof G!=='undefined'&&G.ovY?G.ovY:0,x0=fq(sw(0,0)[0],P)-P,y0=fq(sw(0,-oy)[1],P)-P,w=Math.ceil((sw(g.W,0)[0]-x0)/P)+2,h=Math.ceil((g.H-y0)/P)+2;
 if(!s.fc){s.fc=document.createElement('canvas');}if(s.fc.width<w||s.fc.height<h){s.fc.width=w;s.fc.height=h;s.fd=null;}if(!s.fd)s.fd=s.fc.getContext('2d').createImageData(s.fc.width,s.fc.height);const D=new Uint32Array(s.fd.data.buffer),W2=s.fd.width;D.fill(0);s.fx=x0;s.fy=y0;s.fw=w;s.fh=h;
 const H=s.hd,dn=s.dnt,p2=s.p2t!=null,he=Math.pow(s.h||0,1.5),st=s.fs,Dn=Math.max(1,Math.hypot(g.R-g.L,g.bot-H.y)),pk=p2?.6:.54,sc=1,fo=1,kk=dn!=null?dn*2.4:-1,s1=70*K,s2=28*K,t1=t*.35,t2=t*.6;let jn=0,jt=0;
 const bw=(w>>1)+2,bh=(h>>1)+2;if(!s.nb||s.nb.length<bw*bh){s.nb=new Float32Array(bw*bh);s.db=new Float32Array(bw*bh);s.rb=new Float32Array(bw*bh);}const NB=s.nb,DB=s.db,RB=s.rb,P2=2*P;
 for(let bj=0;bj<bh;bj++){const wy=y0+bj*P2+P*.5;for(let bi=0;bi<bw;bi++){const wx=x0+bi*P2+P*.5,k=bj*bw+bi,n=.5+(.6*swN(wx/s1+t1,wy/s1+t1*.25)+.4*swN(wx/s2-t2,wy/s2+t2*.4)-.5)*1.7,dx=(wx-H.x)/Dn,dy=(wy-H.y)/Dn*(wy<H.y?1.6:1),rc=Math.sqrt(dx*dx+dy*dy)+.35*(n-.5);NB[k]=n;RB[k]=rc;DB[k]=Math.min(1,Math.max(0,(he*1.3-rc)/.3+.5))*Math.min(1,Math.max(0,(n-.05)/.5))*pk;const cu=(wx-H.x)/H.hw,cv=(wy-H.y)/H.hh,ce=Math.sqrt(cu*cu+cv*cv)+.7*(n-.5);if(ce<1.1)DB[k]=Math.max(DB[k],Math.min(1,(1.1-ce)/.45)*(.3+.35*n));}}
 for(let j=0;j<h;j++){const wy=y0+j*P,inJ=wy>g.top&&wy<g.bot,rw=(j>>1)*bw;for(let i=0;i<w;i++){const wx=x0+i*P,ij=inJ&&wx>g.L&&wx<g.R,k=rw+(i>>1),rc=RB[k];let d=DB[k],col=0;
   if(kk>=0){if(rc<kk){d=0;col=0;}else if(rc<kk+.14)d=Math.min(1,d*1.5+.3);}if(col>0){D[j*W2+i]=col;continue;}if(col<0)d=1;if(ij)jt++;if(d<=0)continue;const hs=Math.imul(i*73856093^j*19349663^st*83492791,2654435761)>>>0;if((hs&1023)<d*1024){D[j*W2+i]=(hs>>>12)%50===0?(p2?SWC.rd:SWC.am):SWC.b[(hs>>>16)%5];if(ij)jn++;if(j>0&&((hs>>>20)&3)<2&&!D[(j-1)*W2+i])D[(j-1)*W2+i]=SWC.wg;}}}
s.cov=jt?jn/jt:0;s.fc.getContext('2d').putImageData(s.fd,0,0);}
/* The Swarm (v1.108, the user's ask: the big bugs only fly past, and worms, centipedes, crickets and other bugs crawl in the jar, like the Leech's babies): fly-past kinds, speeds, wobble */
const SWF=['fl','fl','ws','mq','mo','lc','dr'],SWF2=['fl','ws','ws','ws','mo','lc','dr'],SWV={fl:150,ws:130,mq:90,mo:70,lc:110,dr:220},SWA={fl:8,ws:6,mq:10,mo:14,lc:18,dr:4},SWCK=['worm','cent','crk','btl','ant','worm','spd','crk','cent','btl','worm','ant','crk','cent','btl','worm','spd'];
/* big bugs cross the screen once, side to side with a wobble, more often as the score climbs */
function swFp(g,s,dt){const K=g.K,sw=g.sw||((x,y)=>[x,y]),X0=sw(0,0)[0],X1=sw(g.W,0)[0],Y0=sw(0,84*K)[1],p2=s.p2t!=null;s.fp=s.fp||[];if(s.dnt==null){s.ft=(s.ft==null?.8:s.ft)-dt;if(s.ft<=0){s.ft=(.35+Math.random()*(2.4-2*(s.h||0)))*(p2?.7:1);const L=p2?SWF2:SWF,k=L[(Math.random()*L.length)|0],d=Math.random()<.5?1:-1;s.fp.push({k,d,x:d>0?X0-40:X1+40,y:Y0+Math.random()*(g.bot-Y0-30*K),v:SWV[k]*(.8+Math.random()*.4)*K,ph:Math.random()*9,am:SWA[k]*K});}}
 for(const q of s.fp){q.x+=q.d*q.v*dt*(s.dnt!=null?2.5:1);q.ph+=dt;q.yy=q.y+Math.sin(q.ph*(q.k==='mo'?7:3))*q.am;}s.fp=s.fp.filter(q=>q.d>0?q.x<X1+50:q.x>X0-50);}
/* crawlers in the jar, over the fruit and the glass (under the swarm's specks): worms inching, centipedes, crickets that hop, beetles, a line of ants, spiders on a thread from the rim; they come in from the walls and floor, more with the score, and flee and fade when it is beaten */
function swCr(g,s,dt){const P=fxBP(g),K=g.K,dn=s.dnt,p2=s.p2t!=null,rim=fxRim(g),x0=g.L+5*P,x1=g.R-5*P,y0=rim+8*P,y1=g.bot-4*P,n=dn!=null?0:Math.min(SWCK.length,Math.round(4+(s.h||0)*10+(p2?3:0)));s.cw=s.cw||[];
 if(dn==null&&s.cw.length<n){s.cs=(s.cs||0)-dt;if(s.cs<=0){s.cs=.6;const k=SWCK[s.cw.length],e=Math.random()*3|0,o={k,ph:Math.random()*9,tr:[],al:0};if(k==='spd'){o.x=x0+Math.random()*(x1-x0);o.y=rim;}else{o.x=e===0?g.L-2*P:e===1?g.R+2*P:x0+Math.random()*(x1-x0);o.y=e===2?g.bot+2*P:y0+(y1-y0)*(.3+Math.random()*.7);o.a=e===0?0:e===1?Math.PI:-Math.PI/2+(Math.random()-.5);}s.cw.push(o);}}
 for(const o of s.cw){o.al=dn!=null?Math.max(0,o.al-dt/.6):Math.min(1,o.al+dt*2);const fl=dn!=null?3:1;
  if(o.k==='spd'){o.t=(o.t||0)+dt;const L=(y1-rim)*(.2+.22*(1-Math.cos(o.t*.55+o.ph)));o.y=rim+(dn!=null?L*Math.max(0,1-dn*1.6):L);continue;}
  if(o.k==='crk'){if(o.hp>0){o.hp-=dt*fl;const u=Math.min(1,1-o.hp/.28);o.x=o.hx0+(o.hx1-o.hx0)*u;o.y=o.hy0+(o.hy1-o.hy0)*u;o.z=Math.sin(u*Math.PI);if(o.hp<=0)o.z=0;continue;}
   o.hc=(o.hc==null?Math.random()*1.5:o.hc)-dt*fl;if(o.hc<=0){o.hc=1.1+Math.random()*2;o.hp=.28;o.hx0=o.x;o.hy0=o.y;const cx=(x0+x1)/2,cy=(y0+y1)/2,out=o.x<x0||o.x>x1||o.y<y0||o.y>y1,a=out?Math.atan2(cy-o.y,cx-o.x):Math.random()*6.283,d=(22+Math.random()*30)*K;o.hx1=Math.max(g.L+2*P,Math.min(g.R-2*P,o.x+Math.cos(a)*d));o.hy1=Math.max(rim+4*P,Math.min(g.bot-2*P,o.y+Math.sin(a)*d));o.a=Math.atan2(o.hy1-o.y,o.hx1-o.x);}continue;}
  const sp=(o.k==='worm'?10*(.25+.75*Math.max(0,Math.sin(s.age*4+o.ph))):o.k==='cent'?24:o.k==='ant'?22:14)*K*fl;o.a+=(Math.sin(s.age*1.3+o.ph*3)+Math.sin(s.age*.7+o.ph))*dt*.9;
  if(o.x<x0||o.x>x1||o.y<y0||o.y>y1){let d=Math.atan2((y0+y1)/2-o.y,(x0+x1)/2-o.x)-o.a;d=Math.atan2(Math.sin(d),Math.cos(d));o.a+=d*Math.min(1,dt*2.5);}
  o.x+=Math.cos(o.a)*sp*dt;o.y+=Math.sin(o.a)*sp*dt;const h=o.tr[0];if(!h||Math.abs(o.x-h.x)+Math.abs(o.y-h.y)>P*.5){o.tr.unshift({x:o.x,y:o.y});if(o.tr.length>90)o.tr.length=90;}}
 if(dn!=null&&dn>.7)s.cw.length=0;}
/* a point d along a crawler's trail (points about half a cell apart), and the direction there */
function swTP(o,d,P){const T=o.tr;if(!T.length)return{x:o.x,y:o.y,tx:Math.cos(o.a||0),ty:Math.sin(o.a||0)};const i=Math.min(T.length-1,Math.round(d/(P*.5))),p=T[i],q=T[Math.max(0,i-2)],r=T[Math.min(T.length-1,i+2)];let tx=q.x-r.x,ty=q.y-r.y;const m=Math.hypot(tx,ty);if(m<.01){tx=Math.cos(o.a||0);ty=Math.sin(o.a||0);}else{tx/=m;ty/=m;}return{x:p.x,y:p.y,tx,ty};}
function swCrD(c,g,s,t){if(!s.cw||!s.cw.length)return;const P=fxBP(g),rim=fxRim(g),R=(x,y,col,w=1,h=1)=>fxR(c,x,y,P,col,w,h),qt=a=>((Math.round((a+Math.PI/2)/(Math.PI/2))%4)+4)%4,lf=fst(t,12);c.save();c.beginPath();c.rect(g.L,rim-30*P,g.R-g.L,g.bot-rim+30*P);c.clip();
 for(const o of s.cw){const al=Math.ceil(o.al*3)/3*s.p;if(al<=0)continue;c.globalAlpha=al;
  if(o.k==='worm'){const pts=[];let d=0;for(let i=0;i<11;i++){pts.push(swTP(o,d,P));d+=P*1.3*(1+.3*Math.sin(t*4+o.ph-i*.7));}for(const p of pts)R(p.x-2*P,p.y-2*P,'k',4,4);pts.forEach((p,i)=>{R(p.x-P,p.y-P,i===0?'#f2a7aa':i===3||i===4?'#b8405a':i%2?'#e48b93':'#d4707b',2,2);if(i!==3&&i!==4)R(p.x-P,p.y-P,'#ffc9c9');});}
  else if(o.k==='cent'){const pts=[];for(let i=0;i<13;i++)pts.push(swTP(o,i*P*1.6,P));pts.forEach((p,i)=>{if(!i)return;const nx=-p.ty,ny=p.tx,sw=((lf+i)%2?1:-1)*.9*P;for(const sd of[-1,1]){R(p.x+nx*sd*2.4*P+p.tx*sw*sd,p.y+ny*sd*2.4*P+p.ty*sw*sd,'k');R(p.x+nx*sd*3.3*P+p.tx*sw*sd*1.4,p.y+ny*sd*3.3*P+p.ty*sw*sd*1.4,'#f0a04b');}});const h=pts[0];for(const sd of[-1,1]){R(h.x+h.tx*2.2*P-h.ty*sd*1.2*P,h.y+h.ty*2.2*P+h.tx*sd*1.2*P,'k');R(h.x+h.tx*3.4*P-h.ty*sd*2.2*P,h.y+h.ty*3.4*P+h.tx*sd*2.2*P,'k');}for(const p of pts)R(p.x-2*P,p.y-2*P,'k',4,4);pts.forEach((p,i)=>{R(p.x-P,p.y-P,i===0?'#4a160c':'#8a3418',2,2);R(p.x-P,p.y-P,i===0?'#7a2a16':'#c4582a');});}
  else if(o.k==='ant'){for(let j=0;j<5;j++){const p=swTP(o,j*P*6,P),nx=-p.ty,ny=p.tx,sw=((lf+j)%2?1:-1)*.7*P;for(const sd of[-1,1])R(p.x+nx*sd*1.6*P+p.tx*sw*sd,p.y+ny*sd*1.6*P+p.ty*sw*sd,'k');R(p.x-p.tx*1.6*P-P,p.y-p.ty*1.6*P-P,'k',2,2);R(p.x-p.tx*1.6*P-P,p.y-p.ty*1.6*P-P,'#6e3a22');R(p.x,p.y,'k');R(p.x+p.tx*1.3*P,p.y+p.ty*1.3*P,'k');}}
  else if(o.k==='btl')fxS(c,'swbt'+(lf%2?'A':'B'),o.x,o.y,P,{r:qt(o.a||0),ay:.5});
  else if(o.k==='crk'){const z=(o.z||0)*6*P;if(z>0){c.globalAlpha=al*.35;R(o.x-2*P,o.y,'k',4,1);c.globalAlpha=al;}fxS(c,'swck'+(o.hp>0?'B':'A'),o.x,o.y-z,P,{r:qt(o.a||0),ay:.5});}
  else if(o.k==='spd'){c.fillStyle='#ece8f4';c.fillRect(fq(o.x,P)-.5,rim,1.5,o.y-rim);fxS(c,'swsp'+(fst(t+o.ph,5)%2?'A':'B'),o.x,o.y,P,{ay:.15});}}
 c.restore();}

/* v1.129 fused scenes for the fusion rule bends (step 3, batch 1). Rim objects on the boss grid (Q), in-jar effects on the charm grid (P). Built as cell maps each frame (fxBlob outlines them) */
const FXDC=new Map(),fxDCv=(c,key,x,y,w,h,fn)=>{const T=c.getTransform(),sx=Math.hypot(T.a,T.b)||1,k=key+'|'+Math.round(x)+'|'+Math.round(y)+'|'+Math.round(w)+'|'+Math.round(h)+'|'+sx.toFixed(3);let cv=FXDC.get(k);if(cv){FXDC.delete(k);FXDC.set(k,cv);}else{if(FXDC.size>160)FXDC.delete(FXDC.keys().next().value);cv=document.createElement('canvas');cv.width=Math.max(1,Math.ceil(w*sx));cv.height=Math.max(1,Math.ceil(h*sx));const x2=cv.getContext('2d');x2.setTransform(sx,0,0,sx,-x*sx,-y*sx);fn(x2);cv.sx=sx;FXDC.set(k,cv);}return cv;},fxDC=(c,key,x,y,w,h,fn)=>{c.drawImage(fxDCv(c,key,x,y,w,h,fn),x,y,w,h);}; /* v1.138: a full-jar dither (a glow, a light column) drawn once per state into an image at the canvas's scale */
/* v1.138 (the user: after tabbing out and back a boss jar stayed slow until the next jar): Chrome hibernates canvases in a background tab and the big offscreen caches (arena scenery, clouds, boss bodies) can come back slow to draw. On return every cache is dropped so it is rebuilt fresh: the keyed stores are emptied, and every scene's own cached canvases are swapped for fresh copies (their contexts rebound), so no scene finds one missing */
function fxFlush(){for(const o of[FXSC,FXCC])for(const k in o)delete o[k];for(const m of[FZC,FXDC])m.clear();if(typeof JAC!=='undefined')for(const k in JAC)delete JAC[k];if(typeof VGC!=='undefined')VGC.clear();if(typeof ORB!=='undefined')ORB.clear();if(typeof ORDC!=='undefined')ORDC.k=null;
 const nw=new Map(),cp=cv=>{if(nw.has(cv))return nw.get(cv);const n=document.createElement('canvas');n.width=cv.width;n.height=cv.height;if(cv.width&&cv.height)n.getContext('2d').drawImage(cv,0,0);nw.set(cv,n);return n;},
  fix=(v,d)=>{if(v instanceof HTMLCanvasElement)return cp(v);if(v instanceof CanvasRenderingContext2D){const n=cp(v.canvas).getContext('2d');n.imageSmoothingEnabled=v.imageSmoothingEnabled;return n;}if(d<2&&v&&typeof v==='object'&&(Array.isArray(v)||v.constructor===Object))for(const k in v){const w=v[k];if(w&&typeof w==='object')v[k]=fix(w,d+1);}return v;};
 for(const id in FXS){const S=FXS[id];for(const k of['_b','_fc','_s','_h'])if(S[k])S[k]=null;}const A=FXC;if(A&&A.S)for(const id in A.S){const s=A.S[id];if(!s)continue;for(const k in s){const v=s[k];if(v&&typeof v==='object')s[k]=fix(v,0);}}}
const FZC=new Map(),fzC=(c,key,x,y,Q,mk)=>{key+='|'+Q;let o=FZC.get(key);if(o){FZC.delete(key);FZC.set(key,o);}if(!o){if(FZC.size>1500)FZC.delete(FZC.keys().next().value);const m=mk();let a=1e9,b=1e9,e=-1e9,f=-1e9;for(const k of m.keys()){const[i,j]=k.split(',').map(Number);a=Math.min(a,i);b=Math.min(b,j);e=Math.max(e,i);f=Math.max(f,j);}const cv=document.createElement('canvas');cv.width=(e-a+3)*Q;cv.height=(f-b+3)*Q;fxBlob(cv.getContext('2d'),(1-a)*Q,(1-b)*Q,Q,m);o={cv,dx:(a-1)*Q,dy:(b-1)*Q};FZC.set(key,o);}c.drawImage(o.cv,fq(x,Q)+o.dx,fq(y,Q)+o.dy);}; /* a rim object's cells drawn once per state as an image (fxBlob per frame cost about 0.5 to 1 ms each) */
 const fzM=a=>{const m=new Map();for(const[i,j,c]of a)m.set(i+','+j,c);return m;},fzSh=(h,k)=>{const n=parseInt(h.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(k<0?v*(1+k):v+(255-v)*k)));return '#'+[n>>16,n>>8&255,n&255].map(v=>f(v).toString(16).padStart(2,'0')).join('');},
 fzDisc=(c,x,y,r,P,col,o)=>{const n=Math.max(1,Math.round(r/P)),cs=[];for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++)if(i*i+j*j<=n*n+n*.6)cs.push([i,j,(o&&i+j<=-n*.6)?fzSh(col,.35):(o&&i+j>=n*.6)?fzSh(col,-.25):col]);fxBlob(c,fq(x,P),fq(y,P),P,fzM(cs));},
 FZLF=(()=>{const u=[[-2,-6],[-1,-6],[1,-6],[2,-6]];for(let i=-3;i<=3;i++)u.push([i,-5],[i,-4]);for(let i=-2;i<=2;i++)u.push([i,-3]);for(let i=-1;i<=1;i++)u.push([i,-2]);u.push([0,-1]);const rot=[(x,y)=>[x,y],(x,y)=>[-y,x],(x,y)=>[-x,-y],(x,y)=>[y,-x]];return rot.map(f=>u.map(([x,y])=>{const[a,b]=f(x,y);return[a,b,x===0&&y>-5&&y<-1?'v':a+b>=3?'G':a+b<=-5?'l':'g'];}));})(), /* the four heart leaves of the clover, up, right, down, left; v = the vein */
 FZLC={n:{g:'g',G:'G',l:'l',v:'l'},s:{g:'y',G:'Y',l:'h',v:'h'},w:{g:'w',G:'w',l:'w',v:'w'}},
 FZLN=[['m','p'],['b','i'],['y','h'],['g','l']],FZJ='#9d0b3a',FZJ2='#d6336c';
Object.assign(FXS,{
 fclover:{x(g){return fq(fxRX('fclover',.8,60,g),fxBP(g));}, /* Four-Leaf Clover: a clover in a pot; a miss drops a leaf and the rest turn gold, a certain hit regrows it */
  tick(s,g,dt,A){const L=s.l,n=L.n||0;if(s.n==null||n<s.n){s.n=n;s.gone=-1;}if(n>s.n&&L.s){s.n=n;s.gone=s.gi=((s.gi==null?-1:s.gi)+1)%4;const Q=fxBP(g),x=FXS.fclover.x(g),y=fq(fxRim(g),Q),c0=FZLF[s.gone][9];A.add({k:'fn',x:x+c0[0]*Q,y:y-14*Q+c0[1]*Q,vx:c0[0]*12+(Math.random()-.5)*30,vy:-40,g:70,dr:1.2,T:2.4,fa:.75,sw:7,sf:4,ly:1,d:(c,q,g2)=>{const P=g2.P,r=fst(q.t,4)%4,cs=[[-1,-1,'g'],[1,-1,'g'],[-1,0,'g'],[0,0,'G'],[1,0,'g'],[0,1,'G']].map(([i,j,k])=>{const[a,b]=[[i,j],[-j,i],[-i,-j],[j,-i]][r];return[a,b,k];});fxBlob(c,fq(q.x,P),fq(q.y,P),P,fzM(cs));}});s.sw=.6;}else if(n>s.n)s.n=n;
   if(s.was&&!L.s&&s.gone>=0){s.rgi=s.gone;s.rg=.5;s.gone=-1;const Q=fxBP(g),x=FXS.fclover.x(g),y=fxRim(g)-14*Q;A.burst(x,y,['y','h','w'],14,{v:110,g:120,T:.55,ly:1});for(let k=0;k<4;k++)fxAd(A,{k:'star',x:x+(Math.random()-.5)*16*Q,y:y+(Math.random()-.7)*14*Q,T:.35,dl:k*.07,col:'y'});}s.was=!!L.s;if(s.rg>0)s.rg-=dt;if(s.sw>0)s.sw-=dt;if(s.hf>0)s.hf-=dt;},
  hit(s,o,A,g){s.sw=Math.max(s.sw||0,.4);s.hf=.25;},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.fclover.x(g),y=fq(fxRim(g),Q),L=s.l,cs=[],amp=s.sw>0?1:0,sx=RMO?0:Math.round(Math.sin(t*(amp?9:1.6))*(amp||.6));c.save();c.globalAlpha=s.p;
   for(let i=-3;i<=3;i++)cs.push([i,-3,i===-3||i===3?'F':'N'],[i,-4,i===-3?'f':'F']);for(let i=-2;i<=2;i++)cs.push([i,-1,i===-2?'F':'e'],[i,-2,i===-2?'F':'e']);
   for(let k=1;k<=9;k++)cs.push([Math.round(sx*k/9),-4-k,k%3?'G':'g']);cs.push([1,-8,'g'],[2,-9,'l'],[2,-8,'G']);
   const cx=sx,cy=-14;for(let q=0;q<4;q++){if(q===s.gone){const st=[[0,-1],[1,0],[0,1],[-1,0]][q];cs.push([cx+st[0],cy+st[1],'G']);continue;}let pal=L.s?'s':'n';let cl=FZLF[q];if(q===s.rgi&&s.rg>0){const u=(.5-s.rg)/.3;if(s.rg>.38)pal='w';else pal='s';cl=cl.filter(([a,b])=>Math.hypot(a,b)<=Math.max(1,Math.min(1,u)*7));}else if(s.hf>0&&!L.s&&fst(t,16)%2)pal='s';for(const[a,b,k]of cl)cs.push([cx+a,cy+b,FZLC[pal][k]]);}cs.push([cx,cy,L.s?'Y':'G']);
   fzC(c,'cl'+JSON.stringify(cs.length)+cs.map(q=>q[2]).join('')+sx+(s.gone)+(s.rg>0?Math.round(s.rg*20):''),x,y,Q,()=>fzM(cs));if(L.s&&!RMO){const f=fst(t,6);for(let k=0;k<3;k++){const a=(f*.9+k*2.1),r=8+((f+k)%3);fxStar(c,x+Math.cos(a)*r*Q+cx*Q,y+(cy+Math.sin(a)*r*.8)*Q,g.P,(f+k)%3,'y');}}c.restore();}},
 fgfin:{x(g){return fq(fxRX('fgfin',.22,56,g),fxBP(g));}, /* Grand Finale: a fireworks rack lights a tube per combo merge; when a combo of 3+ ends, a rocket goes up from each merge spot as it scores again */
  tick(s,g,dt,A){if(s.pf>0)s.pf-=dt;},
  ev(s,n,o,A,g){if(s.p<=0)return;if(n==='gfin'){s.pf=.6;const Q=fxBP(g),x=FXS.fgfin.x(g),y=fxRim(g)-10*Q;for(let k=0;k<4;k++)A.burst(x+(-4+k*3)*Q,y,['s','d','w'],5,{v:40,vy:-60,g:-30,T:.7,s:2});}
   if(n==='gfx'){const P=g.P,i=s.ri=((s.ri||0)+1)%4,cl=FZLN[i],x0=o.x,y0=o.y,tx=x0+(Math.random()-.5)*40*g.K,ty=Math.max(95*g.K,Math.min(y0-80*g.K,g.top-(95+Math.random()*60)*g.K)),Rm=(40+Math.random()*14)*g.K;A.add({k:'fn',x:x0,y:y0,T:.42,fa:1,ly:1,d:(c,q,g2)=>{const u=Math.min(1,q.t/q.T),e=1-(1-u)*(1-u),xx=x0+(tx-x0)*e,yy=y0+(ty-y0)*e;for(let k=1;k<=7;k++){const v=Math.max(0,e-k*.035),j=fhs(k,fst(q.t,24))-.5;fxR(c,x0+(tx-x0)*v+j*2*P,y0+(ty-y0)*v+2*P,P,k<3?'h':k<5?'y':k<6?'o':'R');}fxBlob(c,fq(xx,P),fq(yy,P),P,fzM([[0,-2,'w'],[0,-1,'r'],[1,-1,'R'],[0,0,'r'],[1,0,'R'],[0,1,'r'],[1,1,'R'],[-1,1,'D'],[2,1,'D']]));},end:(A2)=>{A2.add({k:'fn',x:tx,y:ty,T:1.1,fa:.55,ly:1,d:(c,q,g2)=>{const P2=g2.P,u=q.t/q.T,e=1-Math.pow(1-Math.min(1,u*1.6),3),Rr=Rm*e,dy=u>.4?(u-.4)*(u-.4)*140*g2.K:0,n=14,cs=new Map(),L2=u>.75?1:u>.55?2:4;for(let k=0;k<n;k++){const a=k/n*Math.PI*2+i*.2,ca=Math.cos(a),sa=Math.sin(a);for(let m=0;m<L2;m++){const rr=Rr-m*P2;if(rr<P2*2)continue;const key=Math.round(ca*rr/P2)+','+Math.round((sa*rr+dy*(1-m*.15))/P2);if(!cs.has(key))cs.set(key,m===0?(k%2?'w':'h'):m===1?cl[1]:cl[0]);}}fxBlob(c,fq(tx,P2),fq(ty,P2),P2,cs);if(u<.18)fxStar(c,tx,ty,P2,4,'h');}});A2.burst(tx,ty,['y','h',cl[1]],10,{v:50,g:60,T:1.3,ly:1});for(let k=0;k<6;k++)fxAd(A2,{k:'star',x:tx+(Math.random()-.5)*2*Rm,y:ty+(Math.random()-.2)*1.6*Rm,T:.3,dl:.3+k*.1,col:'h',ly:1});}});}},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.fgfin.x(g),y=fq(fxRim(g),Q),n=s.l.n||0,cs=[];c.save();c.globalAlpha=s.p;
   for(let i=-5;i<=5;i++){cs.push([i,-1,'N'],[i,-2,i%3===0?'N':'n'],[i,-3,'n'],[i,-4,'E']);}cs.push([-1,-3,'c'],[0,-3,'c'],[1,-3,'c'],[0,-2,'c'],[-1,-2,'c'],[1,-2,'c']);
   const tb=[[-5,5],[-2,6],[1,6],[4,5]],pf=s.pf>0;tb.forEach(([tx,h],k)=>{const[d0,l0]=FZLN[k];for(let j=0;j<h;j++){const yy=-5-j;cs.push([tx,yy,j===2?'w':l0],[tx+1,yy,j===2?'s':d0]);}cs.push([tx,-5-h,'k'],[tx+1,-5-h,'k']);});
   fzC(c,'gf',x,y,Q,()=>fzM(cs));tb.forEach(([tx,h],k)=>{const sx=x+(tx+.5)*Q,sy=y+(-6-h)*Q;fxR(c,sx,sy,Q,'D');if(n>k&&!pf){const f=fst(t+k*.13,12)%3;fxStar(c,sx,sy-Q,g.P,f,f%2?'y':'o');}});if(n>=3&&!pf&&!RMO&&fst(t,3)%2){fxStar(c,x-7*Q,y-9*Q,g.P,1,'h');fxStar(c,x+7*Q,y-10*Q,g.P,1,'h');}c.restore();}},
 fstill:{ /* Still Water: water lines spread from a fruit in the bottom third as it settles, and a calm ring hugs it */
  ev(s,n,o,A,g){if(n!=='still'||s.p<=0)return;const cy=o.y-o.r;A.add({k:'fn',x:o.x,y:cy,T:.75,fa:.35,ly:1,d:(c,q,g2)=>{const P=g2.P,u=q.t/q.T,cs=new Map(),add=(i,j,k)=>cs.set(i+','+j,k);for(const sd of[-1,1])for(let w=0;w<2;w++){const d0=Math.round((o.r/P)+2+u*7+w*3),y0=Math.round(o.r*.25/P)+w*2;for(let k=0;k<3;k++)add(sd*(d0+k),y0+(k===1?-1:0)*(w%2?0:0),k===1?'b':'i');}fxBlob(c,fq(q.x,P),fq(q.y,P),P,cs);if(u<.6){const m=Math.max(12,Math.round(o.r*6.3/P/1.5)),rr=o.r+P*(1+u*3);for(let k=0;k<m;k++){const a=k/m*Math.PI*2;fxR(c,q.x+Math.cos(a)*rr,q.y+Math.sin(a)*rr,P,k%2?'b':'w');}}}});}},
 fmania:{ /* Melon Mania: a festival string of 3 paper lanterns over the jar's first Watermelon; one lights for each ×2 merge, then the melon is harvested */
  tick(s,g,dt,A){const m=s.l.m;if(m){s.m=m;s.had=1;if(s.in==null)s.in=0;s.in=Math.min(1,s.in+dt*2.5);}else if(s.had){s.had=0;s.in=null;const o=s.m,P=g.P;if(o)for(let k=0;k<3;k++){const a=(-150+k*60)*Math.PI/180,lx=o.x+Math.cos(a)*(o.r+5*P),ly=o.y+Math.sin(a)*(o.r+5*P);A.add({k:'fn',x:lx,y:ly,vy:-70-k*15,vx:(k-1)*25,g:-40,T:1.3,fa:.5,ly:1,d:(c,q,g2)=>FXS.fmania.lan(c,q.x,q.y,fxBP(g2),1,q.t)});A.burst(o.x,o.y-o.r,['m','y','b','g','w'],18,{v:160,g:200,T:1,ly:1});}s.m=null;}if(s.fl>0)s.fl-=dt;},
  ev(s,n,o,A,g){if(s.p<=0)return;if(n==='mmel'){s.in=0;A.burst(o.f.x,o.f.y,['m','y','b','g','w'],16,{v:150,g:200,T:.8,ly:1});}if(n==='mmh'){s.fl=.35;const P=g.P,f=o.f,r=s.m?s.m.r:40;A.add({k:'fn',x:f.x,y:f.y,T:.4,fa:.2,ly:1,d:(c,q,g2)=>{const u=q.t/q.T,rr=r*(1+.35*u),m=Math.round(rr*6.3/g2.P/1.6);for(let i=0;i<m;i++){const a=i/m*Math.PI*2;fxR(c,f.x+Math.cos(a)*rr,f.y+Math.sin(a)*rr,g2.P,i%2?'m':'w');}}});}},
  lan(c,x,y,P,lit,t){const cs=[[0,0,'Y'],[-1,1,'Y'],[0,1,'Y'],[1,1,'Y']];for(let j=2;j<=6;j++)for(let i=-2;i<=2;i++){if((j===2||j===6)&&Math.abs(i)===2)continue;const rib=j===3||j===5,k=i===-1?'q':Math.abs(i)===2?'R':rib?'R':'r';cs.push([i,j,lit?{q:'h',R:'o',r:'y'}[k]:k]);}cs.push([-1,7,'Y'],[0,7,'Y'],[1,7,'Y'],[0,8,lit?'o':'R'],[0,9,lit?'o':'R']);fzC(c,'ln'+lit,x,y,P,()=>fzM(cs));},
  front(c,g,s,t){const m=s.m;if(s.p<=0||!m)return;const P=g.P,Q=fxBP(g),n=m.n==null?0:m.n,lit=3-n,e=s.in<.6?s.in/.6*1.18:1.18-(s.in-.6)/.4*.18,dy=(1-Math.min(1,e))*-60*g.K+(e>1?(e-1)*-20*g.K:0),R=m.r+9*P,pts=[];c.save();c.globalAlpha=s.p*Math.min(1,s.in*3);
   for(let a=-165;a<=-15;a+=8){const r2=a*Math.PI/180;pts.push([m.x+Math.cos(r2)*R,m.y+Math.sin(r2)*R*.92+dy]);}for(let i=1;i<pts.length;i++)fxLn(c,pts[i-1][0],pts[i-1][1],pts[i][0],pts[i][1],P,'N');for(let k=0;k<3;k++){const a=(-150+k*60)*Math.PI/180,sw=RMO?0:Math.round(Math.sin(t*2+k*1.7)*.8),lx=m.x+Math.cos(a)*R+sw*P,ly=m.y+Math.sin(a)*R*.92+dy,on=k<lit||m.h!=null;if(on){c.save();c.globalAlpha*=.45;for(let q=0;q<14;q++){const b=q/14*Math.PI*2+(RMO?0:fst(t,4)*.2);fxR(c,lx+Math.cos(b)*6*Q,ly+5*Q+Math.sin(b)*6*Q,Q,'h');}c.restore();}const fl=s.fl>0&&k===lit-1&&fst(t,16)%2;FXS.fmania.lan(c,lx,ly,Q,on?1:0,t);if(fl)fxR(c,lx-Q,ly+2*Q,Q,'w',3,4);}c.restore();}},
 fsmoo:{x(g){return fq(fxRX('fsmoo',.66,48,g),fxBP(g));}, /* Smoothie: a blender on the rim; a blended fruit swirls into the new fruit as juice and the blender whirrs and fills */
  tick(s,g,dt,A){if(s.sp>0)s.sp-=dt;if(s.lv==null)s.lv=0;},
  ev(s,n,o,A,g){if(n==='jar'){s.lv=0;return;}if(n!=='blend'||s.p<=0)return;const col=FRUIT[o.l][0],f=o.f,P=g.P;A.add({k:'fn',x:o.x,y:o.y,T:.22,fa:.1,ly:1,d:(c,q,g2)=>{const u=q.t/q.T;fzDisc(c,q.x,q.y,o.r*Math.pow(1-u,1.4),g2.P,col,1);}});const a0=Math.atan2(o.y-f.y,o.x-f.x),d0=Math.hypot(o.x-f.x,o.y-f.y);const fr0=o.r;A.add({k:'fn',x:f.x,y:f.y,T:.7,fa:.5,ly:1,d:(c,q,g2)=>{const P=g2.P,u=q.t/q.T,rr=(o.r*1.7+fr0)*(1-u*.6),m=18;for(let k=0;k<m;k++){if(k%6>3)continue;const a=-u*9+k/m*Math.PI*2;fxR(c,f.x+Math.cos(a)*rr,f.y+Math.sin(a)*rr*.9,P,k%6===0?'w':k%2?col:fzSh(col,-.3));}}});for(let k=0;k<12;k++)fxAd(A,{k:'fn',x:o.x,y:o.y,T:.45,dl:k*.025,fa:.9,ly:1,d:(c,q,g2)=>{const P=g2.P,u=Math.min(1,Math.max(0,q.t-q.dl)/.45),an=a0+u*Math.PI*2.2,rr=d0*(1-u)+(k%3)*P*(1-u);fxBlob(c,fq(f.x+Math.cos(an)*rr,P),fq(f.y+Math.sin(an)*rr,P),P,fzM(k%3?[[0,0,col],[1,0,fzSh(col,-.2)]]:[[0,0,fzSh(col,.4)]]));},end:k===11?(A2)=>{s.sp=.8;s.col=col;s.lv=Math.min(8,(s.lv||0)+1);A2.add({k:'star',x:f.x,y:f.y-g.P*2,T:.3,col:'h',ly:1});}:null});},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.fsmoo.x(g),y=fq(fxRim(g),Q),cs=[],sp=s.sp>0,col=s.col||FRUIT[1][0],lv=s.lv||0,wb=sp&&!RMO?(fst(t,20)%2):0;c.save();c.globalAlpha=s.p;
   for(let i=-4;i<=4;i++){cs.push([i,-1,'D'],[i,-2,'D'],[i,-3,i===-4||i===4?'D':'d']);}cs.push([2,-2,sp?'q':'r'],[-2,-2,'w']);
   for(let j=-4;j>=-12;j--)for(let i=-3;i<=3;i++){const fill=-j-4<lv&&Math.abs(i)<3,edge=Math.abs(i)===3;cs.push([i+wb*0,j,edge?'j':fill?((sp&&(i+j+fst(t,14))%3===0)?fzSh(col,.35):(-j-4===lv-1?fzSh(col,.2):col)):(i===-2&&j%2?'w':'i')]);}
   if(sp){const f=fst(t,18)%2;for(const[i,k]of f?[[-1,-5],[0,-5],[1,-5]]:[[0,-6],[0,-5],[0,-4]])cs.push([i,k,'d']);}else cs.push([-1,-5,'d'],[0,-5,'D'],[1,-5,'d']);
   for(let i=-4;i<=4;i++)cs.push([i,-13,'D']);cs.push([-1,-14,'D'],[0,-14,'d'],[1,-14,'D']);cs.push([4,-6,'D'],[5,-6,'D'],[5,-7,'D'],[5,-8,'D'],[5,-9,'D'],[5,-10,'D'],[4,-10,'D']);
   fzC(c,'sm'+lv+col+(sp?'s'+(fst(t,18)%2)+(fst(t,14)%3):''),x+(sp&&!RMO?(fst(t,24)%2?Q:0):0),y,Q,()=>fzM(cs));c.restore();}},
 fwild:{ /* Wildfire: flames on every burning fruit, embers rising and jumping between them */
  tick(s,g,dt,A){const b=s.l.b||[];if(s.p<=0||!b.length||RMO)return;const P=g.P;for(const f of b){if(Math.random()<dt*7)A.add({k:'sq',x:f.x+(Math.random()-.5)*f.r*1.4,y:f.y-f.r*(.6+Math.random()*.4),vx:(Math.random()-.5)*20,vy:-70-Math.random()*50,g:-30,T:.6+Math.random()*.3,col:['y','o','r'][Math.floor(Math.random()*3)],ly:1,fa:.5});}s.jt=(s.jt||0)-dt;if(b.length>1&&s.jt<=0){s.jt=.3+Math.random()*.3;const i=Math.floor(Math.random()*b.length),a=b[i],z=b[(i+1+Math.floor(Math.random()*(b.length-1)))%b.length];A.add({k:'fn',x:a.x,y:a.y-a.r,T:.5,fa:.7,ly:1,d:(c,q,g2)=>{const u=q.t/q.T,hx=a.x+(z.x-a.x)*u,hy=a.y-a.r+(z.y-z.r-(a.y-a.r))*u-Math.sin(u*Math.PI)*40*g2.K;fxR(c,hx,hy,g2.P,'y');fxR(c,hx-(z.x-a.x)*.05,hy+g2.P,g2.P,'o');fxR(c,hx-(z.x-a.x)*.1,hy+2*g2.P,g2.P,'r');}});}},
  ev(s,n,o,A,g){if(n!=='burn'||s.p<=0)return;const f=o.f;A.burst(f.x,f.y-20*g.K,['y','o','r','h'],16,{v:120,g:-90,T:.45,ly:1});},
  front(c,g,s,t){const b=s.l.b||[];if(s.p<=0||!b.length)return;const P=g.P;c.save();c.globalAlpha=s.p;for(const f of b){const fade=Math.max(.25,Math.min(1,f.t/.9,(3-f.t)/.2)),R=f.r/P,n=Math.max(4,Math.round(Math.PI*R*.62/3.2)),cs=new Map(),fr=fst(t,9),set=(i,j,k,o)=>{const key=i+','+j,c0=cs.get(key);if(!c0||o||c0==='r')cs.set(key,k);};
   for(let i=0;i<n;i++){const a=Math.PI*(1.19+.62*i/(n-1)),bx=Math.round(Math.cos(a)*(R-1.5)),by=Math.round(Math.sin(a)*(R-1.5)),h=Math.round((5+fhs(i,fr)*3+(i%2?1.5:0)+(Math.abs(i-(n-1)/2)<n/4?2:0))*fade),w=3+(i%2),lean=Math.cos(a)*-.35+(fhs(i+9,fr)-.5)*.6;for(let k=0;k<h;k++){const u=k/h,wk=Math.max(1,Math.round(w*(1-u*u))),x0=bx+Math.round(lean*k),hw=Math.floor(wk/2);for(let d=-hw;d<=wk-1-hw;d++){const edge=d===-hw||d===wk-1-hw;set(x0+d,by-k,edge&&wk>1?'r':u<.35?'y':u<.7?'o':'r',!edge);}}set(bx+Math.round(lean*h),by-h,'o',1);}
   fxBlob(c,fq(f.x,P),fq(f.y,P),P,cs);}c.restore();}},
 fjam:{x(g){return fq(fxRX('fjam',.34,48,g),fxBP(g));}, /* Jam: a Strawberry and a Grape merging splat jam on the new fruit, and a dollop flies into the jam jar on the rim */
  tick(s,g,dt,A){const n=s.l.n||0;if(s.sh==null||n<(s.n||0)){s.sh=Math.min(7,n);}s.n=n;if(s.pl>0)s.pl-=dt;},
  hit(s,o,A,g){if(o.x!=null)A.burst(o.x,o.y-(o.r||10)*.5,[FZJ,FZJ2,'m'],5,{v:70,g:200,T:.4,ly:1});},
  ev(s,n,o,A,g){if(n!=='jam'||s.p<=0)return;const P=g.P,f=o.f,sd=Math.random()*9;A.add({k:'fn',x:o.x,y:o.y,T:.9,fa:.55,ly:1,d:(c,q,g2)=>{const u=Math.min(1,q.t/.08),r=o.r*.55*u,m=Math.round(r/g2.P)+1,cx=f?f.x:q.x,cy=(f?f.y:q.y)-o.r*.25,cs=[];for(let j=-m;j<=m;j++)for(let i=-m-1;i<=m+1;i++){const d=Math.hypot(i,j*1.2),w=m*(.75+.35*fhs(sd+Math.round(Math.atan2(j,i)*3),1));if(d<=w)cs.push([i,j,d<w*.45&&i<0&&j<0?FZJ2:FZJ]);}if(m>2)cs.push([-Math.round(m*.45),-Math.round(m*.45),'w'],[-Math.round(m*.45)+1,-Math.round(m*.45),'#f9d5e5']);for(let k=0;k<3;k++){const dx=(k-1)*Math.round(m*.7),dl=Math.round(Math.min(1,q.t/.7)*(2+k%2*2));for(let j=1;j<=dl;j++)cs.push([dx,m+j-1,FZJ]);}fxBlob(c,fq(cx,g2.P),fq(cy,g2.P),g2.P,fzM(cs));}});A.burst(o.x,o.y,[FZJ,FZJ2,'m'],10,{v:110,g:300,T:.5,ly:1});
   const Q=fxBP(g),jx=FXS.fjam.x(g),jy=fxRim(g)-12*Q;A.add({k:'fn',x:o.x,y:o.y,T:.6,dl:.15,fa:1,ly:1,d:(c,q,g2)=>{const u=Math.min(1,Math.max(0,q.t-.15)/.45),xx=o.x+(jx-o.x)*u,yy=o.y+(jy-o.y)*u-Math.sin(u*Math.PI)*70*g2.K;fxBlob(c,fq(xx,g2.P),fq(yy,g2.P),g2.P,fzM([[0,0,FZJ],[1,0,FZJ],[0,1,FZJ],[1,1,FZJ],[0,-1,FZJ2]]));},end:(A2)=>{s.sh=Math.min(7,(s.sh||0)+1);s.pl=.3;A2.burst(jx,jy,[FZJ,FZJ2],6,{v:60,vy:-40,g:300,T:.35,ly:1});}});},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.fjam.x(g),y=fq(fxRim(g),Q),lv=s.sh||0,cs=[],pl=s.pl>0&&!RMO?-1:0;c.save();c.globalAlpha=s.p;
   for(let j=-1;j>=-9;j--)for(let i=-4;i<=4;i++){const edge=Math.abs(i)===4||j===-1,fill=!edge&&-j-2<lv;cs.push([i,j,edge?'j':fill?(-j-2===lv-1?FZJ2:((i*7+j*3)%5===0?'#f9d5e5':FZJ)):(i===-3&&j<-2&&j>-8?'w':'i')]);}for(let i=-3;i<=3;i++)cs.push([i,-10,'j']);
   for(let i=-2;i<=2;i++)for(let j=-4;j>=-6;j--)cs.push([i,j,'c']);cs.push([0,-5,'m'],[-1,-5,'m'],[0,-6,'g'],[1,-4,'R']);
   for(let i=-5;i<=5;i++)for(let j=-11;j>=-12;j--)cs.push([i,j+pl,(i+j)%2?'r':'w']);for(let i=-5;i<=5;i+=2)cs.push([i,-10+pl,(i+1)%4?'r':'w']);for(let i=-3;i<=3;i++)cs.push([i,-13+pl,(i+1)%2?'r':'w']);cs.push([-4,-10,'n'],[4,-10,'n']);
   fzC(c,'jm'+lv+pl,x,y,Q,()=>fzM(cs));c.restore();}},
 fmill:{x(g){return fq(fxRX('fmill',.72,72,g),fxBP(g));}, /* Cider Mill: a cider press on the rim screws down when a falling Apple or Pear crushes a small fruit in the jar, and juice drips from its spout */
  tick(s,g,dt,A){if(s.pt!=null){s.pt+=dt;const Q=fxBP(g),x=FXS.fmill.x(g),y=fxRim(g);s.dt=(s.dt||0)-dt;if(s.pt>.2&&s.pt<2&&s.dt<=0&&!RMO){s.dt=.14;A.add({k:'sq',x:x+6*Q,y:y-2*Q,vy:20,g:500,T:.35,col:Math.random()<.5?'Y':'o',ly:1,fy:y-Q,fa:.6});}if(s.pt>3)s.pt=null;}},
  hit(s,o,A,g){if(o.x!=null)A.burst(o.x,o.y-(o.r||10)*.5,['Y','o','y'],5,{v:70,g:200,T:.4,ly:1});},
  ev(s,n,o,A,g){if(n!=='crush'||s.p<=0)return;s.pt=0;const col=FRUIT[o.l][0];A.add({k:'fn',x:o.x,y:o.y,T:.45,fa:.3,ly:1,d:(c,q,g2)=>{const P=g2.P,u=Math.min(1,q.t/.1),rx=o.r*(1+.7*u),ry=Math.max(P,o.r*(1-.75*u)),m=Math.round(rx/P),h=Math.round(ry/P),cs=[];for(let j=-h;j<=h;j++)for(let i=-m;i<=m;i++)if((i*i)/(m*m||1)+(j*j)/(h*h||1)<=1)cs.push([i,j,j<0&&i<0?fzSh(col,.3):col]);fxBlob(c,fq(q.x,P),fq(q.y+o.r-ry,P),P,fzM(cs));}});A.burst(o.x,o.y+o.r*.3,['#ffd166','#f4a261',col],14,{v:150,vy:-70,g:420,T:.55,ly:1});},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.fmill.x(g),y=fq(fxRim(g),Q),pt=s.pt,pr=pt==null?0:pt<.2?pt/.2:Math.max(0,1-(pt-.4)/.8),py=-12+Math.round(pr*5),fr=pt!=null&&pt<1.2?fst(pt,8)%2:0,cs=[];c.save();c.globalAlpha=s.p;
   for(let i=-5;i<=5;i++)for(let j=-1;j>=-5;j--)cs.push([i,j,j===-2||j===-4?'D':(i%2?'n':'E')]);for(const[i,k]of[[-4,'r'],[-1,'g'],[2,'r']]){const d=k==='g'?'G':'R',hl=k==='g'?'l':'q';if(pr>.6)cs.push([i,-6,'#ffd166'],[i+1,-6,'#f4a261']);else cs.push([i,-6,d],[i+1,-6,d],[i,-7,hl],[i+1,-7,k],[i+1,-8,'N']);}
   for(let j=-1;j>=-18;j--){cs.push([-8,j,'N'],[-7,j,'n'],[7,j,'n'],[8,j,'N']);}for(let i=-8;i<=8;i++)cs.push([i,-19,'E'],[i,-18,'n']);cs.push([-8,-20,'N'],[8,-20,'N']);
   for(let i=-4;i<=4;i++)cs.push([i,py,'N'],[i,py-1,'E']);for(let j=py-2;j>=py-14;j--)cs.push([-1,j,(j+fst(pt||0,10))%2?'d':'D'],[0,j,(j+fst(pt||0,10))%2?'D':'s']);const hy=py-15;if(fr)cs.push([-1,hy,'N'],[0,hy,'N'],[-2,hy,'n'],[1,hy,'n']);else for(let i=-4;i<=3;i++)cs.push([i,hy,i===-4||i===3?'N':'n']);cs.push([-1,hy-1,'D'],[0,hy-1,'D']);
   cs.push([6,-3,'D'],[6,-2,'D']);fzC(c,'ml'+py+fr+(fst(pt||0,10)%2)+(pr>.6?1:0),x,y,Q,()=>fzM(cs));c.restore();}}
});
Object.assign(FXH,{fourleaf:'fclover',gfin:['comic','fgfin'],still:['tidy','low','fstill'],mania:['heavy','fmania'],smoothie:['juicer','fsmoo'],wildfire:['hot','comic','fwild'],jam:'fjam',mill:'fmill'});

/* v1.130 fused scenes for the fusion rule bends (step 3, batch 2) */
const FZE=new WeakMap(),fzCel=(cs,i,j,k)=>cs.set(i+','+j,k),
 fzEll=(cs,cx,cy,rx,ry,k)=>{for(let j=Math.floor(cy-ry);j<=Math.ceil(cy+ry);j++)for(let i=Math.floor(cx-rx);i<=Math.ceil(cx+rx);i++)if(((i-cx)/rx)**2+((j-cy)/ry)**2<=1)cs.set(i+','+j,typeof k==='function'?k(i,j):k);};
Object.assign(FXS,{
 fgoose:{x(g){return fq(fxRX('fgoose',.16,64,g),fxBP(g));}, /* Golden Goose: a goose on a golden nest; the egg under it grows towards the 10th fruit, then it stands and lays it into your hand */
  tick(s,g,dt,A){const L=s.l;if(L.egg&&!s.eg){s.eg=1;s.lay=0;const Q=fxBP(g),x=FXS.fgoose.x(g),y=fxRim(g)-3*Q,tx=L.hx,ty=L.hy;A.add({k:'fn',x,y,T:.45,fa:1,ly:1,d:(c,q,g2)=>{const u=q.t/q.T,xx=x+(tx-x)*u,yy=y+(ty-y)*u-Math.sin(u*Math.PI)*60*g2.K;fzC(c,'egg',xx,yy,g2.P,()=>{const m=new Map();fzEll(m,0,0,2,2.6,(i,j)=>i+j<-1?'h':i+j>1?'Y':'y');return m;});},end:()=>{s.lay=1;}});}if(!L.egg)s.eg=0;if(s.fl>0)s.fl-=dt;},
  ev(s,n,o,A,g){if(s.p<=0)return;if(n==='egg'){const P=g.P;A.burst(o.x,o.y,['y','Y','h','w'],14,{v:150,g:300,T:.6,ly:1,s:2});for(let k=0;k<Math.min(5,o.n);k++)fxAd(A,{k:'fn',x:o.x,y:o.y,vx:(k-(o.n-1)/2)*40,vy:-260-k*20,g:520,T:.9,dl:k*.06,fa:.7,ly:1,d:(c,q,g2)=>{const f=fst(q.t,10)%3,w=[3,2,1][f];fxBlob(c,fq(q.x,g2.P),fq(q.y,g2.P),g2.P,fzM(Array.from({length:w*3},(_,i)=>[i%w-(w>>1),(i/w|0)-1,w>1&&i%w===0?'h':'y'])));}});s.fl=.5;}},
  shell(c,x,y,r,P){const n=Math.round(r/P);fzC(c,'sh'+n,x,y,P,()=>{const m=new Map();for(let j=-n-2;j<=n+2;j++)for(let i=-n-2;i<=n+2;i++){const d=Math.hypot(i,j),zg=Math.round(n*.05)+((i%4+4)%4<2?-1:0);if(d<=n+1.6&&d>=n-.4&&j>=zg)m.set(i+','+j,d>n+.6?'Y':i<0&&j>n*.4?'h':'y');}return m;});},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),P=g.P,x=FXS.fgoose.x(g),y=fq(fxRim(g),Q),L=s.l,up=!!L.egg,fl=up&&!RMO?fst(t,8)%2:0,k=L.k||0;c.save();c.globalAlpha=s.p;
   fzC(c,'gs'+(up?1:0)+fl+(up?0:Math.min(3,k/3|0)),x,y,Q,()=>{const m=new Map(),dy=up?-2:0;fzEll(m,0,-2,7,1.6,(i,j)=>(i+j)%3===0?'E':j<-2?'y':'Y');if(!up){const e=1+Math.min(3,k/3|0);fzEll(m,5,-3-e*.5,Math.max(1,e*.6),e*.7,(i,j)=>i<5?'h':'y');}
    if(up){for(const lx of[-1,1])for(let j=-4;j<=-3;j++)fzCel(m,lx,j+0,'o');}
    fzEll(m,0,-6+dy,5.2,2.6,(i,j)=>j>-5+dy?'s':'w');fzEll(m,1,-6.5+dy,3,1.2,(i,j)=>j>-6+dy?'d':'s');fzCel(m,5,-7+dy,'w');fzCel(m,6,-8+dy,'w');
    if(up&&fl)for(const[i,j]of[[-1,-9],[0,-10],[1,-11],[2,-11],[1,-10],[2,-10],[3,-12]])fzCel(m,i,j+dy,j<-10?'s':'w');
    for(const[i,j]of[[-4,-8],[-4,-9],[-3,-9],[-5,-10],[-4,-10],[-5,-11],[-5,-12]])fzCel(m,i,j+dy,'w');fzEll(m,-5.5,-13+dy,1.8,1.2,'w');fzCel(m,-6,-13+dy,'k');fzCel(m,-8,-13+dy,'o');fzCel(m,-9,-13+dy,'o');fzCel(m,-8,-12+dy,'Y');return m;});
   if(L.egg&&s.lay)FXS.fgoose.shell(c,L.hx,L.hy,L.hr,P);for(const e of L.e||[])FXS.fgoose.shell(c,e.x,e.y,e.r,P);c.restore();}},
 fmint:{x(g){return fq(fxRX('fmint',.44,48,g),fxBP(g));}, /* The Mint: a coin press on the rim; it thumps down and a minted coin flies onto the fruit it stamps */
  tick(s,g,dt,A){if(s.pt!=null&&(s.pt+=dt)>1.2)s.pt=null;},
  ev(s,n,o,A,g){if(n!=='stamp'||s.p<=0)return;s.pt=0;const Q=fxBP(g),x=FXS.fmint.x(g),y=fxRim(g)-4*Q,f=o.f;A.add({k:'fn',x,y,T:.5,dl:.15,fa:1,ly:1,d:(c,q,g2)=>{const u=Math.min(1,Math.max(0,q.t-.15)/.35),tx=f?f.x:o.x,ty=f?f.y:o.y,xx=x+(tx-x)*u,yy=y+(ty-y)*u-Math.sin(u*Math.PI)*70*g2.K,w=[3,2,1,2][fst(q.t,12)%4];fxBlob(c,fq(xx,g2.P),fq(yy,g2.P),g2.P,fzM(Array.from({length:w*3},(_,i)=>[i%w-(w>>1),(i/w|0)-1,w>1&&i%w===0?'h':'y'])));},end:(A2)=>{const tx=f?f.x:o.x,ty=f?f.y:o.y;A2.burst(tx,ty,['y','Y','h'],12,{v:120,g:200,T:.5,ly:1});A2.add({k:'fn',x:tx,y:ty,T:.4,fa:.2,ly:1,d:(c,q,g2)=>{const u=q.t/q.T,rr=o.r*(1+.5*u),m=Math.round(rr*6.3/g2.P/1.7);for(let i=0;i<m;i++){const a=i/m*Math.PI*2;fxR(c,tx+Math.cos(a)*rr,ty+Math.sin(a)*rr,g2.P,i%2?'Y':'y');}}});}});},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.fmint.x(g),y=fq(fxRim(g),Q),pt=s.pt,ry=pt==null?-8:pt<.12?-8+Math.round(pt/.12*4):pt<.3?-4:-4-Math.round(Math.min(1,(pt-.3)/.5)*4),sw=pt==null?0:pt<.3?1:pt<.6?-1:0;c.save();c.globalAlpha=s.p;
   fzC(c,'mt'+ry+sw,x,y,Q,()=>{const m=new Map();for(let i=-5;i<=5;i++){fzCel(m,i,-1,'D');fzCel(m,i,-2,i===-5?'d':'D');}for(let i=-2;i<=2;i++)fzCel(m,i,-3,'s');fzCel(m,0,-3,'y');for(let j=-3;j>=-11;j--){fzCel(m,-4,j,'U');fzCel(m,4,j,'U');}for(let i=-4;i<=4;i++)fzCel(m,i,-12,i%4?'u':'U');for(let i=-2;i<=2;i++){fzCel(m,i,ry,'U');fzCel(m,i,ry-1,'u');}for(let j=ry-2;j>=-15;j--)fzCel(m,0,j,j%2?'s':'d');for(let i=-7;i<=7;i++)fzCel(m,i,-16+Math.round(i*sw/7),'d');for(const sx of[-1,1])for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]])fzCel(m,sx*7+(sx<0?-1:0)+a,-17+Math.round(sx*sw)+b,a+b?'k':'D');return m;});
   if(pt==null&&!RMO&&fst(t,2)%3===0)fxStar(c,x+Q*.5,y-4*Q,g.P,1,'h');c.restore();}},
 fhead:{x(g){return fq(fxRX('fhead',.36,56,g),fxBP(g));}, /* Headliner: a theatre marquee whose bulbs chase while the encore is ready; the encore throws a spotlight on the jar */
  tick(s,g,dt,A){if(s.en>0)s.en-=dt;},
  ev(s,n,o,A,g){if(n!=='encore'||s.p<=0)return;s.en=1.4;const Q=fxBP(g),x=FXS.fhead.x(g),y=fxRim(g)-9*Q;A.burst(x,y,['y','m','b','w'],18,{v:170,g:220,T:.8,ly:1,s:2});},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),P=g.P,x=FXS.fhead.x(g),y=fq(fxRim(g),Q),rdy=!!s.l.rdy,en=s.en>0,ch=RMO?0:fst(t,en?16:6),sp=en&&!RMO?fst(t,10)%2:0;c.save();c.globalAlpha=s.p;
   if(en){const u=1-s.en/1.4,a=Math.min(1,u*5,(1-u)*4),bx=x,by=y-8*Q,tx=g.L+(g.R-g.L)*.5,ty=g.bot-30*g.K;c.save();c.globalAlpha*=a*.4;for(let k=0;k<50;k++){const v=k/50,cx=bx+(tx-bx)*v,cy=by+(ty-by)*v,w=(2+v*20)*P;for(let i=-w;i<=w;i+=P*2)fxR(c,cx+i+((k%2)?P:0),cy,P,'h');}c.restore();}
   fzC(c,'mq'+(rdy||en?1:0)+(ch%4)+sp,x,y,Q,()=>{const m=new Map();for(const lx of[-5,5])for(let j=-1;j>=-4;j--)fzCel(m,lx,j,'N');for(let j=-5;j>=-12;j--)for(let i=-7;i<=7;i++){const edge=j===-5||j===-12||Math.abs(i)===7;if(edge){const bi=(i+7)+(-j);fzCel(m,i,j,(rdy||en)&&(bi%2===0)?((bi>>1)%4===ch%4?'h':'y'):(bi%2===0?'D':'R'));}else fzCel(m,i,j,'x');}
    const st=sp?[[0,-11],[-1,-10],[0,-10],[1,-10],[-3,-9],[-2,-9],[-1,-9],[0,-9],[1,-9],[2,-9],[3,-9],[-2,-8],[-1,-8],[0,-8],[1,-8],[2,-8],[-2,-7],[2,-7],[-3,-6],[3,-6]]:[[0,-11],[-1,-10],[0,-10],[1,-10],[-4,-9],[-3,-9],[-2,-9],[-1,-9],[0,-9],[1,-9],[2,-9],[3,-9],[4,-9],[-2,-8],[-1,-8],[0,-8],[1,-8],[2,-8],[-2,-7],[-1,-7],[1,-7],[2,-7],[-3,-6],[3,-6]];for(const[i,j]of st)fzCel(m,i,j,rdy||en?(j<-9?'h':'y'):'Y');return m;});c.restore();}},
 fmar:{x(g){return fq(fxRX('fmar',.6,36,g),fxBP(g));}, /* Marathon: a drink station appears for the last 6 drops; a runner grabs a cup for each drop given back */
  ev(s,n,o,A,g){if(n!=='mdrop'||s.p<=0)return;const Q=fxBP(g),x=FXS.fmar.x(g)+(o.n-2)*2*Q,y=fxRim(g)-5*Q;A.add({k:'fn',x,y,vx:(Math.random()<.5?-1:1)*70,vy:-300,g:700,T:.9,fa:.6,ly:1,d:(c,q,g2)=>{const r=fst(q.t,10)%4;fxBlob(c,fq(q.x,Q),fq(q.y,Q),Q,fzM([[0,0,'w'],[0,-1,'w']].map(([i,j])=>{const[a,b]=[[i,j],[-j,i],[-i,-j],[j,-i]][r];return[a,b,'w'];})));}});A.burst(x,y-Q,['b','i','w'],10,{v:110,vy:-120,g:400,T:.6,ly:1});},
  front(c,g,s,t){if(!(s.o>0))return;const Q=fxBP(g),x=FXS.fmar.x(g),y=fq(fxRim(g),Q),n=s.l.n||0;c.save();c.globalAlpha=s.p*s.o;fzC(c,'mr'+n,x,y,Q,()=>{const m=new Map();for(let i=-4;i<=4;i++)fzCel(m,i,-3,i===-4?'E':'n');fzCel(m,-4,-2,'N');fzCel(m,-4,-1,'N');fzCel(m,4,-2,'N');fzCel(m,4,-1,'N');for(let k=0;k<3;k++){if(k<n)continue;const cx=-2+k*2;fzCel(m,cx,-4,'w');fzCel(m,cx,-5,'b');}return m;});c.restore();}},
 fivy:{ /* Climbing Ivy: a vine grows out of the wall round every fruit touching it above the gold line, holding it so it never counts as over the line */
  front(c,g,s,t){const F=s.l.f||[];if(s.p<=0||!F.length)return;const P=g.P;c.save();c.globalAlpha=s.p;for(const f of F){let t0=f.o&&FZE.get(f.o);if(t0==null){t0=t;if(f.o)FZE.set(f.o,t);}const gr=Math.min(1,(t-t0)/.45),R=f.r/P+.6,cs=new Map(),a0=f.sd<0?Math.PI:0,dir=f.sd<0?1:-1;
    for(const[b0,b1]of[[0,1.5],[0,-.9]]){const n=Math.round(Math.abs(b1)*R*gr);for(let k=0;k<=n;k++){const a=a0+dir*Math.sign(b1)*(k/R),i=Math.round(Math.cos(a)*R),j=Math.round(Math.sin(a)*R);cs.set(i+','+j,'G');if(k%5===3){const ox=Math.round(Math.cos(a)*(R+1)),oy=Math.round(Math.sin(a)*(R+1));cs.set(ox+','+oy,'g');cs.set(ox+','+(oy-1),'l');}}}
    if(gr>=1&&!RMO){const k=fst(t,3)%2;cs.set(Math.round(Math.cos(a0+dir*1.5)*R)+','+(Math.round(Math.sin(a0+dir*1.5)*R)-1-k),'l');}fxBlob(c,fq(f.x,P),fq(f.y,P),P,cs);}c.restore();}},
 fsky:{x(g){return fq(fxRX('fsky',.9,44,g),fxBP(g));}, /* Skyscraper: a steel girder marks the raised line, and a crane on the rim hoists a new beam for each level */
  tick(s,g,dt,A){const n=s.l.n||0;if(s.n==null)s.n=n;if(n>s.n)s.ht=.9;s.n=n;if(s.ht>0)s.ht-=dt;},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),P=g.P,n=s.n||0,x=FXS.fsky.x(g),y=fq(fxRim(g),Q),ht=s.ht>0?s.ht/.9:0,sw=RMO?0:Math.round(Math.sin(t*1.3)*1);c.save();c.globalAlpha=s.p;
   if(n>0){const w=Math.round((g.R-g.L)/P)-2;fzC(c,'gd'+w+n,g.L,g.top,P,()=>{const m=new Map();for(let i=1;i<=w;i++){m.set(i+',-1','D');m.set(i+',0',i%6===0?'k':'d');m.set(i+',1','D');}for(let k=0;k<n;k++)m.set((2+k*2)+',-3','y');return m;});}
   fzC(c,'sk'+sw+(ht>0?Math.round(ht*6):'n'),x,y,Q,()=>{const m=new Map();for(let j=-1;j>=-16;j--){fzCel(m,-1,j,'Y');fzCel(m,1,j,'Y');if(j%2)fzCel(m,0,j,'y');}for(let i=-9;i<=3;i++){fzCel(m,i,-17,i%2?'Y':'y');}for(let i=2;i<=4;i++)fzCel(m,i,-16,'D');fzCel(m,0,-18,'Y');const hx=-8+sw,hy=ht>0?-6-Math.round((1-ht)*6):-6;for(let j=-16;j<hy;j++)fzCel(m,hx,j,'k');fzCel(m,hx,hy,'d');if(ht>0||n<4){for(let i=-3;i<=3;i++)fzCel(m,hx+i,hy+1,i%3?'d':'D');}return m;});c.restore();}},
 fplay:{x(g){return fq(fxRX('fplay',.28,56,g),fxBP(g));}, /* Playground: a trampoline on the rim with a little cherry bouncing; Cherries and Strawberries you drop spring off what they land on */
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),P=g.P,x=FXS.fplay.x(g),y=fq(fxRim(g),Q),ph=RMO?0:fst(t,8)%8,hy=[0,4,7,9,9,7,4,0][ph],dip=ph===0?1:0;c.save();c.globalAlpha=s.p;
   fzC(c,'pl'+ph,x,y,Q,()=>{const m=new Map();for(const lx of[-6,6]){fzCel(m,lx,-1,'D');fzCel(m,lx,-2,'D');}for(let i=-6;i<=6;i++)fzCel(m,i,-3+(dip&&Math.abs(i)<3?1:0),Math.abs(i)===6?'m':'k');for(let i=-5;i<=5;i+=2)fzCel(m,i,-2,'d');const cy=-6-hy+(dip?1:0);fzEll(m,0,cy,2.3,dip?1.6:2.3,(i,j)=>i<0&&j<cy?'q':j>cy+1?'R':'r');fzCel(m,-1,cy,'k');fzCel(m,1,cy,'k');fzCel(m,0,cy+1,'R');fzCel(m,0,cy-3,'G');fzCel(m,1,cy-4,'G');fzCel(m,2,cy-4,'g');fzCel(m,2,cy-5,'l');return m;});
   for(const b of s.l.b||[]){if(b.vy<-60*g.K){const n=Math.round(b.r/P);for(let k=0;k<3;k++)for(const sd of[-1,1])fxR(c,b.x+sd*(n-1-k*2)*P-(sd<0?P:0),b.y+b.r+(2+k*2)*P,P,k?'p':'m',2,1);fxStar(c,b.x+b.r,b.y-b.r,P,2,'p');}}c.restore();}},
 faval:{x(g){return fq(fxRX('faval',.58,56,g),fxBP(g));}, /* Avalanche: a snowy peak on the rim whose cap grows with each combo merge; at the 5th it lets go and snow slides down the jar */
  tick(s,g,dt,A){if(s.sl>0)s.sl-=dt;},
  ev(s,n,o,A,g){if(n!=='aval'||s.p<=0)return;s.sl=1;const P=g.P,Q=fxBP(g),x=FXS.faval.x(g),y=fxRim(g)-9*Q;A.burst(x,y,['w','i','s'],20,{v:140,g:300,T:.8,ly:1,s:2});for(const sd of[-1,1])A.add({k:'fn',x:0,y:0,T:1,fa:.6,ly:1,d:(c,q,g2)=>{const u=q.t/q.T,P2=g2.P,y0=g2.top+(g2.bot-g2.top)*Math.min(1,u*1.3),x0=sd<0?g2.L:g2.R;for(let j=-12;j<=0;j++)for(let i=0;i<5-(j<-8?2:0);i++){if((i+j)%2&&j<-6)continue;fxR(c,x0-sd*(i+1)*P2,y0+j*P2,P2,i===4||j===0?'i':'w');}}});for(let k=0;k<4;k++){const sd=k%2?1:-1,r0=(2+k%2)*P;fxAd(A,{k:'fn',x:sd<0?g.L+6*P:g.R-6*P,y:g.top,vx:-sd*(60+k*30),vy:20,g:700,T:1.1,dl:k*.12,fa:.6,ly:1,fy:g.bot-r0,bo:.4,d:(c,q,g2)=>{const P2=g2.P,m=new Map(),n2=Math.round(r0/P2);fzEll(m,0,0,n2+.4,n2+.4,(i,j)=>i+j<0?'w':'i');const a=q.t*9,ix=Math.round(Math.cos(a)*n2*.6),iy=Math.round(Math.sin(a)*n2*.6);m.set(ix+','+iy,'s');fxBlob(c,fq(q.x,P2),fq(q.y,P2),P2,m);}});}},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.faval.x(g),y=fq(fxRim(g),Q),cb=Math.min(5,s.l.c||0),sl=s.sl>0,tr=!RMO&&cb>=4&&!sl?(fst(t,14)%2):0,cap=sl?0:1+Math.round(cb*1.4);c.save();c.globalAlpha=s.p;
   fzC(c,'av'+cap,x+tr*Q,y,Q,()=>{const m=new Map();for(let j=0;j<10;j++){const w=Math.round(j*.75);for(let i=-w;i<=w;i++){const yy=-10+j,snow=j<cap;m.set(i+','+yy,snow?(i<0?'w':'i'):(i<-w+2||(i+j)%4===0?'d':'D'));}}for(let i=-7;i<=7;i++)m.set(i+','+0,'D');return m;});c.restore();}}
});
Object.assign(FXH,{goose:'fgoose',mint:'fmint',headline:['enc','fhead'],ivy:['wire','wall','fivy'],skyscr:'fsky',play:'fplay',aval:'faval'});

/* v1.131 grand fusion set pieces (the user, 1 Dec: fusions are hard to get, so their scenes must show their power; TIME, EFFORT AND CARE IN EVERYTHING). Each is a big piece on the boss grid (Q = fxBP) standing behind the rim objects in the back layer, placed by fxBX (packed like the rim spots, allowed to overlap by a third), with its own moving parts and a big moment when its rule fires */
/* v1.143.3 (the user's ask: the fusion set pieces hid the boss): on boss and mini boss jars (A.bsJ, set by fxBkSolve while any boss scene shows) a set piece stands in the outer thirds
   (pref .5 and under to the left third, over .5 to the right; .5 itself by its id) and its back layer draws on a boss grid about 72% the size (fxBG sets g._bp, read by fxBP; the charm grid g.P is untouched, so in-jar drawing is unchanged), so the middle of the sky is the boss's */
const fxBQs=g=>Math.max(2,Math.round(fxBP(g)*.72)),fxBPr=p=>p<.5?p*.6:p>.5?.7+(p-.5)*.6:.5;
function fxBG(A,g){if(A.bgs&&A.bgs.g0===g&&A.bgs.f===A.fr)return A.bgs.v;const v=Object.create(g);v._bp=fxBQs(g);v._g0=g;A.bgs={g0:g,f:A.fr,v};return v;}
function fxBX(id,pref,w,g){const A=FXC,g0=g._g0||g;if(A&&A.bsJ)pref=pref===.5?(id.charCodeAt(1)%2?.18:.82):fxBPr(pref);const x0=g.L+(g.R-g.L)*pref;if(!A)return fq(x0,fxBP(g));const B=A.bsJ?A.bk:A.rim,o=B[id]||(B[id]={nw:1});o.pref=pref;o.w=w*(A.bsJ?fxBQs(g0):fxBP(g0));o.f=A.fr;return fq(o.x==null?x0:o.x,fxBP(g));} /* v1.144.9: outside boss jars a set piece books its spot with the rim scenes (A.rim), so charm scenes and fusion set pieces line up instead of covering each other */
function fxBkSolve(A,g,dt){A.bsJ=0;for(const k in A.S)if(k[0]==='B'&&k[1]==='_'&&A.S[k].p>0){A.bsJ=1;break;}const R=A.bk,it=[];for(const id in R){const o=R[id];if(o.f<A.fr-8){delete R[id];continue;}o.tx=g.L+(g.R-g.L)*o.pref;it.push(o);}if(!it.length)return;it.sort((a,b)=>a.tx-b.tx);
 for(let n=0;n<30;n++){for(let i=1;i<it.length;i++){const a=it[i-1],b=it[i],need=(a.w+b.w)/2*(A.bsJ?.62:.86)-(b.tx-a.tx);if(need>0){a.tx-=need/2;b.tx+=need/2;}}for(const o of it)o.tx=Math.max(g.L+o.w*.42,Math.min(g.R-o.w*.42,o.tx));}
 for(const o of it){if(o.nw||o.x==null){o.x=o.tx;o.nw=0;}else{const d=o.tx-o.x;o.x+=Math.sign(d)*Math.min(Math.abs(d),dt*140);}}}
/* a cell map builder: s cell, r rect, e ellipse, l line (colour or fn(i,j) per cell), o the map */
const gpN=()=>{const m=new Map(),f=(c,i,j)=>typeof c==='function'?c(i,j):c,o={m,s(i,j,c){if(c)m.set(i+','+j,c);return o;},g(i,j){return m.get(i+','+j);},d(i,j){m.delete(i+','+j);return o;},
 r(x,y,w,h,c){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)o.s(i,j,f(c,i,j));return o;},e(cx,cy,rx,ry,c){for(let j=Math.floor(cy-ry);j<=Math.ceil(cy+ry);j++)for(let i=Math.floor(cx-rx);i<=Math.ceil(cx+rx);i++)if(((i-cx)/rx)**2+((j-cy)/ry)**2<=1)o.s(i,j,f(c,i,j));return o;},
 l(x0,y0,x1,y1,c){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let k=0;k<=n;k++){const i=Math.round(x0+(x1-x0)*k/n),j=Math.round(y0+(y1-y0)*k/n);o.s(i,j,f(c,i,j));}return o;}};return o;},
 /* a shaded ramp for a sphere or a lump: light from the top left */
 gpSh=(cx,cy,rx,ry,ramp)=>(i,j)=>{const u=((i-cx)/rx+(j-cy)/ry)/2,d=((i-cx)/rx)**2+((j-cy)/ry)**2;return u<-.45&&d<.55?ramp[3]:u<-.1?ramp[2]:u<.35?ramp[1]:ramp[0];};

Object.assign(FXS,{
 /* Greenhouse (Gardener + Abacus): a Wardian case on an abacus stand. Inside, a pot for every fruit size from 2 to 11 (front shelf the small ones, back shelf the big ones); each sprout grows with that size's seed level: leaves, a bud in the fruit's colour from level 3, a little fruit from level 5, gold from level 8. The abacus counts every seed level you hold (its +0.75 Mult each): red beads, then gold. Each merge it scores ripples the beads and puffs pollen from the vents. Beat a boss: the roof vents swing open, sunlight pours in and the case glows; when the seeds come in, those pots shoot up */
 fgreen:{x(g){return fxBX('fgreen',.5,34,g);},
  tick(s,g,dt,A){const L=s.l,sd=(A.SD.sd||[]),Q=fxBP(g);if(!s.sd)s.sd=sd.slice();s.gw=s.gw||{};
   for(let l=1;l<=10;l++){const a=s.sd[l]||0,b=sd[l]||0;if(b>a){s.gw[l]={t:0,a};s.sd[l]=b;const[px,py]=FXS.fgreen.pot(l);A.burst(FXS.fgreen.x(g)+px*Q,fxRim(g)+(py-4)*Q,['y','g','l','h'],16,{v:130,g:90,T:.8,ly:1});}else if(b<a)s.sd[l]=b;}
   for(const l in s.gw){s.gw[l].t+=dt;if(s.gw[l].t>1.4)delete s.gw[l];}
   if(L.bt&&!s.bt0)s.sun=0;s.bt0=L.bt;if(s.sun!=null){s.sun+=dt;if(s.sun>4.5)s.sun=null;else if(!RMO&&Math.random()<dt*14){const x=FXS.fgreen.x(g)+(Math.random()<.5?-8:8)*Q+(Math.random()-.5)*5*Q;A.add({k:'sq',ly:1,x,y:fxRim(g)-26*Q,vx:(Math.random()-.5)*30,vy:-40-Math.random()*50,g:-10,T:1.6,col:Math.random()<.5?'y':'h'});}}
   if(s.rp!=null){s.rp+=dt;if(s.rp>.9)s.rp=null;}if(s.dr==null||s.dr>3.2)s.dr=(s.dr||0)>3.2?0:Math.random()*3;s.dr+=dt;},
  pot(l){return l<=5?[-12+(l-1)*6,-11]:[-12+(l-6)*6,-17];}, /* a pot's rim cell for a tier */
  hit(s,o,A,g){if(s.p<=0)return;s.rp=0;if(RMO)return;const Q=fxBP(g),x=FXS.fgreen.x(g),y=fxRim(g);for(let k=0;k<5;k++)fxAd(A,{k:'sq',ly:1,dl:k*.06,x:x+(k%2?8:-8)*Q+(Math.random()-.5)*3*Q,y:y-25*Q,vx:(Math.random()-.5)*40,vy:-60-Math.random()*40,g:20,T:.9,col:k%2?'l':'h'});},
  sprout(o,px,py,v,h,col,sw){if(v<=0)return;for(let k=1;k<=h;k++)o.s(px+(k>2?sw:0),py-k,k%2?'G':'g');for(let k=2;k<=h;k+=2){const sd=(k/2)%2?1:-1,yy=py-k+1,xx=px+(k>2?sw:0);o.s(xx+sd,yy,'g').s(xx+sd*2,yy,'g').s(xx+sd*2,yy-1,'l').s(xx+sd*3,yy-1,'l');if(v>=2)o.s(xx-sd,yy-1,'g').s(xx-sd*2,yy-1,'l').s(xx-sd,yy,'G');}const tx=px+(h>2?sw:0),ty=py-h-1;
   if(v>=5){o.s(tx,ty,col).s(tx+1,ty,fzSh(col,-.3)).s(tx,ty-1,fzSh(col,.4)).s(tx+1,ty-1,col).s(tx,ty-2,'G');if(v>=8)o.s(tx-1,ty-2,'y');}else if(v>=3){o.s(tx,ty,col).s(tx,ty-1,fzSh(col,.35));}else o.s(tx,ty,'l');},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.fgreen.x(g),y=fq(fxRim(g),Q),sd=s.sd||[],sun=s.sun,op=sun==null?0:Math.min(1,sun/.5,(4.5-sun)/.6),vo=Math.round(op*3),sw=RMO?0:fst(t,2)%2,tot=sd.reduce((a,b)=>a+(b||0),0),nb=Math.min(16,tot);
   const hs=[];for(let l=1;l<=10;l++){const v=sd[l]||0,gw=s.gw&&s.gw[l],cap=l<=5?4:6,hf=k=>Math.min(cap,Math.ceil(k/2)+(k>0?1:0));let h=hf(v);if(gw){const u=Math.min(1,gw.t/.8);h=Math.round(hf(gw.a)+(h-hf(gw.a))*u);}hs.push(v+'.'+h);}
   c.save();c.globalAlpha=s.p;
   fzC(c,'gh'+hs.join()+'|'+nb+'|'+vo+'|'+sw+'|'+(tot>16?1:0),x,y,Q,()=>{const o=gpN(),W2=15,glass=(i,j)=>{const d=((i-j)%9+9)%9;return d===0?'#ffffffc8':d===1&&(i+j)%2===0?'#ffffff90':j<-18?'#d6f3facc':'#b9e4efaa';};
    /* the abacus stand */
    for(const i of[-14,-13,13,14])o.s(i,-1,i<0?'e':'N').s(i,-2,i<0?'E':'n');o.r(-W2,-3,2*W2+1,1,'e').r(-W2,-8,2*W2+1,1,'E');for(const i of[-W2,W2])o.r(i,-7,1,4,i<0?'E':'e');
    for(const[j,cs,k0]of[[-5,['R','r','#ff9b9b'],0],[-7,['Y','y','h'],8]]){for(let i=-W2+1;i<W2;i++)o.s(i,j+1,'D').s(i,j,'#3a2a46');const nr=Math.max(0,Math.min(8,nb-k0));for(let k=0;k<8;k++){const on=k>=8-nr,bx=on?W2-1-(8-k)*3+1:-W2+1+k*3,dm=on?0:-.4,sh=q=>fzSh(FXP[q]||q,dm);o.s(bx,j,sh(cs[2])).s(bx+1,j,sh(cs[1])).s(bx,j+1,sh(cs[1])).s(bx+1,j+1,sh(cs[0]));}}
    if(tot>16)o.s(0,-8,'h').s(-1,-8,'y').s(1,-8,'y');
    /* the case: a brass plinth, glass walls on brass posts, two wooden shelves, a gable roof with vents, cresting and a finial */
    o.r(-W2-1,-9,2*W2+3,1,'Y').r(-W2,-10,2*W2+1,1,'y');for(let j=-22;j<=-10;j++){o.s(-W2,j,'y').s(W2,j,'Y');}o.r(-W2,-23,2*W2+1,1,'Y').r(-W2-1,-22,2*W2+3,1,'y');
    for(let j=-21;j<=-11;j++)for(let i=-W2+1;i<W2;i++)o.s(i,j,glass(i,j));o.r(-W2+1,-16,2*W2-1,1,'E').r(-W2+1,-15,2*W2-1,1,'e');for(const i of[-W2+1,W2-1])o.s(i,-14,'e');
    o.r(13,-21,1,6,'#f4f1ea').s(13,-16,'r').s(13,-15,'R');for(let j=-19;j<=-17;j++)o.s(13,j,'r'); /* a brass thermometer */
    for(let k=1;k<=6;k++){const hw=Math.round(W2+1-k*2.6),j=-23-k;for(let i=-hw;i<=hw;i++)o.s(i,j,Math.abs(i)>=hw-0?(i<0?'y':'Y'):glass(i,j));}o.r(-1,-29,3,1,'Y').s(0,-30,'Y').s(-1,-31,'y').s(0,-31,'h').s(1,-31,'Y').s(0,-32,'y').s(0,-33,'Y');
    for(const i of[-9,-5,5,9])o.s(i,-30+Math.round(Math.abs(i)/2.6),'Y'); /* cresting */
    for(const sd2 of[-1,1]){const x0=sd2<0?-11:6;if(vo===0){for(let i=x0;i<x0+5;i++){const j=-24-Math.round((W2-Math.abs(i+(sd2<0?0:0)))/2.6)+2;o.s(i,-25,'Y');o.s(i,-24,'#a9d6e3cc');}}else{for(let i=x0;i<x0+5;i++){o.s(i,-25,'#3a2a1a');o.s(i,-24,'#5b4a2a');}for(let k=0;k<5;k++){const ii=(sd2<0?x0+4:x0)+(sd2<0?-1:1)*Math.round(k*(3-vo)/3),jj=-25-Math.round(k*vo/3);o.s(ii,jj,'Y');if(vo<3)o.s(ii,jj+1,'#a9d6e3cc');}}}
    /* pots and sprouts */
    for(let l=1;l<=10;l++){const[px,py]=FXS.fgreen.pot(l),v=sd[l]||0,h=+hs[l-1].split('.')[1];o.s(px-1,py,'#e8956a').s(px,py,'#e8956a').s(px+1,py,'#c8643c').s(px-1,py+1,'#c8643c').s(px,py+1,'#c8643c').s(px+1,py+1,'#8f3f22');o.s(px,py-0,v>0?'#5a3a20':'#e8956a');FXS.fgreen.sprout(o,px,py,v,h,fxFC(l),l%2?sw:-sw);}
    /* condensation on the glass */
    for(const[i,j]of[[-13,-20],[-12,-12],[-3,-21],[2,-19],[8,-13],[11,-20],[-7,-19],[4,-14]])if(o.g(i,j)&&o.g(i,j)[0]==='#'&&o.g(i,j).length>7)o.s(i,j,'#ffffffcc');
    return o.m;});
   /* live: bead ripple, a drip, the sun */
   if(s.rp!=null&&nb){const k0=s.rp/.9*(nb+2);for(let k=0;k<nb;k++)if(Math.abs(k-k0)<1){const r=k<8?0:1,kk=k%8;fxR(c,x+(14-(kk+1)*3+1)*Q,y+(r?-7:-5)*Q,Q,'w');}}
   if(!RMO&&s.dr<1.2){const dx=[-10,6,-2][Math.floor(t/3.2)%3],dy=-21+Math.floor(s.dr/1.2*8);fxR(c,x+dx*Q,y+dy*Q,Q,'#ffffffdd');}
   if(op>0){c.globalAlpha=s.p*op*.7;for(let b=0;b<4;b++){const bx=x+(-22+b*9)*Q;for(let j=-44;j<-1;j++){const xx=bx+(j+44)*Q*.4;c.fillStyle=(j+b)%3?'#fff6b8':'#ffffff';c.fillRect(fq(xx,Q),y+j*Q,(b%2?3:2)*Q,Q);}}
    c.globalAlpha=s.p*op;const sh=fst(t,10)%30;for(let j=-22;j<=-10;j++){if(Math.abs(j+22-sh/1.5)<1.5){fxR(c,x-15*Q,y+j*Q,Q,'h');fxR(c,x+15*Q,y+j*Q,Q,'h');}}for(let i=-16;i<=16;i++)if(Math.abs(i+16-sh)<2){fxR(c,x+i*Q,y-23*Q,Q,'h');fxR(c,x+i*Q,y-9*Q,Q,'h');}}
   c.restore();}}
});
FXH.green='fgreen';
/* v1.131 fusion bends batch 3: the set pieces. Each draws its base through fzC keyed by its state, moments as particles and live overlays */
const GPR={red:['#5e1410','#a82a20','#d9452f','#ff8a70'],gold:['#7a4a00','#c98a00','#ffd43b','#fff6b8'],wood:['#4a2a14','#7a4a24','#a9713a','#d9a066'],cop:['#5a2a10','#9a4a1e','#d0702e','#ffb070'],white:['#8f8a99','#c9c3d4','#ece8f2','#ffffff'],iron:['#1e1824','#3b3542','#5c5468','#8a8296'],blue:['#0e3a5c','#1f6fa8','#43a9e0','#a9e4ff']};
Object.assign(FXS,{
 /* Snack Pack: a red tin lunchbox with a meal ticket punched once a drop; every 8th drop the lid flips open, every Cherry in the jar flies in, and it chomps shut */
 fsnack:{x(g){return fxBX('fsnack',.3,34,g);},
  tick(s,g,dt,A){if(s.ch!=null){s.ch+=dt;if(s.ch>2.2)s.ch=null;else if(s.ch>1.25&&!s.sl){s.sl=1;const Q=fxBP(g),x=FXS.fsnack.x(g),y=fxRim(g);fxWd(A,x,y-24*Q,'CHOMP!','#c0392b',{sz:22,T:1});A.burst(x,y-14*Q,['#d9a066','#a9713a','#fff2d8','r'],18,{v:150,g:300,T:.8,ly:1});}}},
  ev(s,n,o,A,g){if(n!=='snack'||s.p<=0)return;s.ch=0;s.sl=0;const Q=fxBP(g),x=FXS.fsnack.x(g),ty=fxRim(g)-13*Q;(o.f||[]).slice(0,12).forEach((f,k)=>{const T=.65,dl=.3+k*.05;fxAd(A,{k:'fn',x:f.x,y:f.y,T,dl,fa:1,ly:1,d:(c,q)=>{const u=Math.min(1,(q.t-dl)/T),e=u*u*(3-2*u),bx=f.x+(x-f.x)*e,by=f.y+(ty-f.y)*e-Math.sin(u*Math.PI)*90*g.K;drawFruit(c,bx,by,f.r*(1-u*.45),0);}});});},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.fsnack.x(g),y=fq(fxRim(g),Q),k=(s.l.k||0),ch=s.ch,op=ch==null?0:ch<.25?Math.ceil(ch/.25*3):ch<1.2?3:ch<1.3?1:0,hop=ch!=null&&ch>1.25&&ch<1.45?1:0;c.save();c.globalAlpha=s.p;
   fzC(c,'sn'+k+'|'+op,x,y-hop*Q,Q,()=>{const o=gpN(),R=GPR.red,W=GPR.white;
    /* the body: a tin box with rolled edges, a sticker, latches */
    o.r(-13,-12,27,12,(i,j)=>j===-1?R[0]:i===-13?R[2]:i>=12?R[0]:i===11?R[1]:j===-12?R[3]:(i+j*2)%11===0&&j<-3?R[3]:R[2]);o.r(-13,-12,27,1,R[3]);for(let i=-12;i<=12;i+=4)o.s(i,-2,R[1]);
    o.r(-7,-9,15,5,(i,j)=>i===-7||i===7||j===-9||j===-5?'#e8dcc4':'#fff6e0');o.s(-3,-7,'r').s(-2,-7,'r').s(-3,-6,'R').s(-2,-6,'r').s(2,-7,'r').s(3,-7,'r').s(2,-6,'R').s(3,-6,'r').s(-1,-9,'G').s(0,-9,'G').s(1,-9,'G').s(-2,-8,'G').s(2,-8,'G').s(0,-8,'g');o.s(5,-6,'k').s(5,-7,'k').s(-5,-6,'k').s(-5,-7,'k');
    for(const i of[-10,10]){o.r(i-1,-13,3,3,(a,b)=>b===-13?'h':a===i+1?'Y':'y');o.s(i,-12,'Y');}
    if(op===0){/* the lid shut, the handle on top */o.r(-13,-15,27,3,(i,j)=>j===-15?R[3]:i===-13?R[2]:i>=12?R[0]:R[1]);o.r(-12,-16,25,1,R[2]);for(let i=-6;i<=6;i++)o.s(i,-19,i===-6||i===6?W[0]:i<0?W[3]:W[2]);for(const i of[-6,6])o.s(i,-18,W[1]).s(i,-17,W[1]);}
    else{/* the lid flipped back: its inside, a gingham napkin; the box's inside: a sandwich, apple slices, a juice box */const h=[0,4,8,11][op];o.r(-13,-12-h,27,h,(i,j)=>i===-13||i>=12||j===-12-h?R[1]:((i>>1)+(j>>1))%2?'#ffffff':'#f28c8c');o.r(-12,-12,25,2,'#2a1a3a');o.r(-11,-12,7,1,'#e8c48a').s(-10,-13,'#e8c48a').s(-9,-13,'#7bc950').s(-8,-13,'#e8c48a').s(-7,-13,'#e8c48a');o.s(-2,-12,'#ffe8b0').s(-1,-12,'r').s(0,-12,'#ffe8b0').s(1,-12,'r');o.r(5,-14,4,3,(i,j)=>j===-14?'#fff':i===8?'#1f7fb0':'#4cc9f0');o.s(7,-15,'#fff').s(7,-16,'#fff');}
    /* the meal ticket on a string: a hole punched every drop since the last snack */
    o.l(13,-14,16,-12,'#8f8a99');o.r(15,-12,6,9,(i,j)=>i===15||i===20||j===-12||j===-4?'#e8dcc4':'#fff6e0');o.s(17,-11,'k').s(18,-11,'k');for(let q=0;q<8;q++){const i=16+(q%4),j=-9+Math.floor(q/4)*2;o.s(i,j,q<k?'#3b2346':'#e0d4bc');}o.r(16,-5,4,1,'#c0392b');
    return o.m;});c.restore();}},
 /* Butterfly Garden: a white arbour wrapped in flowering vines with a chrysalis in its arch; a butterfly for every one the caterpillar has turned into flutters round it (up to 6). Every 6 drops they fly into the jar and pollinate the highest fruit, then come home. A new butterfly breaks out of the chrysalis */
 fbfly:{x(g){return fxBX('fbfly',.75,30,g);},BC:[['#fb8500','#2a1a3a','#ffd43b'],['#43a9e0','#0e3a5c','#a9e4ff'],['#ffd43b','#c98a00','#fff6b8'],['#ff8fab','#c9184a','#ffd6e0'],['#ffffff','#8f8a99','#f4f1ea'],['#b388eb','#6b3fb0','#e3d4ff']],
  tick(s,g,dt,A){const L=s.l,n=Math.min(6,L.n||0);if(s.n==null)s.n=n;if(n>s.n){s.cr=0;}s.n=n;if(s.cr!=null){s.cr+=dt;if(s.cr>1.6)s.cr=null;}s.bf=s.bf||[];for(const b of s.bf)if(b.t!=null){b.t+=dt;if(b.t>2.6)b.t=null;}},
  ev(s,n,o,A,g){if(n!=='bfpol'||s.p<=0)return;(o.f||[]).forEach((f,k)=>{s.bf[k]={t:-k*.12,tx:f.x,ty:f.y-f.r*.7,o:f.o};});},
  pos(s,g,k,t){const Q=fxBP(g),x=FXS.fbfly.x(g),y=fxRim(g),a=t*(.9+k*.13)+k*1.7,hx=x+Math.cos(a)*(10+k%3*3)*Q,hy=y-(15+Math.sin(a*1.6)*6+k%2*3)*Q,b=s.bf&&s.bf[k];if(!b||b.t==null||b.t<0)return[hx,hy,0];const u=b.t,tx=b.o&&!b.o.dead?b.o.x:b.tx,ty=b.o&&!b.o.dead?b.o.y-(b.o.r||16)*.7:b.ty;if(u<.7){const e=u/.7,ee=e*e*(3-2*e);return[hx+(tx-hx)*ee,hy+(ty-hy)*ee-Math.sin(e*Math.PI)*50*g.K,1];}if(u<1.7)return[tx,ty,2];const e=(u-1.7)/.9,ee=e*e*(3-2*e);return[tx+(hx-tx)*ee,ty+(hy-ty)*ee-Math.sin(e*Math.PI)*50*g.K,1];},
  bug(c,x,y,P,col,fl,big){const m=gpN();for(let j=-2;j<=2;j++)m.s(0,j,'k');m.s(-1,-3,'k').s(1,-3,'k');for(const sd of[-1,1]){if(fl===0){for(let i=1;i<=3;i++)for(let j=-3;j<=-1;j++)m.s(sd*i,j,i===3&&j===-3?null:(i===2&&j===-2)?col[2]:(i===3||j===-3)?col[1]:col[0]);m.s(sd,0,col[0]).s(sd*2,0,col[0]).s(sd,1,col[1]).s(sd*2,1,col[1]).s(sd*3,-1,col[1]);}else{m.s(sd,-2,col[0]).s(sd,-1,col[0]).s(sd,0,col[1]).s(sd,-3,col[1]);}}fxBlob(c,fq(x,P),fq(y,P),P,m.m);},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.fbfly.x(g),y=fq(fxRim(g),Q),sw=RMO?0:fst(t,2)%2,cr=s.cr,ck=cr==null?0:Math.min(3,1+Math.floor(cr/.3));c.save();c.globalAlpha=s.p;
   fzC(c,'bf'+sw+'|'+ck,x,y,Q,()=>{const o=gpN(),W=GPR.white,wd=(i,j)=>i%2===0?W[2]:W[1];
    for(const sd of[-1,1]){const px=sd*11;o.r(px-1,-14,3,14,(i,j)=>i===px-1?W[3]:i===px+1?W[0]:(j%3===0?W[1]:W[2]));for(let j=-13;j<-1;j+=2)o.s(px+sd*2,j,W[1]).s(px+sd*3,j-1,W[1]);o.r(px-2,-1,5,1,W[0]);}
    for(let a=0;a<=30;a++){const an=Math.PI*a/30,i=Math.round(-Math.cos(an)*11),j=Math.round(-14-Math.sin(an)*10);o.s(i,j,W[2]).s(i,j-1,a<15?W[3]:W[2]).s(i,j+1,W[0]);}
    /* vines and flowers */const FL=['#ff8fab','#b388eb','#ffd43b','#ffffff','#fb8500'];for(let a=0;a<=60;a++){const u=a/60,an=Math.PI*u,i=Math.round(-Math.cos(an)*11+Math.sin(a*.7)*1.4),j=Math.round(-14-Math.sin(an)*10+Math.cos(a*.9)*1.2);o.s(i,j+(sw&&a%4===0?-1:0),a%3?'G':'g');if(a%3===0)o.s(i+(a%2?1:-1),j+1,'l');if(a%7===0){const f=FL[a%5];o.s(i,j-1,f).s(i+1,j-1,f).s(i,j-2,f).s(i+1,j-2,'y');}}
    for(const sd of[-1,1])for(let j=-1;j>-14;j--){const i=sd*11+(Math.round(Math.sin(j*.8+sd)*1.6));o.s(i,j,'G');if(j%3===0){o.s(i+sd,j,'g').s(i+sd*2,j-1,'l');}if(j%5===0){const f=FL[(j+15)%5];o.s(i-sd,j,f).s(i-sd,j-1,f);}}
    /* the chrysalis on a thread from the arch, splitting when a butterfly comes out */o.s(0,-23,'D').s(0,-22,'D');const cs=ck?['#7bc950','#38862a','#ffd43b']:['#5fb84a','#2f7a2a','#ffd43b'];for(let j=-21;j<=-15;j++){const w=j===-21||j===-15?0:j===-20||j===-16?1:1;for(let i=-w;i<=w;i++)o.s(i+(sw&&j>-18?1:0)*0,j,i<0?cs[0]:cs[1]);}o.s(0,-19,cs[2]).s(1,-17,cs[2]);if(ck>=2){o.d(0,-18).d(0,-17).s(-1,-18,'#ffffffaa');}if(ck===3)for(let j=-20;j<=-15;j++)o.d(1,j);
    /* a little sign */o.r(-4,-6,9,3,(i,j)=>j===-6?'#d9a066':'#a9713a');o.l(-2,-5,2,-5,'#5a3220');o.r(-1,-3,1,3,'#7a4a24').r(1,-3,1,3,'#7a4a24');
    return o.m;});
   if(cr!=null&&cr>.6&&cr<1.6&&!RMO){const u=(cr-.6),bx=x+Math.sin(u*9)*4*Q,by=y-18*Q-u*14*Q;FXS.fbfly.bug(c,bx,by,Q,FXS.fbfly.BC[(s.n-1+6)%6],fst(t,10)%2,0);}
   c.restore();},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),n=Math.min(6,s.l.n||0)-(s.cr!=null&&s.cr<1.6?1:0);c.save();c.globalAlpha=s.p;for(let k=0;k<n;k++){const[bx,by,st]=FXS.fbfly.pos(s,g,k,RMO?k:t),fl=st===2?(fst(t,3)%2):(fst(t+k*.07,10)%2);FXS.fbfly.bug(c,bx,by,Q,FXS.fbfly.BC[k%6],fl,st>0);if(st===2&&!RMO&&fst(t,8)%2)fxStar(c,bx+(fst(t,5)%3-1)*3*Q,by-3*Q,g.P,1,'y');}c.restore();}},
 /* Menagerie: a red barn with a hayloft and a rooster vane, a dinner bell on a post and a feed trough that fills with each pet meal; every 5th meal the bell rings, the doors swing open and every pet comes */
 fzoo:{x(g){return fxBX('fzoo',.62,40,g);},
  tick(s,g,dt,A){if(s.bl!=null){s.bl+=dt;if(s.bl>2.4)s.bl=null;}},
  ev(s,n,o,A,g){if(n!=='bell'||s.p<=0)return;s.bl=0;const Q=fxBP(g),x=FXS.fzoo.x(g)+17*Q,y=fxRim(g)-17*Q;fxWd(A,FXS.fzoo.x(g),y-12*Q,'DINNER!','#a14a12',{sz:20,T:1.3});for(let k=0;k<5;k++)fxAd(A,{k:'fn',x,y,T:1,dl:k*.18,fa:.5,d:(c,q,g2)=>{const u=(q.t-k*.18),r=Math.round(3+u*14),P=fxBP(g2);for(let a=-1.2;a<=1.2;a+=.2)for(const sd of[-1,1])fxR(c,x+sd*Math.cos(a)*r*P,y+Math.sin(a)*r*P*.8,P,'y');}});for(let k=0;k<4;k++)fxAd(A,{k:'fn',x:x+(k-1.5)*6*Q,y,vy:-60,vx:(k-1.5)*20,T:1.2,dl:.1+k*.15,fa:.6,sw:6,sf:5,d:(c,q,g2)=>{const P=g2.P;fxBlob(c,fq(q.x,P),fq(q.y,P),P,new Map([['0,0','k'],['1,0','k'],['1,-1','k'],['1,-2','k'],['2,-2','k'],['-1,0','k']]));}});},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.fzoo.x(g),y=fq(fxRim(g),Q),ml=(s.l.ml||0)%5,bl=s.bl,dr=bl==null?0:bl<.3?Math.ceil(bl/.1):bl<1.9?3:bl<2.2?2:0,bs=bl==null||RMO?0:[0,1,0,-1][fst(bl,8)%4],vn=RMO?0:fst(t,1.2)%4;c.save();c.globalAlpha=s.p;
   fzC(c,'zo'+ml+'|'+dr+'|'+bs+'|'+vn,x,y,Q,()=>{const o=gpN(),R=GPR.red,W=GPR.white,Wd=GPR.wood;
    /* the barn: red planks, white trim, a gambrel roof of shingles, a hayloft, big X doors */
    o.r(-12,-15,25,15,(i,j)=>i===-12?R[3]:i===12?R[0]:i%3===0?R[1]:j===-1?R[0]:R[2]);for(const i of[-12,12])for(let j=-15;j<=-1;j++)o.s(i,j,W[i<0?3:1]);o.r(-12,-15,25,1,W[2]);
    for(let k=0;k<=9;k++){const hw=k<5?13+0:Math.round(13-(k-4)*2.4),j=-16-k;for(let i=-hw;i<=hw;i++)o.s(i,j,Math.abs(i)>=hw-0?'#2a1a3a':(i+(k%2))%3===0?'#4a3a52':k%2?'#6b5a75':'#5c4a66');if(k<5){o.s(-hw-1+(k<1?0:0),j,'#2a1a3a');}}
    for(let i=-6;i<=6;i++)o.s(i,-26,W[2]);o.r(-3,-24,7,5,(i,j)=>i===-3||i===3||j===-24?W[2]:j>-21?'#e8c45a':'#2a1a3a');o.s(-1,-20,'#e8c45a').s(1,-21,'#d9a536');
    const dw=[5,4,2,0][dr];o.r(-6,-11,13,11,'#1a0f1f');if(dr>0){o.r(-5,-9,11,9,(i,j)=>j>-3?'#e8c45a':'#3a2414');o.s(0,-8,'y').s(0,-7,'o').s(-1,-7,'y').s(1,-7,'y');}
    for(const sd of[-1,1]){const x0=sd<0?-6:1,w=dw+1;if(dr===3){o.r(sd<0?-8:7,-11,2,11,(i,j)=>(i+j)%2?R[1]:R[2]);continue;}for(let i=0;i<w;i++)for(let j=-11;j<=-1;j++){const ii=sd<0?x0+i:6-i;o.s(ii,j,i===0||i===w-1||j===-11||j===-1?W[2]:Math.abs((i/(w-1||1))-((j+11)/10))<.12||Math.abs((i/(w-1||1))-(1-(j+11)/10))<.12?W[2]:R[2]);}}
    /* the rooster vane */o.r(0,-30,1,4,'D');const vr=[[0,-31],[1,-31],[-1,-31],[1,-32],[2,-32],[-1,-30]];for(const[i,j]of vr)o.s(vn%2?-i:i,j,'#2a1a3a');o.s(vn%2?-2:2,-33,'r');
    /* the dinner bell on its post */o.r(16,-18,2,18,(i,j)=>i===16?Wd[3]:Wd[1]);o.r(14,-20,7,2,(i,j)=>j===-20?Wd[3]:Wd[2]);const bx=17+bs;o.s(bx,-17,'D');for(let j=-16;j<=-13;j++){const w=j===-16?1:j===-13?3:2;for(let i=-w+1;i<=w;i++)o.s(bx+i-(j===-13?1:0)*0,j,i<=0?'y':'Y');}o.s(bx+1,-16,'h');o.s(bx,-12,'N');o.l(bx+1,-12,bx+2,-6,'#d9a066');
    /* the feed trough: a portion of kibble for each meal (a full trough is the bell) */o.r(-21,-4,8,4,(i,j)=>j===-4?Wd[3]:i===-21||i===-14?Wd[0]:j===-1?Wd[0]:Wd[2]);for(let q=0;q<ml;q++)for(const i of[-20+q*1.5,-19.5+q*1.5])o.s(Math.round(i),-5,q%2?'#b07a44':'#8a5a2e').s(Math.round(i),-4,'#c48a52');
    /* hay bales */o.r(13,-4,5,4,(i,j)=>j===-4?'#f5d77a':(i+j)%2?'#d9a536':'#e8c45a');
    return o.m;});c.restore();}},
 /* Feeding Frenzy: an aquarium on a stand: gravel, a castle, swaying weed, an air stone and five Small Fry fish. When the caterpillar's meal turns into a frenzy, the fish whirl, the water churns, and a fish leaps out of the tank into the jar */
 ffrenzy:{x(g){return fxBX('ffrenzy',.4,32,g);},FC:[['#fb8500','#ffd43b'],['#43a9e0','#a9e4ff'],['#ffd43b','#fff6b8'],['#e63946','#ff8a70'],['#b388eb','#e3d4ff']],
  tick(s,g,dt,A){if(s.fz!=null){s.fz+=dt;if(s.fz>2)s.fz=null;}},
  ev(s,n,o,A,g){if(n!=='frenzy'||s.p<=0)return;s.fz=0;const Q=fxBP(g),x=FXS.ffrenzy.x(g),y=fxRim(g)-18*Q;fxWd(A,x,y-6*Q,'FRENZY!','#1f7fb0',{sz:22,T:1.1});A.burst(x,y,['#a9e4ff','#ffffff','#43a9e0'],22,{v:160,g:380,T:.9,ly:1,w:20*Q});[{x:o.x,y:o.y}].concat(o.f||[]).forEach((f,k)=>{const T=.8,dl=.15+k*.12,cl=FXS.ffrenzy.FC[k%5];fxAd(A,{k:'fn',x,y,T,dl,fa:1,ly:1,d:(c,q,g2)=>{const u=Math.min(1,(q.t-dl)/T),bx=x+(f.x-x)*u,by=y+(f.y-y)*u-Math.sin(u*Math.PI)*80*g2.K,P=fxBP(g2),r=fst(q.t,10)%4,m=new Map([['0,0',cl[0]],['1,0',cl[0]],['2,0',cl[1]],['-1,0',cl[0]],['0,-1',cl[1]],['1,-1',cl[0]],['0,1',cl[0]],['-2,-1',cl[0]],['-2,1',cl[0]],['-2,0',cl[1]],['1,0','k']]);const mm=new Map();for(const[k2,v]of m){const[a,b]=k2.split(',').map(Number);const[aa,bb]=[[a,b],[-b,a],[-a,-b],[b,-a]][r];mm.set(aa+','+bb,v);}fxBlob(c,fq(bx,P),fq(by,P),P,mm);},end:()=>{A.burst(f.x,f.y,['#a9e4ff','#ffffff'],10,{v:110,g:260,T:.6,ly:1});}});});},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.ffrenzy.x(g),y=fq(fxRim(g),Q),fz=s.fz,wf=RMO?0:fst(t,3)%2;c.save();c.globalAlpha=s.p;
   fzC(c,'ft'+wf,x,y,Q,()=>{const o=gpN(),Wd=GPR.wood,B=GPR.blue;o.r(-14,-4,29,4,(i,j)=>j===-4?Wd[3]:i===-14||i===14?Wd[0]:j===-1?Wd[0]:Wd[2]);o.r(-12,-1,2,1,Wd[0]);o.r(11,-1,2,1,Wd[0]);
    o.r(-14,-20,29,1,'#2a1a3a').r(-14,-5,29,1,'#2a1a3a');for(let j=-19;j<=-6;j++){o.s(-14,j,'#a9d6e3').s(14,j,'#7fb7c9');for(let i=-13;i<=13;i++)o.s(i,j,j===-19?'#d6f3facc':j<-15?B[3]:j<-11?B[2]:B[1]);}
    for(let i=-13;i<=13;i++){o.s(i,-6,['#d9a066','#8a5a2e','#c9c3d4','#a9713a'][(i*7+40)%4]).s(i,-7,(i*3)%5===0?'#e8dcc4':o.g(i,-7));}
    o.r(4,-11,5,4,(i,j)=>i===4?'#d6d2dc':i===8?'#6b6476':'#b4afbb');o.s(4,-12,'#b4afbb').s(6,-12,'#b4afbb').s(8,-12,'#8f889b').s(6,-9,'#2a1a3a').s(6,-10,'#2a1a3a');o.s(6,-13,'r').s(7,-13,'r');
    for(const[wx,h]of[[-10,8],[-8,5],[11,6]])for(let j=0;j<h;j++)o.s(wx+((j+wf)%3===0?1:0),-7-j,j%2?'G':'g');
    o.r(-4,-8,3,1,'#5c5468');for(const[i,j]of[[-11,-15],[3,-17],[-2,-13],[9,-16],[-6,-18]])o.s(i,j,'#ffffffbb');
    o.l(-11,-19,-5,-19,'#ffffffdd');return o.m;});
   /* fish: calm laps, a whirl in a frenzy */const n=5;for(let k=0;k<n;k++){const cl=FXS.ffrenzy.FC[k],sp=fz!=null?4:1,a=(RMO?k:t)*(.35+k*.07)*sp+k*1.3;let fx2,fy2,dir;if(fz!=null){fx2=x+Math.cos(a*2)*7*Q;fy2=y-13*Q+Math.sin(a*2)*4*Q;dir=-Math.sin(a*2)>0?1:-1;}else{const p=(Math.sin(a)+1)/2;fx2=x+(-10+p*20)*Q;fy2=y-(9+k*2)*Q+Math.round(Math.sin(a*3))*Q;dir=Math.cos(a)>0?1:-1;}
    const m=gpN();m.s(0,0,cl[0]).s(dir,0,cl[0]).s(dir*2,0,cl[1]).s(0,-1,cl[1]).s(dir,-1,cl[0]).s(0,1,cl[0]).s(-dir,0,cl[0]).s(-dir*2,-1,cl[0]).s(-dir*2,1,cl[0]).s(-dir*2,0,cl[1]).s(dir*2,-1,'k');fxBlob(c,fq(fx2,Q),fq(fy2,Q),Q,m.m);}
   if(!RMO){for(let k=0;k<(fz!=null?8:3);k++){const u=((t*(fz!=null?2:.6)+k*.37)%1),bx=x+(-3+(k%3)*2+(fz!=null?Math.sin(t*20+k)*6:0))*Q,by=y-(8+u*11)*Q;fxR(c,bx,by,Q,'#ffffffcc');}if(fz!=null)for(let i=-13;i<=13;i+=2)fxR(c,x+i*Q,y-(19+fst(t+i,12)%2)*Q,Q,'#ffffff');}
   c.restore();}},
 /* Treasure Hunter: an iron-banded chest with its lid ajar on a heap of gold that grows with the gold fruit in the jar, a pick and a shovel beside it. Two gold fruit merging (they skip a size) blow the lid open: a jewel flies into the new fruit and coins burst out */
 fhunter:{x(g){return fxBX('fhunter',.22,34,g);},
  tick(s,g,dt,A){if(s.jw!=null){s.jw+=dt;if(s.jw>1.8)s.jw=null;}},
  ev(s,n,o,A,g){if(n!=='jewel'||s.p<=0)return;s.jw=0;s.gi=((s.gi||0)+1)%3;const Q=fxBP(g),x=FXS.fhunter.x(g),y=fxRim(g)-14*Q,gc=[['#e63946','#ff8a70','#a3202c'],['#38862a','#7bc950','#1d4a24'],['#1f7fb0','#43a9e0','#0e3a5c']][s.gi];fxWd(A,x,y-10*Q,o.hb?'+5 COINS!':'TWO SIZES UP!','#e09600',{sz:20,T:1.2});
   fxAd(A,{k:'fn',x,y,T:.75,dl:.15,fa:1,ly:1,d:(c,q,g2)=>{const u=Math.min(1,(q.t-.15)/.75),bx=x+(o.x-x)*u,by=y+(o.y-y)*u-Math.sin(u*Math.PI)*90*g2.K,P=fxBP(g2);fxBlob(c,fq(bx,P),fq(by,P),P,new Map([['0,-2',gc[1]],['-1,-1',gc[1]],['0,-1','#ffffff'],['1,-1',gc[0]],['-2,0',gc[0]],['-1,0',gc[0]],['0,0',gc[0]],['1,0',gc[0]],['2,0',gc[2]],['-1,1',gc[2]],['0,1',gc[0]],['1,1',gc[2]],['0,2',gc[2]]]));if(fst(q.t,8)%2)fxStar(c,bx+3*P,by-3*P,g2.P,1,'w');},end:()=>{A.burst(o.x,o.y,[gc[0],gc[1],'#ffffff','y'],16,{v:150,g:200,T:.7,ly:1});}});
   A.burst(x,y-2*Q,['y','Y','h'],26,{v:200,g:420,T:1,ly:1,w:12*Q});},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.fhunter.x(g),y=fq(fxRim(g),Q),gn=Math.min(6,s.l.g||0),jw=s.jw,op=jw==null?0:jw<.2?Math.ceil(jw/.07):jw<1.2?3:jw<1.4?2:0;c.save();c.globalAlpha=s.p;
   fzC(c,'th'+gn+'|'+op,x,y,Q,()=>{const o=gpN(),Wd=GPR.wood,I=GPR.iron,G=GPR.gold;
    /* the pick and shovel leaning on its right */o.l(13,-1,17,-16,Wd[2]);o.l(14,-1,18,-16,Wd[1]);o.r(15,-18,6,1,I[2]).s(14,-17,I[2]).s(21,-17,I[1]);o.l(-14,-1,-16,-14,Wd[2]);o.r(-18,-17,4,4,(i,j)=>i===-18?I[3]:I[2]);
    /* the base */o.r(-12,-9,25,9,(i,j)=>i===-12?Wd[3]:i===12?Wd[0]:j===-1?Wd[0]:j%3===0?Wd[1]:Wd[2]);for(const i of[-10,-4,4,10])o.r(i,-9,2,9,(a,b)=>a===i?I[3]:I[1]);o.r(-2,-8,5,4,(i,j)=>j===-8?G[3]:i===2?G[1]:G[2]);o.s(0,-6,'#2a1a3a').s(0,-5,'#2a1a3a');
    /* gold heaped inside, showing over the rim as the gold fruit in the jar add up; spilling out the front when the lid is open */const hh=gn+(op?2:0);for(let i=-11;i<=11;i++){const h=Math.round(hh*(1-Math.abs(i)/14)+((i*5+40)%3===0?1:0));for(let j=1;j<=h;j++)o.s(i,-9-j,(i+j)%4===0?G[3]:(i*3+j)%5===0?G[1]:G[2]);}if(gn>2){o.s(-4,-10-Math.max(1,gn-2),'r').s(5,-10-Math.max(1,gn-3),'b');}
    if(op===0){const lift=gn>0?1:0;o.r(-12,-14-lift,25,4,(i,j)=>j===-14-lift?Wd[3]:i===-12?Wd[3]:i===12?Wd[0]:Wd[2]);o.r(-12,-15-lift,25,1,Wd[3]);for(const i of[-10,-4,4,10])o.r(i,-15-lift,2,5,(a,b)=>a===i?I[3]:I[1]);if(lift)for(let i=-11;i<=11;i+=3)o.s(i,-10,'h');}
    else{const h=[0,4,7,9][op];o.r(-12,-9-h-1,25,h,(i,j)=>i===-12||i===12?Wd[0]:j===-10-h?Wd[1]:'#3a2414');for(const i of[-10,-4,4,10])o.r(i,-9-h-1,2,h,(a,b)=>a===i?I[2]:I[1]);for(let i=-9;i<=9;i++)o.s(i,-10-h,i%2?'#ffffff88':G[3]);}
    for(const[i,j]of[[-15,-1],[-13,-1],[14,-2],[16,-1],[11,-1]])o.s(i,j,G[2]).s(i+1,j,G[1]);return o.m;});
   if(op>0&&!RMO){c.globalAlpha=s.p*.5;for(let k=0;k<6;k++){const bx=x+(-10+k*4)*Q;for(let j=0;j<16;j++)if((j+k+fst(t,10))%3)fxR(c,bx+Math.round((k-2.5)*j*.4)*Q,y-(14+j)*Q,Q,'h');}}
   c.restore();}},
 /* Marmalade: a copper preserving pan bubbling on a cast iron stove, a wooden spoon stirring, steam rising; a jar on the shelf beside it for every Citrus merge this jar. A Lemon and an Orange merging splash the pan, both fruit tumble in and a fresh jar is sealed */
 fmarm:{x(g){return fxBX('fmarm',.5,40,g);},
  tick(s,g,dt,A){if(s.sp!=null){s.sp+=dt;if(s.sp>1.6)s.sp=null;}if(s.p>0&&!RMO&&Math.random()<dt*3){const Q=fxBP(g),x=FXS.fmarm.x(g)-4*Q;A.add({k:'fn',ly:0,x:x+(Math.random()-.5)*16*Q,y:fxRim(g)-17*Q,vy:-22,T:1.8,fa:.4,ph:Math.random()*6,d:(c,q,g2)=>{const P=fxBP(g2),u=q.t/1.8,r=1+Math.floor(u*2.5),cx=q.x+Math.sin(q.ph+u*4)*6;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r&&FBY[((i+8)&3)*4+((j+8)&3)]/16<.75-u*.6)fxR(c,cx+i*P,q.y+j*P,P,'#ffffff');}});}},
  ev(s,n,o,A,g){if(n!=='marm'||s.p<=0)return;s.sp=0;const Q=fxBP(g),x=FXS.fmarm.x(g)-4*Q,y=fxRim(g)-16*Q;fxWd(A,x,y-10*Q,'MARMALADE!','#e8590c',{sz:20,T:1.2});A.burst(x,y,['o','#ffa94d','#e8590c','y'],26,{v:170,g:420,T:.9,ly:1,w:14*Q});
   [[3,-14],[4,16]].forEach(([l,dx],k)=>fxAd(A,{k:'fn',x:x+dx*g.K*3,y:y-60*g.K,T:.55,dl:k*.12,fa:1,ly:1,d:(c,q,g2)=>{const u=Math.min(1,(q.t-k*.12)/.55);drawFruit(c,x+dx*g2.K*3*(1-u),y-60*g2.K+u*u*60*g2.K,9*g2.K*(1-u*.3),l);}}));},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.fmarm.x(g),y=fq(fxRim(g),Q),n=Math.min(6,s.l.n||0),sf=RMO?0:fst(t,4)%4,fl=RMO?0:fst(t,8)%3;c.save();c.globalAlpha=s.p;
   fzC(c,'mm'+n+'|'+sf+'|'+fl,x,y,Q,()=>{const o=gpN(),I=GPR.iron,C=GPR.cop,Wd=GPR.wood,px=-4;
    /* the stove */o.r(px-11,-9,23,8,(i,j)=>j===-9?I[3]:i===px-11?I[2]:i===px+11?I[0]:I[1]);for(const i of[px-10,px+9])o.r(i,-1,2,1,I[0]);o.r(px-6,-7,13,5,(i,j)=>i===px-6||i===px+6||j===-7||j===-3?I[3]:'#1a0f1f');for(let i=px-5;i<=px+5;i++){const h=1+((i*3+fl)%3);for(let j=0;j<h;j++)o.s(i,-4-j,j===h-1?'y':j?'o':'r');}o.s(px+5,-8,'h').s(px+4,-8,'#d6d2dc');
    for(let i=px-9;i<=px+9;i++)o.s(i,-10,(i+fl)%2?'o':'r'); /* flames licking the pan */
    /* the copper pan, marmalade bubbling, peel, a spoon stirring */for(let j=-16;j<=-11;j++){const w=j===-11?8:j===-12?10:12;for(let i=-w;i<=w;i++)o.s(px+i,j,i===-w?C[3]:i>=w-1?C[0]:j===-16?C[3]:(i+j)%5===0?C[3]:C[2]);}for(const sd of[-1,1])o.r(px+sd*13-(sd<0?2:0),-15,3,1,C[1]);
    for(let i=-11;i<=11;i++)o.s(px+i,-17,(i+sf)%5===0?'#ffd8a8':(i*7+sf)%9===0?'y':i%4===0?'#e8590c':'o');o.s(px-6,-18,(sf%2)?'o':'#ffa94d').s(px+3,-18,sf%2?'#ffa94d':'o');
    const sa=[[-3,-1],[-1,-2],[2,-2],[3,-1]][sf];for(let k=0;k<9;k++)o.s(px+sa[0]+Math.round(k*sa[0]*.4),-18-k,k<2?Wd[1]:Wd[2+(k%2)]);
    /* the shelf of jars */const sx=10;o.r(sx,-12,13,1,Wd[3]).r(sx,-11,13,1,Wd[1]).r(sx,-1,13,1,Wd[1]);for(const i of[sx,sx+12])o.r(i,-11,1,10,Wd[0]);
    for(let q=0;q<6;q++){const jx=sx+2+(q%3)*4,jy=q<3?-2:-13,full=q<n;o.r(jx,jy-4,3,4,(i,j)=>i===jx?'#ffffffaa':full?(j===jy-3?'#ffa94d':'#e8590c'):'#d6f3fa66');o.r(jx,jy-5,3,1,full?((jx+jy)%2?'#e63946':'#ffffff'):'#b4afbb');if(full)o.s(jx+1,jy-5,'#ffffff');}
    return o.m;});c.restore();}},
 /* Golden Hand: a colossal golden hand behind the jar, ring on its finger, cuff at its wrist, fingers flexing slowly. When you use it, it snaps its fingers over the fruit; when its gold spreads to a neighbour, it snaps again and a golden spark leaps between them */
 fghand:{x(g){return fxBX('fghand',.5,30,g);},
  tick(s,g,dt,A){if(s.sn!=null){s.sn+=dt;if(s.sn>1.2)s.sn=null;}},
  ev(s,n,o,A,g){if((n!=='gspread'&&n!=='ghuse')||s.p<=0)return;s.sn=0;const Q=fxBP(g),x=FXS.fghand.x(g)-3*Q,y=fxRim(g)-22*Q;fxWd(A,x,y-14*Q,n==='ghuse'?'MIDAS!':'GOLD!','#e09600',{sz:22,T:1});for(let a=0;a<12;a++)fxAd(A,{k:'fn',x,y,T:.5,dl:.18,fa:.4,d:(c,q,g2)=>{const u=(q.t-.18)/.5,an=a/12*Math.PI*2,P=fxBP(g2);fxR(c,x+Math.cos(an)*(3+u*12)*P,y+Math.sin(an)*(3+u*12)*P,P,a%2?'y':'h');}});
   const tx=n==='gspread'?o.tx:o.x,ty=n==='gspread'?o.ty:o.y;fxAd(A,{k:'fn',x,y,T:.6,dl:.2,fa:.7,ly:1,d:(c,q,g2)=>{const u=Math.min(1,(q.t-.2)/.35),P=g2.P;for(let k=0;k<=20;k++){const f=k/20;if(f>u)break;const bx=x+(tx-x)*f+Math.sin(f*20+q.t*30)*6*g2.K,by=y+(ty-y)*f;fxR(c,bx,by,P,k%3?'y':'h');}if(u>=1)fxStar(c,tx,ty,P,2+fst(q.t,12)%2,'y');}});},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.fghand.x(g),y=fq(fxRim(g),Q),sn=s.sn,pose=sn==null?0:sn<.18?1:2,fl=RMO?0:fst(t,1.5)%2;c.save();c.globalAlpha=s.p;
   fzC(c,'gh'+pose+'|'+fl,x,y,Q,()=>{const o=gpN(),G=GPR.gold,sh=(i,cx)=>i<cx-1?G[3]:i<cx+1?G[2]:i<cx+2?G[1]:G[0];
    /* the forearm rising from behind the jar, a jewelled cuff */for(let j=0;j>=-6;j--)for(let i=-6;i<=6;i++)o.s(i,j,sh(i,-2));o.r(-7,-9,15,3,(i,j)=>j===-9?'h':j===-7?G[1]:(i%3===0?G[3]:'Y'));o.s(-4,-8,'#e63946').s(0,-8,'#ffffff').s(4,-8,'#43a9e0');
    /* the palm, its creases */for(let j=-10;j>=-20;j--){const w=j>-12?7:8;for(let i=-w;i<=w;i++)o.s(i,j,sh(i,-3));}o.l(-5,-15,2,-17,G[1]);o.l(-4,-12,4,-13,G[1]);o.l(1,-17,5,-15,G[1]);
    /* fingers: pose 0 open (two flex), 1 the middle finger curls to the thumb, 2 snapped (the middle finger slapped onto the palm, the rest flung out) */const F=[[-6,9+fl],[-2,11],[2,10+fl],[6,7]];F.forEach(([fx2,len],k)=>{let L2=len;if(pose===1&&k===1)L2=4;if(pose===2&&k===1)L2=0;if(pose===2&&k!==1)L2=len+1;for(let j=0;j<L2;j++)for(let i=-1;i<=1;i++){const yy=-21-j,dx=k===0&&j>5?-1:k===3&&j>4?1:0;o.s(fx2+i+dx,yy,j===L2-1?(i===0?'h':G[2]):(j===3||j===7)&&i>=0?G[1]:sh(fx2+i,fx2));}if(k===2&&L2>3)o.s(fx2-1,-24,'#e63946').s(fx2,-24,'#ff8a70').s(fx2+1,-24,'#a3202c');});
    if(pose===2){for(let i=-3;i<=-1;i++)o.s(i,-21,G[1]).s(i,-20,G[3]);}
    /* the thumb */const tp=pose===1?[[-9,-14],[-10,-15],[-10,-16],[-9,-17],[-8,-18],[-6,-20],[-5,-21],[-4,-22]]:[[-9,-13],[-10,-14],[-11,-15],[-12,-16],[-13,-17],[-13,-18],[-13,-19],[-13,-20]];for(const[i,j]of tp){o.s(i-1,j,G[3]).s(i,j,G[3]).s(i+1,j,G[2]).s(i+2,j,G[1]).s(i,j-1,G[3]);}o.s(tp[tp.length-1][0],tp[tp.length-1][1]-1,'h').s(tp[tp.length-1][0]+1,tp[tp.length-1][1]-1,'h');
    return o.m;});
   if(pose===2&&!RMO){fxStar(c,x-3*Q,y-22*Q,Q,3,'h');}c.restore();}}
});
Object.assign(FXH,{snack:['fsnack'],bfly:['fbfly'],zoo:['fzoo'],frenzy:['fry','ffrenzy'],hunter:['magpie','fhunter'],marm:['fmarm'],ghand:['fghand']});
/* v1.131 fusion bends batch 4: set pieces */
Object.assign(FXS,{
 /* Seed Vault: a round steel vault door in a stone wall; a brass dial counts the fruit sizes you have seeded. Planting a new seed spins the wheel, swings the door open on shelves of glowing packets and sends a packet into the jar */
 fsvault:{x(g){return fxBX('fsvault',.25,32,g);},
  tick(s,g,dt){if(s.op!=null){s.op+=dt;if(s.op>2.4)s.op=null;}},
  ev(s,n,o,A,g){if(n!=='plant'||s.p<=0)return;s.op=0;const Q=fxBP(g),x=FXS.fsvault.x(g),y=fxRim(g)-12*Q,cl=fxFC(o.l);fxWd(A,x,y-14*Q,'PLANTED!','#38862a',{sz:20,T:1.1});fxAd(A,{k:'fn',x,y,T:.7,dl:.6,fa:1,ly:1,d:(c,q,g2)=>{const u=Math.min(1,(q.t-.6)/.7),bx=x+(o.x-x)*u,by=y+(o.y-y)*u-Math.sin(u*Math.PI)*80*g2.K,P=fxBP(g2),m=gpN();m.r(-2,-3,5,6,(i,j)=>j===-3?'#d9a066':i===2?'#c48a52':'#f6ead4').s(0,-1,cl).s(-1,0,cl).s(1,0,cl).s(0,1,'G').s(0,2,'G');fxBlob(c,fq(bx,P),fq(by,P),P,m.m);},end:()=>{A.burst(o.x,o.y-o.r,['g','l','G','y'],14,{v:120,g:200,T:.7,ly:1});fxAd(A,{k:'fn',x:o.x,y:o.y-o.r,T:1.2,fa:.6,ly:1,d:(c,q,g2)=>{const P=g2.P,h=Math.min(5,Math.floor(q.t*12));for(let j=0;j<h;j++)fxR(c,o.x,o.y-o.r-j*P,P,'G');if(h>3){fxR(c,o.x-P,o.y-o.r-h*P,P,'g');fxR(c,o.x+P,o.y-o.r-(h-1)*P,P,'l');}}});}});},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.fsvault.x(g),y=fq(fxRim(g),Q),sz=Math.min(10,c.SDsz||((FXC&&FXC.SD.sz)||0)),op=s.op,ph=op==null?0:op<.5?1:op<1.9?2:op<2.2?1:0,wr=op==null||RMO?0:fst(op,10)%4;c.save();c.globalAlpha=s.p;
   fzC(c,'sv'+sz+'|'+ph+'|'+wr,x,y,Q,()=>{const o=gpN(),S=JA?JA.s:['#3b3542','#6b6476','#8f889b','#b4afbb','#d6d2dc'],I=GPR.iron,G=GPR.gold;
    /* the stone wall */o.r(-15,-24,31,24,(i,j)=>{const row=Math.floor((-j-1)/3),off=row%2?3:0,edge=((i+15+off)%6===0)||((-j-1)%3===0);return edge?S[1]:((i*7+j*3+40)%11===0?S[3]:S[2]);});o.r(-15,-25,31,1,S[4]);
    /* the door: open shows shelves of seed packets lit from inside */const cx=ph===2?-9:0;if(ph===2){o.e(0,-12,9,9,'#1a1424');for(let j=-18;j<=-6;j+=4){o.r(-7,j,15,1,GPR.wood[2]);for(let i=-6;i<=6;i+=3){const k=(i+j*3+60)%5;o.r(i,j-3,2,3,(a,b)=>b===j-3?'#f6ead4':['#7bc950','#ff8fab','#ffd43b','#4cc9f0','#fb8500'][k]);}}o.e(0,-12,9,9,(i,j)=>o.g(i,j)||'#1a1424');}
    o.e(cx,-12,9,9,(i,j)=>{const d=Math.hypot(i-cx,j+12);return d>8.2?I[1]:d>7?I[3]:(i-cx+j+12)<-6?I[3]:(i-cx)+(j+12)>6?I[1]:I[2];});
    for(let a=0;a<8;a++){const an=a/8*Math.PI*2+(wr*Math.PI/16);o.l(cx,-12,cx+Math.round(Math.cos(an)*5),-12+Math.round(Math.sin(an)*5),G[1]);o.s(cx+Math.round(Math.cos(an)*6),-12+Math.round(Math.sin(an)*6),G[3]);}o.e(cx,-12,1.5,1.5,G[2]);for(const a of[0,1,2,3]){const an=a*Math.PI/2+Math.PI/4;o.s(cx+Math.round(Math.cos(an)*8),-12+Math.round(Math.sin(an)*8),'#d6d2dc');}
    if(ph===2)for(let j=-18;j<=-6;j++)o.s(9,j,I[2]).s(10,j,I[1]);
    /* the brass dial: one lit pip for each seeded size */o.r(10,-23,5,5,(i,j)=>i===10||i===14||j===-23||j===-19?G[1]:'#2a1a3a');for(let k=0;k<10;k++){const an=-Math.PI/2+k/10*Math.PI*2,i=12+Math.round(Math.cos(an)*1.5),j=-21+Math.round(Math.sin(an)*1.5);if(k<sz)o.s(i,j,'l');}o.s(12,-21,sz>=10?'y':'G');
    return o.m;});c.restore();}},
 /* Keepsake: a gilded frame on an easel showing a portrait of the fruit you are keeping, and a velvet box of pips; in the jar the first fruit of the jar wears an ornate gold frame. Each merge it is part of flashes the frame and sends a sparkle to the portrait */
 fkeep:{x(g){return fxBX('fkeep',.82,26,g);},
  tick(s,g,dt){if(s.fl!=null){s.fl+=dt;if(s.fl>1)s.fl=null;}},
  ev(s,n,o,A,g){if(n!=='kmem'||s.p<=0)return;s.fl=0;s.lv=(o.f&&o.f.l)!=null?o.f.l:s.lv;const Q=fxBP(g),x=FXS.fkeep.x(g),y=fxRim(g)-17*Q;for(let k=0;k<10;k++)fxAd(A,{k:'fn',x:o.x,y:o.y,T:.6,dl:k*.03,fa:.7,ly:1,d:(c,q,g2)=>{const u=Math.min(1,(q.t-k*.03)/.6),bx=o.x+(x-o.x)*u+Math.sin(u*9+k)*8*g2.K,by=o.y+(y-o.y)*u-Math.sin(u*Math.PI)*40*g2.K;fxStar(c,bx,by,g2.P,k%3===0?1:0,'y');}});},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.fkeep.x(g),y=fq(fxRim(g),Q),L=s.l,lv=L.f?L.f.l:s.lv,v=Math.min(16,Math.round((L.v||0)/.12)),fl=s.fl!=null&&fst(s.fl,10)%2;if(L.f)s.lv=L.f.l;c.save();c.globalAlpha=s.p;
   fzC(c,'kp'+(lv==null?'n':lv)+'|'+v+'|'+(fl?1:0),x,y,Q,()=>{const o=gpN(),G=GPR.gold,Wd=GPR.wood;
    /* the easel */o.l(-6,-1,-3,-24,Wd[2]);o.l(6,-1,3,-24,Wd[1]);o.l(0,-2,0,-20,Wd[0]);o.r(-8,-7,17,1,Wd[3]);
    /* the frame: gilt with corner flourishes; inside, dark velvet and the fruit's portrait */o.r(-8,-24,17,16,(i,j)=>{const e=i===-8||i===8||j===-24||j===-9,e2=i===-7||i===7||j===-23||j===-10;return e?(fl?'h':(i+j)%2?G[2]:G[1]):e2?(fl?'#fff':G[3]):'#3a1424';});for(const[i,j]of[[-9,-25],[9,-25],[-9,-8],[9,-8]])o.s(i,j,G[2]).s(i+(i<0?1:-1),j,G[3]).s(i,j+(j<-16?1:-1),G[1]);o.s(0,-25,G[3]).s(-1,-25,G[2]).s(1,-25,G[2]).s(0,-26,G[1]);
    if(lv!=null){const cl=fxFC(lv);o.e(0,-16,4.5,4.5,(i,j)=>(i+j)<-4?fzSh(cl,.4):(i+j)>3?fzSh(cl,-.35):cl);o.s(-2,-18,'#ffffff');o.s(0,-21,'G').s(1,-22,'g');}else{o.s(0,-16,G[1]);}
    /* a velvet box of keepsakes, one pip for every 0.12 it has grown */o.r(10,-5,8,5,(i,j)=>j===-5?'#c9184a':i===17?'#6d1424':'#9d0b3a');o.r(11,-4,6,3,'#3a1424');for(let k=0;k<v;k++)o.s(11+(k%6),-2-Math.floor(k/6),k%3?'n':k%2?'y':'E');o.r(10,-8,8,3,(i,j)=>j===-8?'#ff4d8d':'#c9184a');
    return o.m;});c.restore();},
  front(c,g,s,t){const f=s.l.f;if(s.p<=0||!f)return;const P=g.P,r=Math.round(f.r/P)+2,cx=fq(f.x,P),cy=fq(f.y,P),fl=s.fl!=null&&fst(s.fl,10)%2;c.save();c.globalAlpha=s.p*(fl?1:.9);for(let a=0;a<64;a++){const an=a/64*Math.PI*2,i=Math.round(Math.cos(an)*r),j=Math.round(Math.sin(an)*r);fxR(c,cx+i*P,cy+j*P,P,fl?'h':(a%8===0?'h':a%2?'Y':'y'));}for(let k=0;k<4;k++){const an=k*Math.PI/2+Math.PI/4,i=Math.round(Math.cos(an)*(r+1)),j=Math.round(Math.sin(an)*(r+1));fxR(c,cx+i*P,cy+j*P,P,'h');fxR(c,cx+(i+Math.sign(i))*P,cy+j*P,P,'Y');fxR(c,cx+i*P,cy+(j+Math.sign(j))*P,P,'Y');}c.restore();}},
 /* Alpha: a great grey wolf sits on a rock behind the jar under a crescent moon; when the pack hunts (a pet calls the next one) it throws back its head and howls */
 falpha:{x(g){return fxBX('falpha',.15,30,g);},
  tick(s,g,dt){if(s.hw!=null){s.hw+=dt;if(s.hw>1.8)s.hw=null;}},
  ev(s,n,o,A,g){if(n!=='alpha'||s.p<=0)return;s.hw=0;const Q=fxBP(g),x=FXS.falpha.x(g)+5*Q,y=fxRim(g)-25*Q;fxWd(A,x+8*Q,y-6*Q,'AWOOO!','#5d7189',{sz:20,T:1.3});for(let k=0;k<4;k++)fxAd(A,{k:'fn',x,y,T:1,dl:.2+k*.2,fa:.4,d:(c,q,g2)=>{const u=(q.t-.2-k*.2),r=Math.round(3+u*16),P=fxBP(g2);for(let a=-2.2;a<=-.7;a+=.12)fxR(c,x+Math.cos(a)*r*P,y+Math.sin(a)*r*P,P,'#d6d2dc');}});},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.falpha.x(g),y=fq(fxRim(g),Q),hw=s.hw!=null&&s.hw<1.5?1:0,br=RMO?0:fst(t,1.4)%2,ear=RMO?0:(fst(t,.5)%5===0?1:0),np=Math.min(6,(FXC&&FXC.SD.np)||0);c.save();c.globalAlpha=s.p;
   fzC(c,'wf'+hw+'|'+br+'|'+ear+'|'+np,x,y,Q,()=>{const o=gpN(),U=['#3b4254','#5d6a80','#8b98ad','#c4cedb'],S=['#3b3542','#6b6476','#8f889b','#b4afbb'];
    /* the moon */for(let j=-31;j<=-21;j++)for(let i=-14;i<=-4;i++){const ii=i+18;const d1=Math.hypot(ii-10,j+26),d2=Math.hypot(ii-12.5,j+27.5);if(d1<=4.6&&d2>3.6)o.s(i,j,d1>3.6?'#e8dca0':'#fff6d0');}
    /* the rock */o.e(0,-3,14,5,(i,j)=>(i+j)<-8?S[3]:(i+j)>6?S[0]:(i*3+j)%7===0?S[1]:S[2]);for(let j=-1;j<=0;j++)for(let i=-14;i<=14;i++)o.s(i,j,S[1]);
    /* paw prints on the rock, one per pet held */for(let k=0;k<np;k++){const i=-11+k*4;o.s(i,-2,'#2a1a3a').s(i-1,-3,'#2a1a3a').s(i+1,-3,'#2a1a3a');}
    /* the wolf, sitting side on facing right: haunches, chest, neck, head (howling: tipped back, muzzle up) */const sh=(i,j,cx,cy)=>((i-cx)+(j-cy))<-3?U[3]:((i-cx)+(j-cy))>3?U[0]:U[1];
    o.e(-4,-10,7,5,(i,j)=>sh(i,j,-4,-10));o.e(1,-14,4,6+br*.3,(i,j)=>sh(i,j,1,-14));o.r(-1,-9,5,4,(i,j)=>sh(i,j,1,-7));for(const i of[1,3])for(let j=-8;j<=-5;j++)o.s(i,j,U[2]);o.s(1,-5,U[3]).s(3,-5,U[3]);
    for(let j=-12;j<=-7;j++)o.s(3,j,U[3]).s(4,j,U[2]); /* the pale chest ruff */
    /* the tail curled round */o.l(-10,-7,-13,-10,U[1]);o.l(-11,-7,-14,-11,U[2]);o.s(-14,-12,U[3]);
    if(!hw){o.e(4,-20,3.5,3,(i,j)=>sh(i,j,4,-20));o.r(6,-20,4,2,(i,j)=>j===-20?U[2]:U[1]);o.s(10,-20,'#1a1424');o.s(5,-21,'#ffd43b');o.s(2,-23-ear,U[1]).s(3,-24-ear,U[2]).s(3,-23,U[1]);o.s(5,-23,U[2]).s(5,-24,U[1]);for(let j=-18;j<=-15;j++)o.s(2,j,U[1]).s(3,j,U[2]);}
    else{o.e(3,-21,3,3.5,(i,j)=>sh(i,j,3,-21));o.l(4,-24,7,-28,U[2]);o.l(5,-23,8,-27,U[1]);o.s(8,-28,'#1a1424');o.s(6,-25,'#1a1424');o.s(3,-22,'#2a1a3a');o.s(0,-24,U[1]).s(0,-25,U[2]);for(let j=-19;j<=-15;j++)o.s(1,j,U[1]).s(2,j,U[2]);}
    return o.m;});c.restore();}},
 /* Feast: a banquet table under a white cloth with a candelabra, a roast, a cake and goblets; a plate is laid for every meal this jar. When a pet's meal leaves leftovers, the cloche over the roast lifts and a plate of them flies to the fruit that grows */
 ffeast:{x(g){return fxBX('ffeast',.58,40,g);},
  tick(s,g,dt){if(s.lo!=null){s.lo+=dt;if(s.lo>1.4)s.lo=null;}},
  ev(s,n,o,A,g){if((n!=='feast'&&n!=='feastd')||s.p<=0)return;s.lo=0;if(n==='feastd'){const Q=fxBP(g);fxWd(A,FXS.ffeast.x(g),fxRim(g)-26*Q,'SECONDS! +1 DROP','#a14a12',{sz:16,T:1});return;}const Q=fxBP(g),x=FXS.ffeast.x(g)-8*Q,y=fxRim(g)-12*Q;fxWd(A,x,y-12*Q,'LEFTOVERS!','#a14a12',{sz:18,T:1});fxAd(A,{k:'fn',x,y,T:.65,dl:.2,fa:1,ly:1,d:(c,q,g2)=>{const u=Math.min(1,(q.t-.2)/.65),bx=x+(o.x-x)*u,by=y+(o.y-y)*u-Math.sin(u*Math.PI)*70*g2.K,P=fxBP(g2),m=gpN();m.r(-3,0,7,1,'#f4f1ea').s(-2,-1,'#c8643c').s(-1,-1,'#8a5a2e').s(0,-1,'#c8643c').s(1,-1,'g').s(2,-1,'#ffd43b').s(-1,-2,'#d9a066').s(0,-2,'#c8643c');fxBlob(c,fq(bx,P),fq(by,P),P,m.m);},end:()=>A.burst(o.x,o.y,['#ffd43b','#c8643c','g','w'],12,{v:120,g:220,T:.6,ly:1})});},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.ffeast.x(g),y=fq(fxRim(g),Q),ml=Math.min(6,s.l.ml||0),lo=s.lo,lid=lo==null?0:lo<.15?1:lo<1.1?2:1,fl=RMO?0:fst(t,6)%3;c.save();c.globalAlpha=s.p;
   fzC(c,'fs'+ml+'|'+lid+'|'+fl,x,y,Q,()=>{const o=gpN(),Wd=GPR.wood,G=GPR.gold;
    /* the table: a white cloth with a lace hem, carved legs */o.r(-18,-9,37,3,(i,j)=>j===-9?'#ffffff':i%4===0&&j===-7?'#d6d2dc':'#ece8f2');for(let i=-18;i<=18;i++)if(i%2===0)o.s(i,-6,'#ece8f2');for(const i of[-16,-6,6,16])o.r(i,-5,2,5,(a,b)=>a===i?Wd[2]:Wd[1]);
    /* plates laid, one for each meal this jar */for(let k=0;k<6;k++){const i=-17+k*6+(k>2?2:0);if(k<ml){o.r(i,-10,4,1,'#f4f1ea');o.s(i+1,-11,['#c8643c','#7bc950','#ffd43b','#e63946','#8a5a2e','#ff8fab'][k]).s(i+2,-11,'#d9a066');}else o.r(i+1,-10,2,1,'#d6d2dc');}
    /* the roast under its cloche */const rx=-8;o.r(rx-4,-10,9,1,'#f4f1ea');if(lid===2){o.e(rx,-12,3.5,2,(i,j)=>j<-12?'#d9a066':'#a9713a');o.s(rx+3,-14,'#f4f1ea').s(rx+4,-15,'#f4f1ea');for(let i=rx-4;i<=rx+4;i++)o.s(i,-19-(Math.abs(i-rx)<2?1:0),'#d6d2dc');o.s(rx,-21,G[2]);}else{const up=lid;for(let j=-15;j<=-11;j++){const w=j===-15?2:j===-14?3:4;for(let i=-w;i<=w;i++)o.s(rx+i,j-up,i<-1?'#ffffff':i>1?'#8f889b':'#d6d2dc');}o.s(rx,-16-up,G[2]);}
    /* a tiered cake */const kx=5;o.r(kx-3,-12,7,2,(i,j)=>j===-12?'#ff8fab':'#fff2d8');o.r(kx-2,-14,5,2,(i,j)=>j===-14?'#ff8fab':'#fff2d8');o.s(kx,-15,'r');o.s(kx,-16,'G');
    /* the candelabra with flames */const cx=-1;o.r(cx,-17,1,7,G[1]);o.r(cx-3,-14,7,1,G[2]);for(const i of[cx-3,cx,cx+3]){o.r(i,-17+(i===cx?-2:0),1,3,'#fff2d8');o.s(i,-18+(i===cx?-2:0),fl===((i+3)%3)?'y':'o');o.s(i,-19+(i===cx?-2:0),'#fff6b8');}o.r(cx-1,-10,3,1,G[1]);
    /* goblets */for(const i of[13,16]){o.s(i,-11,G[1]).s(i,-12,G[1]).r(i-1,-14,3,2,(a,b)=>b===-14?'#9d0b3a':G[2]);}
    /* bunting overhead */for(let i=-18;i<=18;i++){const j=-24+Math.round(Math.abs(Math.sin((i+18)/36*Math.PI*2))*-2+2);o.s(i,j,'#8f8a99');if(i%4===0){o.s(i,j+1,['#e63946','#ffd43b','#4cc9f0','#7bc950'][((i+20)/4)%4]).s(i,j+2,['#e63946','#ffd43b','#4cc9f0','#7bc950'][((i+20)/4)%4]).s(i+1,j+1,['#e63946','#ffd43b','#4cc9f0','#7bc950'][((i+20)/4)%4]);}}for(const i of[-18,18])o.r(i,-23,1,14,Wd[1]);
    return o.m;});c.restore();}},
 /* Honeycomb: a straw skep on a stand with a slab of honeycomb hanging beside it, a cell filled for every pollinated fruit in the jar; bees loop round it. A pollinated merge that stays pollinated sends a glob of honey onto the new fruit */
 fhcomb:{x(g){return fxBX('fhcomb',.7,30,g);},
  tick(s,g,dt){if(s.hn!=null){s.hn+=dt;if(s.hn>1)s.hn=null;}},
  ev(s,n,o,A,g){if(n!=='honey'||s.p<=0)return;s.hn=0;const Q=fxBP(g),x=FXS.fhcomb.x(g)+8*Q,y=fxRim(g)-10*Q;fxAd(A,{k:'fn',x,y,T:.6,fa:1,ly:1,d:(c,q,g2)=>{const u=Math.min(1,q.t/.6),bx=x+(o.x-x)*u,by=y+(o.y-o.r-y)*u-Math.sin(u*Math.PI)*60*g2.K,P=fxBP(g2),m=gpN();m.e(0,0,2,2.5,(i,j)=>i+j<-1?'h':i+j>1?'Y':'y');fxBlob(c,fq(bx,P),fq(by,P),P,m.m);},end:()=>{A.burst(o.x,o.y-o.r,['y','Y','h'],14,{v:100,g:300,T:.6,ly:1});}});},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.fhcomb.x(g),y=fq(fxRim(g),Q),pn=Math.min(12,s.l.pn||0),dr=RMO?0:fst(t,2)%4;c.save();c.globalAlpha=s.p;
   fzC(c,'hc'+pn+'|'+dr,x,y,Q,()=>{const o=gpN(),Wd=GPR.wood,St=['#7a5214','#b8862a','#e0b24a','#f5d77a'];
    /* the stand */o.r(-12,-4,14,1,Wd[3]);o.r(-11,-3,2,3,Wd[1]);o.r(-1,-3,2,3,Wd[1]);
    /* the skep: coiled straw rings, a dark door */for(let j=-5;j>=-19;j--){const w=Math.round(Math.sqrt(Math.max(0,1-((j+5)/15)**2))*7+(j>-8?.5:0));for(let i=-5-w;i<=-5+w;i++)o.s(i,j,(j%2===0)?((i+j)%3===0?St[1]:St[2]):(i<-5-w+2?St[3]:i>-5+w-2?St[0]:St[2]));}o.r(-7,-7,3,2,'#2a1a3a');o.s(-5,-20,St[1]);
    /* the honeycomb slab hanging from a branch, cells filled with honey one per pollinated fruit */o.l(0,-24,14,-24,Wd[1]);o.l(1,-25,13,-25,Wd[2]);o.s(7,-23,Wd[0]);let k=0;for(let r=0;r<4;r++)for(let q=0;q<3;q++){const ci=2+q*4+(r%2?2:0),cj=-21+r*3;const full=k<pn;k++;for(const[a,b]of[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[1,-1],[1,2]])o.s(ci+a,cj+b,a===1&&b===-1||a===1&&b===2?'#7a5214':full?(a+b===0?'#fff6b8':(a+b)>2?'#c98a00':'#ffd43b'):'#5a3a14');}
    /* a honey drip from the slab */const dj=-11+dr;for(let j=-12;j<=dj;j++)o.s(8,j,'#ffd43b');o.s(8,dj+1,'#e09600');
    return o.m;});
   if(!RMO)for(let k=0;k<4;k++){const a=t*(1.3+k*.2)+k*1.6,bx=x+(-5+Math.cos(a)*(8+k*2))*Q,by=y-(13+Math.sin(a*1.7)*5)*Q,m=new Map([['0,0','y'],['1,0','k'],['2,0','y'],['1,-1',fst(t+k,14)%2?'#ffffff':'#d6f3fa']]);fxBlob(c,fq(bx,g.P),fq(by,g.P),g.P,m);}
   c.restore();}},
 /* All In: a green felt card table with a roulette wheel spinning and a tower of chips that grows with every win in a row (each adds ×0.5 to the next); a miss sweeps the tower away */
 fallin:{x(g){return fxBX('fallin',.4,36,g);},
  tick(s,g,dt,A){const st=Math.min(5,s.l.st||0);if(s.st==null)s.st=st;if(st>s.st){s.win=0;const Q=fxBP(g),x=FXS.fallin.x(g)+8*Q,y=fxRim(g)-(8+st*2)*Q;fxWd(A,x,y-6*Q,'×'+(2.5+.5*(st-1)).toFixed(1).replace('.0',''),'#e09600',{sz:20,T:.9});A.burst(x,y,['y','h','r'],10,{v:110,g:200,T:.6,ly:1});}else if(st<s.st&&s.st>0){s.swp=0;const Q=fxBP(g),x=FXS.fallin.x(g)+8*Q,y=fxRim(g)-10*Q;A.burst(x,y,['r','w','b','k'],8+s.st*4,{v:160,g:400,T:.8,ly:1});}s.st=st;if(s.win!=null){s.win+=dt;if(s.win>.6)s.win=null;}if(s.swp!=null){s.swp+=dt;if(s.swp>.6)s.swp=null;}},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.fallin.x(g),y=fq(fxRim(g),Q),st=s.st||0,wh=RMO?0:fst(t,8)%4;c.save();c.globalAlpha=s.p;
   fzC(c,'ai'+st+'|'+wh,x,y,Q,()=>{const o=gpN(),Wd=GPR.wood,G=GPR.gold;
    /* the table: felt with a gold rail, turned legs */o.r(-17,-8,35,3,(i,j)=>j===-8?G[2]:i===-17||i===17?Wd[0]:'#1f6b3a');o.r(-16,-7,33,1,'#2f8a4c');for(const i of[-15,14])o.r(i,-5,2,5,(a,b)=>a===i?Wd[2]:Wd[1]);o.r(-17,-5,35,1,Wd[1]);
    /* the roulette wheel, spinning */const cx=-8;o.e(cx,-12,6,3,(i,j)=>{const an=Math.atan2((j+12)*2,i-cx),seg=Math.floor(((an+Math.PI)/(Math.PI*2))*12+wh)%12,d=Math.hypot((i-cx)/6,(j+12)/3);return d>.85?Wd[1]:d<.3?G[2]:seg%2?'#c0392b':'#2a1a3a';});o.s(cx,-15,G[3]).s(cx,-16,G[2]);o.s(cx+Math.round(Math.cos(wh*1.57)*4),-12+Math.round(Math.sin(wh*1.57)*1.5),'#ffffff');
    /* the chip tower: two chips per win in a row, gold at the top of a long run */const tx=8;for(let k=0;k<2+st*2;k++){const j=-9-k,col=k>=8?['#ffd43b','#e09600']:k%4<2?['#e63946','#ffffff']:['#1f7fb0','#ffffff'];for(let i=-2;i<=2;i++)o.s(tx+i,j,Math.abs(i)===1&&k%2===0?col[1]:i===2?fzSh(col[0],-.3):col[0]);}
    /* cards fanned */for(let q=0;q<3;q++){const i=-1+q*2;o.r(i,-10-q,2,3,(a,b)=>b===-10-q?'#ffffff':(a===i?'#ffffff':'#e8dcc4'));o.s(i,-9-q,q===1?'r':'#2a1a3a');}
    /* a sign over the table */o.r(-6,-22,13,4,(i,j)=>i===-6||i===6||j===-22||j===-19?G[1]:'#2a1a3a');for(let i=-4;i<=4;i++)if(i%2===0)o.s(i,-21,(i+st)%4===0?'y':'#ff4d8d');o.s(-2,-20,'#ff4d8d').s(0,-20,'y').s(2,-20,'#ff4d8d');o.l(-6,-18,-9,-9,'#8f8a99');o.l(6,-18,9,-9,'#8f8a99');
    return o.m;});c.restore();}},
 /* Cyclone: a weather mast with a spinning anemometer and a storm cloud; while its ×2 lasts, a towering twister drops out of the cloud behind the jar, whirling leaves and fruit bits, and every merge keeps the combo going */
 fcyc:{x(g){return fxBX('fcyc',.5,30,g);},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.fcyc.x(g),y=fq(fxRim(g),Q),on=s.o,wh=RMO?0:fst(t,on>.5?16:4)%4;c.save();c.globalAlpha=s.p;
   fzC(c,'cy'+wh,x,y,Q,()=>{const o=gpN(),I=GPR.iron;o.r(12,-20,1,20,I[2]);o.r(11,-1,3,1,I[1]);const ar=[[1,0],[1,1],[0,1],[-1,1]][wh];for(const sd of[-1,1]){const i=12+ar[0]*3*sd,j=-21+ar[1]*1*sd;o.l(12,-21,i,j,I[3]);o.s(i,j,'#e63946').s(i,j-1,'#ff8a70');}o.s(12,-21,I[3]);o.r(9,-15,6,1,I[2]);o.s(9,-16,'#ffd43b').s(14,-16,'#ffd43b');return o.m;});
   /* the cloud and the twister, drawn live */const k=on,df=RMO?0:fst(t,2)%3;fzC(c,'cyc'+df+(k>.5?1:0),x,y-30*Q,Q,()=>{const o=gpN(),dk=k>.5,cl=dk?['#241c2e','#3b3542','#5c5468','#8f889b']:['#5c5468','#8f889b','#b4afbb','#d6d2dc'];for(const[cx,cy,rx,ry]of[[-11+df,1,5,3],[-4,-1,6,4.5],[4-df,-2,6.5,4.5],[11,0,5,3.5],[0,2,13,2.5]])o.e(cx,cy,rx,ry,(i,j)=>{const u=(j-cy)/ry-(i-cx)/rx*.3;return u<-.55?cl[3]:u<0?cl[2]:u<.5?cl[1]:cl[0];});return o.m;});
   if(k>0){c.globalAlpha=s.p*k;const H=26,top=y-27*Q;for(let j=0;j<H;j++){const u=j/H,w=Math.round(9*(1-u)+1.5),sw=Math.sin(t*3+u*5)*(3+u*3),cx=x+sw*Q;for(let i=-w;i<=w;i++){const ph=((i+fst(t,14)+j*2)%5+5)%5;fxR(c,cx+i*Q,top+j*Q,Q,ph===0?'#ece8f2':ph<3?'#8f889b':'#b4afbb');}}
    for(let q=0;q<10;q++){const a=t*(5+q*.3)+q,u=(q/10),r=(9*(1-u)+3)*Q,bx=x+Math.cos(a)*r,by=top+u*H*Q+Math.sin(a)*Q;if(Math.sin(a)>-.3)fxR(c,bx,by,Q,['g','o','r','y','G'][q%5]);}}
   c.restore();}},
 /* Philosopher's Stone: an alchemist's bench: a brick athanor furnace glowing, an alembic bubbling, and the red stone on a gold stand inside a transmutation circle. A gold merge touching rocks makes the stone blaze and a golden bolt leaps to each rock */
 fphil:{x(g){return fxBX('fphil',.86,32,g);},
  tick(s,g,dt){if(s.bz!=null){s.bz+=dt;if(s.bz>1.2)s.bz=null;}},
  ev(s,n,o,A,g){if(n!=='trans'||s.p<=0)return;s.bz=0;const Q=fxBP(g),x=FXS.fphil.x(g)+7*Q,y=fxRim(g)-16*Q;fxWd(A,x,y-10*Q,'TRANSMUTE!','#e09600',{sz:18,T:1.1});fxAd(A,{k:'fn',x,y,T:.7,fa:.6,ly:1,d:(c,q,g2)=>{const u=Math.min(1,q.t/.3),P=g2.P;for(let k=0;k<=24;k++){const f=k/24;if(f>u)break;const bx=x+(o.x-x)*f+Math.sin(f*17+q.t*40)*7*g2.K,by=y+(o.y-y)*f;fxR(c,bx,by,P,k%3?'y':'h');}if(u>=1)fxStar(c,o.x,o.y,P,2+fst(q.t,12)%2,'y');}});},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.fphil.x(g),y=fq(fxRim(g),Q),fl=RMO?0:fst(t,6)%3,bz=s.bz!=null?(fst(s.bz,12)%2?2:1):0,cr=RMO?0:fst(t,3)%2;c.save();c.globalAlpha=s.p;
   fzC(c,'ph'+fl+'|'+bz+'|'+cr,x,y,Q,()=>{const o=gpN(),Wd=GPR.wood,G=GPR.gold,C=GPR.cop;
    /* the bench */o.r(-15,-6,31,2,(i,j)=>j===-6?Wd[3]:Wd[2]);for(const i of[-14,14])o.r(i,-4,2,4,Wd[1]);
    /* the athanor: a brick tower with a glowing mouth */o.r(-14,-19,9,13,(i,j)=>((i+(Math.floor(-j/2)%2?1:0))%3===0||j%2===0)?'#7a2a1a':'#b8482a');o.r(-12,-11,5,4,(i,j)=>j===-11?'#ffd43b':fl===(i+12)%3?'y':'o');o.r(-15,-20,11,1,'#5a1a10');o.r(-11,-23,3,3,'#5a1a10');
    /* the alembic: a copper pot with a long beak dripping into a flask */o.e(-2,-10,3.5,3,(i,j)=>(i+2+j+10)<-2?C[3]:(i+2+j+10)>2?C[0]:C[2]);o.r(-3,-15,3,2,C[1]);o.l(-1,-16,5,-12,C[2]);o.e(6,-8,2,2,(i,j)=>i+j<-8?'#ffffff':'#a9e4ff');o.s(6,-11,'#a9e4ff');o.s(5,-12-(cr),'#43a9e0');
    /* the stone on its stand inside the circle */const sx=8;o.e(sx,-7,7,1.4,(i,j)=>Math.hypot((i-sx)/7,(j+7)/1.4)>.7?(bz?'h':G[1]):null);for(let i=sx-6;i<=sx+6;i++)if(!o.g(i,-7))o.d(i,-7);o.r(sx-1,-11,3,4,(i,j)=>i===sx-1?G[3]:G[1]);o.r(sx-2,-12,5,1,G[2]);
    const sc=bz===2?['#ffffff','#ffb3a7','#ff6b6b']:['#ff8a70','#e63946','#7a0f1a'];o.e(sx,-15,2.5,2.5,(i,j)=>(i-sx+j+15)<-1?sc[0]:(i-sx+j+15)>1?sc[2]:sc[1]);
    if(bz)for(const[a,b]of[[-4,-15],[4,-15],[0,-19],[-3,-18],[3,-18]])o.s(sx+a,b,'h');
    /* books and a scroll */o.r(11,-9,2,3,'#6b3fb0').r(13,-10,2,4,'#1f7fb0').r(15,-8,1,2,'#c0392b');
    return o.m;});c.restore();}}
});
Object.assign(FXH,{svault:['fsvault'],keep:['fkeep'],alpha:['falpha'],feast:['ffeast'],hcomb:['fhcomb'],allin:['fallin'],cyclone:['fcyc'],phil:['fphil']});
Object.assign(FXS,{
 /* Harvest Festival: a hay cart heaped with pumpkins and corn under a string of paper lanterns; a lantern lights for each size whose first merge this jar got the ×3 (and paid its coin), with a firework */
 fhfest:{x(g){return fxBX('fhfest',.35,38,g);},
  ev(s,n,o,A,g){if(n!=='hfest'||s.p<=0)return;const Q=fxBP(g),x=FXS.fhfest.x(g)+(-15+((o.n-1)%8)*4.3)*Q,y=fxRim(g)-21*Q;fxWd(A,FXS.fhfest.x(g),y-8*Q,'FESTIVAL!','#e8590c',{sz:18,T:1});for(let k=0;k<16;k++){const a=k/16*Math.PI*2;fxAd(A,{k:'sq',x,y:y-10*Q,vx:Math.cos(a)*120,vy:Math.sin(a)*120,g:120,T:.8,dl:.25,col:['y','r','o','p'][k%4],ly:1});}fxAd(A,{k:'fn',x,y,T:.3,fa:1,ly:1,d:(c,q,g2)=>{fxR(c,x,y-q.t/.3*10*fxBP(g2),fxBP(g2),'y');}});},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.fhfest.x(g),y=fq(fxRim(g),Q),n=Math.min(8,s.l.n||0),fl=RMO?0:fst(t,4)%2;c.save();c.globalAlpha=s.p;
   fzC(c,'hf'+n+'|'+fl,x,y,Q,()=>{const o=gpN(),Wd=GPR.wood;
    /* two poles and the lantern string */for(const i of[-18,18])o.r(i,-29,1,29,Wd[1]);for(let i=-18;i<=18;i++)o.s(i,-28+Math.round(Math.sin((i+18)/36*Math.PI)*3),'#5a3220');
    for(let k=0;k<8;k++){const i=-15+Math.round(k*4.3),j=-27+Math.round(Math.sin((i+18)/36*Math.PI)*3),lit=k<n,cl=lit?['#ff6b6b','#ffd43b','#fb8500','#ff8fab'][k%4]:'#e8dcc4';o.s(i,j,'#5a3220');o.r(i-1,j+1,3,1,'#3a2414');o.r(i-1,j+2,3,3,(a,b)=>lit?(a===i-1?'#fff6b8':a===i+1?fzSh(cl,-.25):cl):(a===i+1?'#c9bca0':cl));o.r(i-1,j+5,3,1,'#3a2414');o.s(i,j+6,lit?'#fb8500':'#8f6a4a');if(lit&&fl)o.s(i,j+3,'#ffffff');}
    /* the hay cart: wooden sides, two wheels, a heap of pumpkins, corn and apples */o.r(-14,-9,26,5,(i,j)=>j===-9?Wd[3]:i===-14||i===11?Wd[0]:j%2?Wd[2]:Wd[1]);o.l(12,-6,17,-3,Wd[1]);for(const cx of[-9,6]){o.e(cx,-3,3,3,(i,j)=>Math.hypot(i-cx,j+3)>2.2?Wd[0]:(i===cx||j===-3)?Wd[1]:'#3a2414');o.s(cx,-3,Wd[3]);}
    for(let i=-13;i<=10;i++){const h=2+Math.round(Math.sin(i*.5)*1.5+1.5);for(let j=1;j<=h;j++)o.s(i,-9-j,(i+j)%3===0?'#f5d77a':'#d9a536');}
    for(const[cx,cy,r]of[[-8,-13,2.6],[0,-14,3],[6,-12,2.2]])o.e(cx,cy,r,r*.85,(i,j)=>(i-cx)<-r*.4?'#ffa94d':(i-cx)>r*.4?'#c25a10':Math.abs(i-cx)%2?'#fb8500':'#e8590c');o.s(0,-17,'G').s(-8,-16,'G').s(6,-15,'G');
    for(const[i,j]of[[-4,-12],[3,-11],[-11,-11]])o.s(i,j,'r').s(i+1,j,'R').s(i,j-1,'#ff8a70');o.r(9,-15,2,5,(i,j)=>i===9?'#ffd43b':'#e09600');o.s(10,-16,'G').s(11,-17,'g');
    return o.m;});c.restore();}},
 /* Sleight of Hand: a magician's top hat on the rim with a wand, cards fanning round it; every swap shuffles the cards, and 1 time in 3 a white rabbit pops out of the hat, the cards burst into a fountain and the held fruit becomes a Wildcard */
 fsleight:{x(g){return fxBX('fsleight',.6,24,g);},
  tick(s,g,dt){if(s.td!=null){s.td+=dt;if(s.td>1.6)s.td=null;}if(s.sh!=null){s.sh+=dt;if(s.sh>.5)s.sh=null;}},
  ev(s,n,o,A,g){if(s.p<=0)return;if(n==='shuf'){s.sh=0;return;}if(n!=='tada')return;s.td=0;const Q=fxBP(g),x=FXS.fsleight.x(g),y=fxRim(g)-14*Q;fxWd(A,x,y-14*Q,'TA-DA!','#6b3fb0',{sz:22,T:1.2});for(let k=0;k<12;k++){const a=-Math.PI/2+(k-5.5)*.22,v=220+(k%3)*40;fxAd(A,{k:'fn',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:520,T:1.1,dl:.1,fa:.7,ly:1,d:(c,q,g2)=>{const P=g2.P,m=gpN(),r=fst(q.t,8)%2;m.r(0,0,r?3:2,r?2:3,'#ffffff').s(1,1,k%2?'r':'k');fxBlob(c,fq(q.x,P),fq(q.y,P),P,m.m);}});}fxAd(A,{k:'fn',x:o.x,y:o.y,T:.8,dl:.3,fa:.5,ly:1,d:(c,q,g2)=>{const u=(q.t-.3)/.8,P=g2.P;for(let a=0;a<12;a++){const an=a/12*Math.PI*2+u*3;fxR(c,o.x+Math.cos(an)*(10+u*30)*g2.K,o.y+Math.sin(an)*(10+u*30)*g2.K,P,['r','y','g','b','P','p'][a%6]);}}});},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.fsleight.x(g),y=fq(fxRim(g),Q),td=s.td,rb=td==null?0:td<.15?1:td<1.3?2:1,sh=s.sh!=null?fst(s.sh,12)%3:0,wv=RMO?0:fst(t,2)%2;c.save();c.globalAlpha=s.p;
   fzC(c,'sl'+rb+'|'+sh+'|'+wv,x,y,Q,()=>{const o=gpN();
    /* fanned cards behind the hat */for(let k=0;k<5;k++){const a=-2.6+k*.32+(sh?(k%2?.12:-.12):0),cx=Math.round(Math.cos(a)*9),cy=-6+Math.round(Math.sin(a)*9);o.r(cx-1,cy-2,3,4,(i,j)=>(i===cx-1||j===cy-2)?'#ffffff':'#e8dcc4');o.s(cx,cy-1,k%2?'r':'#2a1a3a').s(cx,cy,k%2?'r':'#2a1a3a');}
    /* the rabbit popping out */if(rb){const up=rb===2?7:3;o.e(0,-10-up,3,2.5,(i,j)=>i<0?'#ffffff':'#ece8f2');for(const sd of[-1,1]){for(let j=0;j<5;j++)o.s(sd*1,-13-up-j,j<4&&j>0?'#ffb3c7':'#ffffff').s(sd*2,-13-up-j,'#ece8f2');}o.s(-1,-10-up,'#2a1a3a').s(1,-10-up,'#2a1a3a').s(0,-9-up,'#ff8fab');}
    /* the top hat: a tall crown with a red band, a wide brim */o.r(-5,-14,11,9,(i,j)=>i===-5?'#4a3a5a':i>=4?'#16101f':j===-8||j===-7?'#c0392b':'#2a1a3a');o.r(-5,-15,11,1,'#4a3a5a');o.r(-8,-5,17,2,(i,j)=>j===-5?'#4a3a5a':'#16101f');if(rb){for(let i=-4;i<=4;i++)o.s(i,-15,'#16101f');}
    /* the wand leaning on the brim */o.l(7,-4,12,-14-wv,'#2a1a3a');o.s(12,-15-wv,'#ffffff').s(12,-14-wv,'#ffffff');if(wv)o.s(13,-16,'y').s(11,-16,'y');
    return o.m;});c.restore();}}
});
Object.assign(FXH,{hfest:['fhfest'],sleight:['fsleight']});
/* v1.131 step 4 charm scenes: rim objects on the boss grid that keep the charm's state, and in-jar moments */
Object.assign(FXS,{
 /* Echo: a brass bell in a wooden frame with five notches, lit one per merge towards the echo; the 5th merge swings the bell and the score rings out twice from the fruit */
 s4echo:{x(g){return fq(fxRX('s4echo',.12,22,g),fxBP(g));},
  tick(s,g,dt){if(s.sw!=null){s.sw+=dt;if(s.sw>1.2)s.sw=null;}},
  ev(s,n,o,A,g){if(n!=='echo'||s.p<=0)return;s.sw=0;for(let k=0;k<2;k++)fxAd(A,{k:'fn',x:o.x,y:o.y,T:.7,dl:k*.28,fa:.3,ly:1,d:(c,q,g2)=>{const u=(q.t-k*.28)/.7,r=Math.round((o.r+u*50*g2.K)/g2.P),P=g2.P;for(let a=0;a<48;a++){const an=a/48*Math.PI*2;fxR(c,o.x+Math.round(Math.cos(an)*r)*P,o.y+Math.round(Math.sin(an)*r)*P,P,k?'b':'B');}}});const Q=fxBP(g),x=FXS.s4echo.x(g);fxWd(A,x,fxRim(g)-20*Q,'×2','#1f7fb0',{sz:20,T:.8});},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.s4echo.x(g),y=fq(fxRim(g),Q),k=s.l.k||0,sw=s.sw!=null&&!RMO?[0,1,0,-1][fst(s.sw,10)%4]:0;c.save();c.globalAlpha=s.p;
   fzC(c,'ec'+k+'|'+sw,x,y,Q,()=>{const o=gpN(),Wd=GPR.wood,G=GPR.gold;o.r(-7,-15,1,15,Wd[2]).r(7,-15,1,15,Wd[1]).r(-8,-16,17,2,(i,j)=>j===-16?Wd[3]:Wd[1]);o.r(-9,-1,4,1,Wd[0]).r(6,-1,4,1,Wd[0]);
    o.s(sw,-14,'D');for(let j=-13;j<=-6;j++){const w=j<-11?2:j<-8?3:4;for(let i=-w;i<=w;i++)o.s(i+sw,j,i<-w+2?G[3]:i>w-2?G[0]:G[2]);}o.r(-5+sw,-5,11,1,G[1]);o.s(sw,-4,'D').s(sw,-3,G[0]);
    for(let q=0;q<5;q++)o.s(-4+q*2,-17,q<k?'b':'#8f8a99');return o.m;});c.restore();}},
 /* Double Take: a camera on a tripod with the last fruit made in its viewfinder; making the same size again flashes it and a photo of the fruit shoots out onto it */
 s4dt:{x(g){return fq(fxRX('s4dt',.9,20,g),fxBP(g));},
  tick(s,g,dt){if(s.fl!=null){s.fl+=dt;if(s.fl>.6)s.fl=null;}},
  ev(s,n,o,A,g){if(n!=='dtake'||s.p<=0)return;s.fl=0;const Q=fxBP(g),x=FXS.s4dt.x(g),y=fxRim(g)-14*Q,cl=fxFC(o.l);fxAd(A,{k:'fn',x,y,T:.6,fa:.8,ly:1,d:(c,q,g2)=>{const u=Math.min(1,q.t/.6),bx=x+(o.x-x)*u,by=y+(o.y-o.r-y)*u-Math.sin(u*Math.PI)*50*g2.K,P=fxBP(g2),m=gpN();m.r(-3,-3,7,8,(i,j)=>j>2?'#ffffff':(i===-3||i===3||j===-3)?'#ffffff':'#6bb8d6').e(0,0,1.5,1.5,cl);fxBlob(c,fq(bx,P),fq(by,P),P,m.m);}});fxWd(A,o.x,o.y-o.r-24*g.K,'×2','#6b3fb0',{sz:20,T:.8});},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.s4dt.x(g),y=fq(fxRim(g),Q),l=s.l.l,fl=s.fl!=null&&s.fl<.25;c.save();c.globalAlpha=s.p;
   fzC(c,'dt'+l+'|'+(fl?1:0),x,y,Q,()=>{const o=gpN(),I=GPR.iron;o.l(0,-8,-4,-1,'#5c5468');o.l(0,-8,4,-1,'#3b3542');o.l(0,-8,0,-1,'#5c5468');o.r(-5,-14,11,6,(i,j)=>j===-14?I[3]:i===5?I[0]:I[1]);o.r(-3,-16,3,2,I[2]);o.e(1,-11,2.5,2.5,(i,j)=>Math.hypot(i-1,j+11)>1.8?I[3]:'#2a1a3a');o.s(0,-12,'#ffffff');if(l>=0){o.r(-4,-13,2,2,fxFC(l));}o.s(4,-16,fl?'#ffffff':'#ffd43b');if(fl)o.s(3,-17,'#fff6b8').s(5,-17,'#fff6b8').s(4,-18,'#fff6b8');return o.m;});
   if(fl){c.globalAlpha=s.p*.5;for(let a=0;a<12;a++){const an=a/12*Math.PI*2;for(let r=3;r<8;r++)fxR(c,x+4*Q+Math.cos(an)*r*Q,y-16*Q+Math.sin(an)*r*Q,Q,'#ffffff');}}c.restore();}},
 /* Close Enough: a tape measure on the rim; when a fruit merges with one a size apart, the tape shoots out to the pair, a "close enough" shrug floats up and the tape snaps back */
 s4close:{x(g){return fq(fxRX('s4close',.65,14,g),fxBP(g));},
  ev(s,n,o,A,g){if(n!=='close'||s.p<=0)return;const Q=fxBP(g),x=FXS.s4close.x(g)+5*Q,y=fxRim(g)-5*Q;fxAd(A,{k:'fn',x,y,T:.8,fa:.7,ly:1,d:(c,q,g2)=>{const u=q.t<.25?q.t/.25:q.t<.55?1:1-(q.t-.55)/.25,P=g2.P,n=Math.round(Math.hypot(o.x-x,o.y-y)/P*u);for(let k=0;k<=n;k++){const f=k/Math.max(1,Math.round(Math.hypot(o.x-x,o.y-y)/P));const bx=x+(o.x-x)*f,by=y+(o.y-y)*f;fxR(c,bx,by,P,k%4===0?'k':'y');}}});},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.s4close.x(g),y=fq(fxRim(g),Q);c.save();c.globalAlpha=s.p;
   fzC(c,'cl',x,y,Q,()=>{const o=gpN(),G=GPR.gold;o.e(0,-5,4.5,4.5,(i,j)=>(i+j+5)<-3?G[3]:(i+j+5)>3?G[0]:G[2]);o.e(0,-5,2,2,(i,j)=>'#3b3542');o.s(0,-5,'#d6d2dc');o.r(4,-2,3,2,G[1]);o.s(6,-2,'#2a1a3a');for(let i=-3;i<=3;i+=2)o.s(i,-10,'#2a1a3a');return o.m;});c.restore();}},
 /* Hat Trick: a little goal on the rim; when three fruit of a size merge as one, three balls fly into the net, it bulges and three stars light over the crossbar */
 s4hat:{x(g){return fq(fxRX('s4hat',.4,22,g),fxBP(g));},
  tick(s,g,dt){if(s.gl!=null){s.gl+=dt;if(s.gl>1.4)s.gl=null;}},
  ev(s,n,o,A,g){if(n!=='htrick'||s.p<=0)return;s.gl=0;const Q=fxBP(g),x=FXS.s4hat.x(g),y=fxRim(g)-6*Q;fxWd(A,x,y-14*Q,'HAT TRICK!','#e63946',{sz:20,T:1.1});const ps=[{x:o.x,y:o.y},o.o||{x:o.x-20,y:o.y},{x:o.x+20*g.K,y:o.y-10*g.K}];ps.forEach((p0,k)=>fxAd(A,{k:'fn',x:p0.x,y:p0.y,T:.55,dl:k*.12,fa:1,ly:1,d:(c,q,g2)=>{const u=Math.min(1,(q.t-k*.12)/.55),bx=p0.x+(x-p0.x)*u,by=p0.y+(y-p0.y)*u-Math.sin(u*Math.PI)*70*g2.K,P=fxBP(g2);fxBlob(c,fq(bx,P),fq(by,P),P,new Map([['0,0','w'],['1,0','k'],['0,1','k'],['1,1','w'],['-1,0','w'],['0,-1','w']]));}}));},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.s4hat.x(g),y=fq(fxRim(g),Q),gl=s.gl,bg=gl!=null&&gl>.6&&gl<1?1:0,st=gl==null?0:Math.min(3,Math.floor(gl/.25));c.save();c.globalAlpha=s.p;
   fzC(c,'ht'+bg+'|'+st,x,y,Q,()=>{const o=gpN(),W=GPR.white;o.r(-9,-10,1,10,W[3]).r(9,-10,1,10,W[1]).r(-9,-11,19,1,W[2]);for(let j=-10;j<=-1;j++)for(let i=-8;i<=8;i++)if((i+j)%2===0)o.s(i-(bg&&j>-6?1:0),j+(bg?1:0)*0,'#d6d2dc88');for(let q=0;q<3;q++)o.s(-4+q*4,-13,q<st?'y':'#8f8a99').s(-4+q*4,-14,q<st?'#fff6b8':'#b4afbb');return o.m;});c.restore();}},
 /* Ripening: a sun dial on the rim; every fruit that has ripened shows gold pips round its top, one for every 6 points it will add to its merge */
 s4ripe:{x(g){return fq(fxRX('s4ripe',.5,14,g),fxBP(g));},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),P=g.P,x=FXS.s4ripe.x(g),y=fq(fxRim(g),Q),ra=RMO?0:fst(t,3)%2;c.save();c.globalAlpha=s.p;
   fzC(c,'rp'+ra,x,y,Q,()=>{const o=gpN(),G=GPR.gold,S=['#5c5468','#8f889b','#b4afbb'];o.r(-2,-5,5,5,(i,j)=>i===-2?S[2]:i===2?S[0]:S[1]);o.r(-4,-6,9,1,S[2]);o.e(0,-11,3,3,(i,j)=>(i+j+11)<-1?'#fff6b8':(i+j+11)>1?'#e09600':'#ffd43b');for(let a=0;a<8;a++){const an=a/8*Math.PI*2+(ra?Math.PI/8:0);o.s(Math.round(Math.cos(an)*5),-11+Math.round(Math.sin(an)*5),'o');}return o.m;});
   for(const f of(s.l.f||[])){const n=Math.min(5,Math.ceil(f.v/6));for(let k=0;k<n;k++){const an=-Math.PI/2+(k-(n-1)/2)*.42;fxR(c,f.x+Math.cos(an)*(f.r+2*P),f.y+Math.sin(an)*(f.r+2*P),P,k===n-1&&f.v>=30?'w':'y');}}c.restore();}},
 /* Fertile Ground: shoots grow out of the floor under every fruit resting there, taller each drop; at 5 drops the fruit grows a size in a burst of leaves. A seed tray sits on the rim */
 s4fert:{x(g){return fq(fxRX('s4fert',.3,16,g),fxBP(g));},
  ev(s,n,o,A,g){if(n!=='fgrow'||s.p<=0)return;A.burst(o.x,o.y+o.r*.6,['g','l','G','y'],18,{v:140,g:220,T:.8,ly:1});fxAd(A,{k:'fn',x:o.x,y:o.y,T:.6,fa:.3,ly:1,d:(c,q,g2)=>{const u=q.t/.6,r=Math.round((o.r+u*24*g2.K)/g2.P),P=g2.P;for(let a=0;a<40;a++){const an=a/40*Math.PI*2;fxR(c,o.x+Math.round(Math.cos(an)*r)*P,o.y+Math.round(Math.sin(an)*r)*P,P,a%2?'g':'l');}}});},
  back(c,g,s,t){if(s.p<=0)return;const P=g.P;c.save();c.globalAlpha=s.p;for(const f of(s.l.f||[])){const h=f.v,by=fq(f.y+f.r,P);for(let k=-1;k<=1;k++){const bx=fq(f.x+k*f.r*.45,P);for(let j=1;j<=h+(k===0?1:0);j++)fxR(c,bx,by-j*P,P,j===h?'l':'G');fxR(c,bx-P,by-h*P,P,'g');fxR(c,bx+P,by-(h-1)*P,P,'g');}}c.restore();},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.s4fert.x(g),y=fq(fxRim(g),Q),sw=RMO?0:fst(t,2)%2;c.save();c.globalAlpha=s.p;
   fzC(c,'fg'+sw,x,y,Q,()=>{const o=gpN(),Wd=GPR.wood;o.r(-7,-3,15,3,(i,j)=>j===-3?Wd[3]:i===-7||i===7?Wd[0]:Wd[2]);o.r(-6,-4,13,1,'#5a3a20');for(let q=0;q<4;q++){const i=-5+q*3+(q%2?sw:0),h=2+q%2;for(let j=0;j<h;j++)o.s(i,-5-j,'G');o.s(i-1,-5-h,'g').s(i+1,-4-h,'l');}return o.m;});c.restore();}},
 /* Gobbler: a purple critter on the rim whose belly grows with everything it has eaten (its Mult); it chomps idly, watches your fruit and licks its lips when it scores */
 s4gob:{x(g){return fq(fxRX('s4gob',.75,20,g),fxBP(g));},
  tick(s,g,dt){if(s.lk!=null){s.lk+=dt;if(s.lk>.5)s.lk=null;}},
  hit(s){s.lk=0;},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.s4gob.x(g),y=fq(fxRim(g),Q),b=Math.min(4,Math.floor((s.l.v||0)/1)),ch=RMO?0:fst(t,3)%2,lk=s.lk!=null?1:0;c.save();c.globalAlpha=s.p;
   fzC(c,'gb'+b+'|'+ch+'|'+lk,x,y,Q,()=>{const o=gpN(),V=['#3a1f66','#6b3fb0','#9b6be0','#c9a8f5'],rw=5+b,rh=5+Math.ceil(b/2);o.e(0,-rh,rw,rh,(i,j)=>{const u=(i/rw+(j+rh)/rh);return u<-.6?V[3]:u<.1?V[2]:u<.7?V[1]:V[0];});o.e(0,-rh+1,rw-2,rh-2,(i,j)=>(Math.abs(i)+Math.abs(j+rh-1))%3===0?V[2]:null);
    const hy=-2*rh-1;o.e(0,hy,4,3,(i,j)=>(i+j-hy)<-2?V[3]:V[2]);o.s(-2,hy-1,'#ffffff').s(-1,hy-1,'#2a1a3a').s(2,hy-1,'#ffffff').s(1,hy-1,'#2a1a3a');for(let i=-2;i<=2;i++)o.s(i,hy+1,ch?'#2a1a3a':(i%2?'#ffffff':'#2a1a3a'));if(lk)o.s(1,hy+2,'#ff8fab').s(2,hy+2,'#ff8fab');o.s(-3,hy-3,V[1]).s(3,hy-3,V[1]).s(-4,hy-4,V[2]).s(4,hy-4,V[2]);o.r(-3,-1,2,1,V[0]).r(2,-1,2,1,V[0]);return o.m;});c.restore();}},
 /* Momentum: a flywheel on the rim that spins faster as the jar score climbs towards the target; every merge it adds to throws a spark to the fruit */
 s4mom:{x(g){return fq(fxRX('s4mom',.85,16,g),fxBP(g));},
  ev(s,n,o,A,g){if(n!=='moment'||s.p<=0)return;const Q=fxBP(g),x=FXS.s4mom.x(g),y=fxRim(g)-8*Q;fxAd(A,{k:'fn',x,y,T:.45,fa:.8,ly:1,d:(c,q,g2)=>{const u=q.t/.45;fxStar(c,x+(o.x-x)*u,y+(o.y-y)*u-Math.sin(u*Math.PI)*30*g2.K,g2.P,1,'y');}});},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.s4mom.x(g),y=fq(fxRim(g),Q),sp=Math.min(1.5,(s.l.s||0)/Math.max(1,s.l.q||1)),f=RMO?0:Math.floor(t*(2+sp*16))%4;c.save();c.globalAlpha=s.p;
   fzC(c,'mo'+f,x,y,Q,()=>{const o=gpN(),I=GPR.iron;o.r(-1,-4,3,4,I[1]);o.r(-4,-1,9,1,I[0]);o.e(0,-8,5.5,5.5,(i,j)=>{const d=Math.hypot(i,j+8);if(d>4.7)return I[3];if(d<1.5)return '#e09600';const an=Math.atan2(j+8,i)+f*Math.PI/8;return (Math.floor((an+Math.PI)/(Math.PI/2))%2)?I[2]:null;});return o.m;});
   if(sp>.4&&!RMO){c.globalAlpha=s.p*.7;for(let k=0;k<3;k++)fxR(c,x+(7+k*2)*Q,y-(5+((fst(t,12)+k)%5))*Q,Q,'#ffffff');}c.restore();}},
 /* Glass Blade: a crystal sword in a stone on the rim, glinting. While the pile is over the line it trembles and cracks; then it bursts into shards and only the hilt is left */
 s4glass:{x(g){return fq(fxRX('s4glass',.22,10,g),fxBP(g));},
  ev(s,n,o,A,g){if(n!=='shatter'||s.p<=0)return;const Q=fxBP(g),x=FXS.s4glass.x(g),y=fxRim(g)-12*Q;A.burst(x,y,['b','#a9e4ff','w','B'],30,{v:220,g:500,T:1,ly:1,w:6*Q});fxWd(A,x,y-10*Q,'SHATTER!','#1f7fb0',{sz:18,T:1});},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),L=s.l,x=FXS.s4glass.x(g)+(L.ov&&!L.brk&&!RMO?(fst(t,20)%2?Q:0):0),y=fq(fxRim(g),Q),gl=RMO?0:fst(t,1.5)%4;c.save();c.globalAlpha=s.p;
   fzC(c,'gs'+(L.brk?1:0)+'|'+(L.ov?1:0)+'|'+gl,x,y,Q,()=>{const o=gpN(),S=['#5c5468','#8f889b','#b4afbb'];o.e(0,-2,5,2.5,(i,j)=>(i+j+2)<-2?S[2]:(i+j+2)>2?S[0]:S[1]);o.r(-3,-6,7,1,'#7a4a24').r(-1,-5,3,1,'#7a4a24').r(-1,-8,3,2,'#c98a00');o.s(0,-9,'#e63946');
    if(!L.brk){for(let j=-20;j<=-10;j++){o.s(-1,j,'#a9e4ff').s(0,j,j<-18?'#ffffff':'#4cc9f0').s(1,j,'#1f7fb0');}o.s(0,-21,'#ffffff');if(L.ov){o.s(0,-14,'#2a1a3a').s(-1,-15,'#2a1a3a').s(1,-17,'#2a1a3a');}if(gl===0)o.s(-1,-19,'#ffffff').s(-2,-19,'#ffffff');}else{o.s(-1,-10,'#a9e4ff').s(0,-10,'#4cc9f0').s(0,-11,'#1f7fb0');}
    o.r(-3,-7,7,1,'#e09600');return o.m;});c.restore();}}
});
Object.assign(FXH,{echo:'s4echo',dtake:'s4dt',close:'s4close',htrick:'s4hat',ripe:'s4ripe',fertile:'s4fert',gobble:'s4gob',moment:'s4mom',glass:'s4glass'});
/* v1.131 the batch 1 and 2 fused scenes rebuilt as set pieces (the user: their rim props were pathetic). Each keeps its old tick, ev and in-jar drawing; the old rim prop is drawn off screen (x() returns far away while the old front runs), x() is the new piece's anchor everywhere else, and the piece itself draws in back */
function fxSet(id,gx,back){const S=FXS[id],f0=S.front;S.gx=gx;S.x=g=>S._off?-1e5:S.gx(g);if(f0)S.front=function(c,g,s,t){S._off=1;try{f0.call(S,c,g,s,t);}finally{S._off=0;}};const b0=S.back;S.back=function(c,g,s,t){if(b0)b0.call(S,c,g,s,t);if(s.p>0)back.call(S,c,g,s,t);};}
fxSet('fclover',g=>fxBX('fclover',.78,34,g)+0,function(c,g,s,t){/* a giant four-leaf clover on a mossy mound under a rainbow ending in a pot of gold; certain chances turn it gold and light the rainbow; a missing leaf shows where a miss fell */const Q=fxBP(g),x=this.gx(g),y=fq(fxRim(g),Q),L=s.l,gd=L.s?1:0,gone=s.gone==null?-1:s.gone,sw=RMO?0:fst(t,1.5)%2;c.save();c.globalAlpha=s.p;
 fzC(c,'GC'+gd+'|'+gone+'|'+sw,x,y,Q,()=>{const o=gpN(),RB=gd?['#ff6b6b','#ffa94d','#ffd43b','#7bc950','#4cc9f0','#b388eb']:['#e85a5a','#f29a4a','#f2cc3a','#6cbf48','#3eb4de','#a07ad8'];
  for(let k=0;k<6;k++){const R=16-k;for(let a=0;a<=60;a++){const an=Math.PI*(a/60),i=Math.round(-Math.cos(an)*R),j=Math.round(-Math.sin(an)*R*.9)-2;if(i<-11)continue;o.s(i,j,RB[k]);}}
  o.e(11,-3,4,3,(i,j)=>j<-4?'#ffd43b':(i+j)%3===0?'#fff6b8':'#e09600');o.r(8,-3,7,3,(i,j)=>j===-3?'#3b3542':'#2a1a3a');for(const[i,j]of[[9,-6],[12,-7],[14,-5]])o.s(i,j,'#fff6b8');
  o.e(-2,-1,13,3,(i,j)=>(i+j)%4===0?'#2f7a2a':j<-2?'#7bc950':'#5fb84a');for(let i=-12;i<=10;i+=3)o.s(i,-4,'#8fdc6a');
  for(let j=-3;j>=-14;j--)o.s(-2+(j<-9?sw:0),j,j%2?'#2f7a2a':'#38862a').s(-1+(j<-9?sw:0),j,'#5fb84a');
  const lc=gd?['#fff6b8','#ffd43b','#e09600','#7a4a00']:['#b6e36a','#7bc950','#38862a','#1d4a24'],cx=-2+sw,cy=-20;for(let q=0;q<4;q++){if(q===gone)continue;const an=q*Math.PI/2-Math.PI/2+Math.PI/4,dx=Math.cos(an),dy=Math.sin(an);for(const sd of[-1,1]){const lx=cx+dx*5+(-dy)*sd*2.3,ly=cy+dy*5+dx*sd*2.3;o.e(lx,ly,2.9,2.9,(i,j)=>{const u=(i-lx)*-.6+(j-ly)*-.8;return u>1.3?lc[0]:u>-.2?lc[1]:u>-1.6?lc[2]:lc[3];});}for(let r=1;r<=7;r++)o.s(Math.round(cx+dx*r),Math.round(cy+dy*r),lc[3]);for(let r=3;r<=6;r++)o.s(Math.round(cx+dx*r-dy*.6),Math.round(cy+dy*r+dx*.6),lc[0]);}for(let q=0;q<4;q++){const an=q*Math.PI/2-Math.PI/2,dx=Math.cos(an),dy=Math.sin(an);for(let r=2;r<=8;r++)o.d(Math.round(cx+dx*r),Math.round(cy+dy*r));}o.e(cx,cy,1.2,1.2,gd?'#fff6b8':'#38862a');
  return o.m;});if(gd&&!RMO){for(let k=0;k<4;k++){const a=fst(t,6)*.9+k*1.57;fxStar(c,x+(-2+Math.cos(a)*11)*Q,y+(-19+Math.sin(a)*9)*Q,g.P,(fst(t,6)+k)%3,'y');}}c.restore();});
fxSet('fgfin',g=>fxBX('fgfin',.2,36,g),function(c,g,s,t){/* a fireworks scaffold for the finale: a rocket loaded on the rack for each merge of the combo it will replay, a FINALE banner, fuses fizzing */const Q=fxBP(g),x=this.gx(g),y=fq(fxRim(g),Q),n=Math.min(8,s.l.n||0),fz=RMO?0:fst(t,10)%2;c.save();c.globalAlpha=s.p;
 fzC(c,'GF'+n+'|'+fz,x,y,Q,()=>{const o=gpN(),Wd=GPR.wood;for(const i of[-16,16])o.r(i,-22,2,22,(a,b)=>a===i?Wd[3]:Wd[1]);for(const j of[-8,-15])o.r(-15,j,31,1,Wd[2]);o.l(-15,-1,-9,-7,Wd[0]);o.l(16,-1,10,-7,Wd[0]);o.r(-15,-1,31,1,Wd[1]);for(let i=-12;i<=12;i+=6){o.r(i-1,-6,3,5,(a,b)=>b===-6?'#5c5468':'#3b3542');o.s(i,-7,'#e63946');}
  o.r(-13,-26,27,5,(i,j)=>j===-26||j===-22?'#a3202c':(i+j)%2?'#e63946':'#ff6b6b');for(let i=-11;i<=11;i+=2)o.s(i,-24,'#ffd43b');o.l(-16,-22,-13,-26,'#8f8a99');o.l(17,-22,14,-26,'#8f8a99');
  const CL=['#e63946','#4cc9f0','#ffd43b','#b388eb','#7bc950','#ff8fab','#fb8500','#ffffff'];for(let k=0;k<8;k++){const i=-12+(k%4)*7,base=k<4?-9:-16;if(k>=n){o.s(i,base,'#5c5468').s(i,base-1,'#5c5468');continue;}const cl=CL[k];for(let j=0;j<6;j++)o.s(i+1,base-j,j===5?'#ffffff':fzSh(cl,-.4));for(let j=0;j<5;j++)o.s(i,base-j,j===4?'#ffffff':j%2?cl:fzSh(cl,-.3));o.s(i,base-5,cl).s(i-1,base,'#8f8a99').s(i+1,base,'#8f8a99');o.s(i,base+1,fz&&k%2?'#ffd43b':'#e09600');}
  return o.m;});c.restore();});
fxSet('fsmoo',g=>fxBX('fsmoo',.64,22,g),function(c,g,s,t){/* a towering blender: a glass jug on a chrome motor base with dials; it fills with the colour of what it last blended and whirls when it blends */const Q=fxBP(g),x=this.gx(g),y=fq(fxRim(g),Q),sp=s.sp>0,col=s.col||'#ff8fab',lv=Math.min(1,s.lv||0),wb=sp&&!RMO?fst(t,20)%4:0;c.save();c.globalAlpha=s.p;
 fzC(c,'GS'+col+'|'+Math.round(lv*8)+'|'+wb+'|'+(sp?1:0),x+(sp&&!RMO&&wb%2?Q:0),y,Q,()=>{const o=gpN(),I=GPR.white;o.r(-8,-7,17,7,(i,j)=>j===-7?I[3]:i<-6?I[2]:i>6?I[0]:I[1]);o.r(-6,-4,4,2,'#2a1a3a');o.s(-5,-4,sp?'#7bc950':'#e63946');for(const i of[2,5])o.e(i,-4,1.2,1.2,(a,b)=>'#3b3542');o.r(-9,-1,19,1,I[0]);
  const top=-28,fill=Math.round(lv*16);for(let j=-8;j>=top;j--){const w=Math.round(5+(j<-12?(-12-j)*.25:0));for(let i=-w;i<=w;i++){const e=i===-w||i===w,lj=-8-j<fill;o.s(i,j,e?'#a9d6e3':lj?((i+j+wb)%5===0?fzSh(col,.35):(i*2+j+wb)%7===0?fzSh(col,-.25):col):((i-j)%6===0?'#ffffffaa':'#d6f3fa55'));}}
  for(let i=-9;i<=9;i++)o.s(i,top-1,'#3b3542');o.r(-3,top-3,7,2,'#3b3542');o.r(8,-22,3,10,(i,j)=>i===10?'#a9d6e3':'#d6f3fa88');
  if(sp){const a=wb;for(let i=-3;i<=3;i++)o.s(i,-9-(Math.abs(i)%2===a%2?1:0),'#d6d2dc');}else o.r(-3,-9,7,1,'#d6d2dc');
  return o.m;});c.restore();});
fxSet('fjam',g=>fxBX('fjam',.36,30,g),function(c,g,s,t){/* a giant jar of jam with a gingham cap and a label, a spoon in it, toast stacked beside; it fills with every Strawberry and Grape that cross-merge and bubbles over when one does */const Q=fxBP(g),x=this.gx(g),y=fq(fxRim(g),Q),lv=Math.min(5,s.sh||0),pl=s.pl>0;c.save();c.globalAlpha=s.p;
 fzC(c,'GJ'+lv+'|'+(pl?1:0),x,y,Q,()=>{const o=gpN(),J1='#9d0b3a',J2='#d6336c',J3='#ff6b9b';const fill=4+lv*3;for(let j=-1;j>=-21;j--){const w=j>-3?6:j>-19?8:6;for(let i=-w;i<=w;i++){const e=Math.abs(i)===w,f2=-j<=fill;o.s(i-4,j,e?'#a9d6e3':f2?((i+j)%4===0?J3:(i*3+j)%5===0?J1:J2):'#e3f6fb66');}}
  o.r(-12,-24,17,3,(i,j)=>((i+j)%2)?'#ffffff':'#e63946');o.r(-11,-21,15,1,'#c0392b');for(let i=-12;i<=4;i+=2)o.s(i,-25,'#e63946');o.r(-9,-14,11,5,(i,j)=>i===-9||i===1||j===-14||j===-10?'#d9a066':'#fff6e0');o.s(-6,-12,'#e63946').s(-5,-12,'#e63946').s(-3,-12,'#6b3fb0').s(-2,-12,'#6b3fb0');
  o.l(-1,-21,4,-30,'#d6d2dc');o.l(0,-21,5,-30,'#b4afbb');o.e(5,-31,1.5,1,'#d6d2dc');if(pl){o.e(-4,-22,5,1.5,J2);o.s(-9,-21,J2).s(-9,-20,J2).s(1,-21,J3).s(1,-20,J2).s(1,-19,J1);}
  for(let k=0;k<3;k++)o.r(7,-2-k*3,8,3,(i,j)=>j===-2-k*3?'#a9713a':i===7||i===14?'#c48a52':'#f0d0a0');o.r(8,-11,6,1,J2);
  return o.m;});c.restore();});
fxSet('fmill',g=>fxBX('fmill',.74,36,g),function(c,g,s,t){/* a wooden cider press: two posts and a beam, a big iron screw with a cross handle, the press plate coming down on a slatted tub of apples, cider running into a barrel; it presses when a fruit is crushed */const Q=fxBP(g),x=this.gx(g),y=fq(fxRim(g),Q),pt=s.pt,pr=pt==null?0:pt<.2?pt/.2:Math.max(0,1-(pt-.4)/.8),py=Math.round(pr*4),fl=pt!=null&&pt<1.4,hr=RMO?0:pt!=null?fst(pt,8)%2:0;c.save();c.globalAlpha=s.p;
 fzC(c,'GM'+py+'|'+(fl?1:0)+'|'+hr,x,y,Q,()=>{const o=gpN(),Wd=GPR.wood,I=GPR.iron;for(const i of[-12,6])o.r(i,-26,3,26,(a,b)=>a===i?Wd[3]:a===i+2?Wd[0]:Wd[1]);o.r(-13,-28,21,3,(i,j)=>j===-28?Wd[3]:Wd[1]);
  for(let j=-25;j<=-15+py;j++)o.s(-3,j,(j%2)?I[3]:I[1]).s(-2,j,(j%2)?I[2]:I[0]);o.r(-9+hr*2,-24,13-hr*4,1,I[2]);o.s(-10+hr*2,-24,I[3]).s(4-hr*2,-24,I[3]);
  o.r(-9,-14+py,13,2,(i,j)=>j===-14+py?Wd[3]:Wd[1]);o.r(-10,-11,15,8,(i,j)=>(i+10)%3===0?Wd[0]:j===-11?Wd[3]:Wd[2]);for(let i=-9;i<=3;i+=2)o.s(i,-12+py>-12?-12:-12,'#e63946');for(const i of[-8,-4,0,3])o.s(i,-12,'#e63946').s(i+1,-12,'#ffb3a7');
  o.r(-10,-3,15,1,I[1]);o.l(5,-4,9,-4,Wd[1]);if(fl)for(let j=-3;j<=-1;j++)o.s(9,j,'#e8a33a');o.e(13,-5,4,5,(i,j)=>(j===-7||j===-3)?I[2]:(i+j)%3===0?Wd[1]:Wd[2]);o.r(12,-1,3,1,'#e8a33a');
  return o.m;});c.restore();});
fxSet('fgoose',g=>fxBX('fgoose',.15,30,g),function(c,g,s,t){/* a big white goose with an orange bill on a golden nest; the golden egg under her grows towards every 10th fruit, and she stands to lay it */const Q=fxBP(g),x=this.gx(g),y=fq(fxRim(g),Q),L=s.l,k=Math.min(9,L.k||0),up=!!L.egg,bl=RMO?0:(fst(t,.6)%6===0?1:0);c.save();c.globalAlpha=s.p;
 fzC(c,'GG'+k+'|'+(up?1:0)+'|'+bl,x,y,Q,()=>{const o=gpN(),G=GPR.gold,W=['#a9a59c','#d6d2dc','#f4f1ea','#ffffff'];o.e(0,-3,13,3.5,(i,j)=>(i+j*2)%5===0?G[0]:(i*3+j)%4===0?G[3]:j<-4?G[2]:G[1]);
  const er=1+k*.35;o.e(0,-5-er*.8,er*.85,er,(i,j)=>(i+j+5)<-1?'#fff6b8':(i+j+5)>1?'#e09600':'#ffd43b');
  const by=up?-12:-8;o.e(-1,by-2,10,6,(i,j)=>{const u=(i+1)/10+(j-by+2)/6;return u<-.7?W[3]:u<.3?W[2]:u<.9?W[1]:W[0];});for(let q=0;q<4;q++)o.l(-8+q*2,by-1,-4+q*2,by-4,W[1]);o.l(-11,by-4,-13,by-7,W[2]);o.l(-12,by-4,-14,by-6,W[1]);
  for(let j=by-6;j>=by-14;j--)o.s(7,j,W[2]).s(8,j,W[1]);o.e(8,by-16,3,2.5,(i,j)=>i<8?W[3]:W[2]);o.r(10,by-16,4,1,'#fb8500').r(10,by-15,3,1,'#e8590c');o.s(9,by-17,bl?W[1]:'#2a1a3a');
  if(up){for(const i of[-3,3]){o.s(i,by+4,'#fb8500').s(i,by+5,'#fb8500').s(i-1,by+6,'#fb8500').s(i+1,by+6,'#fb8500');}}
  return o.m;});c.restore();});
fxSet('fmint',g=>fxBX('fmint',.45,36,g),function(c,g,s,t){/* a screw coin press: a cast iron frame, a heavy bar with ball weights that swings round, the ram stamping onto the die, stacks of minted coins beside it */const Q=fxBP(g),x=this.gx(g),y=fq(fxRim(g),Q),pt=s.pt,dn=pt!=null&&pt<.35,sw=RMO?0:pt!=null&&pt<.8?fst(pt,10)%4:0;c.save();c.globalAlpha=s.p;
 fzC(c,'GN'+(dn?1:0)+'|'+sw,x,y,Q,()=>{const o=gpN(),I=GPR.iron,G=GPR.gold;o.r(-10,-3,21,3,(i,j)=>j===-3?I[3]:I[1]);for(const i of[-9,7])o.r(i,-22,3,19,(a,b)=>a===i?I[3]:a===i+2?I[0]:I[2]);o.r(-9,-24,19,3,(i,j)=>j===-24?I[3]:I[1]);o.e(0,-24,4,2,I[2]);
  const ry=dn?-6:-10;for(let j=-26;j<=ry-2;j++)o.s(0,j,(j%2)?I[3]:I[1]);o.r(-3,ry-1,7,2,(i,j)=>j===ry-1?I[3]:I[1]);o.r(-2,-4,5,1,G[2]);o.s(0,-5,G[3]);
  const bw=[13,9,0,-9][sw];o.l(-bw,-28,bw,-28,I[2]);o.l(0,-27,0,-28,I[3]);for(const sd of[-1,1])o.e(sd*bw,-28,2,2,(i,j)=>(i-sd*bw+j+28)<0?I[3]:I[1]);
  for(const[cx,h]of[[-15,5],[-13,3],[14,6],[16,4]])for(let q=0;q<h;q++)o.r(cx-1,-1-q,3,1,q%2?G[1]:G[2]);
  return o.m;});c.restore();});
fxSet('fhead',g=>fxBX('fhead',.38,36,g),function(c,g,s,t){/* a theatre front: red velvet curtains tied back from a stage, a marquee over it with chasing bulbs and a gold star; ready, the bulbs chase; on the encore the curtains part wide and the star blazes */const Q=fxBP(g),x=this.gx(g),y=fq(fxRim(g),Q),rdy=!!s.l.rdy,en=s.en>0,ch=RMO?0:fst(t,en?16:rdy?8:2)%3;c.save();c.globalAlpha=s.p;
 fzC(c,'GH'+(en?1:0)+'|'+(rdy?1:0)+'|'+ch,x,y,Q,()=>{const o=gpN(),Wd=GPR.wood,G=GPR.gold;o.r(-16,-4,33,4,(i,j)=>j===-4?Wd[3]:(i%4===0?Wd[1]:Wd[2]));o.r(-14,-20,29,16,'#1a0f1f');
  const op=en?7:4;for(const sd of[-1,1])for(let j=-20;j<=-5;j++){const w=Math.round(op*(1-(j+20)/24)+(j>-9?3:1));for(let q=0;q<w;q++){const i=sd<0?-14+q:14-q;o.s(i,j,q%3===0?'#7a0f1a':q%3===1?'#c0392b':'#e63946');}if(j===-10)o.s(sd<0?-14+w:14-w,j,G[2]);}
  o.r(-17,-27,35,6,(i,j)=>i===-17||i===17||j===-27||j===-22?G[1]:'#2a1a3a');for(let i=-16;i<=16;i+=2){const on=(i/2+ch+20)%3===0||en;o.s(i,-27,on?'#fff6b8':G[0]);o.s(i,-22,on?'#fff6b8':G[0]);}
  const sc=en?'#fff6b8':rdy?'#ffd43b':'#c98a00';o.s(0,-26,sc).r(-1,-25,3,1,sc).r(-2,-24,5,1,sc).s(-1,-23,sc).s(1,-23,sc);o.r(-8,-25,5,2,'#ff4d8d');o.r(4,-25,5,2,'#ff4d8d');
  return o.m;});if(en&&!RMO){c.globalAlpha=s.p*.28*(fst(t,6)%2?1:.8);c.fillStyle='#fff6b8';c.beginPath();c.moveTo(x-Q,y-25*Q);c.lineTo(x+Q,y-25*Q);c.lineTo(x+16*Q,y+4*Q);c.lineTo(x-16*Q,y+4*Q);c.closePath();c.fill();}c.restore();});
fxSet('fmar',g=>fxBX('fmar',.6,36,g),function(c,g,s,t){/* a finish line: an inflatable arch with a chequered FINISH banner and a race clock, a drinks table with a paper cup for each drop handed back; it lights up for the last 6 drops */const Q=fxBP(g),x=this.gx(g),y=fq(fxRim(g),Q),on=s.o>.5,n=Math.min(3,s.l.n||0),bl=RMO?0:fst(t,on?6:1)%2;c.save();c.globalAlpha=s.p;
 fzC(c,'GR'+(on?1:0)+'|'+n+'|'+bl,x,y,Q,()=>{const o=gpN(),R=on?['#a3202c','#e63946','#ff6b6b','#ffb3a7']:['#7a2a30','#a8444c','#c86a70','#e0a0a4'];for(const sd of[-1,1])for(let j=-1;j>=-22;j--){const ix=sd*14;o.s(ix-1,j,R[sd<0?3:1]).s(ix,j,R[2]).s(ix+1,j,R[sd<0?1:0]);}
  for(let a=0;a<=40;a++){const an=Math.PI*a/40,i=Math.round(-Math.cos(an)*14),j=-22-Math.round(Math.sin(an)*5);o.s(i,j,R[2]).s(i,j-1,R[3]).s(i,j+1,R[0]);}
  o.r(-11,-20,23,4,(i,j)=>((i+j)%2)?'#ffffff':'#2a1a3a');o.r(-5,-28,11,4,(i,j)=>i===-5||i===5||j===-28||j===-25?'#3b3542':'#16101f');for(let i=-3;i<=3;i+=2)o.s(i,-26,on&&bl?'#ff6b6b':'#e63946');
  o.r(-9,-5,10,1,'#d6d2dc').r(-8,-4,1,4,'#8f889b').r(0,-4,1,4,'#8f889b');for(let q=0;q<3;q++){const i=-7+q*3;if(q<n)o.r(i,-7,2,2,(a,b)=>b===-7?'#4cc9f0':'#ffffff');else o.r(i,-7,2,2,'#e8dcc4');}
  return o.m;});c.restore();});
fxSet('fsky',g=>fxBX('fsky',.88,30,g),function(c,g,s,t){/* a skyscraper going up: a steel frame with glass on the finished floors, a floor more for every size from 6 up; a tower crane over it hoists a beam each time the line rises */const Q=fxBP(g),x=this.gx(g),y=fq(fxRim(g),Q),n=Math.min(4,s.n||0),ht=s.ht>0?1:0,bw=RMO?0:fst(t,1)%2;c.save();c.globalAlpha=s.p;
 fzC(c,'GK'+n+'|'+ht+'|'+bw,x,y,Q,()=>{const o=gpN(),I=GPR.iron,fl=3+n*4;for(let j=-1;j>=-fl-2;j--){for(let i=-6;i<=6;i++){const col=(i===-6||i===6||i===0)?I[2]:(-j)%4===0?I[1]:(-j<=fl-2?((i+j)%5===0?'#ffffffcc':'#6bb8d6'):null);if(col)o.s(i,j,col);}}for(let i=-6;i<=6;i++)o.s(i,-fl-3,'#ffd43b');
  o.r(10,-30,2,30,(i,j)=>(j%3===0)?'#e09600':'#ffd43b');o.r(-10,-31,26,1,'#ffd43b');o.r(-10,-30,26,1,'#e09600');for(let i=-10;i<16;i+=3)o.s(i,-32,'#e09600');o.r(13,-30,3,3,'#3b3542');o.r(9,-34,4,3,'#ffd43b');o.s(10,-33,'#4cc9f0');
  const hx=ht?-2:-6,hy=ht?-fl-8:-22;for(let j=-29;j<hy;j++)o.s(hx,j,'#5c5468');o.s(hx,hy,'#2a1a3a');if(ht)o.r(hx-4,hy+1,9,1,'#e63946');
  return o.m;});c.restore();});
fxSet('fplay',g=>fxBX('fplay',.3,36,g),function(c,g,s,t){/* a playground: a red slide, a swing set with a swing going, a seesaw tipping; while a Cherry or Strawberry bounces in the jar, a ball bounces on the seesaw */const Q=fxBP(g),x=this.gx(g),y=fq(fxRim(g),Q),b=(s.l.b||[]).length,sw=RMO?1:fst(t,3)%4,ss=RMO?0:fst(t,1.5)%2;c.save();c.globalAlpha=s.p;
 fzC(c,'GP'+sw+'|'+ss+'|'+(b?1:0)+(b?fst(t,6)%3:0),x,y,Q,()=>{const o=gpN(),Wd=GPR.wood;
  for(let j=-1;j>=-14;j--)o.s(-15,j,'#8f889b');for(let j=-14;j<=-1;j+=2)o.r(-16,j,3,1,'#b4afbb');o.r(-16,-15,4,1,'#5c5468');for(let k=0;k<12;k++){o.s(-12+k,-14+k,'#e63946').s(-12+k,-13+k,'#a3202c');}
  o.l(-2,-1,1,-16,'#3b8fd0');o.l(9,-1,6,-16,'#3b8fd0');o.r(1,-17,6,1,'#1f6fa8');const so=[-2,0,2,0][sw];o.l(2,-16,2+so,-6,'#8f889b');o.l(5,-16,5+so,-6,'#8f889b');o.r(2+so,-6,4,1,'#a9713a');
  o.r(10,-3,1,3,Wd[0]);const tl=ss?1:-1;for(let i=-6;i<=6;i++)o.s(10+i,-4+Math.round(i*tl*.25),Wd[2]);o.s(4,-4-(tl<0?-1:1)*2,'#ff8fab').s(16,-4+(tl<0?-1:1)*2,'#4cc9f0');
  if(b){const by=[-7,-10,-8][fst(t,6)%3];o.e(10,by,1.5,1.5,(i,j)=>'#ffd43b');}
  return o.m;});c.restore();});
fxSet('faval',g=>fxBX('faval',.58,38,g),function(c,g,s,t){/* a mountain behind the jar whose snowcap builds with the combo; at the 5th merge the snow lets go and slides down in a cloud */const Q=fxBP(g),x=this.gx(g),y=fq(fxRim(g),Q),cb=Math.min(5,s.l.c||0),sl=s.sl>0,tr=!RMO&&cb>=4&&!sl?fst(t,14)%2:0;c.save();c.globalAlpha=s.p;
 fzC(c,'GV'+cb+'|'+(sl?1:0),x+tr*Q,y,Q,()=>{const o=gpN(),S=['#3b3542','#5c5468','#8f889b','#b4afbb'],sn=sl?0:2+cb*2;for(let j=0;j<=26;j++){const w=Math.round(19-j*.72+(j%5===0?1:0));for(let i=-w;i<=w;i++){const fromTop=26-j;const snow=fromTop<sn+((i*7+40)%3===0?1:0);o.s(i,-j,snow?((i+j)%4===0?'#d6f3fa':'#ffffff'):i<-w+3?S[3]:i>w-4?S[0]:((i*3+j*5+80)%11===0?S[0]:(i+j)%7===0?S[3]:S[1]));}}
  for(const[cx,h]of[[-14,6],[-10,8],[13,7],[16,5]]){for(let j=0;j<h;j++){const w=Math.round((h-j)/2.2);for(let i=-w;i<=w;i++)o.s(cx+i,-j,j===h-1?'#ffffff':'#2f7a2a');}o.s(cx,0,'#5a3a20');}
  return o.m;});if(sl&&!RMO){c.globalAlpha=s.p*.75;for(let k=0;k<26;k++){const u=(fst(t,12)+k*3)%20/20,i=Math.round((k%13-6)*1.6+u*8*(k%2?1:-1)),j=-24+Math.round(u*22);for(let q=0;q<2;q++)fxR(c,x+(i+q)*Q,y+j*Q,Q,'#ffffff');}}c.restore();});
fxSet('fmania',g=>fxBX('fmania',.5,34,g),function(c,g,s,t){/* a parade float: a crowned giant watermelon on a decked cart with bunting; while Melon Mania's melon is in the jar three stars over the crown light for its ×2 merges left, and confetti flies */const Q=fxBP(g),x=this.gx(g),y=fq(fxRim(g),Q),m=s.m,lit=m?3-(m.n==null?3:m.n):0,on=!!m,bb=RMO?0:fst(t,on?4:1.5)%2;c.save();c.globalAlpha=s.p;
 fzC(c,'GW'+lit+'|'+(on?1:0)+'|'+bb,x,y-bb*Q,Q,()=>{const o=gpN(),Wd=GPR.wood,G=GPR.gold;o.r(-16,-5,33,4,(i,j)=>j===-5?Wd[3]:(i%3===0?'#e63946':'#ffd43b'));for(const i of[-11,11])o.e(i,-1,2.5,2.5,(a,b)=>Math.hypot(a-i,b+1)>1.6?Wd[0]:Wd[2]);
  o.e(0,-14,12,9,(i,j)=>{const d=Math.hypot(i/12,(j+14)/9);if(d>.88)return '#1d4a24';if(d>.78)return (Math.round(Math.atan2(j+14,i)*6)%2)?'#38862a':'#7bc950';return (i*i+(j+14)*(j+14))%17===0&&j>-20?'#2a1a3a':j<-17?'#ff8a8a':'#e63946';});o.s(-4,-19,'#ffffff').s(-5,-18,'#ffffff');
  o.r(-5,-25,11,2,G[1]);for(const i of[-5,-2,0,2,5])o.s(i,-26,G[2]).s(i,-27,i===0?'#e63946':G[3]);
  for(let q=0;q<3;q++){const i=-8+q*8,j=-30;o.s(i,j,q<lit?'#fff6b8':'#8f889b').r(i-1,j+1,3,1,q<lit?'#ffd43b':'#8f889b').s(i,j+2,q<lit?'#e09600':'#5c5468');}
  for(let i=-16;i<=16;i+=2){const j=-6-Math.round(Math.abs(Math.sin(i/5))*1);o.s(i,j,['#4cc9f0','#ff8fab','#ffd43b','#7bc950'][((i+16)/2)%4]);}
  return o.m;});c.restore();});
fxSet('fwild',g=>fxBX('fwild',.82,30,g),function(c,g,s,t){/* a great iron brazier on a stone plinth, burning; the fire roars higher with every burning fruit in the jar, throwing embers */const Q=fxBP(g),x=this.gx(g),y=fq(fxRim(g),Q),b=Math.min(5,(s.l.b||[]).length),fr=RMO?0:fst(t,10)%3;c.save();c.globalAlpha=s.p;
 fzC(c,'GB'+b+'|'+fr,x,y,Q,()=>{const o=gpN(),I=GPR.iron,S=['#5c5468','#8f889b','#b4afbb'];o.r(-8,-5,17,5,(i,j)=>j===-5?S[2]:(i+j)%4===0?S[0]:S[1]);o.r(-3,-9,7,4,I[2]);o.r(-9,-14,19,5,(i,j)=>j===-14?I[3]:(i%3===0?I[0]:I[1]));
  const H=5+b*3;for(let j=0;j<H;j++){const w=Math.round(8*(1-j/H)+Math.sin(j*1.3+fr*2)*1.2);for(let i=-w;i<=w;i++){const u=j/H,cen=Math.abs(i)<w*.4;o.s(i,-15-j,u>.75?(i%2?'#e63946':null):cen&&u<.5?'#fff6b8':cen?'#ffd43b':u>.5?'#e63946':'#fb8500');}}
  return o.m;});if(!RMO&&Math.random()<.5){}c.restore();});
fxSet('fivy',g=>fxBX('fivy',.1,26,g),function(c,g,s,t){/* a ruined stone tower overgrown with ivy; it flowers while the ivy holds fruit at the walls */const Q=fxBP(g),x=this.gx(g),y=fq(fxRim(g),Q),n=Math.min(4,(s.l.f||[]).length),sw=RMO?0:fst(t,1.5)%2;c.save();c.globalAlpha=s.p;
 fzC(c,'GI'+n+'|'+sw,x,y,Q,()=>{const o=gpN(),S=['#5c5468','#8f889b','#b4afbb','#d6d2dc'];for(let j=-1;j>=-26;j--){for(let i=-6;i<=6;i++){const brk=((-j)%3===0)||((i+((-j)/3|0)%2*2+40)%4===0);o.s(i,j,brk?S[0]:i<-3?S[3]:i>3?S[1]:S[2]);}}for(let i=-7;i<=7;i+=2){o.s(i,-27,S[2]).s(i,-28,S[2]);}o.r(-2,-18,4,5,'#2a1a3a');o.r(-2,-8,4,7,'#2a1a3a');for(const[i,j]of[[6,-27],[7,-26],[5,-28]])o.d(i,j);
  for(let k=0;k<3;k++){let ix=-6+k*5;for(let j=-1;j>=-24+k*3;j--){ix+=Math.round(Math.sin(j*.6+k)*.6);o.s(ix,j,'#2f7a2a');if(j%2===0){o.s(ix-1,j,'#5fb84a').s(ix+1,j-1,(j+sw)%4===0?'#8fdc6a':'#3f9a35');}if(n>k&&j%7===0)o.s(ix+1,j,['#ff8fab','#ffffff','#b388eb'][k]).s(ix+2,j,'#ffd43b');}}
  return o.m;});c.restore();});
fxSet('fstill',g=>fxBX('fstill',.42,36,g),function(c,g,s,t){/* a still koi pond: a red arched bridge over flat water with lily pads and a lotus; koi drift under the surface */const Q=fxBP(g),x=this.gx(g),y=fq(fxRim(g),Q),k1=RMO?0:fst(t,1)%12;c.save();c.globalAlpha=s.p;
 fzC(c,'GQ',x,y,Q,()=>{const o=gpN(),S=['#5c5468','#8f889b','#b4afbb'];o.e(0,-3,17,3.5,(i,j)=>Math.hypot(i/17,(j+3)/3.5)>.85?((i+j)%3?S[1]:S[2]):j<-4?'#6bb8d6':'#3e8fc0');for(const[cx,cy]of[[-9,-3],[6,-2],[11,-4]]){o.e(cx,cy,2,1,'#38862a');o.s(cx+1,cy,'#7bc950');}o.s(6,-4,'#ff8fab').s(5,-4,'#ffffff').s(7,-4,'#ff8fab').s(6,-5,'#ff8fab');
  for(let a=0;a<=30;a++){const an=Math.PI*a/30,i=Math.round(-Math.cos(an)*12),j=-3-Math.round(Math.sin(an)*9);o.s(i,j,'#e63946').s(i,j-1,'#ff6b6b').s(i,j+1,'#a3202c');if(a%5===0)for(let q=2;q<=4;q++)o.s(i,j-q,'#c0392b');}for(let a=0;a<=30;a+=1){const an=Math.PI*a/30,i=Math.round(-Math.cos(an)*12),j=-7-Math.round(Math.sin(an)*9);o.s(i,j,'#a3202c');}
  for(const sd of[-1,1])o.r(sd*13-1,-6,3,4,'#5c5468');
  return o.m;});for(let k=0;k<2;k++){const a=(RMO?k:t*.4)+k*3,kx=x+Math.cos(a)*11*Q,ky=y-3*Q+Math.sin(a)*1.4*Q;const m=new Map([['0,0',k?'#ffffff':'#fb8500'],['1,0','#fb8500'],['-1,0',k?'#fb8500':'#ffffff'],['-2,0','#fb8500']]);c.globalAlpha=s.p*.75;fxBlob(c,fq(kx,Q),fq(ky,Q),Q,m);}c.restore();});
/* v1.131 set pieces for fusions that had none */
Object.assign(FXS.volcano,{x(g){return fxBX('volcano',.56,42,g);},
 ev(s,n,o,A,g){if(n!=='boom'||s.p<=0)return;s.er=1.3;const Q=fxBP(g),x=FXS.volcano.x(g),y=fxRim(g)-27*Q;fxWd(A,x,y-8*Q,'ERUPTION!','#e8590c',{sz:20,T:1});for(let k=0;k<26;k++){const a=-Math.PI/2+(Math.random()-.5)*1.4,v=260+Math.random()*260;A.add({k:'fn',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:640,T:1.4,dl:k*.015,fa:.7,col:k%3?'o':k%2?'r':'y',d:(c,q,g2)=>{const P=fxBP(g2);fxBlob(c,fq(q.x,P),fq(q.y,P),P,new Map([['0,0',q.col],['1,0','r'],['0,1','r'],['1,1',q.col==='y'?'o':'r']]));}});}},
 tick(s,g,dt,A){if(s.er>0)s.er-=dt;if(s.p<=0||RMO)return;const Q=fxBP(g),x=FXS.volcano.x(g),top=fxRim(g)-27*Q;if(Math.random()<dt*(3+Math.min(5,(s.l.v||0)*3)))A.add({k:'fn',ly:0,x:x+(Math.random()-.5)*4*Q,y:top-2*Q,vy:-26,vx:7,T:2.4,fa:.45,ph:Math.random()*6,d:(c,q,g2)=>{const P=fxBP(g2),u=q.t/2.4,r=1+Math.floor(u*4),cx=q.x+Math.sin(q.ph+u*3)*8;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r&&FBY[((i+8)&3)*4+((j+8)&3)]/16<.8-u*.6)fxR(c,cx+i*P,q.y+j*P,P,u<.2?'#3b3542':j<0?'#b4afbb':'#8f889b');}});if(Math.random()<dt*2.5)A.add({k:'sq',ly:0,x:x+(Math.random()-.5)*4*Q,y:top,vx:(Math.random()-.5)*40,vy:-60-Math.random()*50,g:40,T:1.2,col:Math.random()<.5?'o':'y'});},
 back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.volcano.x(g),y=fq(fxRim(g),Q),sq=s.l.sq||0,lv=((sq%5)+5)%5/4,er=s.er>0,gl=RMO?0:fst(t,4)%2;c.save();c.globalAlpha=s.p;
  fzC(c,'VO'+Math.round(lv*4)+'|'+(er?1:0)+'|'+gl,x,y,Q,()=>{const o=gpN(),R=['#2a1f2e','#4a3a44','#6b5560','#8f7a80'],H=26,W0=j=>Math.round(21-j*.72+(j>H-3?1:0));
   for(let j=0;j<=H;j++){const w=W0(j);for(let i=-w;i<=w;i++){const cr=j>=H-1&&Math.abs(i)<=3;if(cr){o.s(i,-j,er||gl?'#ffd43b':'#fb8500');continue;}const u=i/w;o.s(i,-j,u<-.6?R[3]:u>.55?R[0]:((i*7+j*3+80)%9===0?R[0]:(i*3+j*5+40)%13===0?R[3]:u<-.1?R[2]:R[1]));}}
   for(let i=-19;i<=19;i+=3)o.s(i,-1,'#2f7a2a').s(i+1,-2,'#38862a');
   const LN=Math.round(lv*(H-2))+(er?H:0);for(const[i0,sd,sp]of[[-2,-1,.7],[2,1,.6],[0,1,.25],[-1,-1,.35]]){for(let k=0;k<Math.min(H-1,LN);k++){const j=H-1-k,i=i0+sd*Math.round(k*sp)+((k>>1)%2?sd:0);if(Math.abs(i)>W0(j)-1)break;o.s(i,-j,k%5===0?'#fff6b8':k%2?'#fb8500':'#ffd43b');o.s(i+sd,-j,'#e63946');}}
   if(er){for(let j=1;j<=7;j++)for(let i=-2;i<=2;i++)if(Math.abs(i)<=Math.ceil(j/3))o.s(i,-H-j,j<3?'#fff6b8':j<5?'#ffd43b':'#fb8500');}
   return o.m;});c.restore();}});
Object.assign(FXS,{
 /* Sharpshooter: an archery target on a wooden easel, arrows in it, and a horseshoe magnet over it that charges up towards every 4th drop (the Magnet); a dropped fruit that merges before it touches anything thunks a new arrow into the bullseye */
 gsharp:{x(g){return fxBX('gsharp',.86,26,g);},
  tick(s,g,dt){if(s.hh!=null){s.hh+=dt;if(s.hh>.8)s.hh=null;}},
  hit(s,o,A,g){if(s.p<=0)return;s.hh=0;s.na=((s.na||0)+1)%6;const Q=fxBP(g),x=FXS.gsharp.x(g),y=fxRim(g)-13*Q;fxWd(A,x,y-14*Q,'BULLSEYE ×4','#e63946',{sz:18,T:.9});if(o.x!=null)fxAd(A,{k:'fn',x:o.x,y:o.y,T:.3,fa:.8,ly:1,d:(c,q,g2)=>{const u=q.t/.3,P=g2.P;for(let k=0;k<6;k++)fxR(c,o.x+(x-o.x)*(u-k*.04),o.y+(y-o.y)*(u-k*.04),P,k?'#a9713a':'#3b3542');}});},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.gsharp.x(g),y=fq(fxRim(g),Q),k=s.l.k||0,na=s.na||0,hh=s.hh!=null?1:0;c.save();c.globalAlpha=s.p;
   fzC(c,'SH'+k+'|'+na+'|'+hh,x,y,Q,()=>{const o=gpN(),Wd=GPR.wood;o.l(-6,-1,-3,-12,Wd[2]);o.l(6,-1,3,-12,Wd[1]);o.l(0,-2,0,-8,Wd[0]);
    const cy=-13;o.e(0,cy,8,8,(i,j)=>{const d=Math.hypot(i,j-cy);return d>7.3?'#a9713a':d>5.8?'#ffffff':d>4.4?'#e63946':d>3?'#ffffff':d>1.6?'#e63946':(hh?'#fff6b8':'#ffd43b');});for(let q=0;q<na;q++){const an=q*1.3+.4,ax=Math.round(Math.cos(an)*3),ay=cy+Math.round(Math.sin(an)*3);o.s(ax,ay,'#3b3542').s(ax+1,ay-1,'#a9713a').s(ax+2,ay-2,'#a9713a').s(ax+3,ay-3,'#ffffff');}
    const mg=-25,ch=k;for(let a=0;a<=14;a++){const an=Math.PI*(a/14),i=Math.round(-Math.cos(an)*4),j=mg-Math.round(Math.sin(an)*4);o.s(i,j,'#e63946').s(i,j-1,'#ff6b6b');}for(const sd of[-1,1]){o.s(sd*4,mg,'#d6d2dc').s(sd*4,mg+1,'#d6d2dc');}for(let q=0;q<4;q++)o.s(-3+q*2,mg-7,q<=ch?'#4cc9f0':'#5c5468');
    return o.m;});if(k===3&&!RMO){c.globalAlpha=s.p*.6;for(let a=0;a<3;a++){const r=6+((fst(t,8)+a*2)%6);for(let q=-2;q<=2;q++)fxR(c,x+q*Q,y-(21-r*.3)*Q+r*Q*.2,Q,'#4cc9f0');}}c.restore();}},
 /* Gold Digger: a mine in a hillside, timbered entrance, a lantern, rails out of it and a cart heaped with gold that fills with the gold fruit in the jar; every time the Mole eats, a nugget rolls out of the mine */
 ggdig:{x(g){return fxBX('ggdig',.15,34,g);},
  ev(s,n,o,A,g){if(n!=='gdig'||s.p<=0)return;const Q=fxBP(g),x=FXS.ggdig.x(g)-4*Q,y=fxRim(g)-4*Q;A.burst(x,y,['y','Y','#fff6b8'],12,{v:120,g:300,T:.7,ly:1});fxWd(A,x,y-18*Q,'GOLD!','#e09600',{sz:18,T:.8});},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.ggdig.x(g),y=fq(fxRim(g),Q),gn=Math.min(5,s.l.g||0),fl=RMO?0:fst(t,5)%2;c.save();c.globalAlpha=s.p;
   fzC(c,'GD'+gn+'|'+fl,x,y,Q,()=>{const o=gpN(),Wd=GPR.wood,S=['#4a3a2a','#6e5a40','#8f7a5a'];o.e(-3,0,15,14,(i,j)=>j>0?null:(i*3+j*5+60)%11===0?S[0]:(i+j)%7===0?S[2]:S[1]);for(let i=-16;i<=12;i+=3)o.s(i,-Math.round(Math.sqrt(Math.max(0,1-((i+3)/15)**2))*14),'#5fb84a');
    o.r(-9,-9,9,9,'#16101f');o.r(-10,-10,1,10,Wd[2]).r(0,-10,1,10,Wd[1]).r(-11,-11,13,2,(i,j)=>j===-11?Wd[3]:Wd[1]);o.s(-5,-7,fl?'#fff6b8':'#ffd43b').s(-5,-6,'#e09600');
    for(let i=-9;i<=16;i++){o.s(i,-1,'#5c5468');if(i%3===0)o.s(i,0,Wd[1]);}
    o.r(5,-6,9,4,(i,j)=>j===-6?'#8f889b':i===5||i===13?'#3b3542':'#5c5468');for(const i of[6,12])o.e(i,-1,1.2,1.2,'#2a1a3a');for(let i=6;i<=12;i++){const h=Math.round(gn*(1-Math.abs(i-9)/5));for(let j=1;j<=h;j++)o.s(i,-6-j,(i+j)%3===0?'#fff6b8':(i+j)%2?'#ffd43b':'#e09600');}
    o.l(14,-1,18,-12,Wd[2]);o.r(16,-14,5,2,(i,j)=>'#8f889b');
    return o.m;});c.restore();}},
 /* Fondue: a copper fondue pot on a stand over a little flame, cheese bubbling, long forks in it; a mouldy or frozen merge dips a fork and pulls a cheese string */
 gfondue:{x(g){return fxBX('gfondue',.4,24,g);},
  tick(s,g,dt){if(s.dp!=null){s.dp+=dt;if(s.dp>1)s.dp=null;}},
  hit(s){s.dp=0;},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.gfondue.x(g),y=fq(fxRim(g),Q),bb=RMO?0:fst(t,4)%3,dp=s.dp!=null?Math.min(3,Math.floor(s.dp/.25)):0,fl=RMO?0:fst(t,8)%2;c.save();c.globalAlpha=s.p;
   fzC(c,'FD'+bb+'|'+dp+'|'+fl,x,y,Q,()=>{const o=gpN(),C=GPR.cop,I=GPR.iron;o.r(-7,-2,15,2,I[1]);for(const i of[-6,6])o.l(i,-2,i*.7,-7,I[2]);o.s(0,-4,fl?'#ffd43b':'#fb8500').s(0,-5,'#e63946').s(-1,-4,'#fb8500').s(1,-4,'#fb8500');
    o.e(0,-10,8,4,(i,j)=>j<-11?null:(i+j+10)<-3?C[3]:(i+j+10)>3?C[0]:C[2]);for(const sd of[-1,1])o.r(sd>0?8:-10,-11,3,1,'#3b3542');
    for(let i=-7;i<=7;i++)o.s(i,-12,(i+bb)%4===0?'#fff6b8':'#ffd43b');o.s(-3+bb,-13,'#ffd43b');
    for(const[a,b,cl]of[[-4,-1,'#d6d2dc'],[3,1,'#b4afbb']]){const lift=dp&&a<0?dp:0;o.l(a,-12-lift,a+b*6,-24-lift,cl);o.s(a+b*6,-25-lift,'#e63946').s(a+b*6,-26-lift,a<0?'#ff8fab':'#4cc9f0');if(lift)for(let j=-12;j>-12-lift;j--)o.s(a,j,'#ffd43b');}
    return o.m;});c.restore();}},
 /* Big Bang: a swirling nebula hangs in the sky behind the jar, stars wheeling round a bright core; a Boom fruit that grows instead of destroying makes the core flare and throws out a ring of stars */
 gbang:{x(g){return fxBX('gbang',.5,30,g);},
  ev(s,n,o,A,g){if(n!=='boom'||s.p<=0)return;s.fl=.8;const Q=fxBP(g),x=FXS.gbang.x(g),y=fxRim(g)-24*Q;for(let k=0;k<20;k++){const a=k/20*Math.PI*2;fxAd(A,{k:'star',x:x+Math.cos(a)*6*Q,y:y+Math.sin(a)*4*Q,vx:Math.cos(a)*120,vy:Math.sin(a)*90,T:.7,col:k%2?'y':'b'});}},
  tick(s,g,dt){if(s.fl>0)s.fl-=dt;},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.gbang.x(g),y=fq(fxRim(g),Q)-24*Q,a0=RMO?0:t*.6,fl=s.fl>0;c.save();c.globalAlpha=s.p*.9;
   for(let k=0;k<140;k++){const arm=k%2,u=(k/140),r=2+u*15,an=a0+u*7+arm*Math.PI,i=Math.round(Math.cos(an)*r),j=Math.round(Math.sin(an)*r*.5);fxR(c,x+i*Q,y+j*Q,Q,u<.2?'#fff6b8':u<.45?(k%3?'#b388eb':'#ff8fab'):k%4===0?'#ffffff':k%2?'#6b3fb0':'#4cc9f0');}
   const cr=fl?3:2;for(let j=-cr;j<=cr;j++)for(let i=-cr*2;i<=cr*2;i++)if((i/2)*(i/2)+j*j<=cr*cr)fxR(c,x+i*Q,y+j*Q,Q,Math.abs(i)+Math.abs(j)<cr?'#ffffff':'#fff6b8');c.restore();}},
 /* Cluster Bomb: a stack of bombs on a crate and a big black bomb on top with a fizzing fuse; a Boom blast blows smoke rings off the stack */
 gclus:{x(g){return fxBX('gclus',.7,24,g);},
  ev(s,n,o,A,g){if(n!=='boom'||s.p<=0)return;const Q=fxBP(g),x=FXS.gclus.x(g),y=fxRim(g)-18*Q;fxWd(A,x,y-8*Q,'KA-BOOM!','#e63946',{sz:20,T:.9});A.burst(x,y,['#8f889b','#b4afbb','o','y'],20,{v:160,g:-40,T:.9,ly:1});},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.gclus.x(g),y=fq(fxRim(g),Q),fz=RMO?0:fst(t,10)%3;c.save();c.globalAlpha=s.p;
   fzC(c,'CB'+fz,x,y,Q,()=>{const o=gpN(),Wd=GPR.wood,B=['#16101f','#2a1f33','#4a3a56','#7a6a88'];o.r(-10,-6,21,6,(i,j)=>j===-6?Wd[3]:(i+10)%5===0?Wd[0]:Wd[2]);o.l(-10,-1,10,-5,Wd[1]);
    const bomb=(cx,cy,r)=>o.e(cx,cy,r,r,(i,j)=>{const u=(i-cx)/r+(j-cy)/r;return u<-.9?B[3]:u<-.2?B[2]:u<.6?B[1]:B[0];});for(const[cx,cy]of[[-7,-9],[-2,-9],[3,-9],[8,-9],[-5,-13],[0,-13],[5,-13]])bomb(cx,cy,2.4);bomb(0,-19,4.5);o.r(-1,-25,3,2,'#5c5468');
    o.l(1,-26,3,-29,'#d9a066');o.s(4,-30,['#ffd43b','#fb8500','#ffffff'][fz]).s(5,-31,fz===1?'#ffd43b':null).s(3,-31,fz===2?'#e63946':null);o.s(-2,-21,'#ffffff');
    return o.m;});c.restore();}},
 /* Full Deck: a card shoe with the deck fanned in an arc, the Joker standing proud; seven pips count the fruit to the next Wildcard; a Wildcard merge sends cards fountaining */
 gdeck:{x(g){return fxBX('gdeck',.25,30,g);},
  hit(s,o,A,g){if(s.p<=0)return;const Q=fxBP(g),x=FXS.gdeck.x(g),y=fxRim(g)-16*Q;for(let k=0;k<10;k++){const a=-Math.PI/2+(k-4.5)*.25;fxAd(A,{k:'fn',x,y,vx:Math.cos(a)*240,vy:Math.sin(a)*240,g:520,T:1,dl:k*.03,fa:.7,ly:1,d:(c,q,g2)=>{const P=g2.P,m=gpN(),r=fst(q.t,8)%2;m.r(0,0,r?3:2,r?2:3,'#ffffff').s(1,1,k%2?'r':'k');fxBlob(c,fq(q.x,P),fq(q.y,P),P,m.m);}});}},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.gdeck.x(g),y=fq(fxRim(g),Q),k=s.l.k||0;c.save();c.globalAlpha=s.p;
   fzC(c,'DK'+k,x,y,Q,()=>{const o=gpN(),Wd=GPR.wood;o.r(-12,-5,25,5,(i,j)=>j===-5?Wd[3]:Wd[2]);o.r(-11,-4,23,1,'#1f6b3a');
    for(let q=0;q<9;q++){const an=-Math.PI*.85+q*Math.PI*.7/8,cx=Math.round(Math.cos(an)*12),cy=-6+Math.round(Math.sin(an)*10);o.r(cx-2,cy-3,5,6,(i,j)=>(i===cx-2||i===cx+2||j===cy-3||j===cy+2)?'#e8dcc4':'#ffffff');o.s(cx,cy-1,q%2?'#e63946':'#2a1a3a').s(cx,cy,q%2?'#e63946':'#2a1a3a');}
    o.r(-3,-24,7,10,(i,j)=>(i===-3||i===3||j===-24||j===-15)?'#e8dcc4':'#ffffff');o.e(0,-20,2,2,'#b388eb');o.s(-1,-22,'#e63946').s(1,-22,'#ffd43b').s(0,-23,'#4cc9f0');o.s(-2,-17,'#ff8fab').s(2,-17,'#7bc950');
    for(let q=0;q<7;q++)o.s(-6+q*2,-27,q<k?'#ffd43b':'#5c5468');return o.m;});c.restore();}},
 /* Carnival: a striped big top with pennants and a Ferris wheel turning beside it; a merge that brings a combo to three families sets off fireworks over the tent */
 gcarn:{x(g){return fxBX('gcarn',.75,38,g);},ev(s,n,o,A,g){if(n!=='carn'||s.p<=0)return;const Q=fxBP(g);fxWd(A,FXS.gcarn.x(g)-6*Q,fxRim(g)-34*Q,'WILDCARD NEXT!','#ff4d8d',{sz:16,T:1});},
  hit(s,o,A,g){if(s.p<=0)return;const Q=fxBP(g),x=FXS.gcarn.x(g)-6*Q,y=fxRim(g)-30*Q;fxWd(A,x,y,'×4!','#ff4d8d',{sz:22,T:.9});for(let b=0;b<3;b++){const bx=x+(b-1)*10*Q,by=y-b%2*4*Q;for(let k=0;k<14;k++){const a=k/14*Math.PI*2;fxAd(A,{k:'sq',x:bx,y:by,vx:Math.cos(a)*120,vy:Math.sin(a)*120,g:90,T:.8,dl:b*.15,col:['r','y','b','p','g'][(k+b)%5],ly:1});}}},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.gcarn.x(g),y=fq(fxRim(g),Q),wr=RMO?0:fst(t,3)%8;c.save();c.globalAlpha=s.p;
   fzC(c,'CV'+wr,x,y,Q,()=>{const o=gpN(),Wd=GPR.wood;
    const fx0=9,fy=-14;for(let a=0;a<48;a++){const an=a/48*Math.PI*2;o.s(fx0+Math.round(Math.cos(an)*9),fy+Math.round(Math.sin(an)*9),'#8f889b');}for(let q=0;q<8;q++){const an=q/8*Math.PI*2+wr*Math.PI/32;o.l(fx0,fy,fx0+Math.round(Math.cos(an)*9),fy+Math.round(Math.sin(an)*9),'#b4afbb');const cx=fx0+Math.round(Math.cos(an)*9),cy=fy+Math.round(Math.sin(an)*9);o.r(cx-1,cy+1,3,2,['#e63946','#ffd43b','#4cc9f0','#7bc950'][q%4]);}o.l(fx0,fy,fx0-5,-1,'#5c5468');o.l(fx0,fy,fx0+5,-1,'#5c5468');o.e(fx0,fy,1.2,1.2,'#ffd43b');
    for(let j=-1;j>=-18;j--){const w=j>-10?10:Math.round(10-(-10-j)*1.2);for(let i=-w;i<=w;i++)o.s(i-8,j,j>-10?(((i+20)>>1)%2?'#e63946':'#ffffff'):(((i+20+j)>>1)%2?'#e63946':'#ffffff'));}o.r(-10,-7,5,7,'#2a1a3a');o.s(-8,-19,'#5c5468').s(-8,-20,'#5c5468');o.r(-8,-23,3,2,'#ffd43b');
    return o.m;});c.restore();}}
});
Object.assign(FXH,{sharp:['gsharp'],gdig:['ggdig'],fondue:['gfondue'],bigbang:['gbang'],cluster:['gclus'],fdeck:['gdeck'],carnival:['gcarn']});
Object.assign(FXS,{
 /* Citrus Blast: a crate of lemon and orange grenades, pins out, with a striped blast shield; a Boom sprays juice and peel */
 gcit:{x(g){return fxBX('gcit',.12,26,g);},
  ev(s,n,o,A,g){if(n!=='boom'||s.p<=0)return;const Q=fxBP(g),x=FXS.gcit.x(g),y=fxRim(g)-10*Q;A.burst(x,y,['#ffd43b','#fb8500','#fff6b8','#7bc950'],22,{v:180,g:380,T:.9,ly:1,w:10*Q});fxWd(A,x,y-10*Q,'ZEST!','#e09600',{sz:20,T:.8});},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.gcit.x(g),y=fq(fxRim(g),Q),fz=RMO?0:fst(t,8)%2;c.save();c.globalAlpha=s.p;
   fzC(c,'CT'+fz,x,y,Q,()=>{const o=gpN(),Wd=GPR.wood;o.r(-11,-6,23,6,(i,j)=>j===-6?Wd[3]:(i+11)%4===0?Wd[0]:Wd[2]);o.r(-6,-4,13,2,(i,j)=>'#fff6e0');o.s(-4,-3,'#e8590c').s(-2,-3,'#ffd43b').s(0,-3,'#e8590c').s(2,-3,'#ffd43b');
    for(const[cx,cy,cl]of[[-7,-9,['#fff6b8','#ffd43b','#e09600']],[-2,-9,['#ffc08a','#fb8500','#c25a10']],[3,-9,['#fff6b8','#ffd43b','#e09600']],[8,-9,['#ffc08a','#fb8500','#c25a10']],[-4,-13,['#ffc08a','#fb8500','#c25a10']],[1,-13,['#fff6b8','#ffd43b','#e09600']],[6,-13,['#ffc08a','#fb8500','#c25a10']]]){o.e(cx,cy,2.3,2.1,(i,j)=>(i-cx+j-cy)<-1?cl[0]:(i-cx+j-cy)>1?cl[2]:cl[1]);o.s(cx,cy-3,'#5c5468');}
    o.l(1,-16,3,-19,'#d9a066');o.s(4,-20,fz?'#ffd43b':'#fb8500');for(let j=-1;j>=-16;j--)o.s(13,j,(j>>1)%2?'#e63946':'#ffffff').s(14,j,(j>>1)%2?'#a3202c':'#d6d2dc');
    return o.m;});c.restore();}},
 /* Fort Knox: a vault with a columned facade and a bronze door; gold bars stack on its steps with every gold fruit in the jar */
 gknox:{x(g){return fxBX('gknox',.32,32,g);},
  hit(s,o,A,g){if(s.p<=0)return;const Q=fxBP(g),x=FXS.gknox.x(g),y=fxRim(g)-20*Q;fxStar(c0=null,0,0,1,0);},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.gknox.x(g),y=fq(fxRim(g),Q),gn=Math.min(6,s.l.g||0);c.save();c.globalAlpha=s.p;
   fzC(c,'FK'+gn,x,y,Q,()=>{const o=gpN(),S=['#8f889b','#b4afbb','#d6d2dc','#ece8f2'],G=GPR.gold;o.r(-15,-3,31,3,(i,j)=>j===-3?S[3]:S[1]);o.r(-13,-5,27,2,S[2]);for(let k=0;k<5;k++){const i=-12+k*6;o.r(i,-18,2,13,(a,b)=>a===i?S[3]:S[1]);}o.r(-14,-20,29,2,S[2]);for(let k=0;k<=6;k++){const hw=15-k*2;o.r(-hw,-21-k,hw*2+1,1,k%2?S[2]:S[3]);}o.e(0,-24,2,1.5,G[2]);
    o.r(-3,-15,7,10,(i,j)=>i===-3||i===3||j===-15?'#7a4a00':'#c98a00');o.e(0,-10,1.6,1.6,'#7a4a00');
    for(let q=0;q<gn;q++){const i=-14+(q%3)*3+(q>2?20:0),j=-6-Math.floor((q%3)/3);o.r(i,-7-(q>=3?0:0),3,2,(a,b)=>b===-7?G[3]:G[2]);}
    return o.m;});c.restore();}},
 /* Workshop: a workbench under a pegboard of tools, a grindstone spinning sparks; every third tool use is free */
 gwshop:{x(g){return fxBX('gwshop',.48,30,g);},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.gwshop.x(g),y=fq(fxRim(g),Q),gr=RMO?0:fst(t,10)%3;c.save();c.globalAlpha=s.p;
   fzC(c,'WS'+gr,x,y,Q,()=>{const o=gpN(),Wd=GPR.wood,I=GPR.iron;o.r(-13,-8,27,2,(i,j)=>j===-8?Wd[3]:Wd[2]);for(const i of[-12,12])o.r(i,-6,2,6,Wd[1]);o.r(-12,-22,25,13,(i,j)=>(i+j)%3===0?'#c48a52':'#d9a066');for(let j=-21;j<=-10;j+=2)for(let i=-11;i<=11;i+=2)o.s(i,j,'#a9713a');
    o.l(-9,-20,-9,-12,Wd[0]);o.r(-11,-21,5,2,I[2]);o.l(-3,-20,1,-12,I[2]);for(let j=-19;j<=-13;j+=2)o.s(-1+((j+19)>>1),j,I[3]);o.r(4,-20,2,7,I[1]);o.e(5,-21,2,1.5,I[2]);o.l(8,-20,10,-12,'#e63946');o.r(8,-20,3,2,I[2]);
    o.e(8,-11,3,3,(i,j)=>Math.hypot(i-8,j+11)>2.2?I[3]:(Math.atan2(j+11,i-8)*2+gr)%2>1?I[1]:I[2]);o.r(7,-8,3,1,Wd[0]);
    return o.m;});if(!RMO)for(let k=0;k<3;k++){const u=(t*2+k*.33)%1;fxR(c,x+(11+u*6)*Q,y-(11+u*u*4)*Q,Q,k%2?'#ffd43b':'#fb8500');}c.restore();}},
 /* Crystal Cave: a cave mouth bristling with glowing crystals that brighten with every rock in the jar; a cracked rock makes them flash */
 gccave:{x(g){return fxBX('gccave',.68,30,g);},
  tick(s,g,dt){if(s.fl>0)s.fl-=dt;},hit(s){s.fl=.5;},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.gccave.x(g),y=fq(fxRim(g),Q),r=Math.min(4,s.l.r||0),fl=s.fl>0?1:0,tw=RMO?0:fst(t,3)%3;c.save();c.globalAlpha=s.p;
   fzC(c,'CC'+r+'|'+fl+'|'+tw,x,y,Q,()=>{const o=gpN(),S=['#3b3542','#5c5468','#8f889b'];o.e(0,0,15,15,(i,j)=>j>0?null:(i*5+j*3+60)%9===0?S[0]:(i+j)%6===0?S[2]:S[1]);o.e(0,0,7,9,(i,j)=>j>0?null:'#1a1424');
    const CR=[['#e3d4ff','#b388eb','#6b3fb0'],['#a9e4ff','#4cc9f0','#1f7fb0'],['#ffd6e0','#ff8fab','#c9184a']];for(const[cx,h,k]of[[-11,6,0],[-8,9,1],[-4,5,2],[5,7,0],[9,10,1],[12,5,2],[-2,4,1],[2,6,0]]){const cl=CR[k],lit=fl||((cx+tw)%3===0)||r>(k+1);for(let j=0;j<h;j++){const w=j<h-2?1:0;for(let i=-w;i<=w;i++)o.s(cx+i,-j,lit&&j===h-1?'#ffffff':i<0?cl[0]:i>0?cl[2]:cl[1]);}}
    return o.m;});c.restore();}},
 /* Catapult: a wooden catapult on the rim, its arm cocked with a fruit in the cup; it swings when a throw scores */
 gcpult:{x(g){return fxBX('gcpult',.2,30,g);},
  tick(s,g,dt){if(s.sw!=null){s.sw+=dt;if(s.sw>1)s.sw=null;}},hit(s){s.sw=0;},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.gcpult.x(g),y=fq(fxRim(g),Q),st=s.sw==null?0:s.sw<.15?2:s.sw<.6?1:0;c.save();c.globalAlpha=s.p;
   fzC(c,'CP'+st,x,y,Q,()=>{const o=gpN(),Wd=GPR.wood,I=GPR.iron;o.r(-12,-4,25,2,(i,j)=>j===-4?Wd[3]:Wd[1]);for(const i of[-9,9])o.e(i,-1,2.5,2.5,(a,b)=>Math.hypot(a-i,b+1)>1.6?I[2]:Wd[2]);o.l(-4,-4,0,-12,Wd[2]);o.l(4,-4,0,-12,Wd[1]);o.e(0,-12,1.2,1.2,I[2]);
    const an=[-.4,-1.35,-2.3][st],ex=Math.round(Math.cos(an)*13),ey=-12+Math.round(Math.sin(an)*13),bx=Math.round(-Math.cos(an)*4),by=-12-Math.round(Math.sin(an)*4);o.l(bx,by,ex,ey,Wd[3]);o.l(bx+1,by,ex+1,ey,Wd[1]);o.e(ex,ey,2,1.5,Wd[0]);if(st<2)o.e(ex,ey-2,1.6,1.6,'#e63946');o.r(bx-2,by,4,3,I[1]);
    return o.m;});c.restore();}},
 /* Fortune Teller: a fortune teller's booth, velvet drapes and a crystal ball swirling with the colours of the fruit to come */
 gfort:{x(g){return fxBX('gfort',.9,24,g);},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.gfort.x(g),y=fq(fxRim(g),Q),sw=RMO?0:fst(t,5)%6;c.save();c.globalAlpha=s.p;
   fzC(c,'FT'+sw,x,y,Q,()=>{const o=gpN(),G=GPR.gold;o.r(-10,-24,21,24,(i,j)=>'#2a1a3a');for(const sd of[-1,1])for(let j=-24;j<=-1;j++){const w=Math.round(4+Math.sin(j*.4)*1+(j>-8?2:0));for(let q=0;q<w;q++)o.s(sd<0?-10+q:10-q,j,q%2?'#6b3fb0':'#9b6be0');}o.r(-11,-26,23,3,(i,j)=>j===-26?G[3]:(i%3===0?'#ffd43b':'#9b6be0'));for(let i=-10;i<=10;i+=4)o.s(i,-23,'#ffd43b');
    o.r(-6,-5,13,5,(i,j)=>j===-5?'#c9184a':'#9d0b3a');o.r(-2,-7,5,2,G[1]);const CL=['#e63946','#ff8fab','#ffd43b','#4cc9f0','#7bc950','#b388eb'];o.e(0,-11,4,4,(i,j)=>{const an=Math.atan2(j+11,i),d=Math.hypot(i,j+11);if(d<1.2)return '#ffffff';return (i+j+11)<-4?'#ffffff':CL[(Math.floor((an+Math.PI)/(Math.PI/3)+sw+d))%6];});
    for(const[i,j]of[[-5,-18],[5,-20],[0,-21]])o.s(i,j,'#fff6b8');return o.m;});c.restore();}}
});
FXS.gknox.hit=function(){};
Object.assign(FXH,{citblast:['gcit'],fknox:['gknox'],wshop:['gwshop'],ccave:['gccave'],cpult:['gcpult'],fortune:['gfort']});
/* v1.133 the Orchard diorama (the user's pick, 1 Dec: Orchard items change how the inside of the jar looks, not the rim). While the run holds an Orchard item, the jar's back wall is an orchard landscape: a soft sky with drifting clouds, far hills, a horizon at 42% of the jar and ploughed ground below it (orBase, cached per jar box, season and terraces). Every Orchard item with a piece adds it to the one landscape: pieces stand on the horizon in slots packed by orLay (ORP: preferred place, width in cells), Windfall's branch reaches in over the top, Terraces steps the ground itself, Monoculture plants the field, Four Seasons recolours the whole landscape. Drawn by orDio from A.back, before every other scene, so boss jars (the Tide's sea, the Rot's swamp) still draw over it; pastel and at .8 so the fruit read in front. Cells on orQ = 1.5 times the boss grid */
let ORK=1;const orQ=g=>Math.max(3,Math.round(fxBP(g)*1.5*ORK)),orNx=g=>g.sw(g.W-28,41),
 orHY=g=>{const Q=orQ(g);return fq(g.top+(g.bot-g.top)*.3,Q);},
 orTS=(A)=>A.S.terr&&A.S.terr.p>.5,
 orGY=(g,x,A)=>{const Q=orQ(g),hy=orHY(g);if(!orTS(A))return hy;const w=(g.R-g.L)/3,i=x<g.L+w?0:x>g.R-w?2:1;return hy+[5,0,-5][i]*Q;},
 ORP={seasons:[.3,17],pyo:[.8,22],cellar:[.12,19],drill:[.56,25],bump:[.7,18],comp:[.45,13],mono:[.52,9],dand:[.92,9]},
 orPos=(A,g,id)=>{const o=A.dio&&A.dio[id],x=o?o.x:g.L+(g.R-g.L)*((ORP[id]||[.5])[0]);return[x,orGY(g,x,A)];},
 orLay=(A,g,dt)=>{const D=A.dio||(A.dio={}),it=[];{let n=0;for(const id in ORP){const s=A.S[id];if(s&&s.p>0)n+=ORP[id][1];}ORK=Math.min(1,(g.R-g.L)/(fxBP(g)*1.5)/Math.max(1,n*.95));} /* v1.134: more pieces than fit, and the whole diorama is drawn on a smaller grid */const Q=orQ(g);for(const id in ORP){const s=A.S[id];if(!(s&&s.p>0)){delete D[id];continue;}const o=D[id]||(D[id]={nw:1});o.tx=g.L+(g.R-g.L)*ORP[id][0];o.w=ORP[id][1]*Q;it.push(o);}it.sort((a,b)=>a.tx-b.tx);
  for(let n=0;n<20;n++){for(let i=1;i<it.length;i++){const a=it[i-1],b=it[i],need=(a.w+b.w)/2*.9-(b.tx-a.tx);if(need>0){a.tx-=need/2;b.tx+=need/2;}}for(const o of it)o.tx=Math.max(g.L+o.w*.5,Math.min(g.R-o.w*.5,o.tx));}
  for(const o of it){if(o.nw||o.x==null){o.x=o.tx;o.nw=0;}else{const d=o.tx-o.x;o.x+=Math.sign(d)*Math.min(Math.abs(d),dt*120);}}},
 ORB=new Map(),
 /* the landscape's colours: default, then by season (spring, summer, autumn, winter) */
 orPal=sn=>sn===3?{sk:['#dfe8f3','#e9f0f8'],fh:'#eef4fa',fh2:'#dbe6f0',gr:'#ffffff',gr2:'#e3edf6',so:'#e6eef5',so2:'#d3e0ec',sp:['#ffffff']}:sn===2?{sk:['#fbe9d2','#fdf2e2'],fh:'#f3d19b',fh2:'#e9b876',gr:'#e0a95c',gr2:'#c98a3d',so:'#ecd2a8',so2:'#ddbb88',sp:['#e63946','#fb8500']}:sn===0?{sk:['#e6f4ff','#f0f9ff'],fh:'#d6efc0',fh2:'#bfe3a0',gr:'#a6dc7f',gr2:'#86c460',so:'#ecd9b2',so2:'#ddc496',sp:['#ff8fab','#ffffff']}:{sk:['#dcf0ff','#ebf7ff'],fh:'#cfe8b8',fh2:'#b5d89a',gr:'#9fd47a',gr2:'#7dbf58',so:'#e8d3a8',so2:'#d9bf8f',sp:['#ffd43b','#ff8fab']},
 orBase=(c,g,A,sn)=>{const Q=orQ(g),x0=fq(g.L,Q),y0=fq(g.top-10,Q),w=Math.ceil((g.R-g.L)/Q)+1,h=Math.ceil((g.bot-y0)/Q)+1,ts=orTS(A)?1:0,key=[x0,y0,w,h,Q,sn,ts].join();let cv=ORB.get(key);
  if(!cv){if(ORB.size>12)ORB.delete(ORB.keys().next().value);cv=document.createElement('canvas');cv.width=w*Q;cv.height=h*Q;const k=cv.getContext('2d'),P=orPal(sn),hy=Math.round((orHY(g)-y0)/Q),F=(i,j,col)=>{k.fillStyle=col;k.fillRect(i*Q,j*Q,Q,Q);},gy=i=>{if(!ts)return hy;const t=i/w;return hy+(t<1/3?5:t>2/3?-5:0);};
   for(let j=0;j<h;j++)for(let i=0;i<w;i++){const g0=gy(i);let col;if(j<g0){const hh=Math.round(g0-3-2.2*Math.sin(i*.19)-1.6*Math.sin(i*.07+1)),hh2=Math.round(g0-1-1.4*Math.sin(i*.31+2));col=j>=hh2?P.fh2:j>=hh?P.fh:((j*7+i*3)%11===0&&j>hy*.5&&FBY[(i%4)+(j%4)*4]>9?P.sk[0]:j<hy*.45?P.sk[0]:P.sk[1]);}
    else if(j===g0)col=P.gr;else if(j===g0+1)col=(i%3)?P.gr:P.gr2;else{const r=j-g0;col=r%4===0?P.so2:((i+r)%9===0?P.so2:P.so);}F(i,j,col);}
   if(ts)for(let i=0;i<w;i++){const a=gy(i),b=gy(i-1);if(i&&a!==b){const lo=Math.min(a,b),hi=Math.max(a,b);for(let j=lo;j<=hi;j++)F(i,j,P.so2);}}
   for(let n=0;n<14;n++){const i=Math.floor(fhs(n,3)*w),j=gy(i)-1;F(i,j,P.sp[n%P.sp.length]);}ORB.set(key,cv);}
  c.drawImage(cv,x0,y0,w*Q,h*Q);return[x0,y0];},
 orCld=(c,x,y,Q,w,col,sh)=>{for(let i=0;i<w;i++){const t=Math.round(Math.sin(i/(w-1)*Math.PI)*3);for(let j=-t;j<=1;j++)fxR(c,x+i*Q,y+j*Q,Q,j===1?sh:col);}},
 orFly=(A,x0,y0,x1,y1,l,r,T,o={})=>A.add({x:x0,y:y0,T,fa:.92,ly:o.ly==null?1:o.ly,dl:o.dl||0,d:(c,q,g,t)=>{const u=Math.min(1,(q.t-(o.dl||0))/(T-(o.dl||0))),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,x=x0+(x1-x0)*e,y=y0+(y1-y0)*e-Math.sin(u*Math.PI)*(o.h==null?40:o.h),s=o.sq?1+Math.sin(u*Math.PI)*.15:1;if(o.gh)c.globalAlpha*=.55;drawFruit(c,x,y,r*s,l);if(o.gh){c.globalAlpha=c.globalAlpha*.6;c.fillStyle='#ffffff';c.beginPath();c.arc(x,y,r*1.05,0,7);c.fill();}},end:o.end}),
 orLeaf=(A,x,y,n,cols,o={})=>{for(let k=0;k<n;k++){const a=-Math.PI/2+(Math.random()-.5)*2.4,v=(o.v||90)*(.5+Math.random()*.7);A.add({k:'sq',x,y,dl:o.dl||0,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:o.g==null?260:o.g,T:(o.T||.9)+(o.dl||0),col:cols[k%cols.length],s:o.s||1,dr:1.2,ly:o.ly==null?1:o.ly});}};
/* draws the diorama (called by A.back before the scenes): the landscape, then each held item's piece through its dio(c,g,s,t,x,y,Q,A) */
/* v1.136: the diorama is pixel art on its own grid (Q), so it is drawn into one offscreen canvas at one pixel per cell, 12 times a second (its motion is stepped at 12 fps or slower anyway), and scaled up with one drawImage a frame: drawn straight onto the jar, three or more Orchard items cost about 5 ms a frame headless */
const ORDC={cv:null,k:''};
function orDio(c,g,A,t){const S=A.S;let any=A.SD.or>0;if(!any)for(const id in S){const s=S[id];if(s&&s.p>0&&FXS[id]&&(FXS[id].dio||FXS[id].wx||FXS[id].wx2)){any=1;break;}}if(!any)return;
 const Q=orQ(g),gx=fq(g.L,Q)-2*Q,gy=fq(g.top-10,Q)-2*Q,w=Math.ceil((g.R-gx)/Q)+3,h=Math.ceil((g.bot-gy)/Q)+3;
 let ps='';for(const id in S){const s=S[id];if(s&&s.p>0&&s.p<1)ps+=id+Math.round(s.p*8);}
 const k=[RMO?0:fst(t,12),gx,gy,w,h,Q,ps,LK.jk?LK.jk.i:''].join('|');
 if(ORDC.k!==k){if(!ORDC.cv)ORDC.cv=document.createElement('canvas');const cv=ORDC.cv;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}const o=cv.getContext('2d');o.setTransform(1,0,0,1,0,0);o.clearRect(0,0,w,h);o.setTransform(1/Q,0,0,1/Q,-gx/Q,-gy/Q);o.imageSmoothingEnabled=false;orDio0(o,g,A,t);ORDC.k=k;}
 c.save();c.imageSmoothingEnabled=false;c.drawImage(ORDC.cv,gx,gy,w*Q,h*Q);c.restore();}
function orDio0(c,g,A,t){const S=A.S,ids=Object.keys(ORP).concat(['wfall','terr'],ORWX).filter(id=>S[id]&&S[id].p>0);if(!ids.length&&!(A.SD.or>0))return;const p=Math.max(ids.length?Math.max(...ids.map(id=>S[id].p)):0,A.SD.or>0?1:0),Q=orQ(g),sn=S.seasons&&S.seasons.p>.5?(S.seasons.l.sn||0):-1;
 c.save();c.beginPath();rr(c,g.L+2,g.top-9,g.R-g.L-4,g.bot-g.top+7,9);c.clip();c.globalAlpha=p*.8;orBase(c,g,A,sn);
 const ct=RMO?0:t;for(const[k,sp,yy,w]of[[0,4,.06,9],[1,2.6,.17,6]]){const W2=g.R-g.L+w*Q*2,x=g.L-w*Q+((ct*sp+k*170)%W2+W2)%W2;orCld(c,fq(x,Q),fq(g.top+(orHY(g)-g.top)*yy+6*Q,Q),Q,w,sn===3?'#ffffff':'#fbfdff',sn===2?'#f1dcc0':'#d7e8f5');}
 for(const id of ORWX)if(S[id]&&S[id].p>0&&FXS[id].wx){c.globalAlpha=S[id].p*.85;FXS[id].wx(c,g,S[id],t,Q,A);} /* v1.136: weather and land items paint the backdrop itself */
 for(const id of ORD0.concat(['terr','mono','seasons','espal','lterr','vineyd','holly','krose','sunf','bhedge','haunt','cplum','ggraft','tstem','runner','scrump','valen','oblos','brom','wisp','dfield','sglass','ftrap','squash','pyo','cellar','drill','bvine','podt','bump','lateh','monst','mulch','comp','dand','wfall','mutag']))if(S[id]&&S[id].p>0&&FXS[id].dio){const[x,y]=orPos(A,g,id);c.globalAlpha=S[id].p*.82;FXS[id].dio.call(FXS[id],c,g,S[id],t,fq(x,Q),fq(y,Q),Q,A);}
 {const j=LK.jk;c.globalAlpha=p*ORW;c.fillStyle=j?j.i:'#fffaf3';c.fillRect(g.L,g.top-10,g.R-g.L,g.bot-g.top+10);}
 for(const id of ORWX)if(S[id]&&S[id].p>0&&FXS[id].wx2){c.globalAlpha=S[id].p*.7;FXS[id].wx2(c,g,S[id],t,Q,A);} /* the weather in front (snow, fireflies, petals, wind) stays clear of the wash: small moving specks never read as fruit */ /* v1.135 (the user: the colours mingled with the fruit): a wash of the jar's own colour pushes the whole orchard back */
 c.restore();}
const ORW=.55;
Object.assign(FXS,{
 /* Root Cellar: a cellar door dug into the hillside. Shut while it is empty; holding a fruit, it stands open on a lantern-lit cellar with the fruit inside. A tap on Next swings it, and the fruit flies between the Next box and the cellar */
 cellar:{tick(s,g,dt){s.op=fxA(s.op||0,s.l.l>=0||s.sw>0?1:0,dt*5);if(s.sw>0)s.sw-=dt;if(s.thd>0)s.thd-=dt;},
  ev(s,n,o,A,g){if(n!=='cellar'||!(s.p>0))return;const Q=orQ(g),[x,y0]=orPos(A,g,'cellar'),y=y0-3*Q,[nx,ny]=orNx(g),r=2.2*Q;s.sw=.9;if(s.l.l>=0)orFly(A,x,y,nx,ny,s.l.l,r,.55,{h:30});s.thd=.62;orFly(A,nx,ny,x,y,o.l,r,.55,{h:30,dl:.05,end:()=>orLeaf(A,x,y-Q,6,['#a9713a','#7bc950','#ffd43b'],{v:70})});},
  dio(c,g,s,t,x,y,Q){const d=s.op>.66?2:s.op>.2?1:0,fl=RMO?0:fst(t,6)%3;
   fzC(c,'RC'+d+fl,x,y,Q,()=>{const o=gpN(),gr=gpSh(0,-4,9,7,['#1f6b2a','#38862a','#7bc950','#b6e36a']);o.e(0,0,9,8,(i,j)=>j<=0?gr(i,j):0);for(let i=-9;i<=9;i++)o.d(i,1).d(i,2);for(const[i,j]of[[-7,-3],[6,-4],[-3,-7],[3,-7],[8,-1],[-8,-1]])o.s(i,j-1,'#b6e36a');for(const[i,j,cl]of[[-6,-5,'#ff8fab'],[5,-6,'#ffd43b'],[7,-2,'#ffffff']])o.s(i,j,cl);
    o.r(-4,-6,9,1,'#5f5a6b');o.r(-5,-5,1,6,'#5f5a6b');o.r(5,-5,1,6,'#5f5a6b');o.s(-4,-7,'#8f8a99');o.s(4,-7,'#8f8a99');o.r(-3,-7,7,1,'#8f8a99');
    if(d===0){o.r(-4,-5,9,6,(i,j)=>i%3===-1||i%3===2?'#6e4420':'#a9713a');o.r(-4,-3,9,1,'#5f5a6b');o.s(2,-2,'#ffd43b');}else{o.r(-4,-5,9,6,(i,j)=>j>-1?'#3d2a52':'#2a1a3a');o.r(-3,0,7,1,'#6e4420');if(d===1){o.r(-4,-5,3,6,(i,j)=>i===-3?'#6e4420':'#a9713a');}else{o.r(-7,-5,2,6,(i,j)=>i===-7?'#6e4420':'#a9713a');o.s(-7,-3,'#5f5a6b');}
     o.s(3,-4,'#5f5a6b');o.s(3,-3,fl===1?'#fff6b8':'#ffd43b');o.s(3,-2,'#e09600');}
    o.r(-5,1,11,1,'#8f8a99');return o.m;});
   if(d>0&&s.l.l>=0&&!(s.thd>0)){const a=c.globalAlpha;c.globalAlpha=a*Math.min(1,s.op*1.4);drawFruit(c,x-Q*.5,y-2.2*Q,1.9*Q,s.l.l);c.globalAlpha=a;}}},
 /* Pick Your Own: a fruit tree with a picker's ladder against it and a wicker basket at its foot. When Next comes with a second fruit, both hang ripe on its branch, the one in Next lit; a tap swaps them with a hop. The fruit you pass over drops into the basket, which fills through the jar */
 pyo:{tick(s,g,dt,A){const L=s.l;if(s.pa==null){s.pa=L.a;s.pb=L.b;s.n=0;}if(s.pb>=0&&L.b<0&&s.p>0){const Q=orQ(g),[x,y]=orPos(A,g,'pyo');orFly(A,x+4*Q,y-16*Q,x+7*Q,y-5*Q,s.pb,1.6*Q,.45,{h:-6,ly:0,end:()=>{s.n=Math.min(5,(s.n||0)+1);s.bb=.3;}});}s.pa=L.a;s.pb=L.b;s.br=fxA(s.br||0,L.b>=0?1:0,dt*4);if(s.hop>0)s.hop-=dt;if(s.bb>0)s.bb-=dt;},
  ev(s,n){if(n==='pick')s.hop=.35;else if(n==='jar')s.n=0;},
  dio(c,g,s,t,x,y,Q){const bb=s.bb>0?1:0,sw=RMO?0:fst(t,2)%2,lit=s.br>.5;
   fzC(c,'PT'+sw+(lit?1:0),x,y,Q,()=>{const o=gpN();o.r(-4,-9,3,9,(i)=>i===-4?'#a9713a':'#6e4420');o.r(-5,-1,5,1,'#6e4420');o.l(-3,-9,-8,-13,'#6e4420');o.l(-2,-9,4,-15,'#6e4420');o.l(-3,-10,-3,-15,'#a9713a');
    o.e(-6,-15,6,4,gpSh(-7,-16,6,4,['#1f6b2a','#38862a','#7bc950','#b6e36a']));o.e(3,-16,6,4,gpSh(2,-17,6,4,['#1f6b2a','#38862a','#7bc950','#b6e36a']));o.e(-1,-19,5,3,gpSh(-2,-20,5,3,['#1f6b2a','#38862a','#7bc950','#b6e36a']));if(lit)o.l(1,-13,8,-12,'#6e4420');
    for(const[i,j]of[[-8,-16],[-3,-18],[5,-18],[1,-15]])o.s(i,j+(sw&&i<0?1:0),lit?'#ffd43b':'#e63946');for(let j=-12;j<=0;j++){const k=Math.round(-j*.25);o.s(-1+k,j,'#a9713a').s(3+k,j,'#6e4420');if(j%3===0)o.r(k,j,3,1,'#e09600');}return o.m;});
   const bx=x+8*Q,by=y-bb*Q;fzC(c,'PB',bx,by,Q,()=>{const o=gpN();o.r(-4,-4,9,4,(i,j)=>(i+j)%2?'#e09600':'#a9713a');o.r(-4,-5,9,1,'#6e4420');o.r(-3,0,7,1,'#6e4420');o.l(-3,-5,-1,-9,'#6e4420');o.l(3,-5,1,-9,'#6e4420');o.r(-1,-9,3,1,'#6e4420');return o.m;});
   for(let k=0;k<(s.n||0);k++)drawFruit(c,bx+(k-2)*1.6*Q,by-4.6*Q-(k%2)*Q,1.3*Q,[0,1,2,3,1][k]);
   if(s.br>0){const hp=s.hop>0?Math.sin(s.hop/.35*Math.PI)*2.5*Q:0,a=c.globalAlpha;c.globalAlpha=a*s.br;for(const[k,l,on]of[[0,s.l.a,1],[1,s.l.b,0]])if(l>=0){const fx0=x+(3+k*4)*Q,fy=y-(11.5-k*.5)*Q-(on?hp:0);fxR(c,fx0,fy-2.6*Q,Q,'#6e4420');drawFruit(c,fx0,fy,1.8*Q,l);if(on&&!RMO&&fst(t,4)%2)fxStar(c,fx0+2*Q,fy-2*Q,Q*.6,2,'y');}c.globalAlpha=a;}}},
 /* Terraces: the ground itself steps up across the jar, low on the left, high on the right, a sign on each step (down a size, as it is, up a size). The step under your aim lights up and its crop sways */
 terr:{tick(s,g,dt){s.k=s.k||[0,0,0];for(let i=0;i<3;i++)s.k[i]=fxA(s.k[i],s.l.on&&s.l.z===i?1:0,dt*6);},ev(s,n,o,A,g){if(n==='terr'&&s.p>0){const w=(g.R-g.L)/3,x=g.L+w*(o.o+1.5);orLeaf(A,x,orGY(g,x,A),6,['#7bc950','#b6e36a','#ffd43b'],{v:60,T:.6,ly:0});}},
  dio(c,g,s,t,x0,y0,Q,A){const w=(g.R-g.L)/3,cr=['#ff8fab','#ffd43b','#e63946'];for(let i=0;i<3;i++){const xa=fq(g.L+w*i,Q),n=Math.round(w/Q),y=fq(orGY(g,g.L+w*(i+.5),A),Q),lit=s.k&&s.k[i]>.5;
    if(lit){const a=c.globalAlpha;c.globalAlpha=a*.5;c.fillStyle='#fff6b8';c.fillRect(xa,y-Q,n*Q,2*Q);c.globalAlpha=a;}
    for(let p=1;p<n-1;p+=3){const sw=lit&&!RMO?(fst(t,6)+p)%2:0,cx=xa+(p+sw*.5)*Q;fxR(c,cx,y-Q,Q,lit?'#38862a':'#7bc950');fxR(c,cx,y-2*Q,Q,cr[i]);}
    const sx=xa+Math.floor(n/2)*Q;fzC(c,'TS'+i,sx,y,Q,()=>{const o=gpN(),sy=-6;o.r(0,sy,1,6,'#6e4420');o.r(-2,sy-4,5,4,'#e8d3a8');const ar=i===0?[[0,-1],[-1,-2],[1,-2],[0,-2]]:i===2?[[0,-3],[-1,-2],[1,-2],[0,-2]]:[[-1,-2],[0,-2],[1,-2]];for(const[a,b]of ar)o.s(a,sy+b+(i===0?-1:i===2?1:0)-1,i===0?'#e63946':i===2?'#38862a':'#8f8a99');return o.m;});}}},
 /* Four Seasons: the big tree on the hill turns with the season, every 8 fruit, and the whole landscape turns with it (blossom pink, deep summer green, autumn gold, winter snow). Its weather falls through the jar behind the fruit: petals, sunlight, leaves, snow. Eight pips at its foot count to the next season; the turn shakes the tree in a flurry */
 seasons:{tick(s,g,dt,A){const L=s.l;if(s.sn!=null&&L.sn!==s.sn&&s.p>0)s.tw=.6;s.sn=L.sn;if(s.tw>0)s.tw-=dt;s.e=(s.e||0)+dt;const iv=s.tw>0?.04:[.3,.9,.28,.18][L.sn||0];if(s.e>iv&&!RMO&&s.p>.5&&L.on){s.e=0;const Q=orQ(g),x=g.L+Math.random()*(g.R-g.L),y=g.top+Math.random()*(orHY(g)-g.top)*.6,C=[['#ff8fab','#ffffff','#ffc2d4'],['#ffd43b','#fff6b8'],['#fb8500','#e63946','#ffd43b','#a9713a'],['#ffffff','#e3f3ff']][L.sn||0];
    if(L.sn===1)A.add({k:'star',x,y,T:.6,col:'y',ly:0});else A.add({k:'sq',x,y,vx:(Math.random()-.3)*20,vy:18+Math.random()*16,g:L.sn===3?8:24,T:2.6+Math.random(),col:C[Math.floor(Math.random()*C.length)],s:1,sw:L.sn===3?Q*1.5:Q*3,sf:L.sn===3?2:4,ph:Math.random()*6,fa:.75,dr:.4,ly:0});}},
  dio(c,g,s,t,x0,y,Q){const L=s.l,sn=L.sn||0,tw=s.tw>0&&!RMO?Math.round(Math.sin(s.tw*40)*.6):0,x=x0+tw*Q,fl=RMO?0:fst(t,3)%2;
   fzC(c,'FS'+sn+fl,x,y,Q,()=>{const o=gpN(),tr=(i,j)=>i<0?'#a9713a':'#6e4420';o.r(-1,-7,3,7,tr);o.r(-2,-1,5,1,tr);o.l(0,-7,-4,-10,'#6e4420');o.l(1,-7,4,-11,'#6e4420');o.l(-2,-9,-6,-11,'#6e4420');o.l(2,-10,5,-13,'#6e4420');o.l(0,-8,0,-13,'#a9713a');
    if(sn!==3){const R=sn===0?['#38862a','#7bc950','#b6e36a','#d9f99d']:sn===1?['#1f6b2a','#38862a','#7bc950','#b6e36a']:['#a3202c','#e63946','#fb8500','#ffd43b'];o.e(0,-13,8,6,gpSh(-1,-14,8,6,R));
     const dots=sn===0?['#ff8fab','#ffffff']:sn===1?['#e63946']:['#ffd43b','#a9713a'];for(const[i,j,k]of[[-5,-14,0],[-2,-17,1],[2,-15,0],[6,-12,1],[-3,-11,0],[1,-12,1],[4,-16,0],[-7,-12,1],[0,-18,0]])if(sn!==1||k===0)o.s(i,j+(fl&&sn===0&&k?1:0),dots[k%dots.length]);}
    else{for(const[i,j]of[[-4,-10],[-5,-11],[-6,-11],[3,-11],[4,-12],[5,-13],[0,-13],[1,-13],[-1,-13]])o.s(i,j-1,'#ffffff');}
    return o.m;});
   for(let k=0;k<8;k++){const lit=k<(L.k||0)+1;fxR(c,x+(k-3.5)*1.5*Q,y+1.5*Q,Q,lit?['#ff8fab','#ffd43b','#fb8500','#4cc9f0'][sn]:'#8f8a99');}}},
 /* Windfall: a branch reaches into the jar over the top left. A destroyed fruit's ghost floats up and hangs there as a fruit again (3 at most), and when its turn comes it drops off and flies to the Next box */
 wfall:{tick(s,g,dt){if(s.gh>0&&(s.gt-=dt)<=0){s.gh--;s.gt=s.gh>0?.8:0;}},sp(g,k){const Q=orQ(g);return[fq(g.L,Q)+(4+k*5)*Q,fq(g.top+(orHY(g)-g.top)*.3,Q)+3*Q];},
  ev(s,n,o,A,g){if(!(s.p>0))return;const Q=orQ(g);if(n==='wfall'){const k=Math.min(2,Math.max(0,s.l.q.length)),[x,y]=this.sp(g,k);s.gh=(s.gh||0)+1;s.gt=.8;orFly(A,o.x,o.y,x,y,o.l,1.8*Q,.8,{gh:1,h:20});A.burst(o.x,o.y,['#ffffff','#e3f3ff'],8,{v:70,g:-40,T:.6});}
    else if(n==='wfnx'){const[x,y]=this.sp(g,0),[nx,ny]=orNx(g);orFly(A,x,y,nx,ny,o.l,1.8*Q,.6,{h:30});orLeaf(A,x,y-3*Q,5,['#7bc950','#38862a'],{v:50,g:200,T:.8});}},
  dio(c,g,s,t,x0,y0,Q){const x=fq(g.L,Q),y=fq(g.top+(orHY(g)-g.top)*.3,Q),sw=RMO?0:fst(t,2)%2;
   fzC(c,'WF'+sw,x,y,Q,()=>{const o=gpN();for(let i=-2;i<=16;i++){const j=Math.round(-Math.sin((i+2)/18*Math.PI)*1.5+(i>9?(i-9)*.15:0));o.s(i,j,'#6e4420').s(i,j-1,i<7?'#a9713a':'#6e4420');if(i<2)o.s(i,j+1,'#6e4420');}
    for(const[i,j,r]of[[1,-3,2],[6,-4,2],[12,-3,2],[16,-1,1.6],[9,1,1.4],[-1,-2,1.6]])o.e(i,j+(sw&&i>5?1:0),r+.6,r,gpSh(i,j,r,r,['#1f6b2a','#38862a','#7bc950','#b6e36a']));return o.m;});
   const q=s.l.q||[],n=Math.max(0,q.length-(s.gh||0));for(let k=0;k<n;k++){const[fx0,fy]=this.sp(g,k);fxR(c,fx0,y,Q,'#6e4420');drawFruit(c,fx0,fy+(RMO?0:Math.sin(t*2+k)*.3*Q),1.8*Q,q[k]);}}},
 /* Companion Planting: twin seedlings on a little mound. The left bears the fruit at the top of the jar; the right grows a leaf with every fruit dealt, and on the 4th it bears the same fruit, which flies to the Next box */
 comp:{ev(s,n,o,A,g){if(n==='comp'&&s.p>0){const Q=orQ(g),[x0,y0]=orPos(A,g,'comp'),x=x0+3*Q,y=y0-10*Q,[nx,ny]=orNx(g);s.bl=.7;A.add({k:'star',x,y,T:.5,col:'y'});orFly(A,x,y,nx,ny,o.l,1.6*Q,.7,{h:40,dl:.35});}},tick(s,g,dt){if(s.bl>0)s.bl-=dt;},
  dio(c,g,s,t,x,y,Q){const L=s.l,k=Math.min(3,L.k||0),sw=RMO?0:fst(t,3)%2;
   fzC(c,'CP'+k+sw,x,y,Q,()=>{const o=gpN();o.e(0,1,6,2.4,(i,j)=>j<=0?(j===0?'#7bc950':'#a6dc7f'):0);o.r(-6,1,13,1,'#6e4420');
    const st=(bx,h,lean)=>{for(let j=1;j<=h;j++)o.s(bx+Math.round(lean*j/h),-j,'#38862a');return[bx+lean,-h];};const[ax,ay]=st(-3,8,-1+sw);o.e(ax-1,ay+3,1.6,.9,'#7bc950');o.e(ax+2,ay+5,1.6,.9,'#b6e36a');
    const h2=3+k*2,[bx,by]=st(3,h2,1-sw);for(let q=0;q<=k;q++)o.e(bx+(q%2?1.5:-1.5),by+1.5+q*1.6,1.4,.8,q%2?'#7bc950':'#b6e36a');return o.m;});
   if(L.top>=0)drawFruit(c,x-4*Q,y-9.5*Q,1.5*Q,L.top);if(s.bl>0&&L.top>=0)drawFruit(c,x+4*Q,y-(4.5+k*2)*Q,1.5*Q,L.top);}},
 /* Bumper Crop: an overloaded red wheelbarrow in the field. When the fruit you hold and Next match, both fly onto the barrow, squash together and pop out as one fruit a size bigger, back into your hand; the barrow bucks and its heap grows */
 bump:{tick(s,g,dt){if(s.bk>0)s.bk-=dt;},ev(s,n,o,A,g){if(n==='jar')s.n=0;if(n!=='bump'||!(s.p>0))return;const Q=orQ(g),[x,y0]=orPos(A,g,'bump'),y=y0-10*Q,[nx,ny]=orNx(g),r=1.9*Q;
    orFly(A,o.x,o.y,x-Q,y,o.l-1,r,.4,{h:20});orFly(A,nx,ny,x+Q,y,o.l-1,r,.4,{h:20,end:()=>{s.bk=.45;s.n=Math.min(4,(s.n||0)+1);orLeaf(A,x,y,12,['#7bc950','#38862a','#ffd43b','#e63946'],{v:120});A.add({k:'star',x,y,T:.5,col:'y'});orFly(A,x,y,o.x,o.y,o.l,2.3*Q,.45,{h:30,sq:1});}});},
  dio(c,g,s,t,x,y,Q){const bk=s.bk>0&&!RMO?Math.round(Math.sin(s.bk/.45*Math.PI)*2):0;const hp=[[-4,-7,3],[-1,-8,1],[2,-7,4],[-2,-10,2],[1,-10,0],[4,-9,3]];for(let k=0;k<2+(s.n||0);k++){const[i,j,l]=hp[k%hp.length];drawFruit(c,x+i*Q,y+(j-bk)*Q,1.5*Q,l);}
   fzC(c,'BC'+bk,x,y,Q,()=>{const o=gpN();for(let j=-6;j<=-3;j++){const a=-7+(j+6),b=6-(j+6)*.6;o.r(Math.round(a),j-bk,Math.round(b-a)+1,1,(i)=>j===-6?'#ff6b6b':i<-2?'#e63946':'#a3202c');}o.l(5,-5-bk,11,-1,'#6e4420');o.l(6,-6-bk,11,-2,'#a9713a');o.r(1,-2-bk,1,2+bk,'#5f5a6b');
    o.e(-5,-1,1.6,1.6,(i,j)=>Math.abs(i+5)+Math.abs(j+1)<1.2?'#8f8a99':'#2a1a3a');return o.m;});}},
 /* Monoculture: the field below the horizon. Bare furrows and a scarecrow until the jar's first merge picks the crop; then sprouts come up row by row across the whole field, each bearing that fruit, and the scarecrow waves */
 mono:{tick(s,g,dt){if(s.l.m>=0)s.gr=Math.min(1,(s.gr||0)+dt/1.6);else s.gr=0;},ev(s,n,o,A,g){if(n==='mono'&&s.p>0){const Q=orQ(g),y=orHY(g)+3*Q;for(let k=0;k<6;k++)orLeaf(A,g.L+(g.R-g.L)*(k+.5)/6,y,3,['#a9713a','#6e4420','#7bc950'],{v:50,T:.6,dl:k*.08,ly:0});}},
  dio(c,g,s,t,x,y,Q,A){const m=s.l.m,on=m>=0,wv=on&&!RMO?fst(t,4)%2:0;
   if(on){const n=Math.floor(s.gr*30);let k=0;for(let r=0;r<3;r++)for(let q=0;q<10&&k<n;q++,k++){const sx=g.L+(g.R-g.L)*(q+.5+(r%2)*.5)/10.5,sy=fq(orGY(g,sx,A),Q)+(3+r*4)*Q,b=RMO?0:(fst(t,3)+k)%2;fxR(c,sx,sy-Q,Q,'#38862a');fxR(c,sx+(b?Q:-Q),sy-2*Q,Q,'#7bc950');drawFruit(c,sx+.5*Q,sy-3.3*Q,1.3*Q,m);}}
   fzC(c,'MS'+(on?1:0)+wv,x,y,Q,()=>{const o=gpN();o.r(0,-12,1,12,'#6e4420');o.r(-3,-9,7,1,'#a9713a');o.r(-1,-8,3,4,on?'#4cc9f0':'#e63946');o.e(.5,-12,1.4,1.4,'#f6c79b');o.r(-1,-14,3,1,'#e09600');o.r(-2,-13,5,1,'#ffd43b');o.s(0,-12,'#2a1a3a');o.s(1,-12,'#2a1a3a');if(on)o.s(-4,-10-wv,'#f6c79b');return o.m;});}},
 /* Seed Drill: a drill cart in the field with five hoppers. The first 5 fruit of the jar fill the hoppers in order; after that the lit hopper is the one planted next, and when it is, the hopper bucks, seeds trickle down its tube and the wheels turn */
 drill:{tick(s,g,dt){if(s.k0!=null&&s.l.k!==s.k0){s.pl=.5;s.pi=s.k0%5;s.wa=(s.wa||0)+1;}s.k0=s.l.k;if(s.pl>0)s.pl-=dt;},ev(s,n,o,A,g){if(n==='drill'&&s.p>0){const Q=orQ(g),[x0,y0]=orPos(A,g,'drill'),x=x0+(-7+o.i*3)*Q,y=y0-4*Q;for(let k=0;k<4;k++)A.add({k:'sq',x,y:y+k*Q*.2,vx:0,vy:60,g:200,T:.35+k*.06,col:k%2?'#ffd43b':'#e09600',dl:k*.06,fy:y0,ly:0});}},
  dio(c,g,s,t,x,y,Q){const L=s.l,r=L.r||[],wa=(s.wa||0)%2;
   fzC(c,'SD'+wa,x,y,Q,()=>{const o=gpN();o.r(-8,-9,17,1,'#6e4420');o.r(-8,-8,17,3,(i,j)=>i%3===1?'#6e4420':j===-8?'#e09600':'#a9713a');for(let k=0;k<5;k++){o.r(-7+k*3,-5,1,3,'#8f8a99');o.s(-7+k*3,-2,'#5f5a6b');}o.r(-9,-4,19,1,'#5f5a6b');
    for(const wx of[-9,9])o.e(wx,-2,2,2,(i,j)=>{const d=Math.hypot(i-wx,j+2);return d<.8?'#2a1a3a':d<1.6?((Math.round(Math.atan2(j+2,i-wx)*2/Math.PI)+wa)%2?'#a9713a':'#6e4420'):'#6e4420';});o.l(10,-6,14,-10,'#6e4420');return o.m;});
   for(let k=0;k<5;k++){const hx=x+(-7+k*3)*Q+Q*.5,hy=y-10*Q-(s.pl>0&&s.pi===k?Q:0);if(k<r.length){drawFruit(c,hx,hy,1.25*Q,r[k]);if(r.length===5&&k===L.k%5&&!RMO&&fst(t,3)%2)fxR(c,hx-Q*.5,y-13*Q,Q,'#ffd43b');}else fxR(c,hx-Q*.5,y-10*Q,Q,'#3d2a52');}}},
 /* Dandelion Clock: a clump of dandelions on the hill; the big clock's seeds count down, one blowing off across the jar with every drop. At the last, the next fruit floats down under a big seed tuft, drifting where you aim; when it lands the tuft lifts off and sails away, and a new clock grows */
 dand:{tick(s,g,dt,A){const L=s.l,Q=orQ(g);if(s.k0!=null&&L.k<s.k0&&s.p>0&&!RMO){const[x,y0]=orPos(A,g,'dand'),y=y0-16*Q;A.add({x,y,vx:-30-Math.random()*30,vy:-14,g:-4,T:3,fa:.8,sw:Q*2,sf:3,ph:Math.random()*6,ly:0,d:(c,q,g2,t2,x2)=>{fxR(c,x2,q.y,Q,'#ffffff');fxR(c,x2,q.y+Q,Q,'#8f8a99');fxR(c,x2-Q,q.y-Q,Q,'#e3f3ff');fxR(c,x2+Q,q.y-Q,Q,'#e3f3ff');}});}s.k0=L.k;
    const fs=L.f||[];s.fl=s.fl||new Map();for(const f of fs)s.fl.set(f.id,f);for(const[id,f]of s.fl)if(!fs.some(q=>q.id===id)){s.fl.delete(id);if(s.p>0&&!RMO)A.add({x:f.x,y:f.y-f.r-7*Q,vx:20,vy:-50,g:-10,T:2,fa:.6,sw:Q*3,sf:2,d:(c,q,g2,t2,x2)=>orTuft(c,x2,q.y,Q,0)});}},
  dio(c,g,s,t,x,y,Q){const k=Math.max(0,Math.min(7,s.l.k||0)),sw=RMO?0:fst(t,2)%2;
   fzC(c,'DC'+k+sw,x,y,Q,()=>{const o=gpN();for(let j=0;j>-14;j--)o.s(Math.round(Math.sin(j*.3)*.6)+(sw&&j<-8?1:0),j,'#38862a');o.e(-2,-1,2,.8,'#7bc950');o.e(2,-2,2,.8,'#38862a');for(const[bx,h]of[[-4,6],[4,8]]){for(let j=0;j>-h;j--)o.s(bx,j,'#38862a');o.e(bx,-h,1,1,'#ffd43b');}const hx=sw,hy=-16;o.e(hx,hy,1.2,1.2,'#a9713a');
    for(let q=0;q<k;q++){const a=-Math.PI/2+(q-(k-1)/2)*(Math.PI*1.6/7),ex=hx+Math.round(Math.cos(a)*3.4),ey=hy+Math.round(Math.sin(a)*3.4);o.l(hx,hy,ex,ey,'#e3f3ff');o.s(ex,ey,'#ffffff');o.s(ex+(ex>hx?1:ex<hx?-1:0),ey+(ey<hy?-1:0),'#ffffff');}return o.m;});},
  front(c,g,s,t){const Q=orQ(g);c.save();c.globalAlpha=s.p;for(const f of s.l.f||[])orTuft(c,f.x,f.y-f.r,Q,1,t);c.restore();}}
});
/* a dandelion seed tuft as a parachute: the stalk down to the fruit (on), the white fluff above */
function orTuft(c,x,y,Q,on,t=0){const sw=on&&!RMO?Math.round(Math.sin(t*3)):0;if(on){for(let j=1;j<=6;j++)fxR(c,x,y-j*Q,Q,'#8f8a99');fxR(c,x-Q,y-Q,Q,'#8f8a99');fxR(c,x+Q,y-Q,Q,'#8f8a99');}const hy=y-(on?7:0)*Q;for(let i=-4;i<=4;i++){const j=Math.round(Math.abs(i)*.6)-2+(i===sw?-1:0);fxR(c,x+i*Q,hy+j*Q,Q,'#2a1a3a');fxR(c,x+i*Q,hy+(j+1)*Q,Q,Math.abs(i)%2?'#e3f3ff':'#ffffff');}for(const i of[-3,-1,1,3])fxR(c,x+i*Q,hy-(Math.round(Math.abs(i)*.6)-1)*Q,Q,'#c9c3d4');}
/* v1.134 the variant sources: pieces of the Orchard diorama. Each reacts when its variant drops (vdrop) and when its rule fires */
/* a small pixel sprite from letter rows, with a dark outline round it; pal maps letters to colours */
function orSpr(c,x,y,Q,rows,pal,ol='#2a1a3a'){const h=rows.length,w=rows[0].length,x0=x-Math.floor(w/2)*Q,y0=y-Math.floor(h/2)*Q;if(ol)for(let j=0;j<h;j++)for(let i=0;i<w;i++){if(rows[j][i]==='.')continue;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const r=rows[j+b];if(!r||r[i+a]==null||r[i+a]==='.')fxR(c,x0+(i+a)*Q,y0+(j+b)*Q,Q,ol);}}for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=rows[j][i];if(k!=='.')fxR(c,x0+i*Q,y0+j*Q,Q,pal[k]);}}
/* a sprite flying from one point to another in an arc (u eased), drawn by dr(c,x,y,u) */
function orGo(A,x0,y0,x1,y1,T,dr,o={}){A.add({x:x0,y:y0,T:T+(o.dl||0),fa:.95,ly:o.ly==null?1:o.ly,d:(c,q)=>{const u=Math.max(0,Math.min(1,(q.t-(o.dl||0))/T));if(q.t<(o.dl||0))return;const e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;dr(c,x0+(x1-x0)*e,y0+(y1-y0)*e-Math.sin(u*Math.PI)*(o.h==null?30:o.h),u);},end:o.end});}
function orRing(A,x,y,r0,r1,T,col){A.add({x,y,T,ly:1,d:(c,q,g)=>{const u=Math.min(1,q.t/T),R=r0+(r1-r0)*u,Q=orQ(g),n=Math.max(12,Math.round(R*6.283/Q/1.5));c.globalAlpha*=1-u;for(let k=0;k<n;k++){const a=k/n*6.283;fxR(c,fq(x+Math.cos(a)*R,Q),fq(y+Math.sin(a)*R,Q),Q,col);}}});}
const ORGH=['.www.','wwwww','wkwkw','wwwww','w.w.w'],ORGH2=['.www.','wwwww','wkwkw','wwwww','.w.w.'],ORBL=['.bbb.','bbhbb','bbbbb','bbbbb','.bbb.','..k..'],ORSD=[['.l.','lsl','.l.'],['l.l','.s.','l.l']];
Object.assign(ORP,{haunt:[.18,15],cplum:[.28,24],ggraft:[.38,12],tstem:[.44,12],bhedge:[.5,24],bvine:[.62,13],podt:[.74,18],lateh:[.8,21],monst:[.86,33]});
Object.assign(FXS,{
 /* Haunted Orchard: a gnarled dead tree with a hollow face and a hanging lantern; a little ghost drifts round it. When a Ghost drops, a ghost leaves the hollow and flies into it; when it turns solid, a wail ring */
 haunt:{tick(s,g,dt){if(s.bo>0)s.bo-=dt;},ev(s,n,o,A,g){if(!(s.p>0))return;const Q=orQ(g),[x,y0]=orPos(A,g,'haunt');if(n==='vdrop'&&o.sp==='ghost'){s.bo=.5;orGo(A,x,y0-6*Q,o.x,o.y,.6,(c,X,Y,u)=>{c.globalAlpha*=1-u*.4;orSpr(c,X,Y,Q,fst(u*4,2)%2?ORGH:ORGH2,{w:'#efeaff',k:'#3b2a6a'},'#6b5a85');},{h:40});}else if(n==='vghost'){orRing(A,o.x,o.y,o.r,o.r*1.8,.45,'#d9d2ff');A.add({k:'star',x:o.x,y:o.y-o.r,T:.4,col:'b'});}},
  dio(c,g,s,t,x,y,Q){const fl=RMO?0:fst(t,5)%3,bo=s.bo>0?1:0;
   fzC(c,'HT'+fl+bo,x,y,Q,()=>{const o=gpN(),bk=['#2a1a3a','#4a3a5c','#6b5a85','#8f80a8'];for(let j=1;j>=-12;j--){const w=j>-3?3:j>-8?2:1,cx=Math.round(Math.sin(j*.35)*1.2);o.r(cx-w,j,2*w+1,1,(i)=>i<=cx-w+(w>1?1:0)?bk[3]:i>=cx+w?bk[1]:bk[2]);}
    o.l(-3,1,-7,2,bk[1]);o.l(3,1,7,2,bk[1]);o.l(0,-8,-6,-13,bk[2]);o.l(-4,-11,-8,-11,bk[1]);o.l(-6,-13,-7,-15,bk[1]);o.l(0,-10,6,-14,bk[2]);o.l(4,-13,8,-13,bk[1]);o.l(1,-12,1,-17,bk[2]);o.l(1,-15,3,-17,bk[1]);
    const ey=bo?'#ffffff':fl===1?'#b6ffcf':'#7bc950';o.s(-1,-6,ey);o.s(1,-6,ey);o.r(-1,-4,3,bo?2:1,'#1a0f24');
    o.s(7,-12,'#5f5a6b');o.r(6,-11,3,1,'#5f5a6b');o.r(6,-10,3,2,fl===2?'#fff6b8':'#d9ffb0');o.s(7,-10,fl===0?'#a6dc7f':'#ffffff');o.r(6,-8,3,1,'#5f5a6b');
    o.r(-10,-2,3,3,(i,j)=>j===-2?'#c9c3d4':i===-10?'#c9c3d4':'#8f8a99');o.s(-9,-3,'#c9c3d4');o.s(-9,-1,'#5f5a6b');return o.m;});
   if(!RMO||1){const a=t*1.4,gx=x+Math.round(Math.cos(a)*7)*Q,gy=y-Math.round(13+Math.sin(a*2)*2)*Q;c.save();c.globalAlpha*=.75;orSpr(c,gx,gy,Q,fst(t,3)%2?ORGH:ORGH2,{w:'#efeaff',k:'#3b2a6a'},'#6b5a85');c.restore();}}},
 /* Chameleon Plum: a plum tree whose plums shift colour; a chameleon on its branch slowly changes colour with them, its tail curled. When a Chameleon fruit drops its eye swivels to it; when the fruit settles, it flashes the colour and flicks its tongue */
 cplum:{tick(s,g,dt){if(s.tg>0)s.tg-=dt;},ev(s,n,o,A,g){if(!(s.p>0))return;if(n==='vcham'){s.tg=.5;orRing(A,o.x,o.y,o.r,o.r*1.6,.4,'#2fa84f');}else if(n==='vdrop'&&o.sp==='cham')s.tg=.3;},
  dio(c,g,s,t,x,y,Q){const H=['#7bc950','#ffd43b','#fb8500','#ff6b9a','#8e44ec','#4cc9f0'],hk=RMO?0:fst(t,1.5)%6,tg=s.tg>0?1:0;
   fzC(c,'CP2'+hk,x,y,Q,()=>{const o=gpN();o.r(-1,-10,3,11,(i)=>i===-1?'#a9713a':'#6e4420');o.l(0,-8,-6,-12,'#6e4420');o.l(1,-9,7,-11,'#6e4420');
    o.e(-5,-14,5,3.4,gpSh(-6,-15,5,3.4,['#1f6b2a','#38862a','#7bc950','#b6e36a']));o.e(4,-15,5,3.6,gpSh(3,-16,5,3.6,['#1f6b2a','#38862a','#7bc950','#b6e36a']));o.e(0,-18,4,2.6,gpSh(-1,-19,4,2.6,['#1f6b2a','#38862a','#7bc950','#b6e36a']));
    [[-7,-12],[-3,-15],[3,-13],[6,-16],[0,-17],[-5,-17]].forEach(([i,j],k)=>{const cl=['#6b2a8a','#8e44ec','#c77dff'][(k+hk)%3];o.s(i,j,cl).s(i+1,j,cl).s(i,j+1,'#3b1a52').s(i+1,j+1,'#4a1f6b');o.s(i,j,k%2?'#e0b8ff':cl);});return o.m;});
   const bx=x+9*Q,by=y-11*Q,G=H[hk],GD=['#38862a','#c98a00','#c05600','#c0396a','#5f2a9a','#1592c4'][hk],look=tg?'k.':'.k';
   orSpr(c,bx,by-2*Q,Q,['...GGG..........','..GgggGGGG......','.Gg'+(tg?'kw':'wk')+'gggggGG....','.Ggkk'+'ggggggGG..t',(tg?'rr':'.G')+'ggggGgggggGG.t','...GgGgggGgGgGtt','....G.G...G.G...'],{g:G,G:GD,w:'#ffffff',k:'#1f1430',t:GD,r:'#e63946'});}},
 /* Glasshouse Graft: a bell-jar cloche on a board over a grafted sapling, a glint sweeping its glass. When a Glass fruit drops the glass rings; when one shatters, the cloche flashes and a crack star marks the spot */
 ggraft:{tick(s,g,dt){if(s.fl>0)s.fl-=dt;},ev(s,n,o,A,g){if(!(s.p>0))return;if(n==='vglass'){s.fl=.5;const Q=orQ(g);for(let k=0;k<8;k++){const a=k/8*6.283,v=110+Math.random()*80;A.add({k:'sq',x:o.x,y:o.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,g:420,T:.7,col:k%2?'#e8fbff':'#8fd8ff',s:1.2,ly:1});}orRing(A,o.x,o.y,o.r*.6,o.r*1.5,.35,'#8fd8ff');}else if(n==='vdrop'&&o.sp==='glass')s.fl=.25;},
  dio(c,g,s,t,x,y,Q){const gl=RMO?-9:fst(t,7)%14-3,fl=s.fl>0?1:0;
   fzC(c,'GG'+gl+fl,x,y,Q,()=>{const o=gpN();o.r(-6,0,13,1,'#a9713a');o.r(-6,1,13,1,'#6e4420');o.r(0,-6,1,6,'#6e4420');o.r(-1,-3,3,1,'#fb8500');o.s(-1,-2,'#e09600');o.e(0,-8,2.4,1.6,gpSh(-1,-9,2.4,1.6,['#1f6b2a','#38862a','#7bc950','#b6e36a']));o.e(-2,-6,1.2,.8,'#7bc950');o.e(2,-5,1.2,.8,'#38862a');
    o.e(0,-6,5.5,6.5,(i,j)=>{if(j>-1)return 0;const e=((i)/5.5)**2+((j+6)/6.5)**2;return e>.62?(i<0?'#e8fbff':'#8fd8ff'):0;});o.r(-1,-14,3,1,'#8fd8ff');o.s(0,-15,'#e8fbff');
    for(let j=-12;j<=-1;j++){const i=j-gl;if(Math.abs(i)<=5&&o.g(i,j))o.s(i,j,'#ffffff');}if(fl)o.e(0,-6,5.5,6.5,(i,j)=>j>-1?0:(((i)/5.5)**2+((j+6)/6.5)**2>.62?'#ffffff':0));return o.m;});
   c.save();c.globalAlpha*=.28;for(let j=-12;j<=-1;j++)for(let i=-4;i<=4;i++)if((i/4.6)**2+((j+6)/5.6)**2<1&&!(Math.abs(i)<=2&&j>-11&&j<-1&&(i===0||j>-10)))fxR(c,x+i*Q,y+j*Q,Q,'#e8fbff');c.restore();}},
 /* Twin Stem: two stems twisted round each other, a golden fruit on each, over a straw nest with a big egg whose gold seam glints. When a Double Yolk pulls a fruit in, the egg wobbles and a gold thread runs from the pulled fruit to the new one */
 tstem:{tick(s,g,dt){if(s.wb>0)s.wb-=dt;},ev(s,n,o,A,g){if(!(s.p>0))return;if(n==='vyolk'){s.wb=.5;const f=o.f,q=o.o;A.add({x:o.x,y:o.y,T:.45,ly:1,d:(c,p,g2)=>{if(!f||!q)return;const Q=orQ(g2),n2=Math.max(2,Math.round(Math.hypot(f.x-q.x,f.y-q.y)/Q));for(let k=0;k<=n2;k+=2)fxR(c,q.x+(f.x-q.x)*k/n2,q.y+(f.y-q.y)*k/n2,Q,(k/2+fst(p.t,16))%2?'#ffd43b':'#fff6b8');}});A.add({k:'star',x:o.x,y:o.y-o.r,T:.5,col:'y'});}else if(n==='vdrop'&&o.sp==='yolk')s.wb=.3;},
  dio(c,g,s,t,x,y,Q){const wb=s.wb>0&&!RMO?(fst(s.wb,14)%2?1:-1):0,gs=RMO?0:fst(t,3)%6;
   fzC(c,'TS'+wb+gs,x,y,Q,()=>{const o=gpN();for(let j=-1;j>=-13;j--){const a=Math.round(Math.sin(j*.55)*1.6);o.s(a,j,'#38862a');o.s(-a,j,j%2?'#7bc950':'#5a8f29');}o.e(-3,-6,1.6,.8,'#7bc950');o.e(3,-9,1.6,.8,'#38862a');
    for(const[i,j]of[[-2,-15],[2,-15]])o.e(i,j,1.6,1.6,gpSh(i-.5,j-.5,1.6,1.6,['#c98a00','#e09600','#ffd43b','#fff6b8']));o.s(-2,-17,'#6e4420');o.s(2,-17,'#6e4420');
    o.e(4+wb*.5,-2,2,2.6,(i,j)=>i===Math.round(4+wb*.5)?(j===-2-gs+3?'#ffffff':'#ffd43b'):i<4?'#ffffff':'#e3e0ea');o.r(1,0,7,1,'#e09600');o.r(2,1,5,1,'#a9713a');o.s(1,-1,'#e09600');o.s(7,-1,'#c98a00');return o.m;});}},
 /* Bramble Hedge: a long thorny hedge along the horizon with blackberries and white flowers. When a Thorny fruit drops the hedge rustles; when one pops a fruit, a thorn flies from the hedge to the burst */
 bhedge:{tick(s,g,dt){if(s.rs>0)s.rs-=dt;},ev(s,n,o,A,g){if(!(s.p>0))return;const Q=orQ(g),[x,y0]=orPos(A,g,'bhedge');if(n==='vdrop'&&o.sp==='thorn')s.rs=.4;else if(n==='vthorn'&&o.l>=0){s.rs=.4;orGo(A,x,y0-4*Q,o.tx,o.ty,.3,(c,X,Y)=>{fxR(c,X,Y,Q,'#1d2a0c');fxR(c,X+Q,Y,Q,'#6f9a2c');fxR(c,X+2*Q,Y,Q,'#d8e8a0');},{h:20});A.add({k:'star',x:o.tx,y:o.ty,T:.45,col:'r',dl:.3});orLeaf(A,o.tx,o.ty,6,['#4f7a1f','#3a1f4a','#7bc950'],{v:90,dl:.3});}},
  dio(c,g,s,t,x,y,Q){const rs=s.rs>0&&!RMO?fst(s.rs,12)%2:0;
   fzC(c,'BH'+rs,x,y,Q,()=>{const o=gpN(),gr=['#1f4a1a','#2f6a22','#4f8a2a','#7bc950'];for(let i=-12;i<=12;i++){const h=Math.round(5+1.4*Math.sin(i*.9)+Math.sin(i*.37+1));for(let j=0;j>-h;j--){const u=(j+h)/h;o.s(i+(rs&&j<-h+2?1:0),j,u<.25?gr[3]:u<.55?gr[2]:(i+j)%3?gr[1]:gr[0]);}
     if(i%3===0)o.s(i+(rs?1:0),-h,'#a9713a');if(i%4===1){o.s(i,-h-1,'#6e4420');}}
    for(const[i,j]of[[-9,-3],[-4,-4],[2,-3],[7,-4],[10,-2],[-1,-2]]){o.s(i,j,'#3a1f4a').s(i+1,j,'#5a2a6a').s(i,j+1,'#2a1035').s(i+1,j+1,'#3a1f4a');o.s(i,j,'#a070c0');}for(const[i,j]of[[-6,-5],[5,-6],[0,-5],[11,-4]])o.s(i,j,'#ffffff');o.r(-12,1,25,1,'#38862a');return o.m;});}},
 /* Balloon Vine: a vine climbing a garden arch with three balloons tied on, bobbing. When a Balloon drops, one unties and drifts up into the jar; when a Balloon pops, the others jolt. A new balloon grows back */
 bvine:{tick(s,g,dt){if(s.gn>0)s.gn-=dt;if(s.jt>0)s.jt-=dt;},ev(s,n,o,A,g){if(!(s.p>0))return;const Q=orQ(g),[x,y0]=orPos(A,g,'bvine');if(n==='vdrop'&&o.sp==='balloon'){s.gn=2;const bx=x+4*Q,by=y0-17*Q;A.add({x:bx,y:by,vx:8,vy:-40,g:-30,T:2.2,fa:.6,sw:Q*2,sf:2,ph:0,ly:0,d:(c,q,g2,t2,x2)=>{orSpr(c,x2,q.y,Q,ORBL,{b:'#e63946',h:'#ffffff',k:'#7a0f1a'});for(let k=1;k<5;k++)fxR(c,x2+((k+fst(t2,4))%2?0:Q),q.y+(3+k)*Q,Q,'#8f8a99');}});}else if(n==='vpop')s.jt=.4;},
  dio(c,g,s,t,x,y,Q){fzC(c,'BV',x,y,Q,()=>{const o=gpN();for(const ax of[-5,5]){o.r(ax,-12,1,13,(i)=>'#a9713a');o.s(ax,-12,'#e09600');}o.r(-5,-13,11,1,'#6e4420');o.r(-4,-14,9,1,'#a9713a');
    for(let j=0;j>=-13;j--){const i=-5+Math.round(Math.sin(j*.8))+(j<-12?Math.round((-12-j)*3):0);o.s(i+1,j,'#38862a');if(j%3===0)o.e(i+2,j,1.2,.7,'#7bc950');}for(let i=-4;i<=4;i+=2)o.e(i,-14,1,.7,i%4?'#38862a':'#7bc950');o.r(-6,1,13,1,'#6e4420');return o.m;});
   const C=['#e63946','#ffd43b','#4cc9f0'],D=['#7a0f1a','#c98a00','#1592c4'],jt=s.jt>0&&!RMO?(fst(s.jt,16)%2?Q:-Q):0;for(let k=0;k<3;k++){if(k===1&&s.gn>0&&s.gn>.6)continue;const bx=x+(-3+k*3.5)*Q,b0=RMO?0:Math.round(Math.sin(t*2.2+k*1.7)),by=y-(17+b0+(k===1?1:0))*Q,gr=k===1&&s.gn>0?Math.max(.3,1-s.gn/.6):1;
    for(let q=0;q<3;q++)fxR(c,bx+(q===1&&b0>0?Q:0)+jt,by+(3+q)*Q,Q,'#8f8a99');c.save();if(gr<1){c.translate(bx,by);c.scale(gr,gr);c.translate(-bx,-by);}orSpr(c,bx+jt,by,Q,ORBL,{b:C[k],h:'#ffffff',k:D[k]});c.restore();}}},
 /* Seedpod Tree: a tree hung with fat pods; now and then one splits and a winged seed spins down. When a Seedpod merges, a pod bursts and a seed spins out to where the Cherry landed */
 podt:{tick(s,g,dt){if(s.sp>0)s.sp-=dt;},ev(s,n,o,A,g){if(!(s.p>0))return;const Q=orQ(g),[x,y0]=orPos(A,g,'podt');if(n==='vpod'){s.sp=.6;orGo(A,x+3*Q,y0-12*Q,o.tx,o.y,.6,(c,X,Y,u)=>orSpr(c,X,Y,Q,ORSD[fst(u*3,4)%2],{l:'#c9a86a',s:'#6e4420'}),{h:30});orLeaf(A,x+3*Q,y0-12*Q,6,['#a9713a','#7bc950','#f2deb0'],{v:70});}else if(n==='vdrop'&&o.sp==='pod')s.sp=.3;},
  dio(c,g,s,t,x,y,Q){const sp=s.sp>0?1:0,sw=RMO?0:fst(t,2)%2;
   fzC(c,'PD'+sp+sw,x,y,Q,()=>{const o=gpN();o.r(-1,-9,3,10,(i)=>i===-1?'#a9713a':'#6e4420');o.l(0,-7,-5,-11,'#6e4420');o.l(1,-8,6,-12,'#6e4420');o.l(-2,1,-4,1,'#6e4420');o.l(2,1,4,1,'#6e4420');
    o.e(-4,-13,5,3.2,gpSh(-5,-14,5,3.2,['#2f5a1a','#4f8a2a','#7bc950','#b6e36a']));o.e(4,-14,5,3.4,gpSh(3,-15,5,3.4,['#2f5a1a','#4f8a2a','#7bc950','#b6e36a']));o.e(0,-17,4,2.4,gpSh(-1,-18,4,2.4,['#2f5a1a','#4f8a2a','#7bc950','#b6e36a']));
    [[-6,-10],[-2,-9],[3,-10],[6,-11]].forEach(([i,j],k)=>{const sw2=k%2?sw:-sw*0,op=sp&&k===2;o.s(i+sw2,j,'#6e4420');o.r(i-1+sw2,j+1,3,3,(a,b)=>(a===i-1+sw2||a===i+1+sw2)&&(b===j+1||b===j+3)?0:a===i-1+sw2?'#b6c86a':'#7a8a2a');if(op){o.s(i+sw2,j+2,'#3a200c');o.s(i+sw2,j+3,'#f2deb0');}else o.s(i+sw2,j+2,'#6e4420');});return o.m;});
   if(!RMO){const u=(t*.35)%1,sx=x+(-2+Math.sin(u*9)*3)*Q,sy=y-(9-u*9)*Q;if(u<.95)orSpr(c,sx,sy,Q,ORSD[fst(t,4)%2],{l:'#c9a86a',s:'#6e4420'});}}},
 /* Late Harvest: a tipped crate in the field spilling overripe fruit, a pitchfork stuck beside it, fruit flies buzzing. When an Overripe fruit drops, flies follow it; when it ripens, they swarm round it */
 lateh:{tick(s,g,dt){if(s.bz>0)s.bz-=dt;},ev(s,n,o,A,g){if(!(s.p>0))return;const Q=orQ(g),[x,y0]=orPos(A,g,'lateh');if(n==='vripe'||n==='vdrop'&&o.sp==='ovr'){s.bz=.6;const N=n==='vripe'?5:2;for(let k=0;k<N;k++){const ph=k*1.3;A.add({x:o.x,y:o.y,T:1.6,ly:1,dl:k*.05,d:(c,q)=>{const a=q.t*7+ph,X=o.x+Math.cos(a)*(o.r+2*Q)+0*x,Y=o.y-o.r*.6+Math.sin(a*1.4)*2*Q;fxR(c,X,Y,Q,'#2a1608');fxR(c,X+(fst(q.t,14)%2?-Q:Q),Y-Q,Q,'#e8f4ff');}});}if(n==='vripe')A.add({k:'star',x:o.x,y:o.y-o.r,T:.45,col:'r'});}},
  dio(c,g,s,t,x0,y,Q){const x=x0-2*Q;fzC(c,'LH',x,y,Q,()=>{const o=gpN();o.r(-7,-4,9,5,(i,j)=>j===-4||j===0?'#6e4420':i%3===0?'#6e4420':'#a9713a');o.l(-7,-4,2,1,'#6e4420');o.r(-8,1,16,1,'#5a8f29');
    o.l(6,0,8,-11,'#a9713a');o.r(6,-13,5,1,'#8f8a99');for(const i of[6,8,10])o.r(i,-15,1,2,'#c9c3d4');return o.m;});
   for(const[i,j,l,k]of[[-5,-7,4,0],[-1,-6,2,1],[3,-2,5,2],[-7,-8,1,3],[1,-8,3,4]]){const X=x+i*Q,Y=y+j*Q,r=2*Q;drawFruit(c,X,Y,r,l);drawSp(c,{sp:'ovr',l,x:X,y:Y,ov:1,seed:k*.2},X,Y,r,t);}
   const N=s.bz>0?4:2;for(let k=0;k<N;k++){const a=(RMO?0:t)*(3+k)+k*2,X=x+Math.round(Math.cos(a)*5-1)*Q,Y=y-Math.round(9+Math.sin(a*1.6)*2)*Q;fxR(c,X,Y,Q,'#2a1608');fxR(c,X+(RMO||fst(t,14+k)%2?-Q:Q),Y-Q,Q,'#e8f4ff');}}},
 /* Monstera (v1.161): a monstera in a terracotta pot, three split leaves swaying at 8 fps; the leaves tear one more hole when the cap is raised again (Late Harvest or Old Henhouse too). An Overripe fruit growing: the top leaf rolls up and unfurls again in three steps, with a flash of light green */
 monst:{tick(s,g,dt){if(s.uf>0)s.uf-=dt;},ev(s,n,o,A,g){if(!(s.p>0)||n!=='vripe')return;s.uf=.6;const Q=orQ(g),[x,y]=orPos(A,g,'monst');for(let k=0;k<5;k++)A.add({k:'sq',x:x+(Math.random()-.5)*8*Q,y:y-14*Q+(Math.random()-.5)*4*Q,vy:-30-Math.random()*30,T:.7,col:k%2?'#b6e36a':'#e8f7c4',s:1,fa:.4,P:Q});},
  dio(c,g,s,t,x,y,Q){const sw=RMO?0:fst(t,8)%4,u=s.uf>0?Math.min(3,Math.floor((.6-s.uf)/.2)):3,ho=s.l.lh?2:1,fl=s.uf>0&&fst(t,12)%2;
   fzC(c,'MO'+sw+u+ho+(fl?1:0),x,y,Q,()=>{const o=gpN(),rmp=fl?['#38862a','#7bc950','#b6e36a','#e8f7c4']:['#1f6b2a','#38862a','#7bc950','#b6e36a'],dx=[0,1,0,-1][sw];
    const leaf=(cx,cy,rx,ry,d,h)=>{o.e(cx,cy,rx,ry,gpSh(cx,cy,rx,ry,rmp));const X=k=>Math.round(cx+d*k),Y=Math.round(cy);o.s(X(rx+1),Y,rmp[1]).s(X(rx+1),Y-1,rmp[2]).s(X(rx+2),Y-1,rmp[1]);o.d(X(-rx),Y); /* a pointed tip, a notch where the stem joins */
     o.l(X(-rx+1),Y,X(rx),Y,'#1f6b2a'); /* the midrib */
     for(const[k,sg]of[[-rx*.45,-1],[rx*.05,1],[rx*.5,-1],[-rx*.2,1],[rx*.3,-1],[rx*.75,1]]){const i=X(k);for(let j=Y+sg*2;Math.abs(j-Y)<=ry+1;j+=sg)o.d(i,j);} /* slits from the edge to near the midrib, alternating top and bottom */
     if(h>0)o.d(X(-rx*.6),Y+1);if(h>1)o.d(X(rx*.55),Y-1);};
    o.l(0,-5,-5+dx,-9,'#38862a');o.l(1,-5,6,-12+(sw===1?-1:0),'#38862a');o.l(0,-5,dx,-14,'#1f6b2a');
    leaf(-7+dx,-9,5,3.5,-1,ho);leaf(7,-12+(sw===1?-1:0),5,3.5,1,ho);
    if(u>=3)leaf(dx,-17,4.5,3,sw<2?1:-1,ho);else if(u===2)leaf(dx,-17,2.6,3,1,0);else if(u===1)o.r(dx,-20,2,5,(i,j)=>i===dx?'#7bc950':'#38862a');else o.r(dx,-18,1,4,'#7bc950');
    o.r(-5,-5,11,1,'#d9805a').r(-4,-4,9,1,'#4a2c14');o.r(-4,-3,9,4,(i,j)=>i>=2?'#a84a2a':i<=-3?'#e08a62':'#c8643c');o.r(-3,1,7,1,'#7a3218');o.s(-3,-2,'#f0a882');return o.m;});}}
});
/* v1.135 the size boosters (batch 2): pieces of the Orchard diorama. Each shows the fruit it makes drop more often, and reacts when that fruit is dropped (the engine's drop event carries l) */
const ORL=['#1f6b2a','#38862a','#7bc950','#b6e36a'],ORR=['#a3202c','#e63946','#ff6b6b','#ffd0d0'],ORPu=['#3b1a52','#6b3fb0','#8e44ec','#c77dff'],ORY=['#c98a00','#e09600','#ffd43b','#fff6b8'],ORO=['#c05600','#fb8500','#ffa94d','#ffe0b8'],ORPe=['#5a8f29','#a8c94a','#d4e86a','#f2f9c0'],
 orBo=(s,dt)=>{if(s.bo>0)s.bo-=dt;},
 orHit=(l0,col)=>function(s,n,o,A,g){if(!(s.p>0)||n!=='drop'||o.l!==l0||o.y==null)return;s.bo=.5;A.add({k:'star',x:o.x,y:o.y-o.r,T:.45,col});if(this.fall)this.fall(s,o,A,g);},
 /* a fruit falling off a piece's tree to the ground and bouncing once: the cells at (i,j) from the piece's foot */
 orDrop=(A,id,g,i,j,ramp,T=.7)=>{const Q=orQ(g);A.add({x:0,y:0,T,ly:0,d:(c,q,g2)=>{const[x,y]=orPos(A,g2,id),u=Math.min(1,q.t/T),k=u<.6?u/.6:1,b=u<.6?0:Math.sin((u-.6)/.4*Math.PI)*2,Y=fq(y+(j+(-1-j)*k*k)*Q-b*Q,Q),X=fq(x+(i+(u>.6?(u-.6)*5:0))*Q,Q);c.globalAlpha*=.8;fxR(c,X,Y,Q,ramp[1]);fxR(c,X+Q,Y,Q,ramp[1]);fxR(c,X,Y-Q,Q,ramp[2]);fxR(c,X+Q,Y-Q,Q,ramp[1]);fxR(c,X,Y-Q,Q,ramp[3]);}});};
Object.assign(ORP,{espal:[.12,19],runner:[.24,23],lterr:[.36,21],scrump:[.42,20],mulch:[.5,13],oblos:[.6,17],vineyd:[.68,21],valen:[.84,17],brom:[.9,17]});
Object.assign(FXS,{
 /* Strawberry Runners: a strawberry plant with berries hanging, runners arching out to a baby plant each side. A Strawberry dropped: the plant bobs and the berries glint */
 runner:{tick(s,g,dt){orBo(s,dt);},ev:orHit(1,'r'),
  dio(c,g,s,t,x,y,Q){const bo=s.bo>0?1:0,sw=RMO?0:fst(t,2)%2;
   fzC(c,'RN'+bo+sw,x,y,Q,()=>{const o=gpN();for(const d of[-1,1]){for(let k=0;k<=7;k++)o.s(d*(3+k),-1-Math.round(Math.sin(k/7*Math.PI)*3),k%2?'#5a8f29':'#7bc950');o.e(d*10,-2,1.8,1.3,gpSh(d*10-.5,-2.5,1.8,1.3,ORL));o.s(d*10,-4,'#7bc950');}
    o.e(0,-5-bo,3.4,2.4,gpSh(-1,-6,3.4,2.4,ORL));o.e(-2+sw,-7-bo,2,1.6,gpSh(-3,-8,2,1.6,ORL));o.e(2,-8-bo,2,1.6,gpSh(1,-9,2,1.6,ORL));o.r(-1,-3,3,3,'#38862a');
    for(const[i,j]of[[-4,-3],[2,-2],[-1,-1]]){o.s(i+1,j-1,'#38862a');o.r(i,j,3,2,(a,b)=>b===j&&a===i?(bo?'#ffffff':ORR[2]):a===i+2?ORR[0]:ORR[1]);o.s(i+1,j+2,ORR[0]);o.s(i+1,j+1,'#ffd43b');}return o.m;});}},
 /* Vineyard: two posts and a wire, the vine along it, three bunches of grapes hanging. A Grape dropped: the bunches swing */
 vineyd:{tick(s,g,dt){orBo(s,dt);},ev:orHit(2,'P'),
  dio(c,g,s,t,x,y,Q){const sw=s.bo>0&&!RMO?(fst(s.bo,10)%2?1:-1):0;
   fzC(c,'VY'+sw,x,y,Q,()=>{const o=gpN();for(const px of[-9,9]){o.r(px,-11,2,11,(i)=>i===px?'#a9713a':'#6e4420');o.r(px-1,-12,4,1,'#6e4420');}o.r(-8,-10,17,1,'#8f8a99');
    for(let i=-8;i<=8;i++){o.s(i,-11+(i%3===0?-1:0),i%2?'#38862a':'#5a8f29');if(i%4===0)o.e(i,-12,1.4,1,gpSh(i-.5,-12.5,1.4,1,ORL));}
    for(const bx of[-5,0,5]){const X=bx+sw,rows=[3,3,2,1];o.s(bx,-9,'#5a8f29');rows.forEach((w,r)=>{for(let k=0;k<w;k++){const i=X-1+k+(w<3?(w===1?1:0):0)+(r===2?0:0),j=-8+r;o.s(i,j,(k+r)%2?ORPu[1]:ORPu[2]);}});o.s(X-1,-8,ORPu[3]);o.s(X+1,-7,ORPu[0]);}return o.m;});}},
 /* Lemon Terrace: three stone terraces climbing to the right, a lemon tree on the upper two. A Lemon dropped: the lemons glint */
 lterr:{tick(s,g,dt){orBo(s,dt);},ev:orHit(3,'y'),
  dio(c,g,s,t,x,y,Q){const bo=s.bo>0?1:0;
   fzC(c,'LT'+bo,x,y,Q,()=>{const o=gpN(),st=[[-10,-3,2],[-3,3,5],[4,10,8]];for(const[a,b,h]of st){o.r(a,-h,b-a+1,h,(i,j)=>j===-h?'#7bc950':j===-h+1?'#5a8f29':((j+h)%3===2||(i+(Math.floor((j+h)/3)%2)*2)%4===0)?'#a8977a':'#c9b79c');}
    for(const[tx,h]of[[0,5],[7,8]]){o.r(tx,-h-4,1,4,'#6e4420');o.e(tx,-h-6,3,2.2,gpSh(tx-1,-h-7,3,2.2,ORL));for(const[i,j]of[[-2,-5],[1,-6],[2,-4]]){o.s(tx+i,-h+j,ORY[2]);o.s(tx+i,-h+j+1,ORY[1]);if(bo)o.s(tx+i,-h+j,'#ffffff');}}
    o.r(-8,-4,1,2,'#6e4420');o.e(-8,-5,1.6,1.2,gpSh(-8.5,-5.5,1.6,1.2,ORL));return o.m;});}},
 /* Orange Blossom: an orange tree white with blossom, two oranges, petals drifting down. An Orange dropped: a puff of petals at the fruit */
 oblos:{tick(s,g,dt){orBo(s,dt);},ev(s,n,o,A,g){if(!(s.p>0)||n!=='drop'||o.l!==4||o.y==null)return;s.bo=.5;for(let k=0;k<8;k++){const a=k/8*6.283,v=50+Math.random()*50;A.add({k:'sq',x:o.x,y:o.y-o.r*.6,vx:Math.cos(a)*v,vy:Math.sin(a)*v-40,g:90,T:.9,col:k%2?'#ffffff':'#ffd0dc',s:1,dr:1.5,ly:1});}},
  dio(c,g,s,t,x,y,Q){const bo=s.bo>0?1:0;
   fzC(c,'OB'+bo,x,y,Q,()=>{const o=gpN();o.r(-1,-7,2,7,(i)=>i===-1?'#a9713a':'#6e4420');o.l(0,-5,-3,-8,'#6e4420');o.l(0,-6,3,-9,'#6e4420');o.e(0,-11,6,4.4,gpSh(-2,-13,6,4.4,ORL));
    for(let k=0;k<22;k++){const i=Math.round((fhs(k,7)-.5)*11),j=-11+Math.round((fhs(k,9)-.5)*8);if(o.g(i,j))o.s(i,j,k%3?'#ffffff':'#ffd0dc');}for(const[i,j]of[[-3,-9],[3,-10]]){o.s(i,j,ORO[1]);o.s(i+1,j,ORO[0]);o.s(i,j-1,bo?'#ffffff':ORO[2]);o.s(i+1,j-1,ORO[1]);}return o.m;});
   if(!RMO){c.save();c.globalAlpha*=.8;for(let k=0;k<3;k++){const u=((t*.35+k/3)%1),i=Math.round((fhs(k,3)-.5)*10+Math.sin(t*2+k)*1.5),j=-8+Math.round(u*8);fxR(c,x+i*Q,y+j*Q,Q,k%2?'#ffffff':'#ffd0dc');}c.restore();}}},
 /* Valencia Grove: a round orange tree heavy with oranges. An Orange dropped: one falls off the tree and bounces */
 valen:{tick(s,g,dt){orBo(s,dt);},ev:orHit(4,'y'),fall(s,o,A,g){orDrop(A,'valen',g,Math.round((Math.random()-.5)*8),-11,ORO);},
  dio(c,g,s,t,x,y,Q){fzC(c,'VG',x,y,Q,()=>{const o=gpN();o.r(-1,-8,3,8,(i)=>i===-1?'#a9713a':i===1?'#4a2c14':'#6e4420');o.r(-2,-1,5,1,'#6e4420');o.e(0,-12,6.5,5,gpSh(-2,-14,6.5,5,['#14512a','#1f6b2a','#38862a','#7bc950']));
    for(const[i,j]of[[-4,-13],[-1,-15],[3,-14],[4,-11],[-3,-10],[1,-11],[-5,-11],[2,-9]]){o.s(i,j,ORO[1]);o.s(i+1,j,ORO[0]);o.s(i,j-1,ORO[2]);o.s(i+1,j-1,ORO[1]);}return o.m;});}},
 /* Scrumping: an apple tree behind a dry-stone wall, a ladder leaning on it and a sack of apples on this side. An Apple dropped: the sack wriggles and an apple falls */
 scrump:{tick(s,g,dt){orBo(s,dt);},ev:orHit(5,'r'),fall(s,o,A,g){orDrop(A,'scrump',g,-3+Math.round(Math.random()*4),-12,ORR);},
  dio(c,g,s,t,x,y,Q){const wg=s.bo>0&&!RMO?(fst(s.bo,12)%2?1:-1):0;
   fzC(c,'SC'+wg,x,y,Q,()=>{const o=gpN();o.r(-3,-9,2,9,(i)=>i===-3?'#a9713a':'#6e4420');o.e(-2,-12,5.5,4,gpSh(-4,-14,5.5,4,ORL));for(const[i,j]of[[-5,-12],[-1,-14],[1,-11],[-3,-10],[2,-13]]){o.s(i,j,ORR[1]);o.s(i,j-1,ORR[2]);o.s(i+1,j,ORR[0]);}
    o.l(3,-1,6,-12,'#a9713a');o.l(5,-1,8,-12,'#6e4420');for(let k=2;k<11;k+=3)o.r(4+Math.round(k*.27),-k,2,1,'#c98a50');
    o.r(-9,-3,15,3,(i,j)=>(i+(j+3)*2)%4===0?'#8f8a99':j===-3?'#e3e0ea':'#c9c3d4');
    const sx=8+wg;o.e(sx,-2,2.4,2.2,gpSh(sx-1,-3,2.4,2.2,['#6e4420','#a9713a','#c98a50','#e8c48a']));o.r(sx-1,-5,3,1,'#6e4420');o.s(sx,-6,ORR[1]);o.s(sx+1,-6,ORR[0]);o.s(sx,-7,ORR[2]);return o.m;});}},
 /* Pear Espalier: a pear tree trained flat on a brick wall, its arms in tiers, pears hanging from them. A Pear dropped: a pear falls off the wall */
 espal:{tick(s,g,dt){orBo(s,dt);},ev:orHit(6,'g'),fall(s,o,A,g){orDrop(A,'espal',g,[-5,4,-3][Math.floor(Math.random()*3)],-9,ORPe);},
  dio(c,g,s,t,x,y,Q){const bo=s.bo>0?1:0;
   fzC(c,'ES'+bo,x,y,Q,()=>{const o=gpN();o.r(-8,-15,17,15,(i,j)=>{const r=j+15,m=r%3===2||((i+8+(Math.floor(r/3)%2)*2)%4===3);return m?'#e8d3c0':(i+j)%5===0?'#c0504a':'#d97a6c';});o.r(-9,-16,19,1,'#8f8a99');o.r(-9,-17,19,1,'#c9c3d4');
    o.r(0,-14,1,14,'#6e4420');for(const j of[-4,-8,-12]){o.r(-6,j,13,1,'#6e4420');o.s(-7,j-1,'#6e4420');o.s(7,j-1,'#6e4420');for(let i=-6;i<=6;i+=3){o.s(i,j-1,'#7bc950');o.s(i+1,j-1,'#38862a');}}
    for(const[i,j]of[[-5,-7],[4,-7],[-3,-3],[3,-11],[-4,-11]]){o.s(i,j,ORPe[2]);o.r(i-1,j+1,2,1,ORPe[1]);o.s(i+1,j+1,ORPe[0]);o.s(i,j-1,'#6e4420');if(bo)o.s(i,j,'#ffffff');}return o.m;});}},
 /* Bromeliad Bed: a raised bed of spiky bromeliads with pink hearts and a pineapple growing in the middle. A Pineapple dropped: the hearts flush and the crown glints */
 brom:{tick(s,g,dt){orBo(s,dt);},ev:orHit(7,'y'),
  dio(c,g,s,t,x,y,Q){const bo=s.bo>0?1:0;
   fzC(c,'BR'+bo,x,y,Q,()=>{const o=gpN();for(const bx of[-5,5]){for(const[a,b,cl]of[[-3,-6,ORL[1]],[3,-6,ORL[1]],[-4,-4,ORL[2]],[4,-4,ORL[2]],[0,-7,ORL[3]],[-2,-7,ORL[2]],[2,-7,ORL[2]]])o.l(bx,-3,bx+a,-3+b+3,cl);o.s(bx,-4,bo?'#ffffff':'#ff4d8d');o.s(bx,-3,'#ff8fab');}
    o.e(0,-6,2.4,3,(i,j)=>(i+j)%2?ORY[1]:j<-7&&i<0?ORY[3]:ORY[2]);for(const[a,b]of[[0,-12],[-2,-11],[2,-11],[-1,-12],[1,-12]])o.l(0,-9,a,b,a?ORL[1]:ORL[2]);if(bo)o.s(0,-12,'#ffffff');
    o.r(-8,-2,17,2,(i,j)=>j===-2?'#a9713a':'#6e4420');o.s(-8,-3,'#6e4420');o.s(8,-3,'#6e4420');return o.m;});}},
 /* Rich Mulch: a steaming heap of dark mulch with a fork stuck in it and a worm poking its head out */
 mulch:{tick(s,g,dt){orBo(s,dt);},
  dio(c,g,s,t,x,y,Q){const wm=RMO?1:fst(t,1.2)%3;
   fzC(c,'ML'+wm,x,y,Q,()=>{const o=gpN();o.e(0,-1,6,3.6,(i,j)=>j>0?0:fhs(i,j)<.18?'#8a5a32':j<-3?'#6e4420':i<-2?'#5a3a20':'#3a2414');o.l(3,-11,2,-4,'#a9713a');o.r(1,-12,4,1,'#8f8a99');for(const i of[1,3,5])o.r(i,-14,1,2,'#c9c3d4');
    if(wm){o.r(-3,-4-wm,1,wm+1,'#ff8fab');o.s(-3,-5-wm,'#ff6b9a');o.s(-2,-5-wm,'#ff8fab');}return o.m;});
   if(!RMO){c.save();c.globalAlpha*=.45;for(let k=0;k<3;k++){const u=(t*.5+k/3)%1,i=-2+k*2+Math.round(Math.sin(t*2+k*2)),j=-5-Math.round(u*7);if(u<.85)fxR(c,x+i*Q,y+j*Q,Q,'#ffffff');}c.restore();}}}
});
/* v1.135 the second variant sources (batch 3): smaller pieces of the Orchard diorama, each reacting like its Uncommon partner */
const ORWS=['..b..','.bwb.','bwwwb','bwkwb','.bwb.'],ORWS2=['.b...','..bb.','bwwwb','bwkwb','.bwb.'];
Object.assign(ORP,{wisp:[.1,12],dfield:[.26,13],krose:[.36,14],sglass:[.47,9],ftrap:[.55,10],holly:[.65,14],sunf:[.77,15],squash:[.9,14]});
Object.assign(FXS,{
 /* Will-o'-Wisp: a marsh pool in the reeds with a wisp of blue-green fire bobbing over it. A Ghost dropped: the wisp flies into it; turning solid, a ring */
 wisp:{tick(s,g,dt){if(s.go>0)s.go-=dt;},ev(s,n,o,A,g){if(!(s.p>0))return;const Q=orQ(g),[x,y0]=orPos(A,g,'wisp');if(n==='vdrop'&&o.sp==='ghost'){s.go=.7;orGo(A,x,y0-9*Q,o.x,o.y,.6,(c,X,Y,u)=>{c.globalAlpha*=1-u*.3;orSpr(c,X,Y,Q,fst(u*6,2)%2?ORWS:ORWS2,{b:'#35c2b4',w:'#e8fff8',k:'#1f7fb0'},'#14606a');},{h:30});}else if(n==='vghost')orRing(A,o.x,o.y,o.r,o.r*1.7,.4,'#7fe8d8');},
  dio(c,g,s,t,x,y,Q){fzC(c,'WS',x,y,Q,()=>{const o=gpN();o.r(-5,0,11,1,(i)=>i<-1?'#b8f0e8':i>2?'#1f7f8a':'#4fb8b0');o.r(-4,1,9,1,(i)=>i<-2?'#7fe8d8':'#2a8f9a');o.s(-1,0,'#ffffff');for(const[i,h]of[[-6,8],[-3,6],[6,7]]){o.r(i,-h+2,1,h-2,(a,b)=>(a+b)%3?'#5a8f29':'#38862a');o.r(i,-h,1,2,'#6e4420');}o.s(-7,-3,'#7bc950');o.s(7,-2,'#7bc950');o.s(2,0,'#38862a');o.s(3,0,'#7bc950');return o.m;});
   if(!(s.go>0)){const b=RMO?0:Math.round(Math.sin(t*2.4)*1.5),sx=RMO?0:Math.round(Math.sin(t*.9)*2);orSpr(c,x+sx*Q,y-(9+b)*Q,Q,fst(t,6)%2?ORWS:ORWS2,{b:'#35c2b4',w:'#e8fff8',k:'#1f7fb0'},'#14606a');}}},
 /* Dandelion Field: three dandelion clocks, seeds drifting off them. A Balloon dropped: a puff of seeds flies to it; it pops, a burst of fluff */
 dfield:{tick(s,g,dt){},ev(s,n,o,A,g){if(!(s.p>0))return;const Q=orQ(g),[x,y0]=orPos(A,g,'dfield');if(n==='vdrop'&&o.sp==='balloon'){for(let k=0;k<4;k++)orGo(A,x+(k-1.5)*3*Q,y0-9*Q,o.x+(k-1.5)*6,o.y-o.r,.7,(c,X,Y,u)=>{c.globalAlpha*=1-u*.5;fxR(c,fq(X,Q),fq(Y,Q),Q,'#ffffff');fxR(c,fq(X,Q),fq(Y,Q)+Q,Q,'#8f8a99');},{h:24,dl:k*.06});}else if(n==='vpop')for(let k=0;k<8;k++){const a=k/8*6.283;A.add({k:'sq',x:o.x,y:o.y,vx:Math.cos(a)*70,vy:Math.sin(a)*70-30,g:40,T:.9,col:'#ffffff',s:1,ly:1});}},
  dio(c,g,s,t,x,y,Q){fzC(c,'DF',x,y,Q,()=>{const o=gpN();for(const[i,h]of[[-4,8],[1,11],[5,7]]){o.r(i,-h+2,1,h-2,'#5a8f29');o.e(i,-h,2.3,2.3,(a,b)=>((a-i)**2+(b+h)**2>3.2)?((a+b)%2?'#ffffff':'#e3f3ff'):'#c9c3d4');o.s(i,-h,'#8f8a99');}o.e(-1,-1,2,1,'#38862a');o.e(4,-1,2,1,'#7bc950');o.s(-2,-4,'#ffd43b');o.s(-1,-5,'#e09600');return o.m;});
   if(!RMO){c.save();c.globalAlpha*=.8;for(let k=0;k<3;k++){const u=(t*.25+k/3)%1,X=x+Math.round((u*10+k*2-3))*Q,Y=y-Math.round(10+u*6+Math.sin(t*3+k)*1)*Q;fxR(c,X,Y,Q,'#ffffff');}c.restore();}}},
 /* Sugar Glass Pear: a pear blown in glass on a little plinth, a glint sliding over it. A Glass fruit dropped: it rings; one shatters, the pear flashes */
 sglass:{tick(s,g,dt){if(s.fl>0)s.fl-=dt;},ev(s,n,o,A,g){if(!(s.p>0))return;if(n==='vglass'){s.fl=.5;orRing(A,o.x,o.y,o.r*.5,o.r*1.4,.35,'#b8ecff');}else if(n==='vdrop'&&o.sp==='glass')s.fl=.25;},
  dio(c,g,s,t,x,y,Q){const gl=RMO?-1:fst(t,6)%12-4,fl=s.fl>0?1:0;
   fzC(c,'SG'+gl+fl,x,y,Q,()=>{const o=gpN();o.r(-3,-2,7,2,(i,j)=>j===-2?'#e3e0ea':'#8f8a99');o.r(-2,-3,5,1,'#c9c3d4');
    o.e(0,-6,3,2.6,(i,j)=>fl?'#ffffff':i<0&&j<-6?'#e8fbff':i>1?'#4cc9f0':'#8fd8ff');o.e(0,-9,1.8,1.8,(i,j)=>fl?'#ffffff':i<0?'#e8fbff':'#8fd8ff');o.s(0,-11,'#6e4420');o.s(1,-12,'#7bc950');
    for(let j=-11;j<=-4;j++){const i=j-gl-(-8);if(o.g(i,j)&&o.g(i,j)!=='#6e4420')o.s(i,j,'#ffffff');}return o.m;});}},
 /* Fruit Fly Trap: a jam jar of sweet bait hung on a post, flies circling it. An Overripe fruit dropped: the flies buzz harder; one ripens, a fly zips to it */
 ftrap:{tick(s,g,dt){if(s.bz>0)s.bz-=dt;},ev(s,n,o,A,g){if(!(s.p>0))return;const Q=orQ(g),[x,y0]=orPos(A,g,'ftrap');if(n==='vdrop'&&o.sp==='ovr')s.bz=1.2;else if(n==='vripe'){s.bz=.8;orGo(A,x,y0-11*Q,o.x,o.y-o.r,.5,(c,X,Y)=>{fxR(c,fq(X,Q),fq(Y,Q),Q,'#2a1608');fxR(c,fq(X,Q)+(fst(t0(),16)%2?Q:-Q),fq(Y,Q)-Q,Q,'#e8f4ff');},{h:20});}},
  dio(c,g,s,t,x,y,Q){fzC(c,'FT',x,y,Q,()=>{const o=gpN();o.r(0,-14,1,14,(i)=>'#6e4420');o.r(-3,-15,7,1,'#a9713a');o.l(-2,-14,-2,-12,'#8f8a99');
    o.r(-4,-11,4,1,'#8f8a99');o.r(-4,-10,4,4,(i,j)=>j>=-8?(i===-4?'#ff6b9a':'#e63946'):i===-4?'#ffffff':'#e3f3ff');o.r(-4,-6,4,1,'#c9c3d4');return o.m;});
   const N=s.bz>0?4:2;for(let k=0;k<N;k++){const a=(RMO?0:t)*(4+k)+k*2.1,X=x+Math.round(-2+Math.cos(a)*3.5)*Q,Y=y-Math.round(9+Math.sin(a*1.5)*2.5)*Q;fxR(c,X,Y,Q,'#2a1608');fxR(c,X+(RMO||fst(t,14+k)%2?-Q:Q),Y-Q,Q,'#e8f4ff');}}},
 /* Kaleidoscope Rose: a rose bush whose blooms cycle through every colour. A Chameleon dropped: the blooms spin faster; it settles, a burst of petals in its colour */
 krose:{tick(s,g,dt){if(s.sp>0)s.sp-=dt;},ev(s,n,o,A,g){if(!(s.p>0))return;if(n==='vdrop'&&o.sp==='cham')s.sp=1;else if(n==='vcham'){for(let k=0;k<8;k++){const a=k/8*6.283;A.add({k:'sq',x:o.x,y:o.y,vx:Math.cos(a)*90,vy:Math.sin(a)*90-40,g:200,T:.7,col:['#e63946','#fb8500','#ffd43b','#7bc950','#4cc9f0','#b388eb','#ff4d8d','#ffffff'][k],s:1.2,ly:1});}}},
  dio(c,g,s,t,x,y,Q){const H=[['#a3202c','#e63946','#ff8fa0'],['#c05600','#fb8500','#ffc078'],['#c98a00','#ffd43b','#fff6b8'],['#1f7fb0','#4cc9f0','#b8ecff'],['#6b3fb0','#b388eb','#e0ccff'],['#c0396a','#ff4d8d','#ffc0d8']],hk=RMO?0:fst(t,s.sp>0?6:1.2)%6;
   fzC(c,'KR'+hk,x,y,Q,()=>{const o=gpN();o.e(0,-4,6,4,gpSh(-2,-6,6,4,ORL));o.r(-1,-1,3,1,'#38862a');for(const[i,j,k]of[[-4,-6,0],[0,-8,1],[4,-5,2],[-1,-4,3],[3,-8,4]]){const R=H[(hk+k)%6];o.e(i,j,1.6,1.6,(a,b)=>a<i&&b<j?R[2]:a>i||b>j?R[0]:R[1]);o.s(i,j,R[0]);}return o.m;});}},
 /* Holly Bush: a dark spiky holly with clusters of red berries. A Thorny fruit dropped: the leaves bristle; one pops a fruit, a holly leaf spins to the spot */
 holly:{tick(s,g,dt){if(s.br>0)s.br-=dt;},ev(s,n,o,A,g){if(!(s.p>0))return;const Q=orQ(g),[x,y0]=orPos(A,g,'holly');if(n==='vdrop'&&o.sp==='thorn')s.br=.5;else if(n==='vthorn'){s.br=.5;orGo(A,x,y0-7*Q,o.tx,o.ty,.45,(c,X,Y,u)=>{const r=fst(u*8,1)%2;orSpr(c,X,Y,Q,r?['g.g','ggg','g.g']:['.g.','ggg','.g.'],{g:'#38862a'});},{h:26});A.add({k:'star',x:o.tx,y:o.ty,T:.4,col:'r'});}},
  dio(c,g,s,t,x,y,Q){const br=s.br>0&&!RMO?1:0;
   fzC(c,'HL'+br,x,y,Q,()=>{const o=gpN();o.e(0,-5,6.5,5,(i,j)=>((i*3+j*5)%7===0)?'#14512a':gpSh(-2,-7,6.5,5,['#0f3d1f','#1f6b2a','#38862a','#5aa83a'])(i,j));for(const[i,j]of[[-6,-6],[6,-5],[-3,-10],[3,-10],[0,-11],[-7,-3],[7,-2]])o.s(i+(br?Math.sign(i):0),j-(br?1:0),'#1f6b2a');
    for(const[i,j]of[[-2,-6],[3,-4],[0,-9],[-4,-3]]){o.s(i,j,'#e63946');o.s(i+1,j,'#a3202c');o.s(i,j-1,'#ff8fa0');o.s(i+1,j-1,'#e63946');}o.r(-1,0,3,1,'#6e4420');return o.m;});}},
 /* Sunflower Row: three sunflowers, their heads following the sun across the sky. A Seedpod merges: seeds fly from a head to the Cherry */
 sunf:{tick(s,g,dt){},ev(s,n,o,A,g){if(!(s.p>0))return;const Q=orQ(g),[x,y0]=orPos(A,g,'sunf');if(n==='vpod')for(let k=0;k<3;k++)orGo(A,x+(k-1)*5*Q,y0-13*Q,o.tx,o.y,.55,(c,X,Y)=>{fxR(c,fq(X,Q),fq(Y,Q),Q,'#2a1608');fxR(c,fq(X,Q),fq(Y,Q)-Q,Q,'#f2e8d0');},{h:28,dl:k*.08});else if(n==='vdrop'&&o.sp==='pod')A.add({k:'star',x:o.x,y:o.y-o.r,T:.4,col:'y'});},
  dio(c,g,s,t,x,y,Q){const lk=RMO?0:fst(t,.4)%3-1;
   fzC(c,'SF'+lk,x,y,Q,()=>{const o=gpN();for(const[i,h]of[[-5,11],[0,14],[5,10]]){o.r(i,-h+2,1,h-2,(a)=>'#5a8f29');o.e(i+1,-h+6,1.4,.7,'#7bc950');const cx=i+lk;o.e(cx,-h,3,3,(a,b)=>Math.abs(a-cx)+Math.abs(b+h)<=2?((a+b)%2?'#6e4420':'#4a2c14'):((a+b)%2?'#ffd43b':'#e09600'));}return o.m;});}},
 /* Siamese Squash: two squashes grown joined at the side, on a curling vine with a big leaf. A Double Yolk merges: they wobble and a gold thread winds round them */
 squash:{tick(s,g,dt){if(s.wb>0)s.wb-=dt;},ev(s,n,o,A,g){if(!(s.p>0))return;if(n==='vyolk'){s.wb=.6;A.add({k:'star',x:o.x,y:o.y-o.r,T:.5,col:'y'});}else if(n==='vdrop'&&o.sp==='yolk')s.wb=.3;},
  dio(c,g,s,t,x,y,Q){const wb=s.wb>0&&!RMO?(fst(s.wb,12)%2?1:-1):0;
   fzC(c,'SQ'+wb,x,y,Q,()=>{const o=gpN();for(let i=-7;i<=7;i++)o.s(i,-1-(i%4===0?1:0),i%2?'#38862a':'#5a8f29');o.e(-5,-5,2.6,1.8,gpSh(-6,-6,2.6,1.8,ORL));
    o.e(-1+wb,-3,2.6,2.6,gpSh(-2+wb,-4,2.6,2.6,['#c05600','#fb8500','#ffa94d','#ffe0b8']));o.e(3+wb,-3,2.6,2.6,gpSh(2+wb,-4,2.6,2.6,['#c98a00','#e09600','#ffd43b','#fff6b8']));o.r(1+wb,-5,1,4,'#c05600');o.s(-1+wb,-6,'#38862a');o.s(3+wb,-6,'#38862a');o.s(1+wb,-7,'#5a8f29');return o.m;});}}
});
const t0=()=>performance.now()/1000;
/* v1.136 the older Orchard items join the diorama (the user: their art was missing). Weather and land items (ORWX) paint the backdrop through wx (behind the pieces) and wx2 (in front of them); the rest are pieces that react when their kind of fruit drops (the drop event carries sp, g, pol, rot, hv, bn) */
const ORWX=['dew','fpock','wsock','glade','ghour','srain','tbrz','crop','soil'],
 orRx=(test,col)=>function(s,n,o,A,g){if(!(s.p>0)||n!=='drop'||o.y==null||!test(o))return;s.bo=.5;if(col)A.add({k:'star',x:o.x,y:o.y-o.r,T:.45,col});},
 orTree=(o,cx,th,rx,ry,ramp=ORL,bark=['#6e4420','#a9713a'])=>{o.r(cx-1,-th,2,th,(i)=>i===cx-1?bark[1]:bark[0]);o.e(cx,-th-ry+1,rx,ry,gpSh(cx-rx*.4,-th-ry,rx,ry,ramp));},
 orFr=(o,pts,ramp,bo)=>{for(const[i,j]of pts){o.s(i,j,ramp[1]);o.s(i+1,j,ramp[0]);o.s(i,j-1,bo?'#ffffff':ramp[2]);o.s(i+1,j-1,ramp[1]);}},
 orSky=(g,Q)=>{const hy=orHY(g);return{x0:fq(g.L,Q),x1:g.R,y0:g.top-9,hy,w:Math.ceil((g.R-g.L)/Q)};};
Object.assign(ORP,{lode:[.06,12],prosp:[.15,13],mtap:[.23,12],smaple:[.31,15],corch:[.39,15],mring:[.47,14],vine:[.55,14],gtree:[.63,15],treat:[.71,13],dblos:[.79,15],sbush:[.87,12],mtree:[.95,14],vol:[.1,13],term:[.2,10],sink:[.3,13],gourd:[.4,13],gapple:[.5,15],citrus:[.6,16],berry:[.7,14],rubber:[.8,14],fore:[.9,10],rgard:[.14,15],weed:[.34,12],hothouse:[.54,13],second:[.74,13],hive:[.25,11],hotbed:[.65,13],fortune:[.85,14]});
const ORD0=['citrus','gapple','smaple','corch','gtree','mtree','dblos','treat','mtap','rubber','hothouse','gourd','term','fortune','fore','vine','sbush','berry','hotbed','second','hive','lode','prosp','rgard','mring','sink','vol','weed'];
Object.assign(FXS,{
 /* Lodestone: a dark boulder with a horseshoe magnet on top and iron filings standing up round it; at each Magnet drop the filings spark */
 lode:{tick(s,g,dt){orBo(s,dt);},ev:orRx(o=>o.sp==='magnet','b'),dio(c,g,s,t,x,y,Q){const bo=s.bo>0?1:0;fzC(c,'LD'+bo,x,y,Q,()=>{const o=gpN();o.e(0,-2,5,3,gpSh(-2,-3,5,3,['#3b3548','#5f5a6b','#8f8a99','#c9c3d4']));o.r(-2,-8,1,4,'#e63946');o.r(2,-8,1,4,'#e63946');o.r(-2,-9,5,1,'#a3202c');o.s(-2,-5,'#e3e0ea');o.s(2,-5,'#e3e0ea');for(const[i,j]of[[-5,-5],[-6,-3],[5,-5],[6,-3],[-4,-6],[4,-6]])o.s(i,j,bo?'#4cc9f0':'#5f5a6b');return o.m;});}},
 /* Prospector: a gold pan leaning on a rock with a pickaxe, nuggets glinting in it; a gold fruit dropped and the nuggets flash */
 prosp:{tick(s,g,dt){orBo(s,dt);},ev:orRx(o=>o.g,'y'),dio(c,g,s,t,x,y,Q){const gl=RMO?0:fst(t,3)%4,bo=s.bo>0?1:0;fzC(c,'PR'+gl+bo,x,y,Q,()=>{const o=gpN();o.e(2,-2,4,2.4,gpSh(1,-3,4,2.4,['#5f5a6b','#8f8a99','#c9c3d4','#e3e0ea']));o.e(-2,-3,3.6,1.6,(i,j)=>j<=-4?'#8f8a99':'#5f5a6b');o.e(-2,-4,2.6,.8,'#3b3548');for(const[k,i]of[[0,-3],[1,-1],[2,-4]])o.s(i,-4,bo||gl===k?'#ffffff':'#ffd43b');o.l(4,-11,6,-4,'#a9713a');o.r(2,-11,5,1,'#8f8a99');o.s(1,-10,'#5f5a6b');o.s(7,-10,'#5f5a6b');return o.m;});}},
 /* Maple Tap: a maple trunk with a spout and a tin bucket, a drop of sap falling; a Sticky fruit dropped and the sap runs */
 mtap:{tick(s,g,dt){orBo(s,dt);},ev:orRx(o=>o.sp==='sticky','o'),dio(c,g,s,t,x,y,Q){const dr=RMO?0:fst(t,3)%4;fzC(c,'MT'+dr+(s.bo>0?1:0),x,y,Q,()=>{const o=gpN();o.r(-3,-14,4,14,(i)=>i===-3?'#a9713a':i===0?'#4a2c14':'#6e4420');o.e(-1,-18,5,4.6,gpSh(-3,-20,5,4.6,['#8a2a10','#c0391a','#e8642a','#ffa060']));o.e(-4,-15,2,1.4,'#c0391a');o.e(3,-16,2,1.4,'#8a2a10');o.r(1,-8,2,1,'#c9c3d4');o.r(1,-4,4,4,(i,j)=>j===-4?'#e3e0ea':i===1?'#e3e0ea':'#8f8a99');o.r(2,-4,2,1,'#c98a00');if(dr<3)o.s(3,-7+dr,'#e09600');return o.m;});}},
 /* Sugar Maple: a red sugar maple, leaves drifting off it, a candy on a stick planted at its foot; a Candied fruit dropped and the candy sparkles */
 smaple:{tick(s,g,dt){orBo(s,dt);},ev:orRx(o=>o.sp==='candy','m'),dio(c,g,s,t,x,y,Q){fzC(c,'SM'+(s.bo>0?1:0),x,y,Q,()=>{const o=gpN();orTree(o,0,7,6,4.5,['#8a1a1a','#c0391a','#e8642a','#ffa060']);o.r(5,-5,1,5,'#c9c3d4');o.e(5,-7,1.8,1.8,(i,j)=>(i+j)%2?'#ff4d8d':'#ffffff');if(s.bo>0)o.s(4,-8,'#ffffff');return o.m;});
  if(!RMO){c.save();c.globalAlpha*=.8;for(let k=0;k<2;k++){const u=(t*.3+k*.5)%1;fxR(c,x+Math.round(-4+u*8+Math.sin(t*3+k)*2)*Q,y-Math.round(9-u*9)*Q,Q,k?'#e8642a':'#c0391a');}c.restore();}}},
 /* Cherry Orchard: a cherry tree heavy with pairs of cherries; a Cherry dropped and they glint */
 corch:{tick(s,g,dt){orBo(s,dt);},ev:orRx(o=>o.l===0,'r'),dio(c,g,s,t,x,y,Q){const bo=s.bo>0?1:0;fzC(c,'CO'+bo,x,y,Q,()=>{const o=gpN();orTree(o,0,7,6.5,4.5);for(const[i,j]of[[-4,-9],[0,-12],[3,-9],[-2,-7],[5,-12]]){o.s(i,j-2,'#5a8f29');o.s(i,j,'#e63946');o.s(i+2,j,'#e63946');o.s(i,j-1,bo?'#ffffff':'#ff8fa0');o.s(i+2,j-1,'#a3202c');o.s(i+1,j-2,'#5a8f29');}return o.m;});}},
 /* Mushroom Ring: a fairy ring of red-capped toadstools; a mouldy fruit dropped and spores puff up out of it */
 mring:{tick(s,g,dt){orBo(s,dt);},ev(s,n,o,A,g){if(!(s.p>0)||n!=='drop'||!o.rot)return;s.bo=.5;const Q=orQ(g),[x,y]=orPos(A,g,'mring');for(let k=0;k<6;k++)A.add({k:'sq',x:x+(k-2.5)*2*Q,y:y-3*Q,vx:(Math.random()-.5)*30,vy:-40-Math.random()*30,g:-10,T:1,col:k%2?'#a6dc7f':'#d6efc0',s:1,ly:1});},
  dio(c,g,s,t,x,y,Q){fzC(c,'MR',x,y,Q,()=>{const o=gpN();for(const[i,h,r]of[[-6,2,2],[-3,3,2.2],[1,3,2.4],[5,2,2],[-1,1,1.6],[3,1,1.6]]){o.r(i,-h,1,h,'#f2e8d0');o.e(i,-h-1,r,1.2,(a,b)=>b<-h-1?'#e63946':(a+b)%3===0?'#ffffff':'#c0392b');o.s(i-1,-h-2,'#ffffff');}return o.m;});}},
 /* Grafting Vine: an arch with a vine whose fruit come in every colour; a Wildcard dropped and they flash */
 vine:{tick(s,g,dt){orBo(s,dt);},ev:orRx(o=>o.sp==='wild','P'),dio(c,g,s,t,x,y,Q){const hk=RMO?0:fst(t,2)%5;fzC(c,'GV'+hk,x,y,Q,()=>{const o=gpN();for(const px of[-6,6])o.r(px,-11,1,11,'#a9713a');for(let i=-6;i<=6;i++){const j=-11-Math.round(Math.sin((i+6)/12*Math.PI)*2);o.s(i,j,'#6e4420');o.s(i,j-1,i%2?'#38862a':'#7bc950');}const H=['#e63946','#fb8500','#ffd43b','#4cc9f0','#b388eb'];[[-4,-11],[-1,-12],[2,-12],[5,-10]].forEach(([i,j],k)=>{o.s(i,j+1,H[(k+hk)%5]);o.s(i,j+2,H[(k+hk+1)%5]);});for(const j of[-3,-6,-9]){o.s(-5,j,'#7bc950');o.s(5,j-1,'#38862a');}return o.m;});}},
 /* Gunpowder Tree: a gnarled black tree hung with round bombs on fuses; a Boom fruit dropped and a fuse fizzes */
 gtree:{tick(s,g,dt){orBo(s,dt);},ev:orRx(o=>o.sp==='bomb','o'),dio(c,g,s,t,x,y,Q){const fz=s.bo>0&&!RMO?fst(t,12)%2:0;fzC(c,'GT'+fz+(s.bo>0?1:0),x,y,Q,()=>{const o=gpN();o.r(0,-10,1,10,(i)=>'#6e4420');o.s(-1,-1,'#6e4420');o.s(1,-1,'#6e4420');o.l(0,-8,-6,-12,'#6e4420');o.l(0,-9,6,-13,'#6e4420');o.l(0,-10,0,-15,'#6e4420');for(const[i,j]of[[-6,-13],[6,-14],[0,-16],[-3,-11],[3,-12]])o.e(i,j,1.4,1,'#7bc950');for(const[i,j]of[[-5,-9],[5,-10],[-2,-7]]){o.s(i,j-1,'#c98a50');o.r(i-1,j,3,2,(a,b)=>a===i-1&&b===j?'#8f8a99':'#2a1a3a');o.s(i+1,j+1,'#3b3548');}if(s.bo>0){o.s(5,-12,fz?'#ffd43b':'#fb8500');o.s(6,-12,'#ffffff');}return o.m;});}},
 /* Treat Tree: a little tree hung with wrapped sweets and bones; a Treat dropped and one swings */
 treat:{tick(s,g,dt){orBo(s,dt);},ev:orRx(o=>o.sp==='treat','m'),dio(c,g,s,t,x,y,Q){const sw=s.bo>0&&!RMO?(fst(s.bo,10)%2?1:-1):0;fzC(c,'TT'+sw,x,y,Q,()=>{const o=gpN();orTree(o,0,6,5.5,4);for(const[i,j,k]of[[-4,-6,0],[3,-7,1],[0,-9,2],[-2,-11,1]]){const X=i+(k===1?sw:0);o.s(X,j-1,'#8f8a99');if(k===1){o.r(X-1,j,3,1,'#f2e8d0');o.s(X-1,j+1,'#f2e8d0');o.s(X+1,j+1,'#f2e8d0');}else{o.s(X-1,j,k?'#ff4d8d':'#4cc9f0');o.s(X,j,'#ffffff');o.s(X+1,j,k?'#ff4d8d':'#4cc9f0');}}return o.m;});}},
 /* Double Blossom: a pink blossom tree whose flowers grow in pairs, petals drifting */
 dblos:{tick(s,g,dt){orBo(s,dt);},ev:orRx(o=>o.free,'p'),dio(c,g,s,t,x,y,Q){fzC(c,'DB',x,y,Q,()=>{const o=gpN();orTree(o,0,7,6.5,4.5,['#c0396a','#ff8fab','#ffc0d0','#ffe8ee']);for(let k=0;k<10;k++){const i=Math.round((fhs(k,4)-.5)*11),j=-11+Math.round((fhs(k,6)-.5)*7);if(o.g(i,j)&&o.g(i+1,j)){o.s(i,j,'#ffffff');o.s(i+1,j,'#ffffff');}}return o.m;});
  if(!RMO){c.save();c.globalAlpha*=.8;for(let k=0;k<3;k++){const u=(t*.3+k/3)%1;fxR(c,x+Math.round(-5+u*10+Math.sin(t*2+k)*1.5)*Q,y-Math.round(8-u*8)*Q,Q,'#ffc0d0');}c.restore();}}},
 /* Spark Bush: a round bush crackling with blue sparks; a Charged fruit dropped and it flares */
 sbush:{tick(s,g,dt){orBo(s,dt);},ev:orRx(o=>o.sp==='charged','b'),dio(c,g,s,t,x,y,Q){const k=RMO?0:fst(t,8)%6,bo=s.bo>0?1:0;fzC(c,'SB'+k+bo,x,y,Q,()=>{const o=gpN();o.e(0,-4,5,4,gpSh(-2,-6,5,4,ORL));const pts=[[-3,-8],[4,-7],[-5,-4],[2,-9],[5,-3],[0,-6]];for(let n=0;n<(bo?6:2);n++){const[i,j]=pts[(k+n)%6];o.s(i,j,'#ffffff');o.s(i+1,j-1,'#4cc9f0');o.s(i-1,j+1,'#4cc9f0');}return o.m;});}},
 /* Money Tree: a tree whose leaves are gold coins; a coin fruit dropped and one spins down */
 mtree:{tick(s,g,dt){orBo(s,dt);},ev:orRx(o=>o.sp==='coin','y'),dio(c,g,s,t,x,y,Q){const gl=RMO?0:fst(t,3)%5;fzC(c,'MY'+gl,x,y,Q,()=>{const o=gpN();orTree(o,0,7,6,4.5);[[-4,-11],[0,-13],[3,-10],[-2,-9],[4,-13]].forEach(([i,j],k)=>{o.s(i,j,'#ffd43b');o.s(i+1,j,'#e09600');o.s(i,j-1,k===gl?'#ffffff':'#fff6b8');o.s(i+1,j-1,'#ffd43b');});return o.m;});}},
 /* Volunteer Seedlings: a row of seedlings coming up on their own at every height, one still unfurling */
 vol:{tick(s,g,dt){},dio(c,g,s,t,x,y,Q){const gr=RMO?2:fst(t,1)%3;fzC(c,'VS'+gr,x,y,Q,()=>{const o=gpN();o.r(-6,-1,13,1,'#6e4420');[[-5,3],[-2,5],[1,2],[4,4],[6,1+gr]].forEach(([i,h])=>{o.r(i,-h-1,1,h,'#5a8f29');o.s(i-1,-h-1,'#7bc950');o.s(i+1,-h-2,'#38862a');});return o.m;});}},
 /* Termite Mound: a tall clay mound full of holes, termites trooping in and out; a Brittle fruit dropped and they swarm out */
 term:{tick(s,g,dt){orBo(s,dt);},ev:orRx(o=>o.sp==='brit','n'),dio(c,g,s,t,x,y,Q){fzC(c,'TM',x,y,Q,()=>{const o=gpN();for(let j=-1;j>=-14;j--){const w=Math.max(1,Math.round(4-(-j)*.22+Math.sin(j*1.3)*.6));o.r(-w,j,2*w+1,1,(i)=>i===-w?'#e0a96a':i===w?'#8a5a32':'#c08850');}for(const[i,j]of[[-1,-4],[1,-7],[-1,-10],[0,-12],[2,-3]])o.s(i,j,'#4a2c14');o.r(2,-11,2,1,'#c08850');o.s(3,-12,'#c08850');return o.m;});
  const N=s.bo>0?5:2;for(let k=0;k<N;k++){const u=((RMO?0:t)*.4+k/N)%1,X=x+Math.round(-5+u*10)*Q,Y=y+(k%2)*Q;fxR(c,X,Y,Q,'#2a1608');}}},
 /* Sinkhole: a dark hole in the ground with crumbling lips and a leaning warning sign; a Heavy fruit dropped and pebbles tumble in */
 sink:{tick(s,g,dt){orBo(s,dt);},ev:orRx(o=>o.hv,'d'),dio(c,g,s,t,x,y,Q){const bo=s.bo>0?1:0;fzC(c,'SK'+bo,x,y,Q,()=>{const o=gpN();o.e(0,1,5.5,1.8,(i,j)=>j<=0?'#8a5a32':j===1&&Math.abs(i)<5?'#2a1a14':'#4a2c14');o.e(0,1,4,1,'#1a0f0a');if(bo){o.s(-2,0,'#c9c3d4');o.s(1,1,'#8f8a99');}o.l(5,-1,6,-7,'#a9713a');o.r(4,-10,5,3,(i,j)=>j===-9?'#2a1a3a':'#ffd43b');o.s(6,-9,'#ffd43b');return o.m;});}},
 /* Gourd Vine: a vine climbing a stake, gourds and a big pear hanging; a Pear dropped and it sways */
 gourd:{tick(s,g,dt){orBo(s,dt);},ev:orRx(o=>o.l===6,'g'),dio(c,g,s,t,x,y,Q){const sw=s.bo>0&&!RMO?(fst(s.bo,10)%2?1:-1):0;fzC(c,'GD'+sw,x,y,Q,()=>{const o=gpN();o.r(0,-14,1,14,'#a9713a');for(let j=-1;j>=-13;j--){const i=Math.round(Math.sin(j*.7)*1.5);o.s(i,j,'#38862a');if(j%3===0)o.e(i+(j%2?2:-2),j,1.4,.9,'#7bc950');}o.e(3+sw,-7,1.8,2.4,gpSh(2+sw,-8,1.8,2.4,ORPe));o.s(3+sw,-10,'#6e4420');o.e(-4,-1,2.6,1.6,gpSh(-5,-2,2.6,1.6,ORO));o.e(4,-1,2,1.4,gpSh(3,-2,2,1.4,ORY));return o.m;});}},
 /* Golden Apple Tree: an apple tree whose apples are gold, a sparkle wandering over them; a gold Apple dropped and they all flash */
 gapple:{tick(s,g,dt){orBo(s,dt);},ev:orRx(o=>o.l===5&&o.g,'y'),dio(c,g,s,t,x,y,Q){const gl=RMO?0:fst(t,4)%6,bo=s.bo>0?1:0;fzC(c,'GA'+gl+bo,x,y,Q,()=>{const o=gpN();orTree(o,0,7,6.5,4.8);const P=[[-4,-11],[0,-14],[3,-10],[-2,-8],[4,-13],[-5,-8]];P.forEach(([i,j],k)=>orFr(o,[[i,j]],ORY,bo||k===gl));return o.m;});}},
 /* Citrus Grove: two lemon trees side by side; a Lemon dropped and the lemons glint */
 citrus:{tick(s,g,dt){orBo(s,dt);},ev:orRx(o=>o.l===3,'y'),dio(c,g,s,t,x,y,Q){const bo=s.bo>0?1:0;fzC(c,'CG'+bo,x,y,Q,()=>{const o=gpN();orTree(o,-4,5,4,3.4);orTree(o,4,6,4,3.6);orFr(o,[[-6,-7],[-3,-9],[2,-8],[5,-10],[-4,-6]],ORY,bo);return o.m;});}},
 /* Berry Patch: low bushes, strawberries on one and grapes on the other; a Strawberry or Grape dropped and they glint */
 berry:{tick(s,g,dt){orBo(s,dt);},ev:orRx(o=>o.l===1||o.l===2,'r'),dio(c,g,s,t,x,y,Q){const bo=s.bo>0?1:0;fzC(c,'BP'+bo,x,y,Q,()=>{const o=gpN();o.e(-3,-2,4,2.6,gpSh(-4,-3,4,2.6,ORL));o.e(4,-3,3.6,3,gpSh(3,-4,3.6,3,ORL));for(const[i,j]of[[-5,-2],[-2,-3],[-3,-1]]){o.s(i,j,'#e63946');o.s(i,j+1,'#a3202c');if(bo)o.s(i,j,'#ffffff');}for(const[i,j]of[[3,-4],[5,-3]]){o.s(i,j,ORPu[2]);o.s(i+1,j,ORPu[1]);o.s(i,j+1,ORPu[1]);o.s(i+1,j+1,ORPu[0]);o.s(i,j+2,ORPu[1]);}return o.m;});}},
 /* Rubber Tree: a glossy rubber tree with a tapping cup, a pink rubber ball bouncing at its foot; a bouncy fruit dropped and the ball leaps */
 rubber:{tick(s,g,dt){orBo(s,dt);},ev:orRx(o=>o.bn,'p'),dio(c,g,s,t,x,y,Q){fzC(c,'RT',x,y,Q,()=>{const o=gpN();orTree(o,-2,8,5,4,['#0f3d1f','#1f6b2a','#38862a','#7bc950'],['#5f5a6b','#8f8a99']);o.r(-1,-5,2,1,'#c9c3d4');o.r(0,-4,1,1,'#ffffff');return o.m;});
  const u=RMO?0:(t*(s.bo>0?3:1.6))%1,h=Math.round(Math.sin(u*Math.PI)*(s.bo>0?8:4)),bx=x+5*Q,by=y-(1+h)*Q;fxR(c,bx-Q,by-Q,Q,'#2a1a3a');for(const[i,j,cl]of[[0,0,'#ff4d8d'],[-1,0,'#ff8fab'],[0,-1,'#ff8fab'],[-1,-1,'#ffffff']])fxR(c,bx+i*Q,by+j*Q,Q,cl);}},
 /* Forecast: a weathervane cockerel on a post over a little barometer; it swings round at every drop */
 fore:{tick(s,g,dt){orBo(s,dt);},ev:orRx(o=>true,0),dio(c,g,s,t,x,y,Q){const d=s.bo>0&&!RMO?fst(s.bo,8)%2:0;fzC(c,'FC'+d,x,y,Q,()=>{const o=gpN();o.r(0,-13,1,13,'#5f5a6b');o.r(-3,-11,7,1,'#8f8a99');o.s(-4,-11,'#5f5a6b');o.s(4,-11,'#5f5a6b');const f=d?-1:1;o.r(-2*f,-15,4,2,'#e09600');o.s(2*f,-16,'#e09600');o.s(2*f,-17,'#e63946');o.s(-3*f,-16,'#c98a00');o.s(-3*f,-17,'#c98a00');o.e(0,-4,2,2,(i,j)=>i===0&&j===-4?'#2a1a3a':'#e3e0ea');o.s(1,-5,'#e63946');return o.m;});}},
 /* Rock Garden: a raked gravel bed with three stones and a tuft of moss; a rock dropped and the rings round the stones ripple */
 rgard:{tick(s,g,dt){orBo(s,dt);},ev:orRx(o=>o.sp==='stone','d'),dio(c,g,s,t,x,y,Q){const bo=s.bo>0&&!RMO?fst(s.bo,6)%2:0;fzC(c,'RG'+bo,x,y,Q,()=>{const o=gpN();o.r(-7,-1,15,2,(i,j)=>(j+i*0)%2?'#d8d0c0':((i+bo)%2?'#e8e2d4':'#c9c0ae'));o.e(-3,-2,2.4,1.8,gpSh(-4,-3,2.4,1.8,['#3b3548','#5f5a6b','#8f8a99','#c9c3d4']));o.e(3,-2,1.6,1.2,gpSh(2,-3,1.6,1.2,['#3b3548','#5f5a6b','#8f8a99','#c9c3d4']));o.e(0,-1,1,.7,'#8f8a99');o.s(-4,-4,'#7bc950');o.s(5,-1,'#38862a');return o.m;});}},
 /* Weeding: a neat bed with a hoe leaning on a basket of pulled weeds */
 weed:{tick(s,g,dt){},dio(c,g,s,t,x,y,Q){fzC(c,'WD',x,y,Q,()=>{const o=gpN();o.l(-4,-12,1,-1,'#a9713a');o.r(-6,-13,3,1,'#8f8a99');o.s(-6,-12,'#5f5a6b');o.r(1,-4,6,4,(i,j)=>(i+j)%2?'#c98a50':'#a9713a');o.r(1,-5,6,1,'#6e4420');for(const i of[2,4,6]){o.s(i,-6,'#7bc950');o.s(i+(i%4?-1:1),-7,'#38862a');}o.s(-1,-1,'#7bc950');return o.m;});}},
 /* Hothouse: a little glass lean-to with an apple tree inside, steam on the panes; an Apple dropped and the panes glint */
 hothouse:{tick(s,g,dt){orBo(s,dt);},ev:orRx(o=>o.l===5,'r'),dio(c,g,s,t,x,y,Q){const bo=s.bo>0?1:0;fzC(c,'HH'+bo,x,y,Q,()=>{const o=gpN();orTree(o,0,4,3.4,2.6);orFr(o,[[-2,-6],[1,-7]],ORR,0);o.r(-6,-1,13,1,'#e3e0ea');for(let j=-2;j>=-9;j--){const w=6-Math.max(0,-j-6)*2;o.s(-w,j,'#8f8a99');o.s(w,j,'#8f8a99');}o.r(-2,-11,5,1,'#8f8a99');o.s(-3,-10,'#8f8a99');o.s(3,-10,'#8f8a99');o.s(-4,-9,'#8f8a99');o.s(4,-9,'#8f8a99');if(bo)for(let j=-8;j<=-3;j++)o.s(-5+(j+8),j,'#ffffff');return o.m;});
  c.save();c.globalAlpha*=.3;for(let j=-9;j<=-2;j++)for(let i=-5;i<=5;i++)if(!((i+j)%3))fxR(c,x+i*Q,y+j*Q,Q,'#e8fbff');c.restore();}},
 /* Second Helping: a picnic table with two bowls of the same fruit side by side */
 second:{tick(s,g,dt){},dio(c,g,s,t,x,y,Q){fzC(c,'SH',x,y,Q,()=>{const o=gpN();o.r(-6,-5,13,1,'#a9713a');o.r(-6,-4,13,1,'#6e4420');o.r(-5,-3,1,3,'#6e4420');o.r(5,-3,1,3,'#6e4420');for(const bx of[-3,3]){o.r(bx-2,-7,5,1,'#e3e0ea');o.r(bx-1,-6,3,1,'#c9c3d4');orFr(o,[[bx-1,-8],[bx+1,-8]],ORR,0);o.s(bx,-10,'#5a8f29');}return o.m;});}},
 /* Beehive: a straw skep on a stand, bees looping round it; a pollinated fruit dropped and a bee flies to it */
 hive:{tick(s,g,dt){},ev(s,n,o,A,g){if(!(s.p>0)||n!=='drop'||!o.pol)return;const Q=orQ(g),[x,y]=orPos(A,g,'hive');orGo(A,x,y-6*Q,o.x,o.y,.6,(c,X,Y)=>{fxR(c,fq(X,Q),fq(Y,Q),Q,'#ffd43b');fxR(c,fq(X,Q)+Q,fq(Y,Q),Q,'#2a1a3a');fxR(c,fq(X,Q),fq(Y,Q)-Q,Q,'#ffffff');},{h:30});},
  dio(c,g,s,t,x,y,Q){fzC(c,'BH',x,y,Q,()=>{const o=gpN();o.r(-4,-2,9,1,'#a9713a');o.r(-3,-1,1,1,'#6e4420');o.r(3,-1,1,1,'#6e4420');for(let j=-3;j>=-9;j--){const w=Math.round(4-Math.max(0,-j-5)*.9);o.r(-w,j,2*w+1,1,(i)=>j%2?(i<0?'#ffd43b':'#e09600'):(i<0?'#e09600':'#c98a00'));}o.r(-1,-4,2,1,'#4a2c14');return o.m;});
  for(let k=0;k<3;k++){const a=(RMO?0:t)*2.2+k*2.1,X=x+Math.round(Math.cos(a)*6)*Q,Y=y-Math.round(7+Math.sin(a*1.7)*3)*Q;fxR(c,X,Y,Q,'#ffd43b');fxR(c,X+Q,Y,Q,'#2a1a3a');fxR(c,X,Y-Q,Q,'#ffffff');}}},
 /* Hot Bed: a wooden frame with its glass lid propped open, steam curling out and a warm glow inside */
 hotbed:{tick(s,g,dt){},dio(c,g,s,t,x,y,Q){fzC(c,'HB',x,y,Q,()=>{const o=gpN();o.r(-6,-3,13,3,(i,j)=>j===-3?'#a9713a':'#6e4420');o.r(-5,-4,11,1,'#fb8500');o.r(-3,-5,2,1,'#7bc950');o.r(2,-5,2,1,'#7bc950');o.l(-6,-4,4,-10,'#c9c3d4');o.l(-5,-4,5,-10,'#e8fbff');o.l(6,-3,5,-9,'#6e4420');return o.m;});
  if(!RMO){c.save();c.globalAlpha*=.5;for(let k=0;k<3;k++){const u=(t*.5+k/3)%1;fxR(c,x+Math.round(-3+k*3+Math.sin(t*2+k*2))*Q,y-Math.round(5+u*7)*Q,Q,'#ffffff');}c.restore();}}},
 /* Fortune Teller: a striped tent with a crystal ball on a little table, mist swirling in it */
 fortune:{tick(s,g,dt){},dio(c,g,s,t,x,y,Q){const k=RMO?0:fst(t,3)%4;fzC(c,'FT2'+k,x,y,Q,()=>{const o=gpN();for(let j=-1;j>=-12;j--){const w=Math.round(6*(1+j/13));o.r(-w,j,2*w+1,1,(i)=>Math.floor((i+12)/2)%2?'#8e44ec':'#ffd43b');}o.r(-2,-6,5,6,'#2a1a3a');o.s(0,-14,'#ffd43b');o.s(0,-13,'#e09600');o.r(-1,-1,3,1,'#a9713a');o.e(0,-3,1.6,1.6,(i,j)=>(i+j+k)%3?'#b388eb':'#e0ccff');return o.m;});}},
 /* the weather and land items */
 dew:{tick(s,g,dt){},wx(c,g,s,t,Q){const{x0,hy,w}=orSky(g,Q),st=s.l&&s.l.d?1:.4;c.save();c.globalAlpha*=st*.6;for(let j=-3;j<=1;j++)for(let i=0;i<w;i++)if(FBY[(i%4)+((j+8)%4)*4]>(j<-1?11:6))fxR(c,x0+i*Q,hy+j*Q,Q,'#ffffff');c.restore();},
  wx2(c,g,s,t,Q){const{x0,hy,w}=orSky(g,Q);for(let k=0;k<10;k++){const i=Math.floor(fhs(k,2)*w),on=RMO?k%2:(fst(t,2)+k)%5===0;fxR(c,x0+i*Q,hy-Q,Q,on?'#ffffff':'#b8ecff');}}},
 fpock:{tick(s,g,dt){},wx(c,g,s,t,Q){const{x0,hy,w}=orSky(g,Q);for(let i=0;i<w;i++){if(i%2===0)fxR(c,x0+i*Q,hy,Q,'#ffffff');if(fhs(i,5)<.3)fxR(c,x0+i*Q,hy+Q*(1+Math.floor(fhs(i,7)*6)),Q,'#eef6ff');}},
  wx2(c,g,s,t,Q){const{x0,y0,hy,w}=orSky(g,Q),H=Math.round((hy-y0)/Q);for(let k=0;k<14;k++){const u=((RMO?0:t)*.12+fhs(k,1))%1,i=Math.floor(fhs(k,3)*w+Math.sin(t*1.5+k)*1.2),j=Math.floor(u*H);fxR(c,x0+i*Q,y0+j*Q,Q,'#ffffff');}}},
 wsock:{tick(s,g,dt){},wx2(c,g,s,t,Q){const{x0,y0,hy,w}=orSky(g,Q),H=Math.round((hy-y0)/Q);c.save();c.globalAlpha*=.8;for(let k=0;k<5;k++){const u=((RMO?0:t)*.35+k/5)%1.4-.2,i=Math.floor(u*w),j=Math.floor((.15+fhs(k,8)*.75)*H),L=4+(k%3)*2;for(let n=0;n<L;n++)if(i+n>=0&&i+n<w)fxR(c,x0+(i+n)*Q,y0+(j+(n>L-3&&k%2?-1:0))*Q,Q,n<2?'#e3f3ff':'#ffffff');}c.restore();}},
 glade:{tick(s,g,dt){},wx2(c,g,s,t,Q){const{x0,hy,w}=orSky(g,Q);for(let k=0;k<10;k++){const i=Math.floor(fhs(k,4)*w+Math.sin((RMO?0:t)*.7+k*2)*3),j=-2-Math.floor(fhs(k,9)*9+Math.sin((RMO?0:t)*.9+k)*1.5),on=RMO?1:(fst(t,3)+k)%4!==0;if(!on)continue;fxR(c,x0+i*Q,hy+j*Q,Q,'#f4ff7a');c.save();c.globalAlpha*=.35;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])fxR(c,x0+(i+a)*Q,hy+(j+b)*Q,Q,'#d6ff6a');c.restore();}}},
 ghour:{tick(s,g,dt){},wx(c,g,s,t,Q){const{x0,hy,w}=orSky(g,Q),cx=Math.floor(w*.78);for(let j=-6;j<=0;j++)for(let i=-7;i<=7;i++){const d=i*i+j*j;if(d<=42)fxR(c,x0+(cx+i)*Q,hy+(j-1)*Q,Q,d<=20?'#fff1a8':'#ffc36a');}},
  wx2(c,g,s,t,Q){const{y0}=orSky(g,Q),st=s.l&&s.l.g?1:.45;c.save();c.globalAlpha*=.18*st;c.fillStyle='#ffb347';c.fillRect(g.L,y0,g.R-g.L,g.bot-y0);c.restore();}},
 srain:{tick(s,g,dt){},wx2(c,g,s,t,Q){const{x0,y0,hy,w}=orSky(g,Q),H=Math.round((hy-y0)/Q),cx=Math.floor(w*.25+Math.sin((RMO?0:t)*.2)*4);orCld(c,x0+(cx-5)*Q,y0+3*Q,Q,11,'#ffffff','#d7e8f5');for(let k=0;k<7;k++){const u=((RMO?0:t)*.5+fhs(k,2))%1,i=cx-4+Math.floor(fhs(k,5)*9)+Math.floor(u*2),j=5+Math.floor(u*(H-5));fxR(c,x0+i*Q,y0+j*Q,Q,k%2?'#a9713a':'#f2e8d0');}}},
 tbrz:{tick(s,g,dt){},wx2(c,g,s,t,Q){const{x0,y0,hy,w}=orSky(g,Q),H=Math.round((hy-y0)/Q);for(let k=0;k<4;k++){const u=((RMO?0:t)*.22+k/4)%1,i=Math.floor(u*w),j=Math.floor((.25+fhs(k,6)*.6)*H+Math.sin(t*2+k)*1.5);fxR(c,x0+i*Q,y0+j*Q,Q,'#ff4d8d');fxR(c,x0+(i+1)*Q,y0+j*Q,Q,'#ff8fab');fxR(c,x0+i*Q,y0+(j-1)*Q,Q,'#ffd43b');}c.save();c.globalAlpha*=.6;for(let k=0;k<3;k++){const u=((RMO?0:t)*.3+k/3)%1,i=Math.floor(u*w),j=Math.floor((.3+k*.2)*H);for(let n=0;n<5;n++)fxR(c,x0+(i+n)*Q,y0+(j+Math.round(Math.sin(n*1.2)))*Q,Q,'#b8f0e8');}c.restore();}},
 crop:{tick(s,g,dt){},wx(c,g,s,t,Q){const{x0,hy,w}=orSky(g,Q),C=[['#e8c860','#d4a83a'],['#8fd46a','#6bb84a'],['#c9a0e0','#a87cc8']];for(let i=0;i<w;i++){const k=Math.floor(i/w*3),P=C[k];for(let j=1;j<=7;j++)fxR(c,x0+i*Q,hy+j*Q,Q,(j+(i%2))%2?P[0]:P[1]);}}},
 soil:{tick(s,g,dt){},wx(c,g,s,t,Q){const{x0,hy,w}=orSky(g,Q),R=Math.round((g.bot-hy)/Q);c.globalAlpha*=.45;for(let j=2;j<R;j++)for(let i=0;i<w;i++)fxR(c,x0+i*Q,hy+j*Q,Q,j%4===0?'#5a3a20':fhs(i,j)<.06?'#8a5a32':'#6e4420');}}
});

/* v1.138 the old fusion scenes lifted to the boss bar (the user, 1 Dec: TIME, EFFORT AND CARE IN EVERYTHING). fxRe swaps a v1.131 fxSet piece for a new one and adds to its tick, ev and in-jar drawing; fzFire builds a fire in cells (outer red tongues, orange, yellow, a pale core) */
function fxRe(id,o){const S=FXS[id];for(const k of['tick','ev','hit']){if(o[k]){const f0=S[k],f1=o[k];S[k]=function(...a){if(f0)f0.apply(S,a);f1.apply(S,a);};}}if(o.gx)S.gx=o.gx;if(o.back)S.back=function(c,g,s,t,A){if(s.p>0)o.back.call(S,c,g,s,t,A);};if(o.front2){const f0=S.front;S.front=function(c,g,s,t,A){if(f0)f0.call(S,c,g,s,t,A);if(s.p>0)o.front2.call(S,c,g,s,t,A);};}Object.assign(S,o.m||{});}
const fzFire=(o,cx,by,w,h,fr,P)=>{P=P||['#7a0f1a','#e63946','#fb8500','#ffd43b','#fff6b8'];const nt=Math.max(2,Math.round(w/2.2)),T=[];for(let k=0;k<nt;k++){const u=nt>1?k/(nt-1)-.5:0,mid=1-Math.abs(u)*1.2;T.push({c:cx+u*w*(w<4?1:1.5),w:w*(w<4?.65:.5)+1,h:Math.max(3,h*(.45+.55*mid)*(.8+.35*fhs(k*3.7,fr+k))),k});}
 for(let j=0;j<h*1.3;j++)for(let i=Math.floor(-w*1.4);i<=Math.ceil(w*1.4);i++){let ht=0,top=1;for(const q of T){if(j>=q.h)continue;const v=j/q.h,cc=q.c+Math.sin(j*.55+fr*2.1+q.k*1.7)*v*1.6,hw=q.w*Math.pow(1-v,.75),d=1-Math.abs(cx+i-cc)/Math.max(.6,hw);if(d>ht){ht=d;top=v;}}if(ht<=0)continue;o.s(cx+i,by-j,P[top>.8?0:ht>.62&&top<.45?4:ht>.42&&top<.65?3:ht>.18?2:1]);}};

/* Playground (Nursery + Kindling): an adventure fort: a climbing tower with a red shingled roof and a pennant, a ladder, a yellow tube slide and a swing set. A cherry kid climbs the ladder and comes down the slide, another swings; while your Cherries and Strawberries bounce in the jar the kids go faster and cheer, a ball bounces by the swings and the pennant snaps in the wind */
fxRe('fplay',{gx:g=>fxBX('fplay',.3,52,g),
 tick(s,g,dt){const b=(s.l.b||[]).length;s.sl=((s.sl||0)+dt*(b?1.5:.6))%3.4;if(b>(s.b0||0))s.ch=0;s.b0=b;if(s.ch!=null){s.ch+=dt;if(s.ch>1.4)s.ch=null;}},
 m:{sp(u){const e=u*u*(3-2*u);return[Math.round(-5+13*u),Math.round(-14+12*e)];},
  kid(o,i,j,C,hp){C=C||['#a3202c','#e63946','#ff6b6b','#ffb3a7'];o.e(i,j,2.3,2.3,gpSh(i,j,2.3,2.3,C));o.s(i-1,j,'#2a1a3a').s(i+1,j,'#2a1a3a');if(hp)o.s(i,j+1,'#2a1a3a');o.s(i-1,j-1,C[3]);o.s(i,j-3,'#38862a').s(i+1,j-4,'#38862a').s(i+2,j-4,'#7bc950').s(i+2,j-5,'#b6e36a');return o;}},
 back(c,g,s,t){const S=FXS.fplay,Q=fxBP(g),x=S.gx(g),y=fq(fxRim(g),Q),b=s.b0||0,ch=s.ch!=null,fl=fst(t,b?10:4)%3,sw=fst(t,b?9:5)%8,bb=b?fst(t,8)%4:-1;c.save();c.globalAlpha=s.p;
  fzC(c,'PF'+fl+'|'+sw+'|'+(ch?1:0)+'|'+bb,x,y,Q,()=>{const o=gpN(),Wd=GPR.wood,R=GPR.red,I=GPR.iron;
   /* rubber mat and sand */o.r(-21,-1,54,1,(i,j)=>i<-3?'#c9184a':i>7?'#e8c860':'#7bc950').r(-21,0,54,1,(i)=>i<-3?'#8f1035':i>7?'#c9a040':'#38862a');for(let i=9;i<23;i+=3)o.s(i,-1,'#f2dc8a');
   /* the tower: posts, a climbing panel with holds and a porthole, the deck, a railing, the roof */for(const i of[-16,-6])o.r(i,-19,2,18,(a)=>a===i?Wd[2]:Wd[1]);o.r(-14,-11,8,10,(i,j)=>(j+i)%5===0?Wd[1]:Wd[3]);for(const[i,j,k]of[[-13,-3,'#ff4d8d'],[-10,-5,'#4cc9f0'],[-12,-7,'#ffd43b'],[-9,-9,'#7bc950'],[-8,-3,'#b388eb']])o.s(i,j,k).s(i+1,j,fzSh(k,-.35));
   o.e(-10,-7,1.6,1.6,(i,j)=>Math.hypot(i+10,j+7)>1.1?'#5c5468':'#2a1a3a');o.r(-17,-12,13,1,Wd[2]).r(-17,-11,13,1,Wd[0]);for(let i=-16;i<=-6;i+=2)o.r(i,-15,1,3,'#3b8fd0');o.r(-17,-16,13,1,'#1f6fa8');
   for(let k=0;k<=8;k++){const hw=8-k,j=-20-k;for(let i=-11-hw;i<=-11+hw;i++)o.s(i,j,(Math.abs(i+11)===hw)?R[0]:((i+k)%3===0?R[1]:i<-11?R[3]:R[2]));}o.r(-20,-20,19,1,R[0]);o.r(-11,-33,1,5,I[2]);
   const fw=[[0,0,0,0],[0,1,1,0],[1,1,0,0]][fl];for(let k=0;k<5;k++){const h=k<2?2:1;for(let q=0;q<h;q++)o.s(-10+k,-33+q+fw[Math.min(3,k)]-(k===4?0:0),k%2?'#ffd43b':'#e63946');}
   /* ladder */for(const i of[-20,-18])o.r(i,-12,1,12,Wd[2]);for(let j=-11;j<0;j+=2)o.s(-19,j,Wd[3]);
   /* the tube slide, a yellow chute with orange rails on a post */for(let k=0;k<=52;k++){const[i,j]=S.sp(k/52);o.s(i,j-1,'#fb8500').s(i,j,k%6<3?'#ffd43b':'#ffe066').s(i,j+1,'#e09600');}o.r(2,-6,1,6,I[3]);o.r(-5,-13,1,2,'#fb8500');
   /* swing set */o.r(6,-22,23,1,I[3]).r(6,-21,23,1,I[2]);o.l(6,-21,3,-1,I[2]).l(6,-21,9,-1,I[1]).l(28,-21,25,-1,I[2]).l(28,-21,31,-1,I[1]);
   const so=[0,1,2,1,0,-1,-2,-1][sw];for(const[cx,ph]of[[17,0]]){const o2=ph?[0,1,2,1,0,-1,-2,-1][(sw+4)%8]:so;o.l(cx-3,-20,cx-3+o2,-7,'#c9c3d4').l(cx+3,-20,cx+3+o2,-7,'#c9c3d4');o.r(cx-4+o2,-6,9,1,Wd[2]);if(!ph)S.kid(o,cx+o2,-9,null,ch);else S.kid(o,cx+o2,-9,['#5a1a4a','#c9184a','#ff6b8b','#ffc2d1'],ch);}
   if(bb>=0){const by=[-2,-6,-8,-6][bb];o.e(24,by,1.5,1.5,(i,j)=>i+j<18+by-1?'#4cc9f0':'#1f7fb0');o.s(24,by,'#ffffff');}
   if(ch)for(const[i,j]of[[-11,-36],[13,-15],[16,-24]]){o.s(i,j,'#ffd43b').s(i-1,j,'#fff6b8').s(i+1,j,'#fff6b8').s(i,j-1,'#fff6b8').s(i,j+1,'#fff6b8');}
   return o.m;});
  /* the kid on the ladder, the deck or the slide */const u=s.sl||0,o=gpN();if(u<1.6){const j=-2-Math.round(u/1.6*11);S.kid(o,-19,j,null,0);}else if(u<2.1)S.kid(o,-14+Math.round((u-1.6)/.5*8),-15,null,0);else{const k=Math.min(1,(u-2.1)/.9),[i,j]=S.sp(k);S.kid(o,i,j-3,GPR.red,1);}fxBlob(c,x,y,Q,o.m);c.restore();}});

/* Wildfire (Hot Streak + Chain Reaction): a fire altar: a stepped stone plinth carved with flame runes, a great iron brazier on three claw feet with dragon heads at its handles, and a fire that roars higher for every burning fruit in the jar. When a burning fruit carries the combo, the dragons' eyes flare and a fireball arcs from the brazier to it */
fxRe('fwild',{gx:g=>fxBX('fwild',.82,30,g),
 tick(s,g,dt,A){if(s.fl>0)s.fl-=dt;const b=(s.l.b||[]).length;s.h=fxA(s.h==null?0:s.h,Math.min(5,b),dt*4);if(!RMO&&s.p>0&&Math.random()<dt*(3+b*3)){const Q=fxBP(g),x=FXS.fwild.gx(g);A.add({k:'sq',x:x+(Math.random()-.5)*10*Q,y:fxRim(g)-(20+s.h*3)*Q,vx:(Math.random()-.5)*40,vy:-60-Math.random()*60,g:-20,T:.9+Math.random()*.6,col:Math.random()<.5?'y':'o'});}},
 ev(s,n,o,A,g){if(n!=='burn'||s.p<=0)return;s.fl=.7;const Q=fxBP(g),x=FXS.fwild.gx(g),y=fxRim(g)-24*Q,f=o.f;fxWd(A,x,y-14*Q,'WHOOSH!','#e63946',{sz:18,T:.8});fxAd(A,{k:'fn',x,y,T:.55,fa:.1,ly:1,d:(c,q,g2)=>{const u=Math.min(1,q.t/.5),P=fxBP(g2),tx=f&&!f.dead?f.x:x,ty=f&&!f.dead?f.y:y,bx=x+(tx-x)*u,by=y+(ty-y)*u-Math.sin(u*Math.PI)*90*g2.K,m=gpN();fzFire(m,0,2,2.5,7,fst(q.t,14)%3);for(let k=1;k<5;k++)m.s(-Math.round((tx-x)/Math.abs(tx-x||1))*k,Math.round(k*.6),k<3?'#fb8500':'#e63946');fxBlob(c,fq(bx,P),fq(by,P),P,m.m);if(u>=1)fxStar(c,tx,ty,g2.P,3,'y');}});},
 back(c,g,s,t){const Q=fxBP(g),x=FXS.fwild.gx(g),y=fq(fxRim(g),Q),h=Math.round(s.h||0),fr=fst(t,10)%3,fl=s.fl>0?1:0;c.save();c.globalAlpha=s.p;
  fzC(c,'WF'+h+'|'+fr+'|'+fl,x,y,Q,()=>{const o=gpN(),S=['#3b3542','#5c5468','#8f889b','#b4afbb'],I=GPR.iron;
   /* the plinth: two steps of dressed stone with mortar lines, runes glowing on the front */o.r(-13,-3,27,3,(i,j)=>j===-3?S[3]:((i+(j===-2?2:0))%6===0)?S[0]:i<-8?S[2]:S[1]);o.r(-10,-7,21,4,(i,j)=>j===-7?S[3]:((i+(j%2?3:0))%5===0||j===-4)?S[0]:i<-6?S[2]:S[1]);
   for(const i of[-6,0,6]){const k=(i/6+fr+3)%3;o.s(i,-5,fl||k===0?'#ffd43b':'#e63946').s(i,-6,fl?'#fff6b8':'#fb8500');}
   /* three claw feet */for(const i of[-6,0,6])o.r(i,-9,1,2,I[2]).s(i-1,-8,I[3]).s(i+1,-8,I[1]);
   /* the bowl */for(let j=-16;j<=-10;j++){const hw=Math.round(11-(j+16)*(j>-13?1.2:.2));for(let i=-hw;i<=hw;i++){const u=(i+hw)/(2*hw);o.s(i,j,j===-16?I[3]:u<.25?I[3]:u<.55?I[2]:u<.85?I[1]:I[0]);}}for(let i=-10;i<=10;i+=4)o.s(i,-15,'#c98a00').s(i,-12,'#7a4a00');o.r(-12,-17,25,1,'#c98a00');
   /* dragon heads at the handles, facing out */for(const sd of[-1,1]){const bx=sd*13;o.r(bx,-17,sd,4,I[2]);for(const[a,b,k]of[[1,-19,I[2]],[2,-19,I[3]],[2,-20,I[2]],[3,-19,I[2]],[3,-18,I[1]],[4,-19,I[1]],[4,-18,I[1]],[5,-18,'#e9e2d0'],[5,-19,I[1]],[1,-20,I[1]],[0,-21,I[2]],[-1,-21,I[1]],[1,-18,I[1]]])o.s(bx+sd*a-sd,b,k);o.s(bx+sd*2-sd,-20,fl?'#fff6b8':'#e63946');if(fl)o.s(bx+sd*6-sd,-18,'#fb8500').s(bx+sd*7-sd,-18,'#ffd43b');}
   /* the fire */fzFire(o,0,-18,8+h,9+h*4+fl*4,fr);for(let i=-10;i<=10;i++)if(o.g(i,-18))o.s(i,-18,(i+fr)%3?'#e63946':'#fb8500');
   return o.m;});
  if(h>=3&&!RMO){c.globalAlpha=s.p*.2;const r=(12+h*3)*Q;for(let j=-r;j<0;j+=Q)for(let i=-r;i<=r;i+=Q)if(i*i+j*j<r*r&&FBY[((i/Q+64)&3)*4+((j/Q+64)&3)]<5)fxR(c,x+i,y-(20)*Q+j,Q,'#ffb347');}
  c.restore();}});

/* Still Water (Low Tide + Clean Plate): a koi garden: a pond in a ring of mossy stones under a weeping willow, a red arched bridge, a stone lantern and lily pads with a lotus. Koi circle under the glassy water; each fruit that settles in the bottom third sends a ring across the pond and a koi leaps */
fxRe('fstill',{gx:g=>fxBX('fstill',.42,48,g),
 tick(s,g,dt){if(s.lp!=null){s.lp+=dt;if(s.lp>1.1)s.lp=null;}s.rg=(s.rg||[]).filter(r=>(r.t+=dt)<1.4);},
 ev(s,n,o,A,g){if(n!=='still'||s.p<=0)return;s.lp=0;s.rg.push({t:0,i:Math.round(Math.random()*16-8)});},
 back(c,g,s,t){const Q=fxBP(g),x=FXS.fstill.gx(g),y=fq(fxRim(g),Q),sw=fst(t,1.5)%3,lt=fst(t,3)%2;c.save();c.globalAlpha=s.p;
  fzC(c,'SW'+sw+'|'+lt,x,y,Q,()=>{const o=gpN(),S=['#4a4452','#6b6475','#8f889b','#b4afbb'],Wl=['#24561f','#2f6a2a','#3f8a35','#5fb84a','#8fdc6a'];
   /* the willow: a gnarled trunk, a crown of drooping leaf, a ragged curtain swaying */for(let j=-1;j>=-20;j--){const cx=14+Math.round(Math.sin(j*.3)*.8);for(let i=-1;i<=1;i++)o.s(cx+i,j,(i+j*2)%3===0?'#4a2a14':i<0?'#a9713a':'#7a4a24');}o.l(14,-16,9,-22,'#7a4a24').l(15,-17,20,-22,'#7a4a24');
   for(const[cx,cy,rx,ry]of[[14,-28,8,3.5],[8,-25,5,3],[20,-25,5,3],[11,-30,4,2],[17,-31,4,2]])o.e(cx,cy,rx,ry,(i,j)=>{const u=((i-cx)/rx+(j-cy)/ry)/2;return fhs(i,j)<.15?Wl[4]:u<-.3?Wl[4]:u<.05?Wl[3]:u<.4?Wl[2]:Wl[1];});
   for(let i=4;i<=24;i++){if(i%5===3||i%5===4)continue;const L=5+Math.round(fhs(i,3)*11)-(i<7||i>21?3:0),top=-21;for(let j=0;j<L;j++){const ii=i+(j>L*.45?[0,1,-1][(sw+i)%3]:0);o.s(ii,top+j,(i+j)%4===0?Wl[3]:i%2?Wl[1]:Wl[2]);}}
   /* the pond in its ring of mossy stones */o.e(-3,-4,20,4.6,(i,j)=>{const d=Math.hypot((i+3)/20,(j+4)/4.6);return d>.84?(fhs(i,j*3)<.2?S[0]:(i+j)%3?S[2]:S[1]):j<=-7?'#a9dcec':j<=-5?'#6fbede':j<=-3?'#4a9fd0':'#3a86bc';});for(const[i,j]of[[-21,-5],[-17,-8],[11,-8],[15,-6],[-9,-9],[2,-9]])o.s(i,j,'#5fb84a').s(i+1,j,'#38862a');
   for(const[cx,cy]of[[-15,-4],[-7,-2],[7,-3]]){o.e(cx,cy,2.4,1.1,'#38862a');o.s(cx+1,cy,'#7bc950').s(cx-1,cy-1,'#7bc950').d(cx+2,cy);}const lo=-7;o.s(lo,-4,'#ffffff').s(lo-1,-4,'#ff8fab').s(lo+1,-4,'#ff8fab').s(lo,-5,'#ffd6e0').s(lo-1,-5,'#ff8fab').s(lo+1,-5,'#ff8fab').s(lo,-3,'#c9184a').s(lo,-6,'#ff8fab');
   for(const[i,j]of[[-12,-6],[-11,-6],[0,-7],[1,-7],[-19,-4],[9,-5]])o.s(i,j,'#e3f3ff');
   /* the bridge: a high red arch, deck and handrail on posts */const ar=(a,r)=>{const an=Math.PI*a/40;return[Math.round(-3-Math.cos(an)*13),Math.round(-Math.sin(an)*r)];};for(let a=0;a<=40;a++){const[i,dj]=ar(a,9),j=-4+dj;o.s(i,j,'#e63946').s(i,j+1,'#a3202c').s(i,j-1,'#ff6b6b');if(a%8===0)for(let q=2;q<=5;q++)o.s(i,j-q,q===5?'#ffd43b':'#c0392b');}for(let a=0;a<=40;a++){const[i,dj]=ar(a,9);o.s(i,-10+dj,'#e63946');}
   /* a stone lantern on the left bank */const lx=-21;o.r(lx-2,-6,5,1,S[1]).r(lx,-10,1,4,S[2]).r(lx-2,-11,5,1,S[3]).r(lx-1,-14,3,3,(i,j)=>i===lx?(lt?'#ffd43b':'#fff6b8'):S[1]).r(lx-3,-15,7,1,S[2]).r(lx-2,-16,5,1,S[3]).s(lx,-17,S[2]).s(lx-3,-16,S[2]).s(lx+3,-16,S[2]);
   return o.m;});
  /* koi under the water, rings and a leaping koi */const kc=[['#fb8500','#ffffff'],['#ffffff','#e63946'],['#ffd43b','#fb8500']];for(let k=0;k<3;k++){const a=(RMO?k*2:t*(.35+k*.07))+k*2.1,kx=x+(-3+Math.cos(a)*14)*Q,ky=y+(-4+Math.sin(a)*1.8)*Q,dir=-Math.sin(a)>0?1:-1;c.globalAlpha=s.p*.8;for(let q=0;q<4;q++)fxR(c,kx-dir*q*Q,ky,Q,q===1?kc[k][1]:kc[k][0]);fxR(c,kx-dir*4*Q,ky+(fst(t,4)%2?Q:-Q)*0,Q,kc[k][1]);}
  c.globalAlpha=s.p;for(const r of s.rg||[]){const u=r.t/1.4,R=2+u*12;for(let a=0;a<24;a++){if(a%2)continue;const an=a/24*Math.PI*2,i=Math.round(Math.cos(an)*R),j=Math.round(Math.sin(an)*R*.22);if(Math.hypot((r.i+i+3)/18,(j)/3.9)>.82)continue;c.globalAlpha=s.p*(1-u);fxR(c,x+(r.i+i)*Q,y+(-4+j)*Q,Q,'#ffffff');}}
  if(s.lp!=null){const u=s.lp/1.1,kx=x+(-8+u*14)*Q,ky=y+(-4-Math.sin(u*Math.PI)*12)*Q,m=gpN(),dn=u>.5;m.s(0,0,'#fb8500').s(-1,dn?-1:1,'#fb8500').s(1,dn?1:-1,'#ffffff').s(-2,dn?-2:2,'#fb8500').s(2,dn?2:-2,'#fb8500').s(3,dn?2:-3,'#e63946');c.globalAlpha=s.p;fxBlob(c,fq(kx,Q),fq(ky,Q),Q,m.m);if(u<.15||u>.85)for(let k=-2;k<=2;k++)fxR(c,kx+k*Q,y-(5+Math.abs(k))*Q,Q,'#e3f3ff');}
  c.restore();}});

/* Big Bang (Bloom Bomb + Landslide): an observatory on a crag: a drum of dressed stone with a copper dome, the shutter open and a brass telescope trained on a spiral nebula wheeling in the sky. Every Boom this jar lights a star of a constellation over it; a Boom flashes the nebula's core white, throws a shock ring and a spray of stars, and the telescope kicks */
Object.assign(FXS.gbang,{x(g){return fxBX('gbang',.5,36,g);},NX:-9,NY:-36,
 ev(s,n,o,A,g){if(n==='jar'){s.nb=0;return;}if(n!=='boom'||s.p<=0)return;s.fl=.9;s.nb=Math.min(7,(s.nb||0)+1);const Q=fxBP(g),x=FXS.gbang.x(g)+FXS.gbang.NX*Q,y=fxRim(g)+FXS.gbang.NY*Q;fxWd(A,x,y-13*Q,'BANG!','#6b3fb0',{sz:22,T:.9});for(let k=0;k<24;k++){const a=k/24*Math.PI*2;fxAd(A,{k:'star',x:x+Math.cos(a)*5*Q,y:y+Math.sin(a)*3*Q,vx:Math.cos(a)*170,vy:Math.sin(a)*110,T:.85,col:['y','b','m','w'][k%4]});}
  fxAd(A,{k:'fn',x,y,T:.7,fa:.4,d:(c,q,g2)=>{const u=q.t/.7,R=3+u*24,P=fxBP(g2);for(let a=0;a<48;a++){if(a%2)continue;const an=a/48*Math.PI*2;fxR(c,x+Math.round(Math.cos(an)*R)*P,y+Math.round(Math.sin(an)*R*.55)*P,P,u<.35?'#ffffff':'#b388eb');}}});},
 tick(s,g,dt){if(s.fl>0)s.fl-=dt;},
 back(c,g,s,t){if(s.p<=0)return;const S0=FXS.gbang,Q=fxBP(g),x=S0.x(g),y=fq(fxRim(g),Q),fl=s.fl>0?s.fl:0,kk=fl>.6?1:0,nb=s.nb||0,nx=x+S0.NX*Q,ny=y+S0.NY*Q;c.save();
  /* the nebula: a dithered glow and two spiral arms of stars round a blazing core, turning slowly (drawn into a cached image per step of its turn) */const st=RMO?0:Math.floor(t*.3/(Math.PI*2)*48)%48,a1=st/48*Math.PI*2;c.globalAlpha=s.p;fxDC(c,'neb'+st,nx-16*Q,ny-9*Q,33*Q,19*Q,c=>{const a0=a1;c.globalAlpha=.85;for(let j=-6;j<=6;j++)for(let i=-13;i<=13;i++){const d=Math.hypot(i/13,j/6);if(d>1)continue;const an=Math.atan2(j/6,i/13)-a0,sp=Math.cos(2*an-d*5);if(FBY[((i+64)&3)*4+((j+64)&3)]/16<.4+(1-d)*(.55+.3*sp))fxR(c,nx+i*Q,ny+j*Q,Q,d<.3?'#c9184a':sp>.3?'#6b3fb0':'#3d2a52');}
  for(let k=0;k<80;k++){const arm=k%2,u=(k>>1)/40,an=a0+arm*Math.PI+u*4.4,R=1+u*13,i=Math.round(Math.cos(an)*R+(fhs(k,3)-.5)*2),j=Math.round(Math.sin(an)*R*.48+(fhs(k,4)-.5)*1.4);c.globalAlpha=1;fxR(c,nx+i*Q,ny+j*Q,Q,u<.2?'#ffffff':u<.5?(k%3?'#e3d4ff':'#ff8fab'):(k%3?'#b388eb':'#4cc9f0'));}
  });c.globalAlpha=s.p;const cr=fl?(fst(t,16)%2?'#ffffff':'#fff6b8'):fst(t,3)%2?'#fff6b8':'#ffd43b';for(const[i,j]of[[0,0],[-1,0],[1,0],[0,-1],[0,1],[-2,0],[2,0]])fxR(c,nx+i*Q,ny+j*Q,Q,Math.abs(i)>1?'#ffd43b':cr);if(fl){c.globalAlpha=s.p*Math.min(1,fl);for(const[i,j]of[[-3,0],[3,0],[0,-2],[0,2],[-4,0],[4,0],[-1,-1],[1,1],[1,-1],[-1,1]])fxR(c,nx+i*Q,ny+j*Q,Q,'#ffffff');c.globalAlpha=s.p;}
  /* the constellation: a star per Boom this jar, joined up */const CS=[[9,-40],[13,-37],[17,-39],[16,-34],[20,-32],[13,-31],[9,-33]];for(let k=0;k<nb;k++){const[i,j]=CS[k];if(k){const[i0,j0]=CS[k-1];c.globalAlpha=s.p*.55;for(let q=1;q<6;q++)fxR(c,x+Math.round(i0+(i-i0)*q/6)*Q,y+Math.round(j0+(j-j0)*q/6)*Q,Q,'#a9e4ff');c.globalAlpha=s.p;}fxStar(c,x+i*Q,y+j*Q,Q,1+(fst(t+k*.3,4)%2),'y');}
  fzC(c,'BB2'+kk,x,y,Q,()=>{const o=gpN(),S=['#3b3542','#5c5468','#8f889b','#b4afbb','#d6d2dc'],C=GPR.cop,G=GPR.gold;
   /* the crag */o.e(1,0,19,3.5,(i,j)=>j>0?null:(fhs(i,j)<.18?S[0]:i<-8?S[2]:S[1]));o.r(-18,-1,38,1,S[1]);for(const[i,j]of[[-13,-2],[8,-2],[14,-1],[-4,-1]])o.s(i,j,'#5fb84a').s(i+1,j,'#38862a');
   /* the drum: stone courses, a door, windows */o.r(-11,-16,25,15,(i,j)=>((j%3===0)||((i+(Math.floor(-j/3)%2)*3)%6===0))?S[1]:i<-6?S[4]:i<0?S[3]:i>9?S[1]:S[2]);o.r(0,-8,4,7,(i,j)=>j===-8?'#4a2a14':i===0?'#a9713a':'#7a4a24');o.s(3,-5,G[2]);for(const wx of[-8,8])o.r(wx,-13,2,3,(i,j)=>j===-13?'#2a1a3a':'#ffd43b');o.r(-12,-17,27,1,S[4]);o.r(-12,-1,27,1,S[0]);
   /* the copper dome with its ribs, the shutter slit open */o.e(1,-17,12,10,(i,j)=>j>-17?null:(((i-1)%4===0&&j<-18)?C[0]:gpSh(1,-17,12,10,C)(i,j)));for(let j=-27;j<=-18;j++){const sx=-3+Math.round((j+27)*.2);o.s(sx,j,'#1e1824').s(sx+1,j,'#1e1824').s(sx+2,j,'#3b3542');}o.s(1,-28,G[2]).s(1,-29,G[3]).s(0,-28,G[1]).s(2,-28,G[1]);
   /* the telescope, trained up and left on the nebula */const kx=kk;for(let q=0;q<12;q++){const i=-1-q+kx,j=-21-Math.round(q*.8)+kx,w=q>9?1:0;o.s(i,j,q>9?G[3]:G[2]).s(i,j+1,G[1]);if(w)o.s(i,j-1,G[2]);}o.s(-13+kx,-31+kx,'#a9e4ff').s(-13+kx,-30+kx,'#1f6fa8').s(-12+kx,-31+kx,'#1f6fa8');
   return o.m;});c.restore();}});

/* Full Deck (Joker Seed + Wild Card): a magician's card table: a house of cards on the felt, and a jack-in-the-box Joker. The box's lamps count the drops to the next Wildcard and the Joker's spring rises with them; on the Wildcard drop it pops right out laughing. A Wildcard merge at full points makes the house of cards bounce and spray cards */
Object.assign(FXS.gdeck,{x(g){return fxBX('gdeck',.25,40,g);},
 tick(s,g,dt){const k=s.l.k||0;if(k===0&&s.k0===6)s.pop=0;s.k0=k;if(s.pop!=null){s.pop+=dt;if(s.pop>1.6)s.pop=null;}if(s.hb!=null){s.hb+=dt;if(s.hb>.5)s.hb=null;}},
 back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.gdeck.x(g),y=fq(fxRim(g),Q),k=s.l.k||0,pp=s.pop!=null?(fst(s.pop,8)%2):-1,lf=k>=6||pp>=0,hb=s.hb!=null?(fst(s.hb,12)%2):0,sp=lf?(pp>=0?13:11):2+k*1.2,bo=fst(t,lf?8:2)%2;c.save();c.globalAlpha=s.p;
  fzC(c,'FD2'+k+'|'+pp+'|'+hb+'|'+bo,x,y,Q,()=>{const o=gpN(),G=GPR.gold,Wd=GPR.wood,RB=['#7a0f1a','#c0392b','#e63946'],WF=['#c9c3d4','#e8dcc4','#ffffff'],
    card=(x0,y0,dir,back,su)=>{for(let q=0;q<8;q++){const ii=x0+Math.round(q*dir*.42),jj=y0-q;for(let e=0;e<2;e++){const edge=q===0||q===7;o.s(ii+e,jj,back?(edge?RB[0]:(q+e)%2?RB[1]:RB[2]):(edge?WF[1]:q===4&&e===(dir>0?1:0)?su:WF[2]));}}};
   /* the table: green felt, a gold rail, turned legs */o.r(-20,-6,41,2,(i,j)=>j===-6?'#2f8a4c':'#1f6b3a');o.r(-20,-4,41,1,G[1]);for(const i of[-18,17])o.r(i,-3,2,3,(a)=>a===i?Wd[3]:Wd[1]);o.r(-19,-1,4,1,Wd[0]).r(16,-1,4,1,Wd[0]);
   /* the house of cards: leaning pairs (a red back against a white face) with flat cards laid across each storey */const dy=hb?-1:0;let n=0;
   for(const[x0,j0,np]of[[-19,-7,3],[-15,-17,2],[-11,-27,1]]){for(let p=0;p<np;p++){const bx=x0+p*8;card(bx,j0+dy,1,1);card(bx+6,j0+dy,-1,0,n%2?'#2a1a3a':'#e63946');n++;}if(np>1){for(let i=x0+1;i<x0+np*8-2;i++){o.s(i,j0-8+dy,(i%3)?'#1f7fb0':'#43a9e0');o.s(i,j0-9+dy,'#0e3a5c');}}}
   o.s(-7,-36+dy,'#ffd43b');
   /* the jack-in-the-box */const bx=11;o.r(bx-5,-16,11,10,(i,j)=>j===-16?'#e3d4ff':i===bx-5?'#b388eb':i===bx+5?'#3d2a52':(i+j)%4===0?'#5a2f9a':'#6b3fb0');o.s(bx,-13,G[2]).s(bx-1,-12,G[2]).s(bx+1,-12,G[2]).s(bx,-11,G[2]).s(bx,-12,G[3]);for(let q=0;q<7;q++)o.s(bx-3+q,-8,q<k||lf?(lf?'#ffd43b':'#ff4d8d'):'#2a1a3a');
   for(let q=0;q<6;q++)o.s(bx-5-q,-17-q,q%2?'#b388eb':'#e3d4ff');
   /* the spring and the Joker */const top=-17-Math.round(sp);for(let j=-17;j>top;j--)o.s(bx+((j%2)?-1:1),j,'#c9c3d4').s(bx,j,'#8f8a99');const hj=top-3+(lf&&bo?-1:0);o.r(bx-3,hj+3,7,1,'#ffffff').s(bx-2,hj+4,'#ff4d8d').s(bx,hj+4,'#ffd43b').s(bx+2,hj+4,'#4cc9f0');
   o.e(bx,hj,3.4,3.2,(i,j)=>i<bx&&j<hj?'#ffffff':'#ece8f2');o.s(bx-1,hj-1,'#2a1a3a').s(bx+1,hj-1,'#2a1a3a');if(lf){o.s(bx-1,hj-2,'#2a1a3a').s(bx+1,hj-2,'#2a1a3a');o.r(bx-1,hj+1,3,1,'#c9184a');o.s(bx,hj+2,'#ff8fab').s(bx-2,hj+1,'#c9184a').s(bx+2,hj+1,'#c9184a');}else o.r(bx-1,hj+1,3,1,'#c9184a');o.s(bx-2,hj,'#ff8fab').s(bx+2,hj,'#ff8fab').s(bx,hj,'#e63946');
   for(let q=0;q<5;q++){o.s(bx-1-q,hj-4-q+Math.floor(q/2),'#e63946').s(bx-2-q,hj-4-q+Math.floor(q/2),q%2?'#a3202c':'#e63946');o.s(bx+1+q,hj-4-q+Math.floor(q/2),'#ffd43b').s(bx+2+q,hj-4-q+Math.floor(q/2),q%2?'#e09600':'#ffd43b');}o.s(bx-7,hj-7,'#ffd43b').s(bx+7,hj-7,'#e63946');o.r(bx-3,hj-4,7,1,'#4cc9f0');
   return o.m;});c.restore();}});
{const h0=FXS.gdeck.hit;FXS.gdeck.hit=function(s,o,A,g){s.hb=0;h0.call(this,s,o,A,g);};}

/* Honeycomb (Pollen Count + Cross-Pollination): a wild hive: a gnarled oak with a great comb hanging from its branch, its hexagons filling with honey for every pollinated fruit in the jar, drips running down into a honey pot below, bees working round it. A pollinated merge that passes on its pollen: the comb glows, SWEET! and a honey drop flies to the new fruit */
Object.assign(FXS.fhcomb,{x(g){return fxBX('fhcomb',.7,32,g);},
 tick(s,g,dt){if(s.hn!=null){s.hn+=dt;if(s.hn>1)s.hn=null;}},
 back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.fhcomb.x(g),y=fq(fxRim(g),Q),pn=Math.min(14,s.l.pn||0),dr=fst(t,3)%5,gl=s.hn!=null&&s.hn<.6?1:0;c.save();c.globalAlpha=s.p;
  fzC(c,'HC'+pn+'|'+dr+'|'+gl,x,y,Q,()=>{const o=gpN(),Wd=GPR.wood,B=['#3a2410','#5a3a1e','#7a5230','#9c7046'],Lf=['#2f6a2a','#3f8a35','#5fb84a','#8fdc6a'];
   /* the oak: roots, a gnarled trunk with bark, a branch reaching right, a few leaves */o.r(-15,-1,9,1,B[1]);o.s(-16,-1,B[1]).s(-6,-1,B[1]);for(let j=-2;j>=-34;j--){const w=j>-6?4:3,cx=-11+Math.round(Math.sin(j*.25)*.8);for(let i=-w;i<=w;i++)o.s(cx+i,j,(i+((j*3)%4)+8)%4===0?B[0]:i<-1?B[3]:i>1?B[1]:B[2]);}o.e(-11,-18,1.3,1.8,'#2a1a10');
   for(let i=-8;i<=12;i++){const j=-33+Math.round((i+8)*.12)+(i>6?1:0);o.s(i,j,i%4?B[2]:B[0]).s(i,j+1,B[1]);}o.e(-12,-37,7,4,gpSh(-12,-37,7,4,Lf));o.e(10,-35,4,2.4,gpSh(10,-35,4,2.4,Lf));
   /* the comb: a hexagon lattice (each cell the nearest of a staggered grid of centres, walls where two are nearly as near), filled with honey from the bottom up */const cx=4,cy=-21,HC=[];for(let r=-3;r<=3;r++)for(let q=-3;q<=3;q++)HC.push([q*6+(r%2?3:0),r*5]);const near=(i,j)=>{let a=1e9,b=1e9,k=-1;for(let n=0;n<HC.length;n++){const d=Math.hypot(i-HC[n][0],(j-HC[n][1])*1.15);if(d<a){b=a;a=d;k=n;}else if(d<b)b=d;}return[k,b-a];};
   const inC=(i,j)=>((i/10)**2+(j/11)**2<=1)&&!(j>8&&Math.abs(i)>5),used=new Set();for(let j=-11;j<=11;j++)for(let i=-10;i<=10;i++)if(inC(i,j)){const[k,dd]=near(i,j);if(dd>=1.1)used.add(k);}
   const ord=[...used].sort((a,b)=>HC[b][1]-HC[a][1]||Math.abs(HC[a][0])-Math.abs(HC[b][0])),fill=new Set(ord.slice(0,Math.round(pn/14*ord.length)));
   for(let j=-11;j<=11;j++)for(let i=-10;i<=10;i++){if(!inC(i,j))continue;const[k,dd]=near(i,j),wall=dd<1.1||!used.has(k);if(wall){o.s(cx+i,cy+j,gl?'#fff6b8':(i+j)%2?'#e09600':'#c98a00');continue;}const f=fill.has(k),hl=(i-HC[k][0]+j-HC[k][1])<-1;o.s(cx+i,cy+j,f?(gl?'#ffe066':hl?'#ffc94d':'#f59f00'):(hl?'#fff9d6':'#fff2b8'));}
   for(const[i,j]of[[-9,4],[-8,7],[9,2],[8,6],[0,11]])if(!o.g(cx+i,cy+j))o.s(cx+i,cy+j,'#c98a00');
   o.r(cx-1,cy-12,3,2,'#c98a00');
   /* drips into the pot */const dj=cy+12+dr*2;if(pn>0){o.s(cx,cy+11,'#f59f00');o.s(cx,cy+12,'#ffb000');}
   /* the honey pot with a dipper */o.e(cx,-4,4,3.4,(i,j)=>gpSh(cx,-4,4,3.4,['#7a3a1e','#a85a2e','#cf7a42','#efa070'])(i,j));o.r(cx-3,-8,7,1,'#7a3a1e');o.r(cx-2,-8,5,1,pn>6?'#ffb000':'#cf7a42');o.l(cx+1,-8,cx+4,-13,'#a9713a');o.r(cx-1,-5,3,2,'#fff2b8');o.s(cx,-4,'#e09600');
   /* flowers at its feet */for(const[i,col]of[[-4,'#ff8fab'],[12,'#b388eb'],[15,'#ffffff']]){o.s(i,-1,'#38862a').s(i,-2,'#38862a').s(i,-3,col).s(i-1,-3,col).s(i+1,-3,col).s(i,-4,col).s(i,-3,'#ffd43b');}
   return o.m;});
  /* bees at work */for(let k=0;k<4;k++){const a=(RMO?k*1.6:t*(1.5+k*.3))+k*1.6,bx=x+(4+Math.cos(a)*(10+k))*Q,by=y+(-21+Math.sin(a*1.3)*9)*Q,f=fst(t+k*.05,14)%2;fxR(c,bx,by,Q,'#2a1a3a');fxR(c,bx+Q,by,Q,'#ffd43b');fxR(c,bx-Q,by,Q,'#ffd43b');fxR(c,bx,by-Q,Q,f?'#ffffff':'#e3f3ff');}
  c.restore();}});
{const e0=FXS.fhcomb.ev;FXS.fhcomb.ev=function(s,n,o,A,g){if(n==='honey'&&s.p>0)fxWd(A,FXS.fhcomb.x(g)+4*fxBP(g),fxRim(g)-40*fxBP(g),'SWEET!','#e09600',{sz:17,T:.9});e0.call(this,s,n,o,A,g);};}

/* Butterfly Garden's butterflies, drawn larger: fore and hind wings with veins and eyespots, a striped body and antennae, four wing frames (open, half, edge on, half) */
FXS.fbfly.bug=function(c,x,y,P,col,fl,big){const k=[0,1,2,1][fst(performance.now()/1000+x*.013,big?5:11)%4];fzC(c,'BF3'+col[0]+k,x,y,P,()=>{const m=gpN(),C0=col[0],C1=col[1],C2=col[2],sc=[1,.6,.3][k];
 /* one wing shape (a broad forewing with an eyespot and a rounded hindwing), squeezed sideways for the flap */const FW={'-5':[2,4],'-4':[1,5],'-3':[1,6],'-2':[1,6],'-1':[1,5],'0':[1,3]},HW={'1':[1,4],'2':[1,4],'3':[1,3],'4':[2,2]},put=(i,j,cl)=>{const ii=Math.max(1,Math.round(i*sc));m.s(ii,j,cl).s(-ii,j,cl);};
 for(const j in FW){const[a,b]=FW[j];for(let i=a;i<=b;i++)put(i,+j,i===b||+j===-5?C1:C0);}for(const j in HW){const[a,b]=HW[j];for(let i=a;i<=b;i++)put(i,+j,i===b||+j===4?C1:C0);}if(k<2){put(4,-3,C2);put(5,-3,'#ffffff');put(2,2,C2);put(3,-4,C2);}else put(1,-3,C2);
 for(let j=-3;j<=3;j++)m.s(0,j,j<-1?'#2a1a3a':j%2?'#3d2a52':'#5a4470');m.s(-1,-5,'#2a1a3a').s(-2,-6,'#2a1a3a').s(-2,-7,C2).s(1,-5,'#2a1a3a').s(2,-6,'#2a1a3a').s(2,-7,C2);return m.m;});};

/* Zen Garden (Gargoyle + Rock Garden): a temple garden: a red torii gate with a pine behind, a bed of raked gravel with three mossy boulders in their rings, a pebble raked in for every rock in the jar, a stone lantern whose windows light drop by drop towards the next rock (it blazes on the rock's drop), and a komainu, the stone lion-dog that guards temples, whose eyes glow while rocks are in the jar. A merge it scores: the komainu roars and the rings ripple out */
Object.assign(FXS.zen,{x(g){return fxBX('zen',.84,46,g);},
 tick(s,g,dt){if(s.gl>0)s.gl-=dt;},hit(s){s.gl=.6;},
 front(c,g,s,t){if(s.p<=0)return;FXS.zen.front0(c,g,s,t);},
 back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.zen.x(g),y=fq(fxRim(g),Q),sq=s.l.sq||0,lit=((sq%6)+6)%6,nr=FXC?Math.min(8,FXC.F.filter(f=>f.s==='stone').length):0,gl=s.gl>0?1:0,rk=fst(t,1)%12,sw=fst(t,1)%2;c.save();c.globalAlpha=s.p;
  fzC(c,'ZG'+lit+'|'+nr+'|'+gl+'|'+rk+'|'+sw,x,y,Q,()=>{const o=gpN(),S=['#4a4452','#6b6475','#8f889b','#b4afbb'],Mo=['#2f6a2a','#3f8a35','#5fb84a'],Pn=['#1f4a2a','#2f6a3a','#4a8a4a','#6fae5a'];
   /* the pine behind */o.r(8,-26,2,10,(i)=>i===8?'#7a4a24':'#4a2a14');for(const[cx,cy,rx]of[[9,-29,6],[5,-25,4.5],[12,-24,4.5]])o.e(cx,cy,rx,2.2,(i,j)=>gpSh(cx,cy,rx,2.2,Pn)(i,j));
   /* the torii: two red pillars with black feet, a curved black kasagi over a red beam, a tie beam and its tablet */for(const i of[-8,5])o.r(i,-22,2,18,(a,j)=>j>-6?'#2a1a3a':a===i?'#ff6b6b':'#c0392b');o.r(-10,-19,18,1,'#c0392b').r(-10,-18,18,1,'#7a0f1a');for(let i=-13;i<=10;i++){const up=Math.abs(i+1.5)>9?1:0;o.s(i,-23-up,'#2a1a3a').s(i,-22-up,'#e63946');}o.r(-2,-21,3,2,'#2a1a3a').s(-1,-20,'#ffd43b');
   /* the gravel bed: a low stone kerb, raked lines, a rake drawing a new line */o.r(-19,-2,37,2,(i,j)=>j===-2?S[3]:S[1]);for(let j=-6;j<=-3;j++)for(let i=-18;i<=16;i++)o.s(i,j,(j+i*0)%2?'#e8e2d0':'#d6cfba');for(let i=-18;i<=16;i++)if(i<-18+rk*3)o.s(i,-5,'#c4bca4');o.s(-18+rk*3,-6,'#a9713a').s(-18+rk*3,-7,'#a9713a').s(-19+rk*3,-6,'#a9713a');
   /* boulders in their rake rings */for(const[cx,cy,rx]of[[-11,-5,3],[0,-4,2],[12,-5,2.5]]){for(let a=0;a<28;a++){const an=a/28*Math.PI*2,i=Math.round(cx+Math.cos(an)*(rx+2)),j=Math.round(cy+Math.sin(an)*1.6);if(j>=-6&&j<=-3)o.s(i,j,'#b8ae94');}o.e(cx,cy-1,rx,rx*.8,(i,j)=>gpSh(cx,cy-1,rx,rx*.8,S)(i,j));o.s(Math.round(cx-rx+1),Math.round(cy-1-rx*.6),Mo[2]).s(Math.round(cx),Math.round(cy-1-rx*.8),Mo[1]);}
   /* a pebble for every rock in the jar */const PB=[[-16,-4],[-6,-3],[5,-3],[15,-4],[-3,-6],[8,-6],[-14,-6],[14,-6]];for(let k=0;k<nr;k++){const[i,j]=PB[k];o.s(i,j,S[0]).s(i+1,j,S[1]);if(gl)o.s(i,j-1,'#ffd43b');}
   /* the stone lantern: base, shaft, firebox with six windows, a hat and a jewel */const lx=-16;o.r(lx-2,-8,5,1,S[2]).r(lx-1,-11,3,3,(i)=>i===lx-1?S[3]:S[1]).r(lx-3,-12,7,1,S[3]).r(lx-2,-16,5,4,(i,j)=>i===lx-2||i===lx+2?S[2]:S[1]);const W=[[lx-1,-13],[lx+1,-13],[lx-1,-14],[lx+1,-14],[lx-1,-15],[lx+1,-15]];for(let k=0;k<6;k++)o.s(W[k][0],W[k][1],k<lit?(lit>=5?'#fff6b8':'#ffd43b'):'#2a1a3a');o.s(lx,-14,lit>=5?'#ffd43b':S[0]);o.r(lx-4,-17,9,1,S[2]).r(lx-3,-18,7,1,S[3]).r(lx-1,-19,3,1,S[2]).s(lx,-20,lit>=5?'#ffd43b':S[3]);o.s(lx-4,-18,S[2]).s(lx+4,-18,S[2]);
   /* the komainu on its plinth: a sitting lion-dog, curly mane, open jaws, a paw on a ball, a flame of a tail */const kx=13,ey=nr>0||gl;o.r(kx-5,-8,11,2,(i,j)=>j===-8?S[3]:(i+kx)%4===0?S[0]:S[1]);o.r(kx-4,-9,9,1,S[2]);
   o.e(kx+1,-12,3.2,2.6,(i,j)=>gpSh(kx+1,-12,3.2,2.6,S)(i,j));o.e(kx-1,-13,2.4,3.2,(i,j)=>gpSh(kx-1,-13,2.4,3.2,S)(i,j));o.r(kx-2,-11,2,2,(i)=>i===kx-2?S[3]:S[2]);o.e(kx-4,-10.5,1.4,1.4,(i,j)=>(i+j)%2?'#c98a00':'#e09600');
   for(let a=0;a<14;a++){const an=a/14*Math.PI*2,i=Math.round(kx-1+Math.cos(an)*3.6),j=Math.round(-18+Math.sin(an)*3.2);o.s(i,j,a%2?S[0]:S[2]);}o.e(kx-2,-18,2.6,2.3,(i,j)=>gpSh(kx-2,-18,2.6,2.3,S)(i,j));
   o.s(kx-5,-18,S[2]).s(kx-5,-17,gl?'#2a1a3a':S[1]).s(kx-6,-17,S[1]);if(gl){o.s(kx-5,-16,'#2a1a3a').s(kx-6,-16,'#e63946').s(kx-6,-17,'#ffffff');}o.s(kx-3,-19,ey?(gl?'#ffffff':'#7bc950'):'#2a1a3a');if(ey&&!gl)o.s(kx-4,-19,'#b6e36a');
   for(const[i,j]of[[kx+4,-14],[kx+5,-15],[kx+4,-16],[kx+5,-17],[kx+4,-18]])o.s(i,j,(j%2)?S[3]:S[1]);
   return o.m;});c.restore();}});

/* Hedge Fund (Compound Interest + Tip Jar): a topiary bank: a hedge clipped into a temple of finance, hedge columns under a pediment with a gold coin turning in it, gold bars between the columns rising with your interest, and a tip jar on the steps that fills with every coin it pays this jar. Every 8th merge the coin flips out of the pediment, rings, and drops into the jar */
FXS.fhedge={x(g){return fxBX('fhedge',.12,34,g);},
 tick(s,g,dt,A){const v=Math.min(1,((A.SD&&A.SD.ic)||0)/87.5);s.v=fxA(s.v==null?v:s.v,v,dt*.5);if(s.cf!=null){s.cf+=dt;if(s.cf>.9)s.cf=null;}},
 ev(s,n,o,A,g){if(n==='jar'){s.nc=0;return;}if(n!=='hcoin'||s.p<=0)return;s.cf=0;s.nc=Math.min(9,(s.nc||0)+1);const Q=fxBP(g),x=FXS.fhedge.x(g),y=fxRim(g)-23*Q;fxWd(A,x,y-8*Q,'KA-CHING!','#e09600',{sz:17,T:.9});fxAd(A,{k:'fn',x,y,vx:(11*Q)/.8,vy:-160,g:520,T:.8,fa:.1,ly:1,d:(c,q,g2)=>{const P=fxBP(g2),m=gpN(),f=fst(q.t,10)%3;if(f===1)m.r(0,-1,1,3,'#c98a00');else m.e(0,0,f?1:1.6,1.6,(i,j)=>i+j<0?'#fff6b8':'#ffd43b');fxBlob(c,fq(q.x,P),fq(q.y,P),P,m.m);}});},
 back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.fhedge.x(g),y=fq(fxRim(g),Q),v=s.v||0,cf=s.cf!=null,sp=cf?3:fst(t,4)%4,nc=s.nc||0,vb=Math.round(v*20);c.save();c.globalAlpha=s.p;
  fzC(c,'HF'+vb+'|'+sp+'|'+nc,x,y,Q,()=>{const o=gpN(),H=['#1f4a1a','#2f6a2a','#3f8a35','#5fb84a','#8fdc6a'],hg=(i,j,a)=>{const n=fhs(i,j);return n<.12?H[0]:n>.9?H[4]:a<.3?H[3]:a<.7?H[2]:H[1];},S=['#6b6475','#8f889b','#b4afbb','#d6d2dc'],G=GPR.gold;
   /* steps */o.r(-15,-1,31,1,S[1]).r(-14,-2,29,1,S[2]).r(-13,-3,27,1,S[3]);
   /* the hedge plinth and the columns */o.r(-13,-6,27,3,(i,j)=>hg(i,j,(i+13)/27));o.r(-12,-18,25,12,(i,j)=>(i+j)%5===0?'#14260f':'#1a3016');for(const i of[-12,-6,4,10])o.r(i,-18,3,12,(a,j)=>hg(a,j,(a-i)/3));for(const i of[-12,-6,4,10]){o.r(i-1,-19,5,1,(a,j)=>hg(a,j,.2));o.r(i-1,-7,5,1,(a,j)=>hg(a,j,.6));}
   /* gold bars inside, rising with the interest */const HB=[2,4,6,8,10];for(let k=0;k<5;k++){const f=Math.max(0,Math.min(1,v*5-k)),h=Math.max(f>0?1:0,Math.round(HB[k]*f));for(let q=0;q<h;q++){o.s(-2+k,-7-q,q===h-1?G[3]:q%3===0?G[1]:G[2]);}}for(const i of[-9,7])for(let q=0;q<Math.round(v*6);q++)o.s(i,-7-q,q%2?G[1]:G[2]);
   /* the entablature and pediment, a gold coin turning in it */o.r(-14,-21,29,2,(i,j)=>hg(i,j,(i+14)/29));for(let k=0;k<6;k++){const hw=14-k*2.4;for(let i=Math.round(-hw);i<=Math.round(hw);i++)o.s(i,-22-k,hg(i,-22-k,(i+hw)/(2*hw)));}o.s(0,-28,H[3]);
   const cw=[1.8,1.1,.4,1.1][sp];o.e(0,-24,cw,1.8,(i,j)=>sp===2?G[1]:i+j<-24?G[3]:G[2]);if(sp!==2&&cw>1)o.s(0,-24,G[1]);
   /* the tip jar on the steps */const jx=13;o.r(jx-2,-9,5,6,(i,j)=>i===jx-2?'#e3f3ffd0':'#cfe8f5b0');o.r(jx-3,-10,7,1,'#a9cfe0');for(let q=0;q<nc;q++){const i=jx-1+(q%3),j=-4-Math.floor(q/3);o.s(i,j,q%2?G[2]:G[1]);}o.r(jx-1,-11,3,1,'#e8dcc4').s(jx,-11,'#2a1a3a');
   /* clippers resting on the plinth */o.l(-13,-7,-9,-9,'#8f889b').l(-13,-8,-9,-8,'#c9c3d4').s(-14,-7,'#e63946').s(-14,-8,'#e63946');
   return o.m;});c.restore();}};
FXH.hfund=['cint','fhedge'];
{const x0=FXS.cint.x;FXS.cint.x=function(g){return FXC&&FXC.S.cint&&FXC.S.cint.l&&FXC.S.cint.l.hf?-1e5:x0.call(this,g);};}

/* Amphitheatre (Centre Stage + Floor Show): a stone theatre behind the jar: tiers of seats full of fruit, columns with braziers at the ends, an arcade at the top. A merge on the stage: the crowd cheers. A standing ovation (a merge in the middle third touching the floor, scored twice): the crowd leaps up, BRAVO! and roses fly into the jar */
FXS.famph={x(g){return fxBX('famph',.5,46,g);},old:0,
 tick(s,g,dt){if(s.ch!=null){s.ch+=dt;if(s.ch>.8)s.ch=null;}if(s.ov!=null){s.ov+=dt;if(s.ov>2)s.ov=null;}},
 hit(s,o,A,g){const w=g.R-g.L;if(o.x!=null&&o.x>g.L+w/3&&o.x<g.L+2*w/3)s.ch=0;},
 ev(s,n,o,A,g){if(n!=='ovat'||s.p<=0)return;s.ov=0;const Q=fxBP(g),x=FXS.famph.x(g),y=fxRim(g)-22*Q;fxWd(A,x,y-6*Q,'BRAVO!','#c0392b',{sz:22,T:1.2});for(let k=0;k<7;k++){const sx=x+(k-3)*6*Q;fxAd(A,{k:'fn',x:sx,y,vx:(o.x-sx)/.9,vy:-120,g:(2*(o.y-y+108))/(.81),T:.9,dl:k*.07,fa:.15,ly:1,d:(c,q,g2)=>{const P=g2.P,m=gpN(),r=fst(q.t,10)%4;m.s(0,0,'#e63946').s(1,0,'#a3202c').s(0,-1,'#ff6b6b').s(1,-1,'#e63946');const d=[[0,1],[1,1],[1,0],[1,-1]][r];m.s(d[0]*2,1+d[1],'#38862a').s(d[0]*3,2+d[1],'#38862a');fxBlob(c,fq(q.x,P),fq(q.y,P),P,m.m);}});}},
 back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.famph.x(g),y=fq(fxRim(g),Q),ov=s.ov!=null,st=ov?2:s.ch!=null?1:0,bf=st?fst(t,10)%2:fst(t,1.5)%2,fr=fst(t,8)%3;c.save();c.globalAlpha=s.p;
  fzC(c,'AM'+st+'|'+bf+'|'+fr,x,y,Q,()=>{const o=gpN(),S=['#6b5a48','#8f7a62','#b39c7e','#d6c2a0','#efe0c4'],FC=['#e63946','#fb8500','#ffd43b','#7bc950','#b388eb','#ff8fab','#4cc9f0','#a9713a'];
   /* the tiers, each a seat and a riser, wider as they rise and curving up at the ends */const cv=(i,hw)=>Math.round(Math.pow(Math.abs(i)/hw,4)*2);for(let k=0;k<6;k++){const hw=13+k*2,j=-3-k*3;for(let i=-hw;i<=hw;i++){const jj=j-cv(i,hw);o.s(i,jj,S[4-(k%2)]).s(i,jj+1,S[1]).s(i,jj+2,S[2]);if(cv(i,hw))for(let q=jj+3;q<=j+2;q++)o.s(i,q,S[2]);}for(let i=-hw;i<=hw;i+=Math.max(4,7-k))o.s(i,j+1-cv(i,hw),S[0]);}
   /* the crowd, seated on every tier, up on their feet for an ovation */for(let k=0;k<5;k++){const hw=13+k*2,j=-3-k*3;for(let i=-hw+1;i<hw;i+=2){if(Math.abs(i)<2)continue;const n=fhs(i,k);if(n<.25)continue;const col=FC[Math.floor(n*97)%8],jj=j-cv(i,hw),up=st===2?(((i+k+bf)%2)?2:1):st===1&&((i+k+bf)%3===0)?1:0;o.s(i,jj-1-up,col).s(i,jj-2-up,fzSh(col,.35));if(up)o.s(i,jj-up,fzSh(col,-.3));if(st===2&&(i+k)%3===0)o.s(i+(bf?1:-1),jj-3-up,fzSh(col,.35));}}
   /* the aisle stairs */for(let j=-20;j<=-1;j++)o.s(0,j,j%2?S[3]:S[2]);
   /* the arcade along the top: arches on piers */const ta=-23;for(let i=-24;i<=24;i++){o.s(i,ta,S[3]).s(i,ta-1,S[2]);const ph=((i+24)%6);for(let j=ta-6;j<ta-1;j++)o.s(i,j,ph===0?S[2]:(j<ta-4&&(ph===1||ph===5))?S[2]:j===ta-6?S[2]:'#3d2a52');}for(let i=-24;i<=24;i++)o.s(i,ta-7,S[4]);
   /* the end columns with braziers */for(const sd of[-1,1]){const cx=sd*27;o.r(cx-1,-26,3,26,(i,j)=>i===cx-1?S[4]:i===cx?S[3]:S[1]);o.r(cx-2,-27,5,1,S[3]).r(cx-2,-1,5,1,S[3]);o.r(cx-2,-29,5,2,(i,j)=>j===-29?'#8a8296':'#3b3542');fzFire(o,cx,-30,2+(st?1:0),5+st*2,fr);}
   return o.m;});c.restore();}};
FXH.amph=['cstage','fshow','famph'];

/* Nectar (Busy Bee + Pet Treats): a nectar fountain: a marble basin on a fluted pedestal crowned by a great lily that pours golden nectar from its petal tips; the basin fills and glows with every pollinated fruit in the jar, bees sip at the rim, a treat jar stands at its foot. When a pet eats a pollinated fruit (its meal ×3): the lily gushes a golden jet and a drop of nectar flies to the meal */
FXS.fnect={x(g){return fxBX('fnect',.62,40,g);},
 tick(s,g,dt){if(s.gu!=null){s.gu+=dt;if(s.gu>1.3)s.gu=null;}},
 ev(s,n,o,A,g){if(n!=='nect'||s.p<=0)return;s.gu=0;const Q=fxBP(g),x=FXS.fnect.x(g),y=fxRim(g)-30*Q;fxWd(A,x,y-14*Q,'YUM! ×'+(+o.p||3),'#e09600',{sz:18,T:1});fxAd(A,{k:'fn',x,y,T:.7,fa:.1,ly:1,d:(c,q,g2)=>{const u=Math.min(1,q.t/.6),P=fxBP(g2),bx=x+(o.x-x)*u,by=y+(o.y-y)*u-Math.sin(u*Math.PI)*80*g2.K,m=gpN();m.e(0,0,1.5,2,(i,j)=>i+j<-1?'#fff6b8':i+j>1?'#e09600':'#ffd43b');m.s(0,-3,'#ffd43b');fxBlob(c,fq(bx,P),fq(by,P),P,m.m);if(u>=1)fxStar(c,o.x,o.y,g2.P,3,'y');}});A.burst(x,y-6*Q,['y','h','Y'],14,{v:110,vy:-140,g:260,T:.9,ly:1});},
 back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.fnect.x(g),y=fq(fxRim(g),Q),pn=Math.min(8,s.l.pn||0),st=fst(t,8)%4,gu=s.gu!=null?Math.min(1,s.gu/.2,(1.3-s.gu)/.4):0,gj=Math.round(gu*9);c.save();c.globalAlpha=s.p;
  fzC(c,'NF2'+pn+'|'+st+'|'+gj,x,y,Q,()=>{const o=gpN(),M=['#8f8a99','#c9c3d4','#ece8f2','#ffffff'],N=['#c98a00','#e09600','#ffd43b','#fff6b8'],Pt=['#c9184a','#ff4d8d','#ff8fab','#ffd6e0'];
   /* the basin and its nectar */o.e(0,-5,14,4,(i,j)=>j>-5?(i<-6?M[2]:i>7?M[0]:M[1]):null);for(let i=-14;i<=14;i++)o.s(i,-5,M[3]).s(i,-6,(i%4)?M[2]:M[1]);o.r(-12,-7,25,1,pn>0?(pn>4?N[3]:N[2]):'#c9e6f0');if(pn>0)for(let i=-11;i<=11;i+=4)o.s(i+(st%4),-7,N[3]);o.r(-4,-1,9,1,M[0]);
   /* the fluted pedestal */o.r(-2,-21,5,14,(i,j)=>i===-2?M[3]:i===2?M[0]:(i===0?M[1]:M[2]));o.r(-3,-22,7,1,M[2]).r(-3,-8,7,1,M[2]).r(-4,-23,9,1,M[3]);
   /* the lily: three petals standing up behind, two curling out in front, stamens with gold tips */for(const[pi,pj,rx,ry]of[[-4,-28,1.8,4],[0,-30,2,5],[4,-28,1.8,4]])o.e(pi,pj,rx,ry,(i,j)=>i===Math.round(pi)&&j<pj?Pt[3]:gpSh(pi,pj,rx,ry,Pt)(i,j));for(const sd of[-1,1])o.e(sd*6,-25,3.5,1.6,(i,j)=>j<-25?Pt[2]:(sd*(i-sd*6)>2?Pt[0]:Pt[1]));o.r(-3,-24,7,1,Pt[0]);
   for(const[i,h]of[[-1,5],[1,4],[0,6]]){for(let q=1;q<h;q++)o.s(i,-24-q,'#38862a');o.s(i,-24-h,N[2]);}
   /* nectar pouring from the front petals, a bright bead running down each stream */for(const sd of[-1,1]){o.s(sd*9,-25,N[2]);for(let j=-24;j<-7;j++)o.s(sd*(10+Math.round(Math.sqrt(j+25)*.55)),j,((j+24-st*2)%8+8)%8<2?N[3]:N[2]);}
   /* the jet when a pet takes a pollinated meal */for(let j=0;j<gj;j++)o.s(0,-36-j,j%2?N[3]:N[2]);if(gj>4)for(const[i,j]of[[-2,-36-gj],[2,-36-gj],[-3,-34-gj],[3,-35-gj],[0,-37-gj]])o.s(i,j,N[3]);
   /* a treat jar and a pet bowl with a bone */const jx=17;o.r(jx-2,-9,5,8,(i,j)=>i===jx-2?'#e3f3ffd0':'#cfe8f5b0');o.r(jx-2,-10,5,1,'#e63946').r(jx-1,-11,3,1,'#a3202c');o.r(jx-1,-6,3,2,'#a9713a').s(jx-1,-7,'#d9a066').s(jx+1,-7,'#d9a066');
   o.r(-19,-3,7,2,(i,j)=>j===-3?'#4cc9f0':'#1f7fb0');o.r(-18,-4,5,1,'#a9713a');o.s(-18,-5,'#f4e4c8').s(-14,-5,'#f4e4c8').r(-17,-5,3,1,'#e8d4b0');
   return o.m;});
  /* bees sipping at the lily */for(let k=0;k<3;k++){const a=(RMO?k*2:t*(1.8+k*.4))+k*2.1,bx=x+(Math.cos(a)*(9+k*2))*Q,by=y+(-28+Math.sin(a*1.4)*3-k)*Q,f=fst(t+k*.05,14)%2;fxR(c,bx,by,Q,'#2a1a3a');fxR(c,bx+Q,by,Q,'#ffd43b');fxR(c,bx-Q,by,Q,'#ffd43b');fxR(c,bx,by-Q,Q,f?'#ffffff':'#e3f3ff');}
  c.restore();}};
FXH.nectar='fnect';

/* Bloom (Ripen + Sprout, a tool): a great flower in a terracotta urn beside a seed tray: its bud swells and opens as the tool charges, and blazes when ready. Using it: the flower bursts, a vine spirals round the fruit you grew and flowers pop open on it; the jar's first use also plants a seed */
FXS.fbloom={x(g){return fxBX('fbloom',.18,26,g);},
 tick(s,g,dt){if(s.bu!=null){s.bu+=dt;if(s.bu>1)s.bu=null;}},
 ev(s,n,o,A,g){if(n!=='bloom'||s.p<=0)return;s.bu=0;const Q=fxBP(g),x=FXS.fbloom.x(g),y=fxRim(g)-31*Q;fxWd(A,o.x,o.y-o.r-14*g.K,o.sd?'BLOOM! SEED +1':'BLOOM!','#38862a',{sz:17,T:1});A.burst(x,y,['m','p','w','y'],18,{v:150,g:200,T:.9,ly:1});
  fxAd(A,{k:'fn',x:o.x,y:o.y,T:1.1,fa:.4,ly:1,d:(c,q,g2)=>{const P=g2.P,u=Math.min(1,q.t/.5),R=o.r/P+2,N=Math.round(R*7);for(let a=0;a<N*u;a++){const an=a/N*Math.PI*2-Math.PI/2,rr=R+Math.sin(a*.9)*1.2;fxR(c,o.x+Math.round(Math.cos(an)*rr)*P,o.y+Math.round(Math.sin(an)*rr)*P,P,a%3?'#38862a':'#7bc950');if(a%5===2&&q.t>.3+a/N*.4){const fx2=o.x+Math.round(Math.cos(an)*(rr+1.5))*P,fy=o.y+Math.round(Math.sin(an)*(rr+1.5))*P;for(const[i,j]of[[0,-1],[0,1],[-1,0],[1,0]])fxR(c,fx2+i*P,fy+j*P,P,a%2?'#ff8fab':'#ffffff');fxR(c,fx2,fy,P,'#ffd43b');}}}});},
 back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.fbloom.x(g),y=fq(fxRim(g),Q),ch=s.l.c||0,bu=s.bu!=null,st=bu?4:ch>=1?3:ch>=.67?2:ch>=.34?1:0,sw=fst(t,1.5)%2,gl=st>=3?fst(t,4)%2:0;c.save();c.globalAlpha=s.p;
  fzC(c,'BL'+st+'|'+sw+'|'+gl,x,y,Q,()=>{const o=gpN(),Tc=['#7a3a1e','#a85a2e','#cf7a42','#efa070'],Lf=['#1f5a1a','#38862a','#7bc950','#b6e36a'],Pt=['#c9184a','#ff4d8d','#ff8fab','#ffd6e0'];
   /* the seed tray with sprouts */o.r(-12,-3,9,2,(i,j)=>j===-3?'#7a4a24':'#5a3a1e');for(const i of[-11,-8,-5]){o.s(i,-4,Lf[1]).s(i-1,-5,Lf[2]).s(i+1,-5,Lf[2]);}o.r(-12,-1,9,1,'#4a2a14');
   /* the urn */o.r(-2,-2,9,1,Tc[0]);for(let j=-9;j<=-3;j++){const hw=j<-7?4:j<-4?5:4;for(let i=-hw;i<=hw;i++)o.s(2+i,j,(i+hw)/(2*hw)<.3?Tc[3]:(i+hw)/(2*hw)<.6?Tc[2]:(i+hw)/(2*hw)<.85?Tc[1]:Tc[0]);}o.r(-3,-10,11,1,Tc[2]).r(-3,-6,11,1,Tc[1]);for(let i=-2;i<=6;i+=2)o.s(i,-6,'#ffd43b');o.r(-2,-10,9,1,'#5a3a20');
   /* the stem and its leaves */const sx=2+(sw?1:0);for(let j=-11;j>=-25;j--){const xx=j<-19?sx:2;o.s(xx,j,j%2?Lf[1]:Lf[0]);o.s(xx+1,j,Lf[0]);}o.e(-2,-15,3.2,1.5,gpSh(-2,-15,3.2,1.5,Lf));o.s(0,-15,Lf[0]);o.e(7,-19,3.2,1.5,gpSh(7,-19,3.2,1.5,Lf));o.s(5,-19,Lf[0]);o.e(-1,-22,2.4,1.2,gpSh(-1,-22,2.4,1.2,Lf));
   /* the flower: bud, opening, open, ready, bursting */const fx2=sx,fy=-30;if(st===0){o.e(fx2,fy,2.2,3.4,(i,j)=>j<fy-1?Pt[1]:Lf[1]);o.s(fx2,fy-2,Pt[2]);}else if(st===1){o.e(fx2,fy,3.4,3.8,(i,j)=>j<fy?(i<fx2?Pt[2]:Pt[1]):Lf[1]);o.s(fx2,fy-3,Pt[3]);}else{const R=st>=3?6.5:5;for(let k=0;k<8;k++){const an=k/8*Math.PI*2+(st>=3?.2:0),pi=fx2+Math.round(Math.cos(an)*(R-2)),pj=fy+Math.round(Math.sin(an)*(R-2)*.85);o.e(pi,pj,2.6,2,(i,j)=>gpSh(pi,pj,2.6,2,Pt)(i,j));}o.e(fx2,fy,2.2,2,(i,j)=>i+j<fx2+fy?'#fff6b8':'#ffd43b');o.s(fx2,fy,'#e09600');
    if(st>=3)for(const[i,j]of gl?[[-9,-36],[9,-33],[0,-39]]:[[-8,-34],[10,-37],[-2,-39]])o.s(fx2+i,j,'#fff6b8').s(fx2+i-1,j,'#ffd43b').s(fx2+i+1,j,'#ffd43b').s(fx2+i,j-1,'#ffd43b').s(fx2+i,j+1,'#ffd43b');}
   return o.m;});c.restore();}};

/* Fine Mesh (Sieve + Pip Collector, a tool): a prospector's sluice: a rocking sieve on a timber frame over a pip bucket, a heap of the Cherries and Strawberries now in the jar waiting on the mesh, a lamp that lights when it is ready. Using it: a great mesh sweeps down through the jar and every Cherry and Strawberry it lifts flies into the bucket */
FXS.fmesh={x(g){return fxBX('fmesh',.82,40,g);},
 tick(s,g,dt){if(s.sf!=null){s.sf+=dt;if(s.sf>1.2)s.sf=null;}},
 ev(s,n,o,A,g){if(n!=='mesh'||s.p<=0)return;s.sf=0;const Q=fxBP(g),x=FXS.fmesh.x(g),by=fxRim(g)-5*Q,f=o.f||[];fxWd(A,(g.L+g.R)/2,g.top+40*g.K,'SIFTED! ×'+f.length,'#1f7fb0',{sz:18,T:1});
  A.add({k:'fn',x:0,y:0,T:.7,fa:.2,ly:1,d:(c,q,g2)=>{const P=g2.P,u=q.t/.7,yy=g2.top+(g2.bot-g2.top)*u;c.save();c.globalAlpha*=.75;for(let i=g2.L;i<g2.R;i+=P){const k=Math.round((i-g2.L)/P);for(let j=-6;j<=0;j++){if(j===0||j===-6){fxR(c,i,yy+j*P,P,j?'#a9713a':'#6e4420');continue;}if((k+j)%3===0||(k-j)%3===0)fxR(c,i,yy+j*P,P,'#c9c3d4');}}c.restore();}});
  f.forEach((p,k)=>fxAd(A,{k:'fn',x:p.x,y:p.y,T:.8,dl:.2+k*.04,fa:.1,ly:1,d:(c,q,g2)=>{const u=Math.min(1,(q.t-(.2+k*.04))/.8),P=fxBP(g2),bx=p.x+(x+4*Q-p.x)*u,yy=p.y+(by-p.y)*u-Math.sin(u*Math.PI)*70*g2.K;fxR(c,fq(bx,P),fq(yy,P),P,FRUIT[p.l][0]);fxR(c,fq(bx,P),fq(yy,P)-P,P,'#38862a');}}));},
 back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.fmesh.x(g),y=fq(fxRim(g),Q),ch=s.l.c||0,n=Math.min(10,s.l.n||0),rk=s.sf!=null?fst(t,12)%2*2-1:[0,1,0,-1][fst(t,2)%4],rd=ch>=1?1+fst(t,3)%2:0,cl=Math.round(Math.min(1,ch)*4),wh=s.sf!=null?fst(t,16)%8:fst(t,4)%8;c.save();c.globalAlpha=s.p;
  fzC(c,'FM2'+n+'|'+rk+'|'+rd+'|'+cl+'|'+wh,x,y,Q,()=>{const o=gpN(),Wd=GPR.wood,I=GPR.iron;
   /* the timber frame with knee braces */for(const i of[-14,13])o.r(i,-25,2,25,(a)=>a===i?Wd[3]:Wd[1]);o.r(-15,-27,32,2,(i,j)=>j===-27?Wd[3]:Wd[2]);for(const sd of[-1,1])o.l(sd<0?-13:12,-21,sd<0?-9:8,-25,Wd[1]);o.r(-16,-1,6,1,Wd[0]).r(11,-1,6,1,Wd[0]);
   /* ropes to a broad sieve pan, rocking */const sy=-15;for(const sd of[-1,1])o.l(sd*8,-25,sd*8,sy-2+Math.round(sd*8*rk/10),'#c9a87a');for(let i=-10;i<=10;i++){const j=sy+Math.round(i*rk/10),e=Math.abs(i)>=9;o.s(i,j+1,Wd[0]).s(i,j,e?Wd[2]:(i+j)%2?'#c9c3d4':'#8f8a99');if(e)o.s(i,j-1,Wd[3]);}
   /* the Cherries and Strawberries now in the jar, waiting on the mesh */for(let k=0;k<n;k++){const i=-7+(k%5)*3+(k>4?1:0),j=sy-1-(k>4?2:0)+Math.round(i*rk/10),cs=k%2?['#a3202c','#e63946','#ff8a70']:['#c9184a','#ff4d6d','#ffb3c1'];o.s(i,j,cs[1]).s(i+1,j,cs[0]).s(i,j-1,cs[2]).s(i+1,j-1,cs[1]).s(i,j-2,'#38862a');}
   /* the pip bucket */o.r(-5,-7,11,6,(i,j)=>i===-5?I[3]:i===5?I[0]:j===-7?I[3]:(i+j)%4===0?I[1]:I[2]);o.r(-6,-8,13,1,I[3]);for(let i=-4;i<=4;i++)o.s(i,-8,(i%2)?'#a9713a':'#d9a066');o.l(-6,-8,0,-12,'#8f8a99').l(6,-8,0,-12,'#8f8a99');
   /* the crank wheel that rocks it */const wx=-18,wy=-12;for(let a=0;a<16;a++){const an=a/16*Math.PI*2;o.s(wx+Math.round(Math.cos(an)*3),wy+Math.round(Math.sin(an)*3),Wd[1]);}const sa=wh*Math.PI/4;for(let q=1;q<3;q++){o.s(wx+Math.round(Math.cos(sa)*q),wy+Math.round(Math.sin(sa)*q),Wd[2]).s(wx-Math.round(Math.cos(sa)*q),wy-Math.round(Math.sin(sa)*q),Wd[2]);}o.s(wx,wy,I[3]).s(wx+Math.round(Math.cos(sa)*4),wy+Math.round(Math.sin(sa)*4),'#e63946');o.r(-16,-12,2,1,I[2]);
   /* the lamp on the beam: four pips of charge, gold when ready */o.r(-1,-30,3,3,(i,j)=>rd?(rd===2?'#fff6b8':'#ffd43b'):'#3d2a52');o.r(-2,-31,5,1,I[2]);for(let k=0;k<4;k++)o.s(-9+k*2,-28,k<cl?'#7bc950':'#2a1a3a');
   return o.m;});c.restore();}};

/* Hibachi (Paring Knife + Trick Shot, a tool): a teppanyaki station: a steel griddle on a brick firebox, an onion-ring volcano and the chef's knife standing in its block; a prawn on the griddle for every swipe left. Readied, the onion volcano breathes fire. Every cut: the griddle flares, SLICE!, flames lick the cut and the knife flips and lands back in the block */
FXS.fhib={x(g){return fxBX('fhib',.66,42,g);},
 tick(s,g,dt){if(s.kf!=null){s.kf+=dt;if(s.kf>.9)s.kf=null;}},
 ev(s,n,o,A,g){if(n!=='kcut'||s.p<=0||!o.h)return;s.kf=0;fxWd(A,o.x,o.y-o.r-12*g.K,'SLICE!','#e63946',{sz:18,T:.8});fxAd(A,{k:'fn',x:o.x,y:o.y,T:.6,fa:.4,ly:1,d:(c,q,g2)=>{const P=fxBP(g2),m=gpN(),u=q.t/.6;fzFire(m,0,0,2.5+u*2,6+Math.round(u*4),fst(q.t,14)%3);fxBlob(c,fq(q.x,P),fq(q.y-o.r*.4,P),P,m.m);}});},
 back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.fhib.x(g),y=fq(fxRim(g),Q),k=Math.min(3,s.l.k||0),ar=s.l.ar?1:0,rd=(s.l.c||0)>=1?1:0,kf=s.kf!=null,fr=fst(t,10)%3,fl=kf?2:ar?1:0,kn=kf?fst(s.kf,12)%4:-1,nw=fst(t,2)%5;c.save();c.globalAlpha=s.p;
  fzC(c,'HB2'+k+'|'+fl+'|'+fr+'|'+kn+'|'+rd+'|'+nw,x,y,Q,()=>{const o=gpN(),I=GPR.iron,Br=['#5e1410','#8a3020','#a8482c','#c86a44'],Wd=GPR.wood;
   /* the stall: two posts, a tiled roof with upturned eaves, a navy noren with a white crest stirring at its hem */for(const i of[-16,16])o.r(i,-31,2,31,(a)=>a===i?Wd[2]:Wd[1]);for(let r=0;r<4;r++){const hw=20-r*2;for(let i=-hw;i<=hw+1;i++)o.s(i,-32-r,(i+r)%3===0?'#3b3542':r===0?'#8a8296':'#5c5468');}o.s(-21,-33,'#5c5468').s(22,-33,'#5c5468');
   for(let i=-14;i<=15;i++){const L=7+((i+nw)%5===0?1:0);for(let j=0;j<L;j++)o.s(i,-30+j,(i===-7||i===0||i===8)?'#14264a':(i+j)%7===0?'#2c4f8a':'#1f3a6a');}o.e(1,-27,2.2,2.2,(i,j)=>Math.hypot(i-1,j+27)<1.2?'#1f3a6a':'#ffffff');
   /* the firebox */o.r(-13,-7,27,7,(i,j)=>((j%2===0)||((i+(j%4?0:2))%4===0))?Br[0]:i<-8?Br[3]:i>8?Br[1]:Br[2]);o.r(-6,-5,13,3,(i,j)=>fl?(i+fr)%3?'#ffd43b':'#fb8500':(i+fr)%3?'#e63946':'#fb8500');
   /* the griddle and its sizzle */o.r(-14,-9,29,2,(i,j)=>j===-9?I[3]:I[2]);o.r(-14,-8,29,1,I[1]);if(fl)for(let i=-12;i<=12;i+=3)o.s(i+fr,-10,'#fff6b8');
   /* prawns: a swipe each */for(let q=0;q<k;q++){const px=-11+q*4;o.s(px,-10,'#ff8a70').s(px+1,-10,'#fb8500').s(px+2,-10,'#ff8a70').s(px+2,-11,'#ff8a70').s(px,-11,'#ffffff');}
   /* the onion volcano: stacked rings, steam or fire */const vx=4;for(let r=0;r<4;r++){const hw=4-r;for(let i=-hw;i<=hw;i++)o.s(vx+i,-10-r,Math.abs(i)===hw?'#e8dcc4':(i+r)%2?'#fff2d8':'#f4e4b8');}if(fl)fzFire(o,vx,-14,2+fl,6+fl*3,fr);else for(let j=0;j<4;j++)o.s(vx+((j+fr)%2),-15-j,j%2?'#ece8f2':'#c9c3d4');
   /* the knife block and the knife (it flips on a cut) */const bx=11;o.r(bx-2,-14,5,5,(i,j)=>i===bx-2?'#a9713a':j===-14?'#d9a066':'#7a4a24');if(kn<0){for(let j=-24;j<=-15;j++)o.s(bx,j,j<-19?'#ece8f2':'#c9c3d4').s(bx+1,j,j<-19?'#c9c3d4':'#8f8a99');o.s(bx,-25,'#ece8f2');for(let j=-14;j>=-15;j--)o.s(bx,j,'#2a1a3a');o.r(bx-1,-15,3,1,'#c98a00');}else{const H=[[0,-1],[1,-1],[1,0],[1,1]][kn],cy=-21-[3,5,5,3][kn];for(let q=-3;q<=6;q++){const i=bx+Math.round(H[0]*q*(kn%2?.7:1)),j=cy+Math.round(H[1]*q*(kn%2?.7:1));o.s(i,j,q>0?(q>4?'#ffffff':'#ece8f2'):q===0?'#c98a00':'#2a1a3a');}}
   /* a ready light: the chef's paper lantern */o.r(-12,-14,3,4,(i,j)=>rd?(i===-11?'#fff6b8':'#e63946'):'#7a0f1a');o.r(-12,-15,3,1,'#2a1a3a').r(-12,-10,3,1,'#2a1a3a');
   return o.m;});c.restore();}};

/* Medusa (Petrify + High Wire, a tool): a ruined temple bust of Medusa on a broken column, her snakes writhing, her eyes lit green while the tool is ready and blazing while armed, a little stone statue at her foot for every fruit she has turned to stone in the jar. Using it: twin green beams from her eyes to the fruit, STONE!, and grey cracks run over every fruit it turns */
FXS.fmed={x(g){return fxBX('fmed',.4,36,g);},
 tick(s,g,dt){if(s.bm!=null){s.bm+=dt;if(s.bm>1)s.bm=null;}},
 ev(s,n,o,A,g){if(n!=='medusa'||s.p<=0)return;s.bm=0;const Q=fxBP(g),x=FXS.fmed.x(g),ex=x,ey=fxRim(g)-26*Q;fxWd(A,o.x,o.y-o.r-14*g.K,'STONE!','#5c5468',{sz:18,T:1});
  A.add({k:'fn',x:0,y:0,T:.5,fa:.25,ly:1,d:(c,q,g2)=>{const P=g2.P;for(const sd of[-1,1]){const sx=ex+sd*2.5*Q,n2=24;for(let k=0;k<=n2;k++){const u=k/n2;if(u>q.t/.2)break;fxR(c,fq(sx+(o.x-sx)*u,P),fq(ey+(o.y-ey)*u,P),P,k%2?'#7bc950':'#b6e36a');}}}});
  (o.f||[]).forEach((p,k)=>fxAd(A,{k:'fn',x:p.x,y:p.y,T:.9,dl:.15+k*.05,fa:.3,ly:1,d:(c,q,g2)=>{const P=g2.P,u=Math.min(1,(q.t-.15-k*.05)/.5),R=p.r/P;for(let a=0;a<6;a++){const an=a/6*Math.PI*2+k,L=Math.round(R*u);for(let r=0;r<L;r++)fxR(c,fq(p.x+Math.cos(an+r*.15)*r*P,P),fq(p.y+Math.sin(an+r*.15)*r*P,P),P,'#5c5468');}}}));},
 back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.fmed.x(g),y=fq(fxRim(g),Q),n=Math.min(6,s.l.n||0),ey=s.bm!=null?3:s.l.ar?2:(s.l.c||0)>=1?1:0,wr=fst(t,4)%4;c.save();c.globalAlpha=s.p;
  fzC(c,'MD2'+n+'|'+ey+'|'+wr,x,y,Q,()=>{const o=gpN(),S=['#4a4452','#6b6475','#8f889b','#b4afbb','#d6d2dc'],Sn=['#1f4a2a','#38862a','#5fb84a','#8fdc6a'];
   /* the base and the broken fluted column */o.r(-9,-2,19,2,(i,j)=>j===-2?S[4]:S[2]);o.r(-6,-15,13,13,(i,j)=>i===-6?S[4]:(i+6)%3===0?S[1]:i>3?S[2]:S[3]);for(const[i,j]of[[5,-15],[6,-15],[6,-14],[4,-15],[-6,-15]])o.d(i,j);o.r(-7,-16,14,1,S[3]);o.s(7,-16,S[2]);o.s(-8,-1,S[3]).s(9,-3,S[1]);
   /* the bust: draped shoulders, a neck, her face */o.e(0,-17,8,3,(i,j)=>j<=-17?((i+j)%4===0?S[2]:gpSh(0,-17,8,3,S.slice(1))(i,j)):null);o.r(-1,-21,3,4,(i)=>i===-1?S[4]:S[2]);o.e(0,-25,4.5,5,(i,j)=>gpSh(0,-25,4.5,5,S.slice(1))(i,j));
   const EC=[S[0],'#7bc950','#b6e36a','#ffffff'][ey];o.r(-3,-27,2,1,S[0]).r(2,-27,2,1,S[0]);o.r(-3,-26,2,1,EC).r(2,-26,2,1,EC);if(ey>=2)o.s(-4,-26,'#7bc950').s(4,-26,'#7bc950');o.s(0,-25,S[2]).s(0,-24,S[1]);o.r(-1,-22,3,1,S[0]);o.s(-4,-23,S[2]).s(4,-23,S[1]);
   /* her snakes: six rising from the scalp, writhing, tongues flicking */const BA=[-170,-140,-112,-68,-40,-10];for(let k=0;k<6;k++){const b=BA[k]*Math.PI/180;let px=Math.cos(b)*4.2,py=-26+Math.sin(b)*4.6,an=b;for(let q=0;q<8;q++){an=b+Math.sin((q+wr)*.9+k*1.3)*.55;px+=Math.cos(an)*.95;py+=Math.sin(an)*.95;const i=Math.round(px),j=Math.round(py),pi=Math.round(-Math.sin(an)),pj=Math.round(Math.cos(an));o.s(i,j,q%2?Sn[1]:Sn[2]);if(q<6)o.s(i+pi,j+pj,Sn[0]);if(q===7){o.s(i,j,Sn[3]).s(i+Math.round(Math.cos(an)),j+Math.round(Math.sin(an)),Sn[2]).s(i+pi,j+pj,ey>=1?'#b6e36a':'#2a1a3a');if((wr+k)%2)o.s(i+Math.round(Math.cos(an)*2),j+Math.round(Math.sin(an)*2),'#e63946');}}}
   /* a little stone statue for every fruit turned to stone */for(let k=0;k<n;k++){const sx=k<3?-16+k*3:11+(k-3)*3;o.r(sx-1,-1,3,1,S[2]);o.e(sx,-3,1.4,1.4,(i,jj)=>gpSh(sx,-3,1.4,1.4,S)(i,jj));o.s(sx,-5,S[1]);}
   return o.m;});c.restore();}};

/* Cyclone (the user, 1 Dec: its twister behind the jar could not be seen). Now, when it is used, CYCLONE! and a gust ring, and for its 6 seconds a whirlwind circles the jar in front of the pile: wind streaks and leaves orbiting, thinning as the time runs out, a ring of six pips on the rim counting the seconds left */
/* v1.143.4 (the user's ask: the storm cloud over the middle of the sky hid the boss): Cyclone is a storm in a bottle on the right of the rim. A brass and walnut plinth with six
   lamps, a glass bell jar, a little storm cloud inside it and a twister that grows down out of the cloud as the tool charges (the lamps count the charge in amber). Ready: the twister
   touches the floor, kicks up leaves, lightning flickers in the cloud and the bottle rattles. Used: the lid pops up, the bottle is empty and the twister is loose in the jar
   (the whirlwind below), the lamps count its seconds in purple */
{const C=FXS.fcyc;C.x=g=>fxBX('fcyc',.88,15,g);
 C.back=function(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=C.x(g),y=fq(fxRim(g),Q),l=s.l||{},cy=l.cy||0,on=cy>0,ch=on?0:Math.min(1,l.c||0),rd=ch>=1,lv=Math.round(ch*8),fr=RMO?0:fst(t,rd?12:6)%4,fl=rd&&!RMO&&fst(t,12)%7<2?1:0,sh=rd&&!RMO?[0,1,0,-1][fst(t,10)%4]:0,pl=on?Math.ceil(cy):Math.round(ch*6),lid=on?(RMO?3:3+fst(t,4)%2):0;
  c.save();c.globalAlpha=s.p;
  fzC(c,'cyb'+[fr,lv,rd?1:0,fl,on?1:0,pl,sh,lid].join('.'),x,y,Q,()=>{const o=gpN(),Gd=GPR.gold,W=GPR.wood,HW=[2,3,4,4,5,5,5,5,5,5,5,5,5],dk=on?0:ch,
    sky=dk<.3?'#cfe8f2':dk<.6?'#a9bccb':dk<.99?'#8a8aa0':'#5c5468',sky2=dk<.3?'#e3f3ff':dk<.6?'#c3d3de':dk<.99?'#a09fb3':'#6e6680',gl='#5fa8c8',gl2='#9fd4e8';
   /* the plinth: a brass top moulding, a walnut block with six lamps, a dark foot */
   o.r(-6,-4,13,1,i=>i<-3?Gd[3]:i<3?Gd[2]:Gd[1]);o.r(-6,-3,13,2,(i,j)=>i===-6?W[2]:i===6?W[0]:W[1]);o.r(-7,-1,15,1,(i)=>i<-4?W[2]:W[0]);
   for(let q=0;q<6;q++){const i=-5+q*2;o.s(i,-2,q<pl?(on?'#b388eb':'#ffd43b'):'#2a1a3a');if(q<pl)o.s(i,-3,on?'#e0c3ff':'#fff6b8');}
   /* the bell jar, rows -17 (top) to -5; the edges glass blue, the inside the storm's air */
   for(let r=0;r<13;r++){const j=-17+r,hw=HW[r];for(let i=-hw;i<=hw;i++){const e=i===-hw||i===hw||r===0;o.s(i+sh,j,e?(i<0||r===0?gl2:gl):(i===-hw+1&&r>2&&r<11?'#ffffff':(i===hw-1&&r>3?sky2:sky)));}}
   if(!on){o.r(sh-1,-18,3,1,Gd[1]);o.s(sh,-19,Gd[3]);}else{o.r(sh-1,-18-lid,3,1,Gd[1]);o.s(sh,-19-lid,Gd[3]);for(let k=0;k<lid-1;k++)o.s(sh+(k%2?1:-1),-18-k,'#e3f3ff');}
   if(!on){/* the storm cloud, up under the lid */const CL=rd?['#241c2e','#3b3542','#5c5468']:['#5c5468','#8f889b','#c9c3d4'],cf=(i,j)=>j>=-13?CL[0]:j>=-14?CL[1]:CL[2];o.e(sh-1.6,-13.6,1.7,1.1,cf);o.e(sh+1.6,-13.9,1.8,1.2,cf);o.e(sh,-14.8,1.6,1.1,cf);
    /* the twister, down from the cloud as far as the charge goes */const L=Math.round(ch*7);for(let r=1;r<=L;r++){const j=-13+r,ox=Math.round(Math.sin(r*.8+fr*1.57)*(r/4)),w=r<3?2:r<5?1:0;for(let i=-w;i<=w;i++){const b=((i+r+fr)%3+3)%3;o.s(sh+ox+i,j,i===-w&&w?'#5c5468':['#ece8f2','#c9c3d4','#8f889b'][b]);}}
    if(rd){for(let k=0;k<4;k++){const i=sh+[-3,-2,2,3][k]+((fr+k)%2),j=-6-((fr+k)%3);o.s(i,j,['#7bc950','#fb8500','#38862a','#e63946'][k]);}}
    if(fl){o.s(sh-1,-12,'#fff6b8').s(sh-2,-11,'#ffd43b').s(sh-1,-10,'#ffd43b').s(sh-2,-9,'#fff6b8');}}
   else{/* empty after the twister got out: a few leaves still turning */for(let k=0;k<3;k++)o.s(sh+[-2,1,3][k],-7-((fr+k)%5),['#7bc950','#fb8500','#38862a'][k]);}
   return o.m;});c.restore();};C.ev=function(s,n,o,A,g){if(n!=='cyc'||s.p<=0)return;const cx=(g.L+g.R)/2,cy=(g.top+g.bot)/2;for(let k=0;k<24;k++){const a=k/24*Math.PI*2;A.add({k:'sq',x:cx+Math.cos(a)*30,y:cy+Math.sin(a)*30,vx:Math.cos(a+1.4)*260,vy:Math.sin(a+1.4)*260,g:0,T:.6,col:k%3?'#c9c3d4':'#7bc950',ly:1,s:2});}};
 C.front=function(c,g,s,t){const cy=s.l.cy||0;if(s.p<=0||cy<=0)return;const P=g.P,k=Math.min(1,cy/1.2,(6-cy)/.3),cx=(g.L+g.R)/2,my=(g.top+g.bot)/2+20*g.K,rx=(g.R-g.L)*.44,ry=(g.bot-g.top)*.36,sp=RMO?0:t*3.2;c.save();
  c.globalAlpha=s.p*k*.9;for(let b=0;b<6;b++){const a0=sp+b*Math.PI/3,rr=.7+(b%3)*.15,L=16,m=new Map(),x0=fq(cx,P),y0=fq(my,P);for(let q=0;q<L;q++){const a=a0-q*.065,i=Math.round((Math.cos(a)*rx*rr)/P),j=Math.round((Math.sin(a)*ry*rr-(b-2.5)*14*g.K)/P);m.set(i+','+j,q<2?'#ffffff':q<7?'#e3f3ff':'#c9c3d4');if(q<L-5)m.set(i+','+(j+1),q<5?'#c9c3d4':'#8f889b');}fxBlob(c,x0,y0,P,m);}
  for(let q=0;q<10;q++){const a=sp*1.3+q*.63,rr=.5+(q%4)*.15,x=cx+Math.cos(a)*rx*rr,y=my+Math.sin(a)*ry*rr+((q%5)-2)*18*g.K;c.globalAlpha=s.p*k;const col=['#7bc950','#fb8500','#38862a','#e63946','#ffd43b'][q%5];fxR(c,fq(x,P),fq(y,P),P,col);fxR(c,fq(x,P)+P,fq(y,P),P,fzSh(col,-.3));}
  c.restore();};}

/* The Fog (the user, 1 Dec: the fruit should be behind the clouds): its ground mist is drawn over the fruit now, still see-through, so the bottom of the jar is shrouded */
{const B=FXS.B_fog;B.mistD=B.back;delete B.back;const f0=B.front;B.front=function(c,g,s,t,A){B.mistD.call(B,c,g,s,t,A);f0.call(B,c,g,s,t,A);};}

/* Contract minions (v1.142, the user's ask): a contract that borrows a boss rule brings a small servant of that boss to the rim. No arena and no change to the jar: the engine's mnLv hands the
   rule's live state to M_<rule> and turns the boss scene off. Each one books a rim spot like a charm scene (14 to 26 cells on fxBP), drops in as the jar starts, acts out its rule when it fires and puffs away when the jar is cleared.
   mnD draws a pose (cached through fzC, dissolved by fxFade on the way out), mnT ticks the clocks and the exit puff, mnLk = -1/0/1 for where the held fruit is */
const MNQA=['#6b2e05','#a8520f','#e08a1c','#ffc35a'],MNQS=['#3d3a44','#5f5b68','#8a8594','#b7b2c0'],MNQT=['#1d3a35','#2f5b4f','#4f8a6e','#8fc7a0'],MNQM=['#6e6a80','#9a95ad','#c9c3d9','#ecebf5'];
function mnD(c,s,key,x,y,Q,mk){if(s.dnt!=null){const u=1-s.dnt/.45;if(u<=0)return;c.save();c.globalAlpha=s.p;fxBlob(c,fq(x,Q),fq(y,Q),Q,fxFade(mk(),u));c.restore();return;}c.save();c.globalAlpha=s.p;fzC(c,key,x,y+fxDrop(s,Q,.5),Q,mk);c.restore();}
function mnT(s,g,dt,A,id,cols){bossT(s,dt);if(s.dnt!=null&&!s.pf){s.pf=1;const Q=fxBP(g),x=FXS[id].x(g),y=fxRim(g);A.burst(x,y-8*Q,cols||['s','d','w'],14,{v:110,vy:-50,g:120,T:.6,dr:2});}if(s.dnt==null)s.pf=0;}
const mnLk=(s,x,Q)=>{const hx=s.l.hx;return hx==null?0:hx<x-6*Q?-1:hx>x+6*Q?1:0;};
/* a lob: something flies from (x0,y0) to (x1,y1) over T seconds, drawn by dr(c,x,y,P,u), then end() */
function mnLob(A,x0,y0,x1,y1,T,dr,end,hi=60){fxAd(A,{k:'fn',x:x0,y:y0,T,fa:1,ly:1,d:(c,q,g2)=>{const u=Math.min(1,q.t/T),P=fxBP(g2);dr(c,fq(x0+(x1-x0)*u,P),fq(y0+(y1-y0)*u-Math.sin(u*Math.PI)*hi*g2.K,P),P,u);},end});}
Object.assign(FXS,{
 /* The Syrup's imp: a syrup bottle with a goo imp rising out of its neck. Its eyes follow your fruit; when the next fruit is Sticky it rises grinning with a glob in its fist, and when the Sticky fruit reaches your hand it flings the glob onto it */
 M_sticky:{x(g){return fq(fxRX('M_sticky',.22,16,g),fxBP(g));},
  mk(pose,bob,lk,dr,bl){const o=gpN(),A=MNQA;
   o.r(-2,-16,5,1,'j').r(-1,-15,3,3,(i,j)=>i===1?A[0]:A[1]);
   for(let j=-12;j<=-1;j++){const w=j===-12?2:j===-11?3:4;for(let i=-w;i<=w;i++)o.s(i,j,i===-w+1&&j>-11&&j<-2?'#fff3d0':i>=w-1?A[0]:i>=w-2?A[1]:A[2]);}
   o.r(-3,-8,7,5,(i,j)=>j===-8||j===-4?'E':'c');o.s(0,-7,'r').r(-1,-6,3,1,'r').s(0,-5,'R');
   const hy=-21-bob-(pose==='r'?2:0),hx=pose==='t'?1:0;o.r(-1,-18,3,3,(i,j)=>i===1?A[1]:A[2]);o.e(hx,hy,4,3.5,gpSh(hx,hy,4,3.5,A));
   if(bl)o.r(hx-3,hy-1,2,1,'k').r(hx+1,hy-1,2,1,'k');else{o.r(hx-3,hy-1,2,1,'w').r(hx+1,hy-1,2,1,'w');o.s(hx-3+(lk>0?1:0),hy-1,'k').s(hx+1+(lk>=0?1:0),hy-1,'k');}
   if(pose==='r'||pose==='t'){o.r(hx-2,hy+1,5,2,'z').s(hx-2,hy+1,'w').s(hx+2,hy+1,'w').s(hx,hy+2,'q');}else{o.r(hx-2,hy+2,5,1,'z').s(hx-3,hy+1,'z').s(hx+3,hy+1,'z').s(hx-1,hy+2,'w');}
   if(pose==='r'){o.l(hx+4,hy+1,hx+7,hy-3,A[1]).l(hx+5,hy+1,hx+7,hy-2,A[2]);o.e(hx+7,hy-5,1.6,1.6,gpSh(hx+7,hy-5,1.6,1.6,A));}
   else if(pose==='t'){o.l(hx+4,hy,hx+8,hy-1,A[1]).l(hx+4,hy+1,hx+8,hy,A[2]);}
   else{o.l(hx+4,hy+1,hx+6,hy+3,A[1]).s(hx+6,hy+4,A[2]);}
   o.s(5,-11+dr,A[2]).s(5,-10+dr,A[1]);o.r(5,-1,3,1,A[1]).s(6,-1,A[2]);return o.m;},
  tick(s,g,dt,A){mnT(s,g,dt,A,'M_sticky',['o','Y','y']);const l=s.l;if(s.th!=null){s.th+=dt;if(s.th>.5)s.th=null;}
   if(l.st&&!s.st0&&s.dnt==null&&l.hx!=null){s.th=0;const Q=fxBP(g),x=FXS.M_sticky.x(g),y=fxRim(g),hx=l.hx,hy=l.hy;mnLob(A,x+8*Q,y-22*Q,hx,hy-(l.hr||10)*.4,.42,(c,bx,by,P)=>{fxBlob(c,bx,by,P,gpN().e(0,0,1.6,1.6,gpSh(0,0,1.6,1.6,MNQA)).m);},()=>{A.burst(hx,hy-(l.hr||10)*.4,[MNQA[2],MNQA[3],MNQA[1]],10,{v:120,vy:-40,g:500,T:.45});},40);}
   s.st0=!!l.st;},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.M_sticky.x(g),y=fq(fxRim(g),Q),l=s.l,pose=s.th!=null&&s.th<.25?'t':l.nx&&!l.st?'r':'i',bob=RMO?0:fst(t,3)%2,lk=mnLk(s,x,Q),dr=RMO?0:fst(t,5)%11,bl=!RMO&&t%3.3<.12?1:0;
   mnD(c,s,'mst'+pose+bob+lk+dr+bl,x,y,Q,()=>FXS.M_sticky.mk(pose,bob,lk,dr,bl));}},
 /* The Padlock's gremlin: a green gremlin with a brass key as tall as itself. It twirls the key now and then and sticks its tongue out at your locked tools (the padlock still hangs over the tool bar) */
 M_lock:{x(g){return fq(fxRX('M_lock',.5,16,g),fxBP(g));},
  mk(pose,a,tw){const o=gpN(),T=MNQT,G=GPR.gold,hy=-11;
   o.r(-3,-2,2,1,T[1]).r(2,-2,2,1,T[1]).r(-4,-1,3,1,T[0]).r(2,-1,3,1,T[0]);
   o.e(0,-5,3.5,3,gpSh(0,-5,3.5,3,T));o.r(-1,-5,3,2,T[3]);
   for(const sd of[-1,1])for(let k=0;k<4;k++){const ex=sd*(4+k),ey=hy-1-k+(tw&&sd<0?1:0);o.s(ex,ey,k>1?T[3]:T[2]);if(k<3)o.s(ex,ey+1,T[1]);}
   o.e(0,hy,4.5,3.5,gpSh(0,hy,4.5,3.5,T));
   if(pose==='n'){o.r(-3,hy-1,2,1,'k').r(1,hy-1,2,1,'k');o.r(-2,hy+2,4,1,'z').s(-1,hy+3,'q').s(0,hy+3,'q').s(-1,hy+4,'q');}
   else{o.r(-3,hy-1,2,1,'y').r(1,hy-1,2,1,'y');o.s(-2,hy-1,'k').s(2,hy-1,'k');o.s(-3,hy-2,T[0]).s(-2,hy-2,T[0]).s(2,hy-2,T[0]).s(3,hy-2,T[0]);o.r(-3,hy+2,7,1,'z');for(let i=-3;i<=3;i+=2)o.s(i,hy+2,'w');}
   o.l(-3,-6,-5,-4,T[1]).s(-5,-3,T[2]);
   const px=5,py=-8,dx=Math.sin(a),dy=-Math.cos(a),nx=-dy,ny=dx,at=(u,v)=>[Math.round(px+dx*u+nx*v),Math.round(py+dy*u+ny*v)];
   o.l(3,-6,px,py,T[1]);for(let u=-2;u<=6;u++){const[i,j]=at(u,0);o.s(i,j,u<2?G[1]:G[2]);}for(const u of[-2,-.5]){const[i,j]=at(u,1),[i2,j2]=at(u,2);o.s(i,j,G[1]).s(i2,j2,G[0]);}
   const[bx,by]=at(8.2,0);o.e(bx,by,2.3,2.3,(i,j)=>(i-bx)+(j-by)<-1?G[3]:(i-bx)+(j-by)>1?G[0]:G[2]);o.s(bx,by,'x');o.s(px,py,T[2]);return o.m;},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.M_lock.x(g),y=fq(fxRim(g),Q),k=RMO?99:t%7,tw=k>=3.5&&k<4.3,pose=k>=5&&k<6.2?'n':'i',a=tw?[0,1,2,3,4,5,6,7][fst(k-3.5,10)%8]*Math.PI/4:-.25,ear=!RMO&&fst(t,2)%5===0?1:0;
   mnD(c,s,'mlk'+pose+(tw?fst(k-3.5,10)%8:'s')+ear,x,y,Q,()=>FXS.M_lock.mk(pose,a,ear));if(tw&&!RMO&&fst(k-3.5,10)%4===0){c.save();c.globalAlpha=s.p;fxStar(c,x+9*Q,y-17*Q,Q,2,'h');c.restore();}},
  tick(s,g,dt,A){mnT(s,g,dt,A,'M_lock',['y','Y','g']);}},
 /* The Fog's wisp: a small hooded wisp of mist floating over the rim with a lantern. Every few seconds it breathes a stream of mist up at the hidden Next box */
 M_fog:{x(g){return fq(fxRX('M_fog',.82,14,g),fxBP(g));},
  mk(bob,br,fl,sw,tc){const o=gpN(),M=MNQM,b=-3-bob;
   for(let j=0;j<9;j++){const w=Math.max(0,3-Math.floor(j/2.5)),cx=j>5?sw*(j-5)/3:0;for(let i=-w;i<=w;i++)o.s(Math.round(cx+i),b-j,i<=-w+1?M[3]:i>=w?M[0]:M[1+(j%2&&i>0?0:1)]);}
   const hy=b-13,hx=br?1:0;o.e(hx,hy,4,4.2,gpSh(hx,hy,4,4.2,M));o.e(hx+.5,hy+1,2.4,2.4,'x');o.s(hx-1,hy+1,'b').s(hx+2,hy+1,'b');if(br)o.r(hx+1,hy+3,2,1,'x');
   if(tc){cuCards(o,hx,hy,b,tc);return o.m;}o.l(hx-3,hy+4,-6,b-7,M[1]);o.s(-6,b-6,'D').r(-7,b-5,3,1,'D');o.r(-7,b-4,3,3,(i,j)=>i===-6&&j===b-3?(fl?'h':'y'):(i===-6||j===b-3)?'o':'Y');o.r(-7,b-1,3,1,'D');return o.m;},
  tick(s,g,dt,A){mnT(s,g,dt,A,'M_fog',MNQM);if(s.dnt!=null||RMO)return;s.bt=(s.bt||0)+dt;if(s.bt>3.4){s.bt=0;s.brt=0;const Q=fxBP(g),x=FXS.M_fog.x(g),y=fxRim(g),hx=x+2*Q,hy=y-17*Q,[tx,ty]=g.sw?g.sw(g.W-46,38):[g.W-46,38];
    for(let k=0;k<9;k++)fxAd(A,{k:'fn',x:hx,y:hy,T:1.3,dl:k*.07,fa:.5,ly:1,d:(c,q,g2)=>{const u=Math.min(1,(q.t-k*.07)/1.3),P=g2.P,e=u*u*(3-2*u),bx=hx+(tx-hx)*e+Math.sin(u*9+k)*6*g2.K,by=hy+(ty-hy)*e-Math.sin(u*Math.PI)*20*g2.K,r=2+Math.round(u*3);c.globalAlpha*=1-u*.6;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r&&FBY[((i+64)&3)*4+((j+64)&3)]/16<.55)fxR(c,fq(bx,P)+i*P,fq(by,P)+j*P,P,i+j<0?MNQM[3]:MNQM[2]);}});}
   if(s.brt!=null){s.brt+=dt;if(s.brt>1)s.brt=null;}if(s.tf!=null){s.tf+=dt;if(s.tf>1.1)s.tf=null;}},
  ev(s,n,o,A,g){if(n!=='tarot'||s.p<=0||!s.l||s.l.cu!=='tarot')return;s.tf=0;const Q=fxBP(g),x=FXS.M_fog.x(g),y=fxRim(g);A.burst(x-7*Q,y-16*Q,CUF,10,{v:90,vy:-70,g:60,T:.7});fxWd(A,x-7*Q,y-24*Q,'Wildcard!','#c890ff',{sz:14,T:.9});},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.M_fog.x(g),y=fq(fxRim(g),Q),bob=RMO?1:[0,1,2,1][fst(t,3)%4],br=s.brt!=null&&s.brt<.8?1:0,fl=!RMO&&fst(t,7)%3===0?1:0,sw=RMO?0:[0,1,0,-1][fst(t,4)%4];
   const tc=s.l&&s.l.cu==='tarot'?(s.tf!=null&&s.tf<.9?2:1):0;mnD(c,s,'mfg'+bob+br+fl+sw+tc,x,y,Q,()=>FXS.M_fog.mk(bob,br,fl,sw,tc));}},
 /* The Mirror's clown: the clown from the hall of mirrors, alone on the rim with a hand mirror that shows your fruit back to front. When it swaps two fruits it rings them both, leaps and laughs */
 M_mirror:{x(g){return fq(fxRX('M_mirror',.65,16,g),fxBP(g));},
  mk(pose,bob,l){const o=gpN(),up=pose==='j'?3:bob;
   o.r(-4,-1,3,1,'m').r(2,-1,3,1,'m');o.r(-2,-2-up,1,1+up,'B').r(2,-2-up,1,1+up,'r');
   for(let j=-5;j<=-3;j++)for(let i=-3;i<=3;i++)o.s(i,j-up,(((i+j)&1)?'r':'B'));o.s(0,-5-up,'y').s(0,-3-up,'y');
   for(let i=-4;i<=4;i++)o.s(i,-6-up,i&1?'s':'w');o.r(-3,-7-up,7,1,'w');
   const fy=-10-up;o.e(0,fy,3,2.6,(i,j)=>i>1?'s':'w');o.s(0,fy,'r').s(-1,fy-1,'k').s(1,fy-1,'k').s(-1,fy+1,'b');
   if(pose==='j'){o.r(-1,fy+2,3,1,'z').s(0,fy+2,'q');}else{o.s(-2,fy+1,'R').r(-1,fy+2,3,1,'R').s(2,fy+1,'R');}
   for(let k=0;k<5;k++){const w=Math.max(0,2-Math.floor(k/2));for(let i=-w;i<=w;i++)o.s(i+(k>3?1:0),fy-3-k,k%2?'w':'r');}o.s(2,fy-8,'y');
   if(pose==='j'){o.l(-3,-5-up,-6,-10-up,'w').l(3,-5-up,6,-10-up,'w');o.s(-6,-11-up,'w').s(6,-11-up,'w');}
   else{o.l(-3,-5-up,-5,-3-up,'w').s(-5,-2-up,'w');o.l(3,-5-up,5,-8-up,'w');o.r(5,-8-up,1,3,'n');const mx=6,my=-12-up;o.e(mx,my,2,2.8,(i,j)=>Math.abs(i-mx)>1.2||Math.abs(j-my)>2.1?'Y':'i');if(l>=0){o.s(mx,my,fxFC(l)).s(mx,my+1,fxFC(l));}o.s(mx-1,my-1,'w');}
   return o.m;},
  ev(s,n,o,A,g){if(s.p<=0)return;if(n==='mswap'){s.jt=0;const Q=fxBP(g),x=FXS.M_mirror.x(g);fxWd(A,x,fxRim(g)-24*Q,'HA HA!','#e63946',{sz:18,T:.9});s.sw={a:o.a,b:o.b,t:0};}
   if(n==='mswapd'){for(const f of[o.a,o.b])A.burst(f.x,f.y,['y','w','p','b'],10,{v:140,vy:-30,g:200,T:.5});}},
  tick(s,g,dt,A){mnT(s,g,dt,A,'M_mirror',['r','B','y','w']);if(s.jt!=null){s.jt+=dt;if(s.jt>.7)s.jt=null;}if(s.sw){s.sw.t+=dt;if(s.sw.t>.7)s.sw=null;}},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.M_mirror.x(g),y=fq(fxRim(g),Q),pose=s.jt!=null&&s.jt<.55?'j':'i',bob=RMO?0:fst(t,3)%2,l=s.l.can?s.l.l:-1;
   mnD(c,s,'mmr'+pose+bob+l,x,y,Q,()=>FXS.M_mirror.mk(pose,bob,l));
   if(s.sw&&!RMO){const P=g.P,u=s.sw.t,{a,b}=s.sw;c.save();c.globalAlpha=s.p;for(const f of[a,b]){const r=Math.round((f.r+3*g.K)/P);for(let k=0;k<24;k++)if((k+fst(t,12))%3===0){const an=k/24*Math.PI*2;fxR(c,fq(f.x,P)+Math.round(Math.cos(an)*r)*P,fq(f.y,P)+Math.round(Math.sin(an)*r)*P,P,k%2?'p':'y');}}
    const n=18;for(let k=0;k<=n;k++){if((k+fst(t,14))%3)continue;const v=k/n,ax=a.x+(b.x-a.x)*v,ay=a.y+(b.y-a.y)*v-Math.sin(v*Math.PI)*40*g.K*Math.min(1,u*3);fxR(c,fq(ax,P),fq(ay,P),P,'w');}c.restore();}}},
 /* The Clock's cuckoo clock: a carved wooden cuckoo clock on the rim, its hand sweeping round as your fruit's 3 seconds run out, red when they are nearly gone; at the auto-drop the door bursts open and the cuckoo calls */
 M_clock:{x(g){return fq(fxRX('M_clock',.35,16,g),fxBP(g));},
  mk(h,hot,sw,ck){const o=gpN(),W=GPR.wood,G=GPR.gold;
   o.r(-6,-1,13,1,W[0]);o.r(-5,-13,11,12,(i,j)=>i<=-4?W[3]:i>=4?W[1]:W[2]);
   for(let k=0;k<6;k++){const w=7-k;for(let i=-w;i<=w;i++)o.s(i,-14-k,i===-w||i===w?W[0]:k===0?W[1]:'N');}o.s(0,-20,'G').s(-1,-20,'g').s(1,-20,'G').s(0,-21,'g');
   o.r(-3,-5,7,3,'x');o.l(0,-5,sw,-3,G[1]);o.s(sw,-3,G[2]).s(sw,-2,G[2]);
   o.e(0,-9,3.2,3.2,(i,j)=>Math.hypot(i,j+9)>2.4?(hot?'r':G[1]):'c');for(const[a,b]of[[0,-11],[2,-9],[0,-7],[-2,-9]])o.s(a,b,'D');
   const an=-Math.PI/2+h/12*Math.PI*2;o.l(0,-9,Math.round(Math.cos(an)*2.2),-9+Math.round(Math.sin(an)*2.2),'k');o.s(0,-9,'R');
   if(ck){o.r(-1,-16,3,3,'x');o.r(0,-19,3,2,'b').s(1,-19,'k').s(3,-18,'o').s(4,-18,'o').r(-1,-17,2,1,'B');}else o.r(-1,-16,3,3,(i,j)=>i===1?W[0]:W[1]);
   return o.m;},
  ev(s,n,o,A,g){if(n!=='cuckoo'||s.p<=0)return;s.ck=0;const Q=fxBP(g),x=FXS.M_clock.x(g);fxWd(A,x,fxRim(g)-26*Q,'CUCKOO!','#1f7fb0',{sz:18,T:.9});},
  tick(s,g,dt,A){mnT(s,g,dt,A,'M_clock',['n','N','Y']);if(s.ck!=null){s.ck+=dt;if(s.ck>.8)s.ck=null;}},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.M_clock.x(g),y=fq(fxRim(g),Q),k=Math.max(0,Math.min(1,s.l.ck||0)),h=Math.floor(k*12)%12,hot=k>.72?(RMO?1:fst(t,6)%2):0,sw=RMO?0:[-2,-1,0,1,2,1,0,-1][fst(t,6)%8],ck=s.ck!=null?1:0;
   mnD(c,s,'mck'+h+hot+sw+ck,x,y+(ck&&!RMO&&s.ck<.25?-Q:0),Q,()=>FXS.M_clock.mk(h,hot,sw,ck));}},
 /* The Lid's hand: a broken-off stone hand that scuttles along the rim on its fingertips, an eye on its back. It drums its fingers while you play and presses down hard as the jar starts and the line sinks */
 M_lid:{x(g){return fq(fxRX('M_lid',.12,18,g),fxBP(g));},
  mk(pose,f,dir){const o=gpN(),S=MNQS,X=i=>i*dir,by=pose==='p'?-5:-6;
   for(let j=by-3;j<=by;j++)for(let i=-5;i<=5;i++)o.s(X(i),j,j===by-3?S[3]:i<=-4?S[2]:i>=4?S[0]:S[1]);for(const i of[-5,-2,1,4])o.s(X(i),by-4,S[2]).s(X(i+1),by-4,S[1]);
   [-5,-2,1,4].forEach((fx,k)=>{const lift=pose==='w'?(k%2===f%2?2:0):pose==='d'?(k===f%4?2:0):0,sp=pose==='p'?Math.round((k-1.5)*.8):0;for(let j=by+1;j<=-1;j++){const bend=j>-1-lift-1?1:0,ii=fx+sp*(j-by)/5+(j>=-1-lift?dir*0:0);if(j>-1-lift)continue;o.s(X(Math.round(ii)),j,j===-1-lift?S[3]:S[2]).s(X(Math.round(ii)+1),j,S[0]);}});
   o.l(X(6),by-1,X(8),-2,S[1]).l(X(6),by,X(8),-1,S[0]).s(X(8),-3,S[2]);
   for(let j=by-3;j<=by;j++)for(let i=-8;i<=-6;i++)if(!((i===-8&&(j===by-3||j===by-1))||(i===-7&&j===by)))o.s(X(i),j,i===-8?'D':S[2]);o.s(X(-8),by-2,'x').s(X(-7),by,'x').s(X(-6),by-3,'D');
   o.s(X(-3),by-1,'D').s(X(3),by-2,'D').s(X(2),by-1,'D');
   if(pose==='p'){o.r(X(dir>0?-1:-1),by-2,3,1,'R');o.s(X(-2),by-3,'D').s(X(2),by-3,'D');}else{o.r(X(dir>0?-1:-1),by-2,3,2,'w');o.s(X(0),by-1,'k').s(X(0),by-2,'k');o.r(X(dir>0?-1:-1),by-3,3,1,S[0]);}return o.m;},
  tick(s,g,dt,A){mnT(s,g,dt,A,'M_lid',MNQS);const l=s.l,k=l.k||0;if(s.k0!=null&&k>s.k0+1e-5&&s.dnt==null){if(s.pt==null){const Q=fxBP(g),x=FXS.M_lid.x(g)+(s.wx||0)*Q,y=fxRim(g);A.burst(x,y,MNQS,12,{v:90,vy:-30,g:300,T:.5,w:14*Q});if(!RMO){A.jsA=1.5*g.K;A.jsT=.2;}}s.pt=0;}s.k0=k;if(s.pt!=null){s.pt+=dt;if(s.pt>.45)s.pt=null;}
   if(RMO||s.pt!=null||s.dnt!=null)return;s.wt=(s.wt||0)+dt;if(s.wd==null){s.wd=1;s.wx=0;s.wm=0;}if(s.wm){if(s.wt>.12){s.wt=0;s.wx+=s.wd;s.wf=(s.wf||0)+1;if(Math.abs(s.wx)>=5){s.wd=-s.wd;s.wm=0;}if(s.wf%6===0)s.wm=0;}}else if(s.wt>2.2){s.wt=0;s.wm=1;}},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.M_lid.x(g)+(s.wx||0)*Q,y=fq(fxRim(g),Q),pose=s.pt!=null?'p':s.wm?'w':'d',f=pose==='w'?(s.wf||0)%2:RMO?9:fst(t,7)%9,dir=s.wd||1;
   mnD(c,s,'mld'+pose+f+dir,x,y,Q,()=>FXS.M_lid.mk(pose,f,dir));}},
 /* The Pruner's secateurs: a pair of living pruning shears standing on their red handles, an eye in the pivot bolt. They snap at the air; when a small merge is pruned to nothing they leap onto it and snip */
 M_prune:{x(g){return fq(fxRX('M_prune',.78,12,g),fxBP(g));},
  mk(op){const o=gpN(),R=GPR.red,I=GPR.iron,qb=(a,c2,b,n,f)=>{for(let k=0;k<=n;k++){const u=k/n,x=(1-u)*(1-u)*a[0]+2*u*(1-u)*c2[0]+u*u*b[0],y=(1-u)*(1-u)*a[1]+2*u*(1-u)*c2[1]+u*u*b[1];f(Math.round(x),Math.round(y),u);}};
   for(const sd of[-1,1])qb([sd,-7],[sd*3,-4],[sd*4,-1],8,(x,y,u)=>{o.s(x,y,u>.7?R[0]:sd<0?R[2]:R[1]);o.s(x+sd,y,u>.7?R[0]:R[1]);if(u<.3)o.s(x-sd,y,R[3]);});
   o.l(-2,-4,2,-4,'y').s(0,-5,'Y');
   for(const sd of[-1,1]){const tip=op?[sd*2,-19]:[sd*.4,-19],mid=op?[sd*6,-15]:[sd*2.5,-15];qb([sd,-10],mid,tip,10,(x,y,u)=>{o.s(x+sd,y,I[1]);o.s(x,y,u>.85?I[3]:'#e8f4ff');});}
   o.e(0,-8,2.2,1.8,(i,j)=>Math.abs(i)>1.5?I[2]:'w');o.s(op?1:0,-8,'k').s(op?1:0,-9,'k');o.s(-2,-10,'R').s(-1,-10,'R').s(1,-10,'R').s(2,-10,'R');return o.m;},
  ev(s,n,o,A,g){if(n!=='prune'||s.p<=0||s.away!=null)return;s.away=0;const Q=fxBP(g),x=FXS.M_prune.x(g),y=fxRim(g)-9*Q,tx=o.x,ty=o.y-(o.r||10)*.3,dr=op=>(c,bx,by,P)=>fxBlob(c,bx,by+9*P,P,FXS.M_prune.mk(op));
   mnLob(A,x,y,tx,ty,.35,dr(1),()=>{fxWd(A,tx,ty-30*g.K,'SNIP!','#e63946',{sz:18,T:.8});A.burst(tx,ty,['g','G','l'],10,{v:130,vy:-50,g:500,T:.6});fxAd(A,{k:'fn',x:tx,y:ty,T:.2,fa:1,ly:1,d:(c,q,g2)=>{const P=fxBP(g2);fxBlob(c,fq(tx,P),fq(ty,P)+9*P,P,FXS.M_prune.mk(0));},end:()=>mnLob(A,tx,ty,x,y,.35,dr(1),null,50)});},70);},
  tick(s,g,dt,A){mnT(s,g,dt,A,'M_prune',['r','R','s']);if(s.away!=null){s.away+=dt;if(s.away>.95)s.away=null;}},
  front(c,g,s,t){if(s.p<=0||s.away!=null)return;const Q=fxBP(g),x=FXS.M_prune.x(g),k=RMO?1:t%2.6,op=k>2.1&&k<2.3?0:1,hop=!RMO&&k>2.3&&k<2.5?-1:0,y=fq(fxRim(g),Q)+hop*Q;
   mnD(c,s,'mpr'+op,x,y,Q,()=>FXS.M_prune.mk(op));}},
 /* The Quarry's miner: a bearded miner in a hard hat chipping at a pile of rocks beside him. When the next fruit is a rock he hoists one over his head, and when it reaches your hand he lobs it in */
 M_stone:{x(g){return fq(fxRX('M_stone',.6,22,g),fxBP(g));},
  mk(pose,f){const o=gpN(),G=GPR.gold,B=GPR.blue,I=GPR.iron,W=GPR.wood;
   o.e(-8,-2,2.6,2,gpSh(-8,-2,2.6,2,MNQS)).e(-5,-2,2,1.8,gpSh(-5,-2,2,1.8,MNQS)).e(-7,-4,1.8,1.6,gpSh(-7,-4,1.8,1.6,MNQS));o.s(-8,-2,'D').s(-5,-1,'D');
   o.r(-1,-1,2,1,'N').r(2,-1,2,1,'N');o.r(-1,-3,2,2,B[1]).r(2,-3,2,2,B[0]);o.r(-1,-8,5,5,(i,j)=>i<=0?B[2]:i>=3?B[0]:B[1]);o.r(0,-8,3,1,B[3]).s(0,-6,'y').s(2,-6,'y');
   const hy=-12;o.e(1.5,hy,2.6,2.4,'f');o.s(3,hy,'F').s(0,hy-1,'k');o.r(-1,hy+1,5,3,(i,j)=>j===hy+3&&(i===-1||i===3)?null:i>=2?'d':'s');o.s(-1,hy,'s');
   o.r(-1,hy-3,6,2,(i,j)=>j===hy-3?G[3]:i>=3?G[1]:G[2]);o.r(-2,hy-1,7,1,G[1]);o.s(0,hy-2,'w').s(-1,hy-2,'h');
   if(pose==='h'){o.l(-1,-8,-2,-17,B[1]).l(4,-8,4,-17,B[0]);o.s(-2,-18,'f').s(4,-18,'F');o.e(1,-21,3.4,2.6,gpSh(1,-21,3.4,2.6,MNQS));o.s(0,-21,'D').s(2,-20,'D').s(-1,-22,'w');}
   else{const a=[-2.3,-1.2,.2][f],px=-1,py=-7,hx=px+Math.round(Math.cos(a)*6),hy2=py+Math.round(Math.sin(a)*6);o.l(4,-7,px,py,B[1]);o.l(px,py,hx,hy2,W[2]);const nx=Math.round(-Math.sin(a)*2),ny=Math.round(Math.cos(a)*2);o.l(hx-nx,hy2-ny,hx+nx,hy2+ny,I[2]).s(hx-nx,hy2-ny,I[3]).s(hx+nx,hy2+ny,I[1]);}
   return o.m;},
  tick(s,g,dt,A){mnT(s,g,dt,A,'M_stone',['s','d','n']);const l=s.l,Q=fxBP(g),x=FXS.M_stone.x(g),y=fxRim(g);
   if(!RMO&&s.dnt==null&&!l.nxr&&!l.rock){const k=t2=>((t2%1.4)+1.4)%1.4;s.mt=(s.mt||0)+dt;const a=k(s.mt-dt),b=k(s.mt);if(a<1.05&&b>=1.05)A.burst(x-6*Q,y-3*Q,['y','h','s'],6,{v:100,vy:-60,g:400,T:.35});}
   if(l.rock&&!s.rk0&&s.dnt==null&&l.hx!=null){const hx=l.hx,hy=l.hy;mnLob(A,x+1*Q,y-17*Q,hx,hy,.45,(c,bx,by,P)=>fxBlob(c,bx,by,P,gpN().e(0,0,3,2.4,gpSh(0,0,3,2.4,MNQS)).s(-1,0,'D').m),()=>A.burst(hx,hy,MNQS,10,{v:120,vy:-40,g:500,T:.45}),70);s.thr=0;}
   s.rk0=!!l.rock;if(s.thr!=null){s.thr+=dt;if(s.thr>.4)s.thr=null;}},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.M_stone.x(g),y=fq(fxRim(g),Q),l=s.l,pose=l.nxr&&s.thr==null?'h':'s',k=((s.mt||0)%1.4),f=RMO?0:k<.8?0:k<1?1:k<1.05?2:k<1.25?2:0;
   mnD(c,s,'mmn'+pose+f,x,y,Q,()=>FXS.M_stone.mk(pose,f));}}
});

/* Boss layer cache (v1.143, the user's ask: bosses dropped the frame rate on their phone): every boss scene (B_...) draws its layers (arena bg0 and bg, back, front, top)
   into an offscreen canvas the size of the main one, at most FXLCT times a second, with the main canvas's transform; the frames in between copy that image. Pixel parts
   step at 6 to 12 fps anyway, so this changes nothing to the eye. A new transform (zoom, shake, resize) or a different set of bosses redraws at once. Bosses with no
   per-frame drawing cost are cached too; the rim solvers keep a spot booked for 8 frames so cached bosses keep theirs. fxPass draws one pass: other scenes as before,
   the bosses as one cached block where the first of them would have drawn */
const FXLCT=1/15;let FXLC=0; // off since v1.144.4 (the user: the smooth movement looked much better than 15 fps)
function fxPass(A,c,g,h,lay,t){const S=A.S,bs=[];for(const id in FXS){const s=S[id];if(s&&s.p>0&&FXS[id][h]&&id[0]==='B'&&id[1]==='_')bs.push(id);}let bd=0;
 for(const id in FXS){const s=S[id];if(!(s&&s.p>0&&FXS[id][h]))continue;if(FXLC&&id[0]==='B'&&id[1]==='_'){if(!bd){bd=1;fxLC(A,c,lay,t,bs,(x,i)=>{const a=PERF&&performance.now();FXS[i][h](x,g,S[i],t,A);if(PERF)fxPT(i,a);});}continue;}const a=PERF&&performance.now();FXS[id][h](c,h==='back'&&A.bsJ&&A.bk[id]?fxBG(A,g):g,s,t,A);if(PERF)fxPT(id,a);}}
function fxLC(A,c,lay,t,ids,fn){const cv=c.canvas;if(!cv||!c.getTransform){for(const id of ids)fn(c,id);return;}const m=c.getTransform(),k=[m.a,m.b,m.c,m.d,m.e,m.f,cv.width,cv.height,ids.join()].join('|'),LC=A.lc||(A.lc={}),L=LC[lay]||(LC[lay]={});
 if(L.k!==k||!(t-L.t<FXLCT)||t<L.t){if(!L.cv){L.cv=document.createElement('canvas');L.x=L.cv.getContext('2d');}if(L.cv.width!==cv.width||L.cv.height!==cv.height){L.cv.width=cv.width;L.cv.height=cv.height;}const x=L.x;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.clearRect(0,0,cv.width,cv.height);x.setTransform(m);x.imageSmoothingEnabled=false;
  for(const id of ids){x.save();try{fn(x,id);}catch(e){if(typeof errLog==='function')errLog(e);else console.error(e);}x.restore();x.setTransform(m);}L.k=k;L.t=t;}
 c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.imageSmoothingEnabled=false;c.drawImage(L.cv,0,0);c.restore();}
/* v1.148 the variant payoffs. Specimen Board: a cork board on two legs at the rim with a pinned specimen for each kind of variant dropped this jar (the Mult it gives), a star on the newest pin. Chimera: a stitched beast on the rim, lion's head, goat's head, snake's tail; when it turns a merge into a variant it roars and a seam of stitches flies to the new fruit. Mutagen: a bubbling green flask in the Orchard diorama; a fruit it mutates gets a green spark and a ring */
const VORD=['ghost','balloon','glass','ovr','cham','thorn','pod','yolk'],
 CHMS=['............cc........','...........c..c.......','..kkkk....kkkkk.......','.kYYYYk..kssssdk......','kYyyyYYk.ksksssk......','kYykyyYYkkssssk...gg..','kYyyyyyYnnnnnsdk..gGg.','kRwyyyYnwnnwnnsdk..Gg.','.kRRyYknnnnnnnnsdkkgG.','..kkYkknwnnwnnnnssGGk.','....kk.knnnnnnnnnkkk..','........kNk...kNk.....','........kkk...kkk.....'],
 CHMR=['............cc........','...........c..c.......','..kkkk....kkkkk.......','.kYYYYk..kssssdk......','kYyyyYYk.ksksssk......','kYykyyYYkkssssk...gg..','kYyyyyyYnnnnnsdk..gGg.','kwRRRyYnwnnwnnsdk..Gg.','kRRRRYknnnnnnnnsdkkgG.','.kwkYkknwnnwnnnnssGGk.','..kk.k.knnnnnnnnnkkk..','........kNk...kNk.....','........kkk...kkk.....'];
Object.assign(ORP,{mutag:[.6,11]});
Object.assign(FXS,{
 spec:{tick(s,g,dt){if(s.fl>0)s.fl-=dt;const v=s.l.vs||[];if(s.n0!=null&&v.length>s.n0){s.fl=.6;s.fi=VORD.indexOf(v[v.length-1]);}s.n0=v.length;},
  back(c,g,s,t){const P=g.P,x=fq(fxRX('spec',.64,50,g),P),y=fq(fxRim(g),P),R=fxPt(c,x,y,P),vs=new Set(s.l.vs||[]);c.save();c.globalAlpha=s.p;
   for(const i of[-6,5]){for(let j=-3;j<0;j++){R(i-1,j,'k');R(i+1,j,'k');R(i,j,'N');}}
   for(let j=-15;j<=-3;j++)for(let i=-9;i<=8;i++){const e=j===-15||j===-3||i===-9||i===8,f=j===-14||j===-4||i===-8||i===7;R(i,j,e?'k':f?(j===-14||i===-8?'E':'N'):(fhs(i,j)<.25?'E':fhs(i,j+9)<.18?'N':'n'));}
   VORD.forEach((v,k)=>{const i=-6+(k%4)*4,j=k<4?-12:-8,on=vs.has(v);if(on){R(i-1,j+1,'k',4,3);R(i,j+1,SPC[v]||'w',2,2);R(i,j+1,'w');R(i+1,j,'k');R(i+1,j-1,k%2?'r':'b');}else{R(i,j+2,'c',2,1);R(i,j+3,'s',2,1);}});
   if(s.fl>0&&s.fi>=0){const k=s.fi,i=-6+(k%4)*4,j=k<4?-12:-8;fxStar(c,x+(i+1)*P,y+(j-2)*P,P,[1,2,1][Math.min(2,Math.floor((.6-s.fl)/.12))%3],'y');}c.restore();}},
 chim:{tick(s,g,dt){if(s.rr>0)s.rr-=dt;},ev(s,n,o,A,g){if(n!=='chim'||!(s.p>0))return;s.rr=.6;const P=g.P,x0=s.hx||g.L,y0=s.hy||g.top;A.add({k:'fn',x:x0,y:y0,T:.55,fa:.9,d:(c,q,g)=>{const u=Math.min(1,q.t/.45),P=g.P;for(let k=0;k<7;k++){const v=Math.max(0,u-k*.05);if(v<=0)continue;const px=x0+(o.x-x0)*v,py=y0+(o.y-y0)*v-Math.sin(v*Math.PI)*40;fxR(c,px,py,P,k%2?'w':'k');fxR(c,px+P,py+P,P,k%2?'k':'w');}if(u>=1)fxStar(c,o.x,o.y-o.r,P,2,'y');}});},
  back(c,g,s,t){const P=g.P,x=fq(fxRX('chim',.84,66,g),P),y=fq(fxRim(g),P),R=fxPt(c,x,y,P),roar=s.rr>0&&fst(s.rr,10)%2===0,b=roar?0:(fst(t,3)%2),S=roar?CHMR:CHMS,H=S.length;s.hx=x-9*P;s.hy=y-(H-7)*P;c.save();c.globalAlpha=s.p;
   for(let j=0;j<H;j++)for(let i=0;i<S[j].length;i++){const ch=S[j][i];if(ch!=='.')R(i-11,j-H-(j<11?b:0),ch);}
   if(fst(t,8)%16===3)R(9,-H+5-b,'r');c.restore();}},
 mutag:{tick(s,g,dt){if(s.go>0)s.go-=dt;},ev(s,n,o,A,g){if(!(s.p>0)||n!=='vdrop'||!o.mt)return;const Q=orQ(g),[x,y0]=orPos(A,g,'mutag');s.go=.7;orGo(A,x,y0-12*Q,o.x,o.y,.55,(c,X,Y,u)=>{fxR(c,X-Q,Y,Q,'k',3,3);fxR(c,X,Y+Q,Q,'g');fxR(c,X,Y+Q,Q,u>.5?'l':'g');},{h:34});orRing(A,o.x,o.y,o.r,o.r*1.7,.4,'#b6e36a');},
  dio(c,g,s,t,x,y,Q){fzC(c,'MU',x,y,Q,()=>{const o=gpN();o.r(-4,0,9,1,'#6e4420');o.r(-3,-1,7,1,'#a9713a');for(let j=-8;j<=-2;j++){const w=j>=-5?Math.min(4,2+(-2-j<1?2:-2-j<3?1:0)+(j>=-4?1:0)):1;o.r(-w,j,2*w+1,1,(i)=>j>=-5?(i<-w+2?'#b6e36a':i>w-2?'#38862a':'#7bc950'):(i<0?'#e3f3ff':'#a8cfe8'));}o.r(-1,-10,3,2,(i)=>i<0?'#e3f3ff':'#a8cfe8');o.r(-1,-11,3,1,'#a9713a');o.s(-2,-4,'#ffffff');return o.m;});
   if(!RMO){const go=s.go>0;for(let k=0;k<(go?5:2);k++){const u=(t*(go?1.4:.6)+k/(go?5:2))%1,i=Math.round(Math.sin(t*3+k*2)*(u<.5?2:1)),j=-2-Math.round(u*12);if(u<.9)fxR(c,x+i*Q,y+j*Q,Q,j<-9?'#d9f5a0':'#ffffff');}}}}
});
/* v1.148 variant bends, batch 1. Séance: a spirit board on the rim with a candle; its planchette drifts in small circles and, when a Ghost is called up, slides to point at the target while a lavender trail rises from the Ghost. Party Popper: a striped popper on the rim; a popping Balloon fires it (it kicks back a cell) and confetti flutters down over the fruit that grew. Kintsugi: a red lacquer bowl with a gold rim and a brush; a Glass break draws gold seams that crawl across the halves and fade. Compote: a pot of purple compote bubbling on the rim; a ripening fruit boils it over, drips run down the pot and a splash arcs to the fruit */
const PPS=['......yy','.....kyk','....krwk','...kwrwk','..krwrk.','.kwrwk..','kNrwk...','kNNk....','.kk.....'],CNF=['r','y','b','g','m','P','o'];
Object.assign(FXS,{
 seance:{tick(s,g,dt){if(s.go>0)s.go-=dt;},ev(s,n,o,A,g){if(n!=='seance'||!(s.p>0))return;s.go=1;s.tx=o.tx;A.add({k:'fn',x:o.x,y:o.y,T:.9,fa:.6,d:(c,q,g)=>{const P=g.P,u=Math.min(1,q.t/.7);for(let k=0;k<9;k++){const v=Math.max(0,u-k*.06);if(v<=0)continue;const px=o.x+(o.tx-o.x)*v+Math.sin(v*9+k)*4,py=o.y+(o.ty-o.y)*v-Math.sin(v*Math.PI)*24;fxR(c,px,py,P,k%3?'P':'w');}}});},
  back(c,g,s,t){const P=g.P,x=fq(fxRX('seance',.38,60,g),P),y=fq(fxRim(g),P),R=fxPt(c,x,y,P),go=s.go>0;c.save();c.globalAlpha=s.p;
   for(const i of[-7,6]){R(i,-1,'k');}for(let j=-9;j<=-2;j++)for(let i=-9;i<=8;i++){const e=j===-9||j===-2||i===-9||i===8,f=j===-8||j===-3||i===-8||i===7;R(i,j,e?'k':f?'N':'n');}
   for(let i=-6;i<=5;i+=2)R(i,-6+(Math.abs(i)>3?1:0),'N');R(-6,-4,'c');R(-5,-4,'c');R(4,-4,'c');R(5,-4,'c');R(-7,-7,'y');R(-6,-7,'Y');R(6,-7,'c');R(5,-7,'k');
   R(-12,-1,'k',3,1);for(let j=-5;j<-1;j++){R(-12,j,'k');R(-10,j,'k');R(-11,j,'c');}const fl=fst(t,8)%3;R(-11,-6,'o');R(-11,-7-(fl===1?1:0),'y');if(fl===2)R(-10,-7,'y');
   const ix=go&&s.tx!=null?Math.max(-6,Math.min(4,Math.round((s.tx-x)/P/3))):Math.round(Math.sin(fst(t,6)/6*1.3)*3),iy=go?-5:-5+Math.round(Math.cos(fst(t,6)/6*1.1));
   for(const[a,b,cl]of[[0,-1,'k'],[1,-1,'k'],[-1,0,'k'],[0,0,'c'],[1,0,'c'],[2,0,'k'],[-1,1,'k'],[0,1,go?'P':'i'],[1,1,'c'],[2,1,'k'],[0,2,'k'],[1,2,'k']])R(ix+a,iy+b,cl);
   if(go&&fst(s.go,10)%2)fxStar(c,x+(ix+.5)*P,y+(iy-3)*P,P,1,'P');c.restore();}},
 popper:{tick(s,g,dt){if(s.go>0)s.go-=dt;},ev(s,n,o,A,g){if(n!=='popper'||!(s.p>0))return;s.go=.3;const P=g.P,x0=s.tx0||o.x,y0=s.ty0||g.top;for(let k=0;k<16;k++){const tx=o.x+(Math.random()-.5)*o.r*3,ty=o.y-o.r*(1+Math.random()),col=CNF[k%CNF.length],ph=Math.random()*6;A.add({k:'fn',x:x0,y:y0,T:1.4,fa:.4,d:(c,q,g)=>{const u=Math.min(1,q.t/.45),fx2=u<1?x0+(tx-x0)*u:tx+Math.sin(q.t*7+ph)*6,fy=u<1?y0+(ty-y0)*u-Math.sin(u*Math.PI)*50:ty+(q.t-.45)*60;fxR(c,fx2,fy,g.P,col,fst(q.t,8)%2?1:2,1);}});}},
  back(c,g,s,t){const P=g.P,x=fq(fxRX('popper',.5,30,g),P),y=fq(fxRim(g),P),kb=s.go>.15?1:0,R=fxPt(c,x-kb*P,y+kb*P,P),H=PPS.length;s.tx0=x+6*P;s.ty0=y-H*P;c.save();c.globalAlpha=s.p;
   for(let j=0;j<H;j++)for(let i=0;i<PPS[j].length;i++){const ch=PPS[j][i];if(ch!=='.')R(i-3,j-H,ch);}
   if(!kb){const w=fst(t,5)%4;R(5,-H-1-(w===1?1:0),'m');R(6+(w>1?1:0),-H-2,'b');}c.restore();}},
 kintsugi:{tick(s,g,dt){if(s.go>0)s.go-=dt;},ev(s,n,o,A,g){if(n!=='kintsugi'||!(s.p>0))return;s.go=.6;for(const d of[-1,1]){const cx=o.x+d*o.r2,sd=Math.random()*9;A.add({k:'fn',x:cx,y:o.y,T:1.3,fa:.45,d:(c,q,g)=>{const P=g.P,n=Math.max(3,Math.round(o.r2*2/P)),m=Math.min(n,Math.round(q.t/.5*n)),x0=fq(cx,P),y0=fq(o.y-o.r2,P);let i=0;for(let j=0;j<m;j++){i+=Math.round((fhs(sd+j,1)-.5)*2);i=Math.max(-2,Math.min(2,i));fxR(c,x0+i*P,y0+j*P,P,j%4===0?'h':'y');if(j%3===1)fxR(c,x0+(i+1)*P,y0+j*P,P,'Y');}}});}},
  back(c,g,s,t){const P=g.P,x=fq(fxRX('kintsugi',.72,32,g),P),y=fq(fxRim(g),P),R=fxPt(c,x,y,P),dip=s.go>0;c.save();c.globalAlpha=s.p;
   for(let i=-4;i<=4;i++){R(i,-4,'k');R(i,-3,Math.abs(i)<4?'y':'k');}for(let i=-3;i<=3;i++)R(i,-2,i<-1?'q':'R');for(let i=-2;i<=2;i++)R(i,-1,i<0?'R':'z');R(-4,-2,'k');R(4,-2,'k');R(-3,-1,'k');R(3,-1,'k');R(-2,0,'k',5,1);R(-2,-3,'Y');R(1,-3,'h');
   const by=dip?1:0;for(let k=0;k<5;k++)R(1+k,-5-k+by,k<1?'y':'n');R(6,-10+by,'k');R(0,-4+by,'Y');c.restore();}},
 compote:{tick(s,g,dt){if(s.go>0)s.go-=dt;},ev(s,n,o,A,g){if(n!=='compote'||!(s.p>0))return;s.go=.8;const x0=s.tx0||o.x,y0=s.ty0||g.top;for(let k=0;k<6;k++)A.add({k:'fn',x:x0,y:y0,T:.6+k*.03,fa:.5,d:(c,q,g)=>{const u=Math.min(1,q.t/.5),px=x0+(o.x-x0)*u+(k-2.5)*3,py=y0+(o.y-o.r-y0)*u-Math.sin(u*Math.PI)*36;fxR(c,px,py,g.P,k%2?'P':'V');}});},
  back(c,g,s,t){const P=g.P,x=fq(fxRX('compote',.28,36,g),P),y=fq(fxRim(g),P),R=fxPt(c,x,y,P),go=s.go>0;s.tx0=x;s.ty0=y-8*P;c.save();c.globalAlpha=s.p;
   for(let j=-6;j<=-1;j++){R(-5,j,'k');R(5,j,'k');for(let i=-4;i<=4;i++)R(i,j,j===-6?(i%2?'V':'P'):i>2?'D':i<-2?'s':'d');}R(-4,0,'k',9,1);R(-6,-5,'k');R(-7,-5,'k');R(-7,-4,'k');R(6,-5,'k');R(7,-5,'k');R(7,-4,'k');R(-5,-7,'k',11,1);
   const bb=fst(t,go?10:4);for(let k=0;k<(go?3:1);k++){const i=-3+((bb+k*3)%7),ph=(bb+k)%3;if(ph<2)R(i,-7-ph,ph?'P':'V');}
   if(go){const d=Math.min(4,Math.floor((.8-s.go)/.12));for(const i of[-4,0,3])for(let j=0;j<d;j++)R(i,-6+j,'V');if(fst(t,6)%2)R(-1,-10,'w');}c.restore();}}
});
/* v1.148 variant bends, batch 2. Mimic: a chameleon on a twig at the rim, its skin stepping through fruit colours; when a Chameleon copies a fruit it shoots its tongue out to that fruit. Briar Patch: a bramble crown on the rim with three berries; each extra pop lights a berry and flings a thorn at the fruit. Pea Shooter: a pea-shooter plant that bobs on the rim; a Seedpod's Cherry fired makes it kick back and puff, and speed lines trail the shot. Triple Yolk: a nest with three eggs; the third cracks open and its yolk runs when a merge goes round again */
const CHMC=['g','y','o','r','P','b'],PSH=['..kkkk..','.kgggGk.','kglgggGkkk','kgggggGGwk','kgkkggGkkk','.kgggGk..','..kGGk...','...kGk....','..kGGk....','.kGgGk....'];
Object.assign(FXS,{
 mimic:{tick(s,g,dt){if(s.go>0)s.go-=dt;},ev(s,n,o){if(n!=='mimic'||!(s.p>0))return;s.go=.5;s.tx=o.tx;s.ty=o.ty;},
  back(c,g,s,t){const P=g.P,x=fq(fxRX('mimic',.12,40,g),P),y=fq(fxRim(g),P),R=fxPt(c,x,y,P),go=s.go>0,cc=CHMC[fst(t,1.5)%CHMC.length],cd={g:'G',y:'Y',o:'E',r:'R',P:'V',b:'B'}[cc];c.save();c.globalAlpha=s.p;
   for(let i=-7;i<=6;i++){R(i,-2,'k');R(i,-1,i%3?'n':'N');}R(-8,-1,'k');R(7,-1,'k');
   const body=[[3,-7,0],[4,-7,0],[2,-6,0],[3,-6,0],[4,-6,0],[5,-6,0],[-4,-5,0],[-3,-5,0],[-2,-5,0],[-1,-5,0],[0,-5,0],[1,-5,0],[2,-5,0],[3,-5,0],[4,-5,1],[5,-5,1],[-5,-4,1],[-4,-4,1],[-3,-4,1],[-2,-4,1],[-1,-4,1],[0,-4,1],[1,-4,1],[2,-4,1],[3,-4,1],[-3,-3,1],[0,-3,1],[-6,-4,1],[-7,-5,1],[-7,-6,1],[-6,-7,1],[-5,-6,0]],B=new Set(body.map(q=>q[0]+','+q[1]));for(const[i,j]of body)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(!B.has((i+a)+','+(j+b)))R(i+a,j+b,'k');for(const[i,j,r]of body)R(i,j,r?cd:cc);R(-2,-5,'h');R(1,-5,'h');R(4,-7,'k');R(5,-7,'k');R(4,-6,'w');R(5,-6,fst(t,2)%5?'k':'w');R(6,-5,'m');
   if(go&&s.tx!=null){const u=Math.min(1,(.5-s.go)/.2),bk=s.go<.2?s.go/.2:1,mx=x+6*P,my=y-5*P,n=Math.max(1,Math.round(Math.hypot(s.tx-mx,s.ty-my)/P*Math.min(u,bk)));for(let k=0;k<n;k++){const v=k/Math.max(1,Math.hypot(s.tx-mx,s.ty-my)/P);fxR(c,mx+(s.tx-mx)*v,my+(s.ty-my)*v,P,k===n-1?'m':'p');}}c.restore();}},
 briar:{tick(s,g,dt){if(s.go>0)s.go-=dt;if(s.rs>0){s.rs-=dt;if(s.rs<=0)s.n=0;}},ev(s,n,o,A,g){if(n!=='briar'||!(s.p>0))return;s.go=.4;s.n=o.n;s.rs=3;const x0=s.cx||o.x,y0=s.cy||g.top;A.add({k:'fn',x:x0,y:y0,T:.45,fa:.8,d:(c,q,g)=>{const u=Math.min(1,q.t/.35),px=x0+(o.x-x0)*u,py=y0+(o.y-y0)*u-Math.sin(u*Math.PI)*30,r=fst(q.t,16)%2;fxR(c,px,py,g.P,'k');fxR(c,px+(r?g.P:0),py+(r?0:g.P),g.P,'G');}});},
  back(c,g,s,t){const P=g.P,x=fq(fxRX('briar',.9,40,g),P),y=fq(fxRim(g),P),R=fxPt(c,x,y,P),n=s.n||0;s.cx=x;s.cy=y-6*P;c.save();c.globalAlpha=s.p;
   for(let a=0;a<24;a++){const an=a/24*6.283,i=Math.round(Math.cos(an)*6),j=-4+Math.round(Math.sin(an)*2.4);R(i,j-1,'k');R(i,j,a%3?'G':'g');if(a%4===0)R(i+(Math.cos(an)>0?1:-1),j-1,'k');}
   [[-4,-7],[0,-7],[4,-7]].forEach(([i,j],k)=>{const on=k<n;R(i,j,'k');R(i,j+1,on?'r':'R');R(i+1,j+1,on?'q':'z');if(on&&s.go>0&&k===n-1)fxStar(c,x+i*P,y+(j-1)*P,P,1,'w');});c.restore();}},
 pea:{tick(s,g,dt){if(s.go>0)s.go-=dt;},ev(s,n,o,A,g){if(n!=='pea'||!(s.p>0))return;s.go=.35;s.dir=o.tx<o.x?-1:1;A.add({k:'fn',x:o.x,y:o.y,T:.5,fa:.6,d:(c,q,g)=>{const P=g.P,u=Math.min(1,q.t/.4);for(let k=0;k<6;k++){const v=Math.max(0,u-k*.06);const gv=1100*(g.K||1),T=.4,tt=v*T,vx=(o.tx-o.x)/T,vy=(o.ty-o.y)/T-.5*gv*T;fxR(c,o.x+vx*tt,o.y+vy*tt+.5*gv*tt*tt,P,k?'l':'w');}}});},
  back(c,g,s,t){const P=g.P,x=fq(fxRX('pea',.58,30,g),P),y=fq(fxRim(g),P),go=s.go>0,dir=s.dir||1,kb=go&&s.go>.2?-dir:0,b=go?0:fst(t,3)%2,H=PSH.length;c.save();c.globalAlpha=s.p;const R=fxPt(c,x+kb*P,y,P);
   for(let j=0;j<H;j++){const row=PSH[j];for(let i=0;i<row.length;i++){const ch=row[i];if(ch!=='.')R(dir>0?i-3:3-i,j-H-(j<6?b:0),ch);}}if(go&&s.go>.2){R(dir>0?8:-8,-H+3,'w');R(dir>0?9:-9,-H+2,'w');R(dir>0?9:-9,-H+4,'w');}R(-3,-1,'k',7,1);c.restore();}},
 tyolk:{tick(s,g,dt){if(s.go>0)s.go-=dt;},ev(s,n){if(n==='tyolk'&&s.p>0)s.go=3;},
  back(c,g,s,t){const P=g.P,x=fq(fxRX('tyolk',.78,34,g),P),y=fq(fxRim(g),P),R=fxPt(c,x,y,P),go=s.go>0,cr=go?Math.min(3,Math.floor((3-s.go)/.12)):0;c.save();c.globalAlpha=s.p;
   for(let i=-6;i<=5;i++){R(i,-1,(i+fst(t,1))%3?'n':'N');R(i,-2,i%2?'N':'E');R(i,0,'k');}R(-7,-1,'k');R(6,-1,'k');R(-7,-2,'k');R(6,-2,'k');
   [[-4,0],[-1,0],[2,1]].forEach(([i0,k0],k)=>{const last=k===2,open=last&&cr>=2;for(const[a,b]of[[0,-3],[1,-3],[-1,-4],[0,-4],[1,-4],[2,-4],[0,-5],[1,-5]]){if(open&&b<=-4)continue;R(i0+a,b,b===-5?'k':a===2?'s':'w');}R(i0-1,-3,'k');R(i0+2,-3,'k');R(i0-2,-4,'k');R(i0+3,-4,'k');R(i0-1,-5,'k');R(i0+2,-5,'k');
    if(last&&cr===1){R(i0,-4,'k');R(i0+1,-5,'k');}if(open){R(i0,-4,'y');R(i0+1,-4,'Y');R(i0-1,-4,'k');R(i0+2,-4,'k');if(cr>=3)for(let j=0;j<Math.min(4,Math.floor((2.6-s.go)*4));j++)R(i0+2,-3+j,j%2?'Y':'y');}});c.restore();}}
});
/* v1.149 the double-variant fusions' set pieces (boss grid, booked with the rim scenes, cached per frame) and The Splice. Each reacts to its double: a drop wakes it, the turn from the first variant to the second sets it off */
const dvMx=(a,b,u)=>{const p=h=>[1,3,5].map(k=>parseInt(h.slice(k,k+2),16)),A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*u).toString(16).padStart(2,'0')).join('');},
 DVLR=['#2fa84f','#7bc950','#e0b000','#fb8500','#e63946','#8e44ec','#1592c4'].map(h=>[dvMx(h,'#000000',.6),dvMx(h,'#000000',.3),h,dvMx(h,'#ffffff',.45)]);
Object.assign(FXS,{
 /* Haunted Glasshouse: a Victorian glasshouse on a brick plinth, a ghost drifting behind the iron ribs. A Wraithglass drop lights its eyes and lifts it to the roof; when one turns to Glass every pane flashes white and another pane cracks (up to 3 in a jar) */
 ghgl:{x(g){return fxBX('ghgl',.14,27,g);},tick(s,g,dt){if(s.fl>0)s.fl-=dt;if(s.gh>0)s.gh-=dt;},
  ev(s,n,o,A){if(n==='jar')s.ck=0;if(!(s.p>0))return;if(n==='vdrop'&&o.dv==='wgl')s.gh=1;else if(n==='dvx'&&o.dv==='wgl'){s.fl=.5;s.ck=Math.min(3,(s.ck||0)+1);A.add({k:'star',x:o.x,y:o.y-o.r,T:.45,col:'b'});}},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.ghgl.x(g),y=fq(fxRim(g),Q),sw=RMO?0:fst(t,6)%12,fl=s.fl>0?1:0,ck=s.ck||0,I=GPR.iron,G=GPR.gold,Rd=GPR.red;c.save();c.globalAlpha=s.p;
   const hw=j=>Math.round(12*(j+27)/11),bar=(i,j)=>j<=-16?(Math.abs(i)>=hw(j)||i===0||Math.abs(i)===6||j===-21||j===-16):(Math.abs(i)===11||Math.abs(i)===6||j===-15||j===-9||j===-4||(Math.abs(i)===3&&j>-10)),
    ins=(i,j)=>j<=-16?j>=-27&&Math.abs(i)<=hw(j):j<=-4&&Math.abs(i)<=11;
   fzC(c,'HGL'+sw+fl+ck,x,y,Q,()=>{const o=gpN();
    for(let j=-3;j<=-1;j++)o.r(-13,j,27,1,(i)=>(i+13+(j%2?2:0))%4===0?Rd[0]:j===-3?Rd[2]:Rd[1]);
    for(let j=-27;j<=-4;j++)for(let i=-12;i<=12;i++){if(!ins(i,j))continue;if(bar(i,j)){o.s(i,j,(i<0||j===-16)?I[2]:I[1]);continue;}
     if(Math.abs(i)<=2&&j>-9){o.s(i,j,(i+j)%3?'#2f5a4a':'#3f7a5f');continue;}
     const d=(((i-j)-sw*3)%36+36)%36;o.s(i,j,fl?((i+j)%4?'#ffffff':'#d4f2ff'):d<2?'#ffffff':d===2?'#e8f8ff':(i*3+j)%5===0?'#d4f2ff':j>-9?'#bfe8d8':'#a9e4ff');}
    o.s(1,-6,G[2]);o.r(-1,-30,3,1,I[2]);o.s(0,-31,G[2]);o.s(0,-28,I[1]);o.s(0,-29,I[2]);
    for(const[a,b]of[[-9,-5],[8,-5]]){o.s(a,b,GPR.cop[2]);o.s(a+1,b,GPR.cop[1]);o.s(a,b-1,'#38862a');o.s(a+1,b-2,'#7bc950');o.s(a+1,b-1,'#38862a');o.s(a,b-2,'#7bc950');}
    const CK=[[[-10,-14],[-9,-12],[-7,-11]],[[8,-14],[9,-12],[10,-10]],[[-4,-22],[-2,-19],[-3,-17]]];for(let k=0;k<ck;k++){const L=CK[k];for(let q=0;q<L.length-1;q++)o.l(L[q][0],L[q][1],L[q+1][0],L[q+1][1],'#2a3a5a');}
    return o.m;});
   const gx=RMO?0:Math.round(Math.sin(fst(t,3)/3*.7)*7),gy=-12-(s.gh>0?Math.round(Math.min(1,(1-s.gh)*4)*5):0)+(fst(t,2)%2),ey=s.gh>0?'#ffd43b':'#3b2a6a',
    GH=['.www.','wwwww','wkwkw','wwwww','wwwww','w.w.w'];c.globalAlpha=s.p*.75;
   GH.forEach((row,dj)=>{for(let di=0;di<5;di++){const ch=row[di];if(ch==='.')continue;const i=gx+di-2,j=gy+dj-2;if(!ins(i,j)||bar(i,j))continue;fxR(c,x+i*Q,y+j*Q,Q,ch==='k'?ey:di===4||dj===5?'#c9c3d4':'#efeaff');}});
   c.restore();}},
 /* Puffball Vine: a staked vine of dandelion clocks with a red balloon tied to the top, a seedpod down its middle. Seeds drift off the clocks. When a Puffball pops, the balloon bursts into a hanging seedpod and grows back */
 gpuf:{x(g){return fxBX('gpuf',.36,21,g);},tick(s,g,dt){if(s.fl>0)s.fl-=dt;if(s.go>0)s.go-=dt;},
  ev(s,n,o,A){if(!(s.p>0))return;if(n==='vdrop'&&o.dv==='puf')s.go=.6;else if(n==='dvx'&&o.dv==='puf'){s.fl=1.2;A.add({k:'star',x:o.x,y:o.y-o.r,T:.45,col:'r'});}},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.gpuf.x(g),y=fq(fxRim(g),Q),sw=RMO?0:fst(t,s.go>0?8:3)%4,bx=[0,1,0,-1][sw],pp=s.fl>0?1:0,W=GPR.wood;c.save();c.globalAlpha=s.p;
   fzC(c,'PUF'+sw+pp,x,y,Q,()=>{const o=gpN();[[5,-3],[8,-2],[9,-1]].forEach(([w,j])=>o.r(-w,j,2*w+1,1,(i)=>j===-3?'#7bc950':(i*5+j)%7===0?'#7bc950':'#38862a'));
    o.r(-1,-19,2,16,(i)=>i<0?W[3]:W[1]);o.r(-2,-20,4,1,W[0]);
    for(let j=-4;j>=-19;j--){const i=Math.round(Math.sin(j*.7)*2.2);o.s(i,j,'#38862a');if(j%4===0){const d=i>=0?1:-1;o.s(i+d,j,'#7bc950');o.s(i+2*d,j-1,'#7bc950');o.s(i+d,j-1,'#38862a');}}
    for(const[cx,cy,sx]of[[-6,-9,-1],[6,-13,2],[-5,-16,0]]){o.l(cx,cy+2,sx,cy+4,'#38862a');o.e(cx,cy,2.2,2.2,(i,j)=>(i+j)%2?'#ffffff':i<cx||j<cy?'#ffffff':'#c9c3d4');}
    const mx=Math.round(bx/2);o.l(0,-20,mx,-23,'#8f8a99');o.l(mx,-23,bx,-25,'#8f8a99');
    if(!pp){o.e(bx,-31,5,6,gpSh(bx,-31,5,6,['#7a0f1a','#a3202c','#e63946','#ff8a8a']));for(let j=-36;j<=-26;j++){o.s(bx,j,j%3===0?'#f2deb0':j%2?'#6e4420':'#a9713a');}o.s(bx-3,-34,'#ffffff');o.s(bx-2,-35,'#ffffff');o.s(bx-3,-33,'#ffd6e0');o.s(bx,-25,'#7a0f1a');o.r(bx-1,-24,3,1,'#a3202c');}
    else{o.e(bx,-29,2,4,(i,j)=>i===bx&&(j%2===0)?'#f2deb0':i<bx?'#a9713a':'#6e4420');o.s(bx,-34,'#38862a');o.s(bx+1,-35,'#7bc950');for(const[a,b]of[[-4,-33],[4,-31],[-3,-27],[3,-36],[5,-28]]){o.s(bx+a,b,'#e63946');o.s(bx+a+(a>0?1:-1),b+1,'#a3202c');}}
    return o.m;});
   for(let k=0;k<4;k++){const u=((RMO?0:fst(t,6)/6*.22)+k/4)%1,px=x+Math.round(-6+u*16+Math.sin(u*9+k)*1.5)*Q,py=y+Math.round(-11-u*26)*Q;c.globalAlpha=s.p*(1-u);fxR(c,px,py,Q,'w');fxR(c,px,py+Q,Q,'d');}
   c.restore();}},
 /* Old Henhouse: a leaning wooden coop on stilts under a rusty tin roof, a hen pecking in the doorway, a rotten egg in the nest outside with stink rising and two flies. When a Rotten Egg turns into a Double Yolk, the egg cracks open on its yolk and the hen squawks */
 ghen:{x(g){return fxBX('ghen',.84,30,g);},tick(s,g,dt){if(s.fl>0)s.fl-=dt;},
  ev(s,n,o,A){if(!(s.p>0))return;if(n==='dvx'&&o.dv==='regg'){s.fl=1.2;A.add({k:'star',x:o.x,y:o.y-o.r,T:.45,col:'y'});}},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.ghen.x(g),y=fq(fxRim(g),Q),fl=s.fl>0?1:0,hb=RMO?0:fl?0:(fst(t,3)%4===3?1:0),W=GPR.wood,I=GPR.iron,C=GPR.cop,G=GPR.gold;c.save();c.globalAlpha=s.p;
   fzC(c,'HEN'+hb+fl,x,y,Q,()=>{const o=gpN();o.r(-10,-8,2,8,W[0]);o.r(8,-8,2,8,W[0]);o.s(-9,-8,W[1]);o.s(9,-8,W[1]);o.l(-15,-1,-11,-9,W[1]);o.l(-15,0,-11,-8,W[0]);for(const q of[-3,-6])o.s(-15+Math.round((q+1)*-4/8),q,W[3]);
    o.r(-12,-21,24,13,(i,j)=>{const p=(i+12)%3;if(i>=3&&i<=5)return p===0?'#5f5a6b':'#8f8a99';return p===0?W[0]:p===1?W[2]:W[1];});
    o.l(5,-10,10,-19,W[3]);o.s(-11,-20,'#c9c3d4');o.s(9,-11,'#c9c3d4');
    o.r(-7,-17,6,9,(i,j)=>j===-17&&(i===-7||i===-2)?null:'#2a1a3a');
    for(let i=-14;i<=13;i++){const jt=-22-Math.round((13-i)*5/27);o.s(i,jt,(i*7)%11===0?C[1]:i%2?I[3]:I[2]);o.s(i,jt+1,(i*5+3)%13===0?C[0]:I[1]);}
    const hx=-3,hy=-15+hb;o.e(hx,hy,2,2,(i,j)=>i>hx||j>hy?'#ece8f2':'#ffffff');o.s(hx-1,hy-3,'#e63946');o.s(hx,hy-3,'#e63946');o.s(hx+1,hy-2,'#e63946');o.s(hx+1,hy-1,'#2a1a3a');
    if(fl){o.s(hx+3,hy-1,'#ffb703');o.s(hx+4,hy-2,'#ffb703');o.s(hx+3,hy+1,'#ffb703');o.s(hx+4,hy+2,'#e09600');}else{o.s(hx+3,hy,'#ffb703');o.s(hx+4,hy,'#e09600');}o.s(hx+2,hy+1,'#e63946');
    o.r(-6,-2,13,2,(i,j)=>(i+j)%2?G[1]:G[2]);o.s(-7,-2,G[2]);o.s(7,-3,G[1]);o.s(-5,-3,G[1]);o.s(6,-2,G[0]);
    const ex=1,ey=-5;o.e(ex,ey,2.6,3.4,(i,j)=>fl&&j<=ey-1?null:gpSh(ex,ey,2.6,3.4,['#a89670','#d8c8a0','#f0e4c4','#ffffff'])(i,j));
    for(const[a,b]of[[-1,1],[1,2],[-1,-2],[2,-1]])if(!(fl&&b<=-1))o.s(ex+a,ey+b,b>0?'#6b2a5a':'#8a4a7a');
    if(fl){o.r(ex-2,ey,5,1,'#ffd43b');o.s(ex,ey,'#ffb703');o.s(ex-3,ey,'#3a200c');o.s(ex+3,ey,'#3a200c');o.l(ex+4,ey-4,ex+5,ey-2,'#f0e4c4');o.s(ex+5,ey-4,'#ffffff');}
    else{o.l(ex-2,ey-1,ex-1,ey,'#3a200c');o.l(ex-1,ey,ex+1,ey-2,'#3a200c');o.l(ex+1,ey-2,ex+2,ey-1,'#3a200c');}
    return o.m;});
   const ex=x+Q,ey=y-5*Q;for(let k=0;k<3;k++){const u=((RMO?0:fst(t,6)/6*.35)+k/3)%1;c.globalAlpha=s.p*(1-u)*.8;const px=ex+Math.round(6+Math.sin(u*6+k*2)*2)*Q,py=ey-Math.round(u*9)*Q;fxR(c,px,py,Q,k%2?'#9bbf4a':'#7a9a3a');fxR(c,px+Q,py-Q,Q,'#b6d36a');}
   c.globalAlpha=s.p;for(let k=0;k<2;k++){const a=(RMO?0:fst(t,12)/12)*(5+k)+k*3,px=ex+Math.round(Math.cos(a)*5)*Q,py=ey+Math.round(-1+Math.sin(a*1.4)*2)*Q;fxR(c,px,py,Q,'k');fxR(c,px,py-Q,Q,(fst(t,16)+k)%2?'i':'j');}
   c.restore();}},
 /* Lizard Thicket: a bramble mound full of thorns and blackberries, a chameleon on top with a thorny back, its colour cycling through seven hues and its turret eye swivelling. A Bramble Lizard drop stops its eye on the jar; when one turns Thorny, its tongue flicks out */
 glzd:{x(g){return fxBX('glzd',.6,30,g);},tick(s,g,dt){if(s.fl>0)s.fl-=dt;if(s.lk>0)s.lk-=dt;},
  ev(s,n,o,A){if(!(s.p>0))return;if(n==='vdrop'&&o.dv==='blz')s.lk=.8;else if(n==='dvx'&&o.dv==='blz'){s.fl=.5;A.add({k:'star',x:o.x,y:o.y-o.r,T:.45,col:'g'});}},
  back(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.glzd.x(g),y=fq(fxRim(g),Q),hk=RMO?0:fst(t,1.5)%7,e=s.lk>0||s.fl>0?1:RMO?0:fst(t,2)%4,fl=s.fl>0?1:0,H=DVLR[hk];c.save();c.globalAlpha=s.p;
   fzC(c,'LZD'+hk+e+fl,x,y,Q,()=>{const o=gpN(),M=['#1d2a0c','#2f4a1f','#3f6a16','#6f9a2c'];o.e(0,0,14,8,(i,j)=>j>=0?null:gpSh(0,-4,14,8,M)(i,j));
    for(const[a,b,c2,d]of[[-12,-2,-7,-7],[-7,-7,-2,-3],[1,-7,7,-2],[7,-2,11,-5],[-4,-8,2,-6]])o.l(a,b,c2,d,'#8a3b4b');
    for(let i=-13;i<=13;i+=3){const jt=-Math.round(8*Math.sqrt(Math.max(0,1-(i/14)**2)));o.s(i,jt-1,'#d8e8a0');o.s(i+1,jt-1,'#6f9a2c');}
    for(const[a,b]of[[-8,-5],[-7,-4],[-8,-4],[6,-6],[10,-3],[11,-3],[-2,-2]]){o.s(a,b,'#3d2a52');}o.s(-8,-5,'#8e44ec');o.s(6,-6,'#8e44ec');o.s(10,-3,'#8e44ec');
    o.e(1,-11,7,3,(i,j)=>j>=-9?H[1]:gpSh(1,-11,7,3,H)(i,j));
    for(const[a,b]of[[-3,-8],[-4,-7],[5,-8],[6,-7]])o.s(a,b,H[0]);o.s(-5,-7,H[1]);o.s(7,-7,H[1]);
    for(const[a,b]of[[8,-11],[9,-11],[10,-10],[11,-9],[11,-8],[10,-7],[9,-7],[8,-8],[9,-9]])o.s(a,b,b===-9?H[1]:H[2]);
    o.e(-7,-12,3,2.5,gpSh(-7,-12,3,2.5,H));o.s(-6,-15,H[0]);o.s(-5,-15,H[1]);o.s(-4,-14,H[1]);o.l(-10,-11,-7,-11,H[0]);
    o.e(-7,-13,1.5,1.5,(i,j)=>'#ffd43b');const P=[[-1,0],[0,-1],[1,0],[0,1]][e];o.s(-7+(fl?-1:P[0]),-13+(fl?0:P[1]),'#2a1a3a');
    for(let i=-4;i<=7;i+=2){o.s(i,-15,H[0]);o.s(i,-16,'#d8e8a0');}
    if(fl){o.l(-10,-11,-16,-12,'#ff4d8d');o.e(-17,-12,1,1,'#ff4d8d');o.s(-17,-13,'#ffd6e0');}
    return o.m;});c.restore();}},
 /* The Splice: two vines, gold and violet, twisting up a stake from a terracotta pot as a double helix with white rungs, a cut gem on top. It turns slowly; when it splices a variant into a double it spins fast and a twin beam twists down to the fruit */
 splice:{tick(s,g,dt){if(s.rr>0)s.rr-=dt;},
  ev(s,n,o,A,g){if(!(s.p>0)||n!=='vdrop'||!o.pg||s.hx==null)return;s.rr=.7;const x0=s.hx,y0=s.hy;A.add({k:'fn',x:x0,y:y0,T:.6,fa:.9,d:(c,q,g)=>{const u=Math.min(1,q.t/.45),P=g.P;for(let k=0;k<9;k++){const v=Math.max(0,u-k*.045);if(v<=0)continue;const px=x0+(o.x-x0)*v,py=y0+(o.y-y0)*v-Math.sin(v*Math.PI)*36,w=Math.round(Math.sin(v*14)*2)*P;fxR(c,px+w,py,P,'y');fxR(c,px-w,py,P,'V');}if(u>=1)fxStar(c,o.x,o.y-o.r,P,2,'y');}});},
  back(c,g,s,t){const P=g.P,x=fq(fxRX('splice',.5,36,g),P),y=fq(fxRim(g),P),R=fxPt(c,x,y,P),go=s.rr>0,ph=RMO?0:fst(t,go?16:5)*.42;s.hx=x;s.hy=y-28*P;c.save();c.globalAlpha=s.p;
   for(let j=-5;j<=-1;j++){const w=j===-5?5:j===-1?3:4;for(let i=-w;i<=w;i++)R(i,j,j===-5?(i%2?'F':'f'):i<=-w+1?'f':i===w?'z':j===-3?'z':'F');R(-w-1,j,'k');R(w+1,j,'k');}for(let i=-4;i<=4;i++)R(i,0,'k');for(let i=-6;i<=6;i++)R(i,-6,i===-6||i===6?'k':i%2?'N':'e');for(let i=-5;i<=5;i++)R(i,-7,'k');
   const S=[];for(let j=-25;j<=-8;j++){const a=j*.5+ph,i=Math.round(Math.sin(a)*4),fr=Math.cos(a)>0;S.push([j,i,fr]);}
   for(const[j,i,fr]of S){if(!fr){R(i,j,'Y');R(i+(i>0?1:-1),j,'k');}else{R(-i,j,'V');R(-i+(i>0?-1:1),j,'k');}}for(const[j,i]of S)if(j%3===0&&Math.abs(i)>1)for(let q=-Math.abs(i)+1;q<Math.abs(i);q++)R(q,j,q%2?'s':'w');
   for(let j=-26;j<=-8;j++)if(!S.some(([jj,i])=>jj===j&&Math.abs(i)<1))R(0,j,j%2?'n':'N');
   for(const[j,i,fr]of S){if(fr){R(i,j,'y');R(i+(i>0?1:-1),j,'k');if(j%4===0)R(i+(i>0?1:-1)*2,j-1,'g');}else{R(-i,j,'P');R(-i+(i>0?-1:1),j,'k');}}
   const gy=-28;R(0,gy-3,'k');for(const d of[-1,1]){R(d,gy-2,'k');R(2*d,gy-1,'k');R(3*d,gy,'k');R(2*d,gy+1,'k');R(d,gy+2,'k');}R(0,gy+3,'k');R(0,gy-2,'w');R(-1,gy-1,'w');R(0,gy-1,'b');R(1,gy-1,'b');R(-2,gy,'b');R(-1,gy,'b');R(0,gy,go?'w':'b');R(1,gy,'B');R(2,gy,'B');R(-1,gy+1,'b');R(0,gy+1,'B');R(1,gy+1,'B');R(0,gy+2,'B');
   for(const d of[-1,1]){R(4*d,gy+1,'Y');R(3*d,gy+2,'y');R(2*d,gy+3,'Y');}
   if(go||fst(t,4)%14===0)fxStar(c,x+3*P,y+(gy-3)*P,P,go?2:1,'y');c.restore();}}
});
Object.assign(FXH,{hglass:['ghgl'],pufv:['gpuf'],hhen:['ghen'],lthick:['glzd']});

/* v1.155 Cursed charms (step 12): a Cursed charm's curse is a boss rule, so that boss's minion above acts it out on the rim (engine mnLv sets s.l.cu to the charm). The hellfire (cuAura: stepped
   tongues, embers rising) is kept for later, unused. Tarot Deck's wisp holds a fan of tarot cards instead of its lantern and flips the middle one face up,
   a red star on cream, when a Wildcard is dealt (cuCards, ev 'tarot'). Lights Out brings The Blackout's imp (M_dark). Heart of Stone has its own scene (hstone). */
const CUF=['#2a0a3d','#5a1a8c','#8f3fe0','#c890ff'];
function cuAura(c,s,x,y,Q,w,t,fr){if(s.p<=0)return;const f=RMO?0:fst(t,8),u=s.dnt!=null?Math.max(0,1-s.dnt/.45):1;if(u<=0)return;c.save();c.globalAlpha=s.p*u; /* fr: the low band drawn in front of the minion */
 for(let i=-w;i<=w;i++){const e=Math.abs(i)/w,m=fr?1.6:2.5+6.5*Math.sin(Math.min(1,e*1.15)*Math.PI*.92),hh=Math.max(fr?0:1,Math.round(m*(.45+.55*fhs(i*7+f*13,3))));for(let j=0;j<hh;j++)fxR(c,x+i*Q,y-(j+1)*Q,Q,CUF[j===hh-1&&hh>1?(hh>3?3:2):j<(fr?1:2)?0:1]);}
 if(fr){c.restore();return;}
 if(!RMO)for(let k=0;k<4;k++){const ph=(t*.7+k*.29)%1,ex=x+Math.round((fhs(k,9)-.5)*w*1.8)*Q,ey=y-Math.round(4+ph*12)*Q;if(ph<.85)fxR(c,ex,ey,Q,ph<.45?CUF[3]:CUF[2]);}c.restore();}
function cuCards(o,hx,hy,b,tc){const M=MNQM;o.l(hx-3,hy+4,-6,b-7,M[1]);for(let k=0;k<3;k++){const x0=-10+k*2,y0=b-12+(k===1?-1:0)-(tc===2&&k===1?3:0),fc=tc===2&&k===1;
  for(let j=0;j<5;j++)for(let i=0;i<3;i++){const ed=i===2||j===4;o.s(x0+i,y0+j,fc?((i===1&&(j===1||j===3))||(j===2)?'#e63946':ed?'#d8c8a8':'#fff2d8'):(i===1&&j===2?'#ffd43b':i===0||j===0?'#c890ff':ed?'#4a1a7a':'#7b2fbf'));}}
 o.r(-8,b-7,3,1,M[1]).s(-9,b-8,M[2]);}
/* cuAura is not used for now (the user, 8 Dec: the flames belong on the shop item, not the scene; keep it for something else) */
/* minions booked their rim spot in pixels while drawing on the boss grid (about 4 times wider), harmless with one contract minion; with several Cursed charms they piled up, so each books its real width in cells */
const MNW={M_sticky:[.22,14],M_lock:[.5,14],M_fog:[.82,16],M_mirror:[.65,15],M_clock:[.35,14],M_lid:[.12,18],M_prune:[.78,12],M_stone:[.6,17]};for(const k in MNW){const[pf,w]=MNW[k];if(FXS[k])FXS[k].x=g=>fq(fxRX(k,pf,w*fxBP(g)/(g.K||1),g),fxBP(g));}
const CUHT=['.XXX...XXX.','XXXXX.XXXXX','XXXXXXXXXXX','XXXXXXXXXXX','.XXXXXXXXX.','..XXXXXXX..','...XXXXX...','....XXX....','.....X.....'],CUHS=[[[5,1],[5,2],[4,3],[5,4]],[[5,5],[6,6],[5,7]],[[2,1],[3,2],[3,3]],[[8,1],[7,2],[8,3]],[[1,3],[2,4],[3,5]],[[9,3],[8,4],[7,5]]];
Object.assign(FXS,{
 /* The Blackout's imp: a little shadow beast with bone horns crouched on the rim, dangling a bulb on a cord. In the dark it is a near-black hide with a violet rim light, glowing slit eyes and a grin of
    glowing teeth; when the lights come back on the bulb burns yellow, its hide goes grey-violet and it shields its eyes with a claw. Each time the lights go out it yanks the cord and the bulb swings */
 M_dark:{x(g){return fq(fxRX('M_dark',.3,17*fxBP(g)/(g.K||1),g),fxBP(g));},
  mk(lit,yk,bob,sw){const o=gpN(),H=lit?['#3d3350','#5f4f78','#7d6b98','#a596bf']:['#08050d','#120c1c','#1e1530','#2e2245'],b=-bob,hn=lit?['#a596bf','#d8cfe8']:['#2e2245','#8f3fe0'];
   o.e(0,b-5,5,4.5,gpSh(0,b-5,5,4.5,H));o.e(0,b-11,4,3.4,gpSh(0,b-11,4,3.4,H));
   if(!lit){for(let i=-3;i<=3;i++)o.s(i,Math.round(b-11-3.4*Math.sqrt(1-(i/4)**2)),'#8f3fe0');for(const i of[-5,-4,4,5])o.s(i,Math.round(b-5-4.5*Math.sqrt(Math.max(0,1-(i/5.2)**2))),'#5a1a8c');}
   for(const d of[-1,1]){o.l(2*d,b-14,4*d,b-17,hn[0]);o.s(5*d,b-18,hn[1]);}
   if(lit){o.r(-3,b-12,2,1,'#1e1530').r(1,b-12,2,1,'#1e1530');o.s(0,b-9,'#1e1530');}else{o.r(-3,b-12,2,1,'#ffe066').r(1,b-12,2,1,'#ffe066').s(-2,b-12,'#fff8d0').s(2,b-12,'#fff8d0');o.r(-2,b-9,5,1,'#08050d').s(-2,b-9,'#e8e0ff').s(0,b-9,'#e8e0ff').s(2,b-9,'#e8e0ff');}
   const cy=yk?b-13:b-11;o.l(4,b-6,7,cy+1,H[1]);o.s(7,cy,H[2]).s(8,cy,H[2]);const by=cy+(yk?5:6);o.l(7,cy+1,7+sw,by-2,'#8f8a99');o.s(7+sw,by-1,'#8f8a99');
   o.e(7+sw,by+1,1.6,1.8,gpSh(7+sw,by+1,1.6,1.8,lit?['#e09600','#ffd43b','#fff2a8','#ffffff']:['#5f5b68','#8a8594','#b7b2c0','#ecebf5']));if(!lit)o.s(7+sw,by+1,'#3d3a44');
   if(lit){o.l(-4,b-6,-2,b-10,H[1]);o.s(-3,b-12,H[2]).s(-2,b-12,H[3]).s(-1,b-11,H[2]);}else o.l(-4,b-6,-6,b-2,H[1]).s(-6,b-1,H[2]).s(-7,b-1,H[2]);
   return o.m;},
  tick(s,g,dt,A){mnT(s,g,dt,A,'M_dark',CUF);const lit=(s.l.dk==null?1:s.l.dk)>.5;if(s.lt0===1&&!lit&&s.dnt==null){s.yk=0;const Q=fxBP(g),x=FXS.M_dark.x(g),y=fxRim(g);A.burst(x+7*Q,y-6*Q,CUF,8,{v:80,vy:-50,g:100,T:.5});}s.lt0=lit?1:0;if(s.yk!=null){s.yk+=dt;if(s.yk>1.4)s.yk=null;}},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.M_dark.x(g),y=fq(fxRim(g),Q),lit=(s.l.dk==null?1:s.l.dk)>.5?1:0,yk=s.yk!=null&&s.yk<.35?1:0,bob=RMO?0:[0,0,1,1][fst(t,3)%4],sw=RMO||s.yk==null?0:[1,0,-1,0][fst(s.yk,8)%4];
   mnD(c,s,'mdk'+lit+yk+bob+sw,x,y,Q,()=>FXS.M_dark.mk(lit,yk,bob,sw));}},
 /* Heart of Stone: a stone heart on a plinth, beating, with six cracks; one crack glows red for each rock in the jar (lit from the middle out), and the lit ones flare on each beat. It beats faster with more rocks */
 hstone:{x(g){return fq(fxRX('hstone',.4,12*fxBP(g)/(g.K||1),g),fxBP(g));},
  mk(n,bt){const o=gpN(),S=MNQS;o.r(-4,-2,9,2,(i,j)=>j===-2?S[2]:S[1]).s(-4,-1,S[0]).s(4,-1,S[0]);
   for(let j=0;j<9;j++)for(let i=0;i<11;i++)if(CUHT[j][i]==='X'){const u=(i-5)/5.5+(j-4)/4.5;o.s(i-5,j-12,u<-.6?S[3]:u<0?S[2]:u<.6?S[1]:S[0]);}
   CUHS.forEach((sm,k)=>{for(const[i,j]of sm)o.s(i-5,j-12,k<n?(bt?'#ff6b6b':'#e63946'):'#3d3a44');});if(bt&&n)o.s(-3,-11,'#ffffff');return o.m;},
  tick(s,g,dt){const n=Math.min(6,s.l.rk||0);s.bt=(s.bt||0)+dt;const per=1.6-.15*n;if(s.bt>per)s.bt=0;},
  front(c,g,s,t){if(s.p<=0)return;const Q=fxBP(g),x=FXS.hstone.x(g),y=fq(fxRim(g),Q),n=Math.min(6,s.l.rk||0),bt=!RMO&&(s.bt||0)<.16?1:0;c.save();c.globalAlpha=s.p;fzC(c,'hst'+n+bt,x,y,Q,()=>FXS.hstone.mk(n,bt));c.restore();}}
});
