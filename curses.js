/* The curse minions (v1.256, the user, 27 Dec: "make them little curse minions", small, subtle and out of the way). Every curse in CUR is a creature about as big as a Strawberry on a cursed twig that grows out of the glass, just under the rim:
   the drop curse (C_en) on the left from the start of the jar, the Orchard curse (C_de) on the right from phase 2. Both are drawn behind the fruit, so they never hide the pile or a drop. Pictures only: the rules are in engine.js (EN, ro.oc).
   CUM[id] = {mk(pose), at: mouth or hand the thrown bit leaves from, bit: its cells, dust: its colours, hang: 1 under the twig}. Poses, each a whole drawing: i idle, b blink, l a look the other way, r ready (the fruit in your hand is the cursed one), a the act.
   The drop curses act when that fruit reaches your hand (state hot from the engine) and throw one small bit at it; Bramble and the Orchard curses have nothing to throw and do their bit every 8 seconds or so. A new curse needs a CUM entry and, if it acts on a drop, a line in the engine's cuHot.
   Parts are letter grids stamped back to front (cuS), each with its own dark line where it crosses another. Needs fx.js. */
const CUPL={a:'#5c1036',b:'#9c1c34',c:'#dc3a38',d:'#ff7848',e:'#ffd8a8', /* apple red */
 f:'#2c2840',g:'#47435c',h:'#6c6882',i:'#9894aa',j:'#cac8d4', /* stone */
 k:'#2a1a3a',w:'#fff6e6',W:'#ffffff',o:'#ff8a1e',y:'#ffd43b',m:'#4a1030',t:'#f0789c',
 A:'#123f3a',B:'#1f6b3a',C:'#3fa03a',D:'#86cf4a',E:'#d8f48a', /* leaf */
 F:'#3a1c1a',G:'#633018',H:'#96562a',I:'#c98a44',J:'#eebf78', /* wood */
 K:'#6a2418',L:'#a8401c',M:'#e06a28',N:'#ffa050', /* clay */
 O:'#7c1f52',P:'#c23c74',Q:'#f0789c',R:'#ffb0bc',S:'#ffe4dc', /* worm */
 T:'#1c4a86',U:'#2f83c6',V:'#62c2ee',X:'#b0ecfc', /* ice */
 1:'#2a1052',2:'#4c2390',3:'#7a45cc',4:'#b084f0',5:'#e8d0ff', /* berry */
 6:'#8a4210',7:'#d07c10',8:'#ffc020',9:'#ffe870',0:'#fffbd8'}; /* beetle and lemon */
/* stamps a grid with its top left cell at x,y; ln = a dark line round it where it lies on what is already there */
function cuS(o,x,y,rows,ln){const L=[];rows.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!=='.'&&r[i]!==' ')L.push([x+i,y+j,CUPL[r[i]]]);});if(ln)for(const[i,j]of L)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(o.g(i+a,j+b))o.s(i+a,j+b,CUPL.k);for(const[i,j,c]of L)o.s(i,j,c);return o;}
/* the cursed twig, from the glass (side -1 left, 1 right) to a hooked tip, its top row at 0; n = how far it has grown, 0 to 3. Lit from the upper left on both sides, so each side is its own drawing */
const CUTW=[['ccccbccccbbcccb.','bbbbbbabbbbbbbba','baaaaa.baaaaaa.a','aa......a.......'],['.bccbccccbccbccc','bbbbbbabbbbabbbb','..aaaaab.aaaaaab','.......a......aa']],CUTP={a:'#2c1640',b:'#56306c',c:'#8f5c9c'};
function cuTwig(sd,n){const m=new Map(),R=CUTW[sd<0?0:1],w=[0,5,11,16][n];R.forEach((r,j)=>{for(let i=0;i<16;i++)if(r[i]!=='.'&&(sd<0?i<w:i>=16-w))m.set((sd<0?i-9:i-6)+','+(j-1),CUTP[r[i]]);});return m;}
const CUM={
 /* Blight: an apple imp, half of it gone to stone. It grins and flings a chip of rock */
 blight:{at:[7,-9],dust:['#6c6882','#9894aa','#cac8d4'],bit:['jh','hg'],
  mk(p){const o=gpN();cuS(o,-3,-1,['ab...gf']);
   cuS(o,-5,-11,['..cdc.jhg..','.cddcbihhg.','cdedccbihhg','cddcccihhgg','cdccccbihgg','ccccccihhgg','bccccbhhggf','bbcccchhgff','.bbccbbggf.','..abbbgff..']);
   cuS(o,0,-14,['.I','H.','G.']);cuS(o,1,-14,['.DE','CD.'],0);
   if(p==='b'){cuS(o,-2,-7,['aa..ff']);}else{cuS(o,-3,-9,['aa....f','..a..f.']);const L=p==='l';cuS(o,-2,-7,L?['kw..oy','kw..oy']:['wk..yo','wk..yo']);}
   if(p==='r'||p==='a')cuS(o,-2,-4,['kkkkkk','wkwkwk','.kkkk.']);else cuS(o,-2,-4,['k....k','.kkkk.']);
   cuS(o,-6,-5,['c','b','a'],1);
   if(p==='r')cuS(o,5,-10,['ji.','ihg','hgf','.g.','.g.'],1);else if(p==='a')cuS(o,5,-8,['..i','hhi','ghh','..g'],1);else cuS(o,5,-5,['i.','hg','gf'],1);return o.m;}},
 /* Overgrowth: a clay pot with leaves for hair hanging over its eyes. A Cherry ripens on its head, and it tosses you one */
 overg:{at:[1,-15],dust:['#3fa03a','#86cf4a','#d8f48a'],bit:['dc','cb'],
  mk(p){const o=gpN(),up=p==='a'?1:0;
   cuS(o,-4,-5,['MNMMMMMLL','MNMMMMMLK','.MMMMMLL.','.LMMMMLK.','..LLLLK..']);
   if(p==='b')cuS(o,-2,-4,['KK.KK']);else cuS(o,-2,-5,p==='l'?['kw.kw','kw.kw']:['wk.wk','wk.wk']);
   cuS(o,-1,-2,p==='r'||p==='a'?['kkkk','.tt.']:['.kk.']);
   cuS(o,-5,-7,['NNNMMMMMMLL','LLLLLLLLKKK'],1);
   cuS(o,-5,-13,['...CDD.CC..','..CDEDCDDC.','.CDDDCBCDDC','CDDCCBCDDCB','CDCBCCDDCCB','BCCBBCCCBBA','.B.BC..CB.B'],1);cuS(o,-1,-7,['C','B'],0);cuS(o,3,-7,['C'],0);cuS(o,-4,-12,['.'],0);
   if(p==='r')cuS(o,-1,-17,['..C','.C.','dcb','ccb','.ba'],1);else if(!up){cuS(o,-3,-10,['dc','cb'],1);cuS(o,2,-11,['dc','cb'],1);}
   if(p==='r'){cuS(o,-7,-6,['D.','CB'],1);cuS(o,6,-6,['.D','BC'],1);}else if(up){cuS(o,-7,-11,['D.','C.','C.','.B','.B'],1);cuS(o,6,-11,['.D','.C','.C','B.','B.'],1);}else{cuS(o,-6,-5,['C','C','B'],1);cuS(o,6,-5,['C','B','B'],1);}return o.m;}},
 /* Worms: a sly worm in a rotting apple. It rises out of the core and spits mould */
 worms:{at:[6,-13],dust:['#5e7d24','#86a83a','#c0d860'],bit:['ED','DB'],
  mk(p){const o=gpN(),r=p==='r',a=p==='a',y=r?-16:-14,x=a?-1:p==='l'?-4:-3;
   cuS(o,-5,-7,['.CCk...kCC.','CDDCkkkCDCB','DEEDCkCDDCB','DEDDCCCCCBB','CDDCCCCCBBA','CCCDDCCBBA.','.BCCBBBBA..']);cuS(o,3,-3,['GF','F.']);
   cuS(o,-1,-9,r?['QRP','OPO']:['.RP','OPO']);if(r)cuS(o,-1,-11,['QRP','OPO']);if(a)cuS(o,0,-9,['QRP']);cuS(o,-1,-7,['QRP','OPO']);
   cuS(o,x,y,['..RSR..','.RSRRQ.','RSRRQQP','RRRQQQP','QQQQQPP','.QQPPO.'],1);
   if(p==='b')cuS(o,x+1,y+2,['OO.OO']);else{cuS(o,x+(p==='l'?0:2),y+1,['OO.OO',p==='l'?'kW.kW':'Wk.Wk',p==='l'?'kW.kW':'Wk.Wk']);}
   if(a)cuS(o,x+3,y+4,['kkP','kkO']);else cuS(o,x+2,y+4,r?['kkkk','.tt.']:['O..O','.OO.']);return o.m;}},
 /* Frost: a lump of ice with icicle fangs and a snowy brow. It puffs its cheeks and blows */
 frost:{at:[7,-5],dust:['#ffffff','#b0ecfc','#62c2ee'],bit:['WX','XV'],
  mk(p){const o=gpN(),r=p==='r',a=p==='a';
   cuS(o,-5,-10,['XXVVVVVVUUU','XWXVVVVVUUU','XXVVVVVVUUT','XVVVVVVUUUT','VVVVVVVUUUT','VVVVVVVUUTT','VVVVVVUUUT.','.VVVUUUUTT.','..U.UU.TT..','..U..U..T..']);
   cuS(o,-6,-13,['...WW.WWW...','.WWWWWWWXXX.','WWWXWWXXWXXV','WXX.XXX.XV.X'],1);
   if(p==='b')cuS(o,-3,-7,['TT..TT']);else{cuS(o,-3,-8,['TT...T','..T.T.']);cuS(o,-3,-7,p==='l'?['kW..kW','kW..kW']:['Wk..Wk','Wk..Wk']);}
   if(a){cuS(o,0,-4,['.kk.','kkkk','.kk.']);}else if(r){cuS(o,-1,-4,['.kk.']);cuS(o,-6,-6,['XV','WX','VV'],1);cuS(o,4,-6,['VU','XV','UU'],1);}else cuS(o,-2,-4,['kkkkkk','.W..W.']);return o.m;}},
 /* Bramble: a blackberry with its own thorny vine tied over its eyes, so nobody sees what comes next. Now and then it lifts the blindfold and peeks */
 bramble:{at:[0,0],dust:['#7a45cc','#b084f0','#3fa03a'],
  mk(p){const o=gpN(),a=p==='a'||p==='l';cuS(o,-3,-1,['BA...BA']);
   cuS(o,-5,-11,['..34233.2..','.3453443322','.2332332231','34423443321','45332453322','23323233211','.3442344321','.2332233211','..34223221.','...2332211.']);
   cuS(o,-4,-14,['..C..E...','.CDC.DC..','..CDCDCC.','.BC.BC.B.'],1);
   if(a){cuS(o,-2,-7,p==='a'?['Wk..Wk','Wk..Wk']:['kW..kW','kW..kW']);cuS(o,-6,-11,['..........D..','.D.CDDDDDDCC.','CDDCCBCCBBBCC','.B.....B.....'],1);cuS(o,-1,-4,['kkkk']);cuS(o,6,-9,['.D','DC','CB'],1);}
   else{cuS(o,-6,-9,['...D.....D..','.DDDDDCDDDC.','CCDCCDCCCCBB','.BB..BB..BA.'],1);cuS(o,-1,-4,p==='b'?['.kk.']:['k..k','.kk.']);cuS(o,6,-7,['DC.','.CB','D.B'],1);}
   return o.m;}},
 /* Uproot: a stump that pulled itself out of the ground and stands on its roots, a torn up seedling in its fist */
 uproot:{at:[0,0],dust:['#633018','#96562a','#3fa03a'],
  mk(p){const o=gpN(),a=p==='a';
   cuS(o,-6,-3,p==='l'?['.H.HI.HG.GG..','HI..H..G..GF.','H...G..G...F.']:['.HI.HI.HG.GG.','.H..H...G..GF','HI.HG..GF...F']);
   cuS(o,-4,-11,['IJJIIHHHG','JGIIIGHGF','IIHHHHGGF','IHHHHHGGF','IHHHGHHGF','HHHHHHGGF','IHHHGHGGF','HHGHHHGFF','HHHHHGGFF']);
   cuS(o,-4,-13,['.IJJJJII.','IJHIIHJIH','.IJJJIIH.'],1);cuS(o,1,-16,['.DE','CD.','B..'],1);
   if(p==='b')cuS(o,-3,-7,['FF..FF']);else{cuS(o,-3,-9,['FF..FF','.F..F.']);cuS(o,-3,-7,p==='l'?['wk..wk','wk..wk']:['kw..kw','kw..kw']);}
   cuS(o,-2,-4,a?['kkkkk','wkwkw']:['.kkkk','k....']);
   cuS(o,4,-6,['HG','GF','F.'],1);
   if(a){cuS(o,-6,-9,['HG','.H','.G'],1);cuS(o,-9,-11,['HIGH','GHG.'],1);cuS(o,-10,-16,['.E..D','DC.CD','.CCC.','..B..','.GHG.'],1);}else{cuS(o,-6,-5,['HG'],1);cuS(o,-8,-6,['HIG','GHG'],1);cuS(o,-9,-11,['.E..D','DC.CD','.CCC.','..B..','.GHG.'],1);}return o.m;}},
 /* Pest: the striped beetle of its icon, sat up with a leaf in its claws. It takes a bite, and the leaf grows back */
 pest:{at:[0,0],dust:['#3fa03a','#86cf4a','#1f6b3a'],
  mk(p){const o=gpN(),a=p==='a';cuS(o,-3,-1,['hg..hg']);
   cuS(o,-2,-10,['..9988..','.98k8k7.','98k88k77','98k88k77','88k88k76','88k88k76','8k88k776','.k88k76.','..8776..']);
   cuS(o,-4,-7,['.990','9900','9999','8999','8898','.88.'],1);cuS(o,-4,-4,['kk','..','kk'],0);
   cuS(o,-5,-13,['.dddo.','ddooMM','dooMMM','oMMMML','.MLLL.'],1);cuS(o,-6,-16,['h...h.','.h...h','.h...h']);
   if(p==='b')cuS(o,-4,-11,['KK.K']);else cuS(o,-4,-11,p==='l'?['Wk.W','Wk.W']:['kW.k','kW.k']);cuS(o,-5,-9,a?['kk','..']:['..','k.'],0);
   cuS(o,-9,a?-9:-7,a?['..CD','.CDE','BCD.','.CB.']:['.CD.','CDED','CCDC','BCB.','B...'],1);cuS(o,-6,a?-7:-5,['hhg'],1);cuS(o,5,-5,['h.','.h','h.'],0);return o.m;}},
 /* Sour Graft: your Orchard works backwards, so it hangs upside down by its toes: a lemon with a strip of orange grafted on, its face screwed up */
 sour:{at:[0,0],hang:1,dust:['#ffd42a','#fff078','#ff8a1e'],
  mk(p){const o=gpN(),a=p==='a',x=a?1:0;
   cuS(o,-3,0,['H...G','H...G','.H.G.']);
   cuS(o,-5+x,2,['..999888..','.900998888','9009998888','9999998887','9999988887','9998888877','9888888877','8888888776','.888888776','..8877766.']);
   cuS(o,2+x,3,['oM..','ooM.','ooML','ooML','oMML','MML.','ML..'],1);cuS(o,1+x,4,['w','.','w','.','w']);
   if(p==='b')cuS(o,-3+x,8,['66.66']);else{cuS(o,-3+x,7,p==='l'?['wk.wk','wk.wk']:['kw.kw','kw.kw']);cuS(o,-3+x,9,['66.66']);}
   cuS(o,-4+x,4,a?['kkkkk','.ktk.']:['k...k','.kkk.']);
   cuS(o,-1+x,12,['7','6'],0);if(a)cuS(o,-7,9,['98.','.87'],1);return o.m;}}
};
/* the scenes. P = one charm cell; the twig is fixed to the glass (it moves with the wall and the rim), its creature stands 19 cells under the rim or hangs 5 under it. CUD: scenes that reach into the jar's top corners, and how many cells lower, then further in, the twigs grow for them (the Net's mesh, the Horseshoe, Stage Fright's curtains, the Kraken's tentacle tips, Helix's roots, Spawn's slime, the Queens' and the Reaper's hands) */
const CUD={net:[13,0],shoe:[13,0],fright:[3,8],B_kraken:[15,0],B_helix:[0,8],B_spawn:[17,0],B_melon:[9,0],B_queen:[9,0],B_reaper:[15,0]};
const cuXY=(s,g,sd)=>{const P=g.P,U=CUM[s.k];return[fq(sd<0?g.L:g.R,P)-sd*((sd<0?9:10)+(s.ix||0))*P,fq(g.top,P)+((U.hang?5:19)+(s.dn||0))*P];};
function cuTk(s,g,dt,A,sd){const l=s.l;if(l.k&&CUM[l.k]&&l.p)s.k=l.k;const U=CUM[s.k];if(!U)return;bossT(s,dt);s.dn=s.ix=0;for(const k in CUD){const o=A.S[k];if(o&&o.p>0){s.dn=Math.max(s.dn,CUD[k][0]);s.ix=Math.max(s.ix,CUD[k][1]);}}if(s.e2)s.dn+=24;const P=g.P,[x,y]=cuXY(s,g,sd);
 if(s.dnt!=null){if(!s.pf){s.pf=1;if(!RMO)A.burst(x,y+(U.hang?6:-6)*P,U.dust,7,{v:70,vy:-30,g:120,T:.5,ly:0});}s.at=null;return;}s.pf=0;if(s.age<.05){s.at=null;s.h0=0;s.iw=3;}if(s.age<1)return;
 if(s.at!=null){s.at+=dt;if(s.at>(U.bit?.7:1.1))s.at=null;}
 if(U.bit){if(l.hot&&!s.h0){s.at=0;if(!RMO&&l.hx!=null){const x0=x+U.at[0]*P,y0=y+U.at[1]*P,end=()=>{if(s.l.hx!=null&&s.l.hot)A.burst(s.l.hx,s.l.hy,U.dust,6,{v:70,vy:-20,g:200,T:.4});};
    fxAd(A,{k:'fn',x:x0,y:y0,T:.36,dl:.18,fa:1,ly:1,d:(c,q,g2)=>{const u=Math.min(1,Math.max(0,(q.t-.18)/.36)),p=g2.P,tx=s.l.hx==null?x0:s.l.hx,ty=s.l.hy==null?y0:s.l.hy,bx=fq(x0+(tx-x0)*u,p),by=fq(y0+(ty-y0)*u-Math.sin(u*Math.PI)*22*g2.K,p);fxBlob(c,bx,by,p,cuS(gpN(),0,0,U.bit).m);},end});}}s.h0=l.hot;}
 else if(l.ac!==s.ac){if(s.ac!=null&&l.ac>s.ac)s.at=0;s.ac=l.ac;}else if(!RMO&&!U.turn){s.iw+=dt;if(s.iw>8.5&&s.at==null){s.iw=fhs(A.fr,sd)*3;s.at=0;}}}
function cuDr(c,g,s,t,sd){const U=CUM[s.k];if(s.p<=0||!U)return;const P=g.P,[x,y]=cuXY(s,g,sd),a=s.age||0,ty=y+(U.hang?0:P),gone=s.dnt!=null?1-s.dnt/.45:1;if(gone<=0)return;
 const n=RMO||a>.75?3:a>.6?2:a>.45?1:0;if(!n)return;c.save();c.globalAlpha=s.p;if(gone<1)fxBlob(c,x,ty,P,fxFade(cuTwig(sd,3),gone));else fzC(c,'cut'+sd+n,x,ty,P,()=>cuTwig(sd,n));
 const T=s.at,q=(t+(sd>0?2.3:0))%9.4,p=T!=null&&!RMO?(U.bit?(T<.18?'r':'a'):s.k==='bramble'?(T<.6?'a':'l'):s.k==='pest'||s.k==='uproot'?(fst(T,5)%2?'i':'a'):'a'):s.l.hot?'r':RMO?'i':q<.13||q>4.6&&q<4.73?'b':U.bit&&q>6&&q<7.1?'l':'i',up=n>2&&a<1.15&&!RMO?Math.max(0,(a-.8)/.35):1;
 if(up>0){if(up<1||gone<1)fxBlob(c,x,y,P,fxFade(U.mk(p),Math.min(up,gone)));else fzC(c,'cu'+s.k+p,x,y,P,()=>U.mk(p));}c.restore();}
Object.assign(FXS,{C_e2:{tick(s,g,dt,A){s.e2=1;cuTk(s,g,dt,A,-1);},back(c,g,s,t){if(s.p>0)cuDr(c,g,s,t,-1);}}, /* the second of a pair (RG.pair), on a twig of its own under the first */
 C_en:{tick(s,g,dt,A){cuTk(s,g,dt,A,-1);},back(c,g,s,t){cuDr(c,g,s,t,-1);}},C_de:{tick(s,g,dt,A){cuTk(s,g,dt,A,1);},back(c,g,s,t){cuDr(c,g,s,t,1);}}});
