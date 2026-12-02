/* v1.141 the jar art pass (the user, 2 Dec: every jar gets the Greenhouse's effort, each crafted with its own look). Pixel art on the charm grid (ghQ), drawn with jaCM: JAB[jar] stands behind the jar (the sky band over the rim and the strips beside it), JAF[jar] over the frame and before the fruit. Static parts go through jaCache; moving parts are small cell maps drawn each frame. They react to play through JAS and jaEv (draw.js). Classic stays plain on purpose (the jar skins show as they are).
   Grid: column 0 is the frame's outer left edge (L-6), row 0 the frame's top (line-10), rows go down, negative rows are the sky band; n = columns across the frame, nb = the frame's bottom row, nh = the canvas bottom. */
const jaG=(L,Rw,line,bot,H,u)=>{const Q=ghQ(u),X=L-6,Y=line-10,n=Math.round((Rw-L+12)/Q);return{Q,X,Y,n,m:Math.round(n/2),nb:Math.round((bot+6-Y)/Q),nh:Math.round((H-Y)/Q)};},
 jP=(M,i,j,c)=>{M.set(i+','+j,c);},
 jR=(M,i,j,w,h,R,f)=>{for(let a=0;a<w;a++)for(let b=0;b<h;b++)M.set((i+a)+','+(j+b),f?f(a,b,w,h):(b===0||a===0)&&!(a===w-1&&b>0)?R[2]:(b===h-1||a===w-1)?R[0]:R[1]);}, /* a box lit from the top left, R = [dark, mid, light] */
 jD=(M,ci,cj,r,R)=>{const k=Math.ceil(r);for(let a=-k;a<=k;a++)for(let b=-k;b<=k;b++){const d=Math.hypot(a,b);if(d>r)continue;const l=(-a*.6-b*.8)/r;M.set((ci+a)+','+(cj+b),l>.45&&d<r*.75?(R[3]||R[2]):l>.05?R[2]:l>-.5?R[1]:R[0]);}}, /* a shaded disc */
 jL=(M,i0,j0,i1,j1,c)=>{const n=Math.max(Math.abs(i1-i0),Math.abs(j1-j0))||1;for(let k=0;k<=n;k++)M.set(Math.round(i0+(i1-i0)*k/n)+','+Math.round(j0+(j1-j0)*k/n),c);},
 jS=(M,i,j,rows,pal,fl)=>{rows.forEach((r,b)=>{for(let a=0;a<r.length;a++){const ch=r[a];if(ch==='.')continue;M.set((fl?i+r.length-1-a:i+a)+','+(j+b),pal[ch]);}});}, /* a letter-grid sprite, fl mirrors it */
 jaD=(c,g,M,ol)=>jaCM(c,g.X,g.Y,g.Q,M,ol===undefined?JA.o:ol),
 jaK=(c,g,key,i0,j0,w,h,fn)=>jaCache(c,key,g.X+i0*g.Q,g.Y+j0*g.Q,w*g.Q,h*g.Q,k=>fn(k)), /* cache a block of cells i0..i0+w, j0..j0+h */
 JFD={'0':['111','101','101','101','111'],'1':['010','110','010','010','111'],'2':['111','001','111','100','111'],'3':['111','001','011','001','111'],'4':['101','101','111','001','001'],'5':['111','100','111','001','111'],'6':['111','100','111','101','111'],'7':['111','001','010','010','010'],'8':['111','101','111','101','111'],'9':['111','101','111','001','111'],'x':['000','101','010','101','000'],'!':['010','010','010','000','010'],':':['000','010','000','010','000']},
 jTx=(M,i,j,s,c)=>{for(const ch of s){const f=JFD[ch];if(f)f.forEach((r,b)=>{for(let a=0;a<3;a++)if(r[a]==='1')M.set((i+a)+','+(j+b),c);});i+=4;}}, /* the 3x5 pixel digits */
 jaRd=['#5e1714','#8f2a22','#c0392b','#e8604e'];

/* the puppy's faces (Kennel) */
const KNP={k:'#2a1a2a',E:'#5c321a',e:'#8a5028',t:'#c98444',T:'#eab06e',w:'#fff6e8',W:'#e2cfb8',p:'#ff6b8a',P:'#c94466'},
 KNS={look:['....tTTTTTt....','..tTTTTTTTTTt..','.EeTTTTTTTTTeE.','EEeTTTTTTTTTeEE','EEeThkTTThkTeEE','EEeTkkTTTkkTeEE','EEesTTTwTTTseEE','EEe.sTwwwTs.eEE','.Ee.TwnnnwT.eE.','.E..wwwnwww..E.','....wWkwkWw....','.....WWWWW.....'],
  sleep:['....tTTTTTt....','..tTTTTTTTTTt..','.EeTTTTTTTTTeE.','EEeTTTTTTTTTeEE','EEeTTTTTTTTTeEE','EEeTkkTTTkkTeEE','EEesTTTwTTTseEE','EEe.sTwwwTs.eEE','.Ee.TwnnnwT.eE.','.E..wwwnwww..E.','....wWWWWWw....','.....WWWWW.....'],
  happy:['.E..tTTTTTt..E.','EetTTTTTTTTTteE','.EeTTTTTTTTTeE.','EEeTTTTTTTTTeEE','EEeTTkTTTkTTeEE','EEeTkTkTkTkTeEE','EEesTTTwTTTseEE','EEe.sTwwwTs.eEE','.Ee.TwnnnwT.eE.','.E..wwwnwww..E.','....wkpppkw....','.....pPPp......']};
const MKF=[['#a34a00','#fb8500','#ffb35c'],['#8f1d2c','#e63946','#ff8b96'],['#a87318','#ffd43b','#fff6b8'],['#4a2470','#7b3fb0','#b388eb'],['#3f7a1a','#7cc242','#c4ec8a']],MKG=['#1d4a24','#2f7a2a','#3f9a35','#5fb84a'];
const GFB=[['#3d3530','#5e544c','#867a6e','#a89c8e'],['#4a1d18','#6e2c22','#94402e','#b8604a']],GFL=[['#1f5a22','#2f7a2a','#4f9e3a','#86cc5a'],['#18452a','#246b3c','#2f8a4a','#5fb86a']];
/* ---------- Blender (round 2 kept the jug's own parts only): the jar is the blender's jug on a chunky red motor base (its buttons light, the dial turns and the base buzzes at a merge), a handle on its side, measuring marks and turning blades inside; behind it a tiled kitchen wall with a shelf (smoothie, fruit bowl, honey, squeezer) and utensils swinging on a rail; a merge splashes juice up the glass ---------- */
const BLR=['#5e1714','#a3241d','#d9483b','#f07a6a'],BLS=['#3b3542','#6b6476','#9a93a5','#c9c3d1','#ecebf0'],
 blBack=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n,m,nb,nh}=g,T=RMO?0:t,W=JA.w;
  jaK(c,g,'blb',-8,-44,n+16,nh+44,k=>{const M=new Map();
   /* the motor base under the jug: red, rounded, a steel band, feet */
   const b0=nb+1;for(let j=b0;j<=nh;j++){const d=j-b0,ins=Math.min(d,3),a0=-3+ins,a1=n+3-ins;for(let i=a0;i<=a1;i++)M.set(i+','+j,j===b0?BLS[3]:j===b0+1?BLS[2]:i<=a0+1?BLR[3]:i>=a1-1?BLR[0]:d===2?BLR[3]:d===3&&i%9<5?BLR[3]:BLR[2]);}for(const fi of[2,n-6])for(let a=0;a<5;a++){M.set((fi+a)+','+(nh+1),'#2a1a2a');}
   /* the handle on the right: a loop in the jug's frame colours */
   const hf=jaF(1),he=jaE(1),h0=Math.round(nb*.14),h1=Math.round(nb*.6);for(let j=h0;j<=h1;j++){const e=j<h0+3||j>h1-3;for(let a=1;a<=6;a++){if(!e&&a<3)continue;const ed=a===6||j===h1||(!e&&a===3);M.set((n+a)+','+j,ed?he:(!e&&a===4)||j===h0?'#ffffff':(!e&&a===5&&(j-h0)%4===0)?he:hf);}}
   jaCM(k,g.X,g.Y,g.Q,M,JA.o);});
  /* the base's face: three buttons (the lit one moves at each merge), a speed dial, buzzing at a merge */
  const am=jaAg('merge'),bz=am<.7&&!RMO?(Math.floor(am*30)%2):0,b0=nb+1,P=new Map(),lit=((JAS.e.merge?Math.round(JAS.e.merge.t*7):0)%3+3)%3;for(let q2=0;q2<3;q2++){const bi=m-20+q2*8+bz,bj=b0+4;for(let a=0;a<6;a++)for(let b=0;b<4;b++)P.set((bi+a)+','+(bj+b),q2===lit?(b===0?'#fff6b8':'#ffd43b'):(b===0?BLS[3]:BLS[2]));}
  {const di=m+14+bz,dj=b0+6,an=(am<1?am*12:0)+(RMO?0:T*.4);jD(P,di,dj,3.6,BLS);for(const r of[1,2,3])P.set(Math.round(di+Math.cos(an)*r)+','+Math.round(dj+Math.sin(an)*r),'#2a1a3a');for(let q3=0;q3<5;q3++){const a2=Math.PI*(.8+q3*.35);P.set(Math.round(di+Math.cos(a2)*5)+','+Math.round(dj+Math.sin(a2)*5),q3<=Math.min(4,(JAS.cb||0))?'#ffd43b':BLS[1]);}}
  jaD(c,g,P);},
 blFront=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n,m,nb}=g,T=RMO?0:t,am=jaAg('merge'),me=JAS.e.merge;
  /* measuring marks up the left of the glass, cached */
  jaK(c,g,'blm',2,0,14,nb,k=>{const M=new Map();for(let q=1;q<8;q++){const j=nb-Math.round((nb-2)*q/8);for(let a=0;a<(q%2?3:6);a++)M.set((3+a)+','+j,'#3b234666');if(q%2===0)jTx(M,10,j-2,String(q/2),'#3b234666');}jaCM(k,g.X,g.Y,g.Q,M,null);});
  /* the blades turning at the floor, faster after a merge */
  const sp=RMO?0:T*(am<1.2?14:4),B=new Map(),hj=nb-3;for(let b=0;b<3;b++)B.set(m+','+(hj+b),BLS[1]);for(const o of[0,Math.PI/2]){const e=Math.cos(sp+o),len=Math.round(Math.abs(e)*9);for(let a=1;a<=len;a++)B.set((m+Math.sign(e)*a)+','+(hj+(Math.sin(sp+o)>0?(a>5?-1:0):(a>5?1:0))),a===len?BLS[2]:BLS[3]);}jD(B,m,hj,1.4,BLS);jaD(c,g,B);
  /* juice splashing up the glass from a merge */
  if(me&&am<1.2&&!RMO){const S=new Map(),f=am/1.2,ci=Math.round((me.x-g.X)/g.Q),cj=Math.round((me.y-g.Y)/g.Q),R=MKF[[1,1,3,3,2,0,0,4,4,2,1][me.l]||0];for(let q=0;q<14;q++){const a=-Math.PI/2+(hsh(q*2.7)-.5)*2.2,v=8+hsh(q*1.9)*10,x=ci+Math.cos(a)*v*f,y=cj+Math.sin(a)*v*f+f*f*16;S.set(Math.round(x)+','+Math.round(y),q%3?R[1]:R[2]);}const _ga=c.globalAlpha;c.globalAlpha=_ga*(1-f*.6);jaCM(c,g.X,g.Y,g.Q,S,null);c.globalAlpha=_ga;}};
JAB.blend=blBack;JAF.blend=blFront;
/* ---------- Seesaw: the jar rides a chunky wooden see-saw plank, tipped by the lean, on a blue A-frame in a sandpit, with a brass spirit level that goes green while level ---------- */
const SSB=['#173a6b','#2456a0','#3f7fd0','#7fb3f0'];
function jaSs(c,L,Rw,bot,H,o,t,u){const g=jaG(L,Rw,bot-40,bot,H,u),Q=g.Q,X=L-6,n=Math.round((Rw-L+12)/Q),m=Math.round(n/2),Y=bot+6,nh=Math.round((H-Y)/Q)+1,T=RMO?0:t,W=JA.w,lv=Math.abs(o)<.15,M=new Map(),tl=j=>Math.round(-Math.max(-1,Math.min(1,o))*3*j/m);
 /* the sandpit and the A-frame */
 for(let i=-10;i<=n+10;i++)for(let j=nh-1;j<=nh+1;j++)M.set(i+','+j,j===nh-1?'#f5dca0':(i+j)%4===0?'#c9a46a':'#e8c88a');
 for(let j=4;j<=nh-1;j++){const w=Math.round((j-4)*1.3)+2;for(let a=-w;a<=w;a++){const e=Math.abs(a)>=w-2;if(!e&&j!==nh-4)continue;M.set((m+a)+','+j,j===nh-4&&!e?SSB[1]:a<0?(Math.abs(a)===w?SSB[3]:SSB[2]):(Math.abs(a)===w?SSB[0]:SSB[1]));}}for(let a=-3;a<=3;a++){M.set((m+a)+',3',SSB[2]);M.set((m+a)+',4',SSB[1]);}
 /* the plank, tipped by the lean, with bolts, red seats and steel handles at the ends */
 for(let i=-8;i<=n+8;i++){const d=tl(i-m);for(let b=0;b<5;b++)M.set(i+','+(d+b),b===0?W[4]:b===4?W[0]:b===3?W[1]:(i%14===0?W[1]:b===1?W[3]:W[2]));if(i%14===7)M.set(i+','+(2+d),JA.s[3]);}
 for(const s of[-1,1]){const ei=s<0?-6:n+6,d=tl(ei-m);for(let a=-4;a<=4;a++){M.set((ei+a)+','+(d-1),jaRd[2]);M.set((ei+a)+','+(d-2),a===-4||a===4?jaRd[1]:jaRd[3]);}const hi=ei-s*7;for(let b=1;b<=7;b++){M.set(hi+','+(tl(hi-m)-b),JA.s[2]);M.set((hi+s)+','+(tl(hi-m)-b),JA.s[1]);}for(let a=-1;a<=3;a++)M.set((hi+s*a)+','+(tl(hi-m)-7),JA.s[3]);}
 /* the pivot bolt and the spirit level */
 jD(M,m,2+tl(0),1.8,[JA.b[1],JA.b[2],JA.b[3],JA.b[4]]);const sl=m-24,sd=tl(sl+5-m)-2;for(let a=0;a<11;a++){M.set((sl+a)+','+(sd),JA.b[3]);M.set((sl+a)+','+(sd+1),a===0||a===10?JA.b[1]:'#c4ec8a');M.set((sl+a)+','+(sd+2),JA.b[1]);}const bx=sl+5+Math.round(Math.max(-1,Math.min(1,o*2))*4);M.set(bx+','+(sd+1),lv?'#4cd964':Math.abs(o)<.4?'#ffd43b':'#e63946');M.set((bx+(o>0?-1:1))+','+(sd+1),lv?'#c8ffd4':'#fff6b8');
 jaCM(c,X,Y,Q,M,JA.o);
 if(lv&&!RMO&&Math.floor(T*3)%3===0){const Sp=new Map();Sp.set((sl+5)+','+(sd-2),'#ffffff');Sp.set((sl+5)+','+(sd-3),'#c8ffd4');jaCM(c,X,Y,Q,Sp,null);}};


/* v1.141 round 2 (the user: round 1 was too busy, and it sat in the sky where the charm scenes and the bosses stand; the art should only give the jar flair). Every jar now dresses its frame only: a trim band along the rim at most 5 cells tall, posts down the sides outside the frame, and small corner pieces at most about 16 cells tall over the two top corners. The middle of the sky stays empty. */
const jaPo=(M,i0,j0,j1,R,f)=>{for(let a=0;a<4;a++)for(let j=j0;j<=j1;j++)M.set((i0+a)+','+j,f?f(a,j):a===0?R[2]:a===3?R[0]:R[1]);}, /* a post 4 cells wide, R = [dark, mid, light] */
 jaBand=(M,g,j0,j1,f)=>{for(let i=-6;i<=g.n+6;i++)for(let j=j0;j<=j1;j++){const c=f(i,j);if(c)M.set(i+','+j,c);}}, /* the trim band along the rim */
 jaKB=(c,g,key,fn)=>jaK(c,g,key,-8,-20,g.n+16,g.nh+21,fn); /* the cached frame trim of a jar */

/* ---------- Kennel: a red shingled eave along the rim with a white trim board, plank posts; a puppy sits on the left of the eave (asleep, then looking at each drop, grinning at a big merge or a combo), a tennis ball on the right that bounces at merges ---------- */
JAB.kennel=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n,nh}=g,T=RMO?0:t,W=JA.w;
 jaKB(c,g,'knb',k=>{const M=new Map();
  for(const s of[-1,1])jaPo(M,s<0?-5:n+2,-4,nh,W,(a,j)=>a===0?W[3]:a===3?W[1]:(j%6===0)?W[1]:W[2]);
  jaBand(M,g,-5,-1,(i,j)=>{const cr=(j+60)%2,st=(i+(Math.floor((j+60)/2)%2)*3+600)%6===0;return j===-1?'#f4f1ea':j===-5?jaRd[3]:st?jaRd[0]:cr?jaRd[1]:jaRd[2];});
  for(let i=-6;i<=n+6;i+=8)M.set(i+',-1','#c9c2b6');
  jaCM(k,g.X,g.Y,g.Q,M,JA.o);});
 const ad=jaAg('drop'),am=jaAg('merge'),me=JAS.e.merge,dr=JAS.e.drop,hp=am<1.6&&me&&(me.l>=6||me.cb>=2),aw=ad<3.5||am<2.5,pose=hp?'happy':aw?'look':'sleep',P=new Map(),lx=aw&&!hp&&dr?Math.max(-1,Math.min(1,Math.round((dr.x-(L+Rw)/2)/((Rw-L)/5)))):0,bob=pose==='sleep'?(Math.floor(T*1.2)%2):hp?(Math.floor(T*8)%2):0;
 jS(P,3+lx,-17+bob,KNS[pose],KNP);jaD(c,g,P);
 if(pose==='sleep'&&!RMO){const Z=new Map();for(let q=0;q<2;q++){const f=((T*.5+q*.5)%1),zi=17+Math.round(f*4),zj=-19-Math.round(f*7);if(f>.85)continue;const col=f>.6?'#b8b2c6':'#ece8f2';for(const[a,b]of[[0,0],[1,0],[2,0],[1,1],[0,2],[1,2],[2,2]])Z.set((zi+a)+','+(zj+b),col);}jaD(c,g,Z);}
 if(hp){const E2=new Map();jTx(E2,19,-22-(Math.floor(T*6)%2),'!','#ffd43b');jaD(c,g,E2);}
 const bh=am<1.1?Math.round(Math.abs(Math.sin(am/1.1*Math.PI*2))*(1-am/2.2)*(me&&me.l>=6?14:9)):0,B=new Map(),bi=n-8;jD(B,bi,-9-bh,3.3,['#6f9a12','#a6d41c','#d4f04a','#f4ffb0']);for(const[a,b]of[[-2,-1],[-1,0],[0,1],[1,0],[2,-1]])B.set((bi+a)+','+(-9-bh+b),'#ffffff');jaD(c,g,B);};

/* ---------- Quarry: a mine timber header along the rim with iron straps, timber props down the sides; a lantern on the left that flares and a pickaxe and rubble on the right that jump when a merge breaks rocks ---------- */
JAB.quarry=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n,nh}=g,T=RMO?0:t,W=JA.w,S=JA.s,ra=jaAg('rock');
 jaKB(c,g,'qrb',k=>{const M=new Map();
  for(const s of[-1,1])jaPo(M,s<0?-5:n+2,-4,nh,W,(a,j)=>a===0?W[3]:a===3?W[1]:(j%16===0)?S[2]:(j%16===1)?S[1]:(j+a*7)%11===0?W[1]:W[2]);
  jaBand(M,g,-5,-1,(i,j)=>{const st=(i+606)%22<3;return st?(j===-5?S[4]:j===-1?S[1]:S[2]):j===-5?W[4]:j===-1?W[0]:(i*3+j*7)%13===0?W[1]:j===-3?W[2]:W[3];});
  for(let i=-6;i<=n+6;i++)if((i+606)%22===1){M.set(i+',-4',S[0]);M.set(i+',-2',S[0]);}
  /* the pickaxe and rubble on the right */
  const pi=n-12;jL(M,pi,-6,pi+8,-15,W[1]);jL(M,pi+1,-6,pi+9,-15,W[3]);for(const[a,b,cl]of[[5,-17,S[3]],[6,-16,S[3]],[7,-16,S[2]],[8,-16,S[2]],[9,-16,S[2]],[10,-15,S[1]],[11,-14,S[1]],[12,-13,S[1]],[4,-18,S[4]]])M.set((pi+a)+','+b,cl);
  jaCM(k,g.X,g.Y,g.Q,M,JA.o);});
 const R=new Map(),sh=ra<.5&&!RMO?(Math.floor(ra*24)%2?-1:0):0;for(const[a,b,r]of[[-4,-7,2],[0,-7,2.4],[3,-8,1.6],[-2,-9,1.6]])jD(R,n-24+a,b+sh,r,['#3b3542','#5f5a6b','#8f889b','#b4afbb']);jaD(c,g,R);
 /* the lantern: a brass cage with a flame, brighter when rocks break */
 const fl=RMO?1:Math.floor(T*9)%3,hot=ra<1.2,Ln=new Map(),li=7,lj=-12;for(let a=-2;a<=2;a++){Ln.set((li+a)+','+lj,JA.b[1]);Ln.set((li+a)+','+(lj+6),JA.b[1]);}Ln.set(li+','+(lj-1),JA.b[2]);Ln.set(li+','+(lj-2),JA.b[1]);for(const a of[-2,2])for(let b=1;b<6;b++)Ln.set((li+a)+','+(lj+b),JA.b[2]);for(const a of[-1,0,1])for(let b=1;b<6;b++)Ln.set((li+a)+','+(lj+b),'#ffe9a8a0');for(let b=2;b<6;b++)Ln.set(li+','+(lj+b),b===2&&(fl||hot)?'#fff6b8':b===3?'#ffd43b':'#fb8500');if(hot)Ln.set(li+','+(lj+1),'#fff6b8');jaD(c,g,Ln);
 if(ra<1.4&&!RMO){const D=new Map(),f=ra/1.4;for(let q=0;q<12;q++){const a=q*.52,r=2+f*7,i=Math.round(n-24+Math.cos(a)*r*1.3),j=Math.round(-8+Math.sin(a)*r*.5-f*4);D.set(i+','+j,q%3?'#d9c8b2':'#b4afbb');}const _ga=c.globalAlpha;c.globalAlpha=_ga*(1-f);jaCM(c,g.X,g.Y,g.Q,D,null);c.globalAlpha=_ga;}};

/* ---------- Jester: a harlequin band along the rim, harlequin pillars, a jester's cap point curling over each top corner with a bell; eight little bells on the band light one per drop and all ring when the Wildcard comes, confetti at a Wildcard merge ---------- */
const JSP=[['#8f1d2c','#d63447','#ff6b7f'],['#a87318','#e8b72e','#ffe07a'],['#4a2470','#7b3fb0','#b388eb'],['#1b6b5f','#26a69a','#7fe0d0']];
JAB.jester=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n,nh}=g,T=RMO?0:t,B=JA.b,ad=jaAg('drop'),sw=ad<.8&&!RMO?[1,0,-1,0][Math.floor(ad*10)%4]:0;
 jaKB(c,g,'jsb',k=>{const M=new Map();
  for(const s of[-1,1])jaPo(M,s<0?-5:n+2,-4,nh,null,(a,j)=>{const R=Math.floor((j+600)/4)%2?JSP[0]:JSP[1];return (j+600)%4===0?B[1]:a===0?R[2]:a===3?R[0]:R[1];});
  jaBand(M,g,-5,-1,(i,j)=>{if(j===-5)return B[3];if(j===-1)return B[1];const d=(Math.floor((i+j+600)/4)+Math.floor((i-j+600)/4))%2,R=Math.floor((i+600)/16)%2?(d?JSP[2]:JSP[3]):(d?JSP[0]:JSP[1]);return ((i+j+600)%4===0||(i-j+600)%4===0)?R[0]:R[1];});
  /* a cap point over each corner: rising from the band, curling outwards, a bell at its tip */
  for(const s of[-1,1]){const bx=s<0?3:n-3,R=s<0?JSP[0]:JSP[2];for(let q=0;q<=40;q++){const f=q/40,x=bx+s*(-2+f*f*12)-s*Math.sin(f*Math.PI)*2,y=-6-Math.sin(f*Math.PI*.8)*13+f*4,hw=3.2*(1-f)+.6;for(let a=-hw;a<=hw;a+=.5){const i=Math.round(x+a),j=Math.round(y);M.set(i+','+j,a<-hw*.4?R[2]:a>hw*.4?R[0]:((q>>2)%3===0?R[0]:R[1]));}}}
  jaCM(k,g.X,g.Y,g.Q,M,JA.o);});
 const q=((JAS.seq||0)%8+8)%8,M=new Map();for(let k2=0;k2<8;k2++){const bi=Math.round(n*(.2+k2*.6/7))+(k2===q-1||q===7?sw:0),bj=-8,lit=q===7||k2<q,R=lit?[B[1],B[2],B[3],'#fff6b8']:['#5a4a5e','#7d6e82','#a093a6','#c9bfcc'];for(let a=-1;a<=1;a++)for(let b=0;b<3;b++){if(b===0&&a!==0)continue;M.set((bi+a)+','+(bj+b),a<0&&b<2?R[2]:a>0?R[0]:R[1]);}M.set((bi-1)+','+(bj+1),R[3]);M.set(bi+','+(bj+3),R[0]);}
 for(const s of[-1,1])jD(M,(s<0?3:n-3)+s*10+sw,-9,1.9,[B[1],B[2],B[3],'#fff6b8']);
 jaD(c,g,M);
 const me=JAS.e.merge;if(me&&me.w&&jaAg('merge')<2&&!RMO){const C=new Map(),f=jaAg('merge')/2,cols=['#ff6b7f','#ffe07a','#b388eb','#7fe0d0','#ffffff'];for(let q2=0;q2<24;q2++){const s=q2%2?1:-1,i=Math.round((s<0?12:n-12)+s*f*(4+hsh(q2*3.7)*18)),j=Math.round(-18+f*f*30*(0.6+hsh(q2*1.3)*.8)-f*10+Math.sin(T*6+q2));C.set(i+','+j,cols[q2%5]);}jaCM(c,g.X,g.Y,g.Q,C,null);}};

/* ---------- Relay: a chequered finish line along the rim, red and white lane posts, a chequered flag on a pole at each corner that waves harder as a combo grows and throws ribbons at a combo of 4 ---------- */
JAB.relay=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n,nh}=g,T=RMO?0:t,cb=JAS.cb||0;
 jaKB(c,g,'rlb',k=>{const M=new Map();
  for(const s of[-1,1])jaPo(M,s<0?-5:n+2,-4,nh,null,(a,j)=>(j%10<2)?(a===3?'#c9c2b6':'#ffffff'):a===0?'#e8604e':a===3?'#8f1d2c':'#c0392b');
  jaBand(M,g,-4,-1,(i,j)=>(Math.floor((i+600)/2)+Math.floor((j+600)/2))%2?'#1a1020':'#ffffff');
  for(const s of[-1,1]){const px=s<0?1:n-1;for(let j=-22;j<=-5;j++){M.set(px+','+j,'#8f889b');M.set((px+s)+','+j,'#5f5a6b');}M.set(px+',-23','#ffd43b');}
  jaCM(k,g.X,g.Y,g.Q,M,JA.o);});
 const Fl=new Map(),sp=RMO?0:T*(7+Math.min(cb,6)*2);for(const s of[-1,1]){const px=s<0?1:n-1;for(let a=1;a<=10;a++)for(let b=0;b<7;b++){const w=Math.round(Math.sin(sp-a*.8)*(.6+Math.min(cb,5)*.25)*(a/10)),cl=(Math.floor((a-1)/2)+Math.floor(b/2))%2?'#1a1020':'#ffffff';Fl.set((px+s*a)+','+(-22+b+w),cl);}}jaD(c,g,Fl);
 const me=JAS.e.merge;if(me&&me.cb>=3&&jaAg('merge')<1.6&&!RMO){const C=new Map(),f=jaAg('merge')/1.6;for(let q=0;q<20;q++){const s=q%2?1:-1,i=Math.round((s<0?6:n-6)+s*f*(3+hsh(q*3.1)*16)),j=Math.round(-20+f*f*22-f*8+hsh(q)*4);C.set(i+','+j,['#e63946','#ffd43b','#3f8fdc','#ffffff'][q%4]);}jaCM(c,g.X,g.Y,g.Q,C,null);}};

/* ---------- Market: a striped awning valance along the rim with string lights, green stall posts; a gold coin flips up from the awning at a gold merge ---------- */
JAB.market=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n,m,nh}=g,T=RMO?0:t,B=JA.b,MG=['#1d4a24','#2f7a2a','#3f9a35','#5fb84a'];
 jaKB(c,g,'mkb',k=>{const M=new Map();for(const s of[-1,1])jaPo(M,s<0?-5:n+2,-6,nh,null,(a,j)=>a===0?MG[3]:a===3?MG[0]:(j%14===0?MG[0]:MG[2]));jaCM(k,g.X,g.Y,g.Q,M,JA.o);});
 const V=new Map(),fl=RMO?0:Math.floor(T*2.2)%2;for(let i=-6;i<=n+6;i++){const sc=Math.floor((i+600)/6),f=((i+600)%6)/6,dp=Math.round(Math.sin(f*Math.PI)*2+(fl&&sc%2?1:0)),st=sc%2;for(let j=-7;j<=-3+dp;j++)V.set(i+','+j,j===-7?(st?'#8f1d2c':'#c9bfa8'):j===-6?(st?'#ff8b96':'#ffffff'):st?'#e63946':'#f4ecdc');}
 for(let i=-3;i<=n+3;i+=5){const on=RMO||Math.floor(T*3+i*.37)%3>0;V.set(i+',-8','#3b2346');V.set(i+',-9',on?['#ffd43b','#ff6b8a','#4dd8e8','#9bdc5a'][(i/5|0)%4]:'#6e6478');}
 jaD(c,g,V);
 const me=JAS.e.merge,am=jaAg('merge');if(me&&me.g&&am<1.1&&!RMO){const f=am/1.1,C=new Map(),ci=Math.max(8,Math.min(n-8,Math.round((me.x-g.X)/g.Q))),cj=-10-Math.round(Math.sin(f*Math.PI)*12),w=[3,2,0,2][Math.floor(am*14)%4];for(let a=-w;a<=w;a++)for(let b=-3;b<=3;b++){if(Math.abs(a)===w&&w>1&&Math.abs(b)>1)continue;C.set((ci+a)+','+(cj+b),a===-w?B[4]:a===w&&w?B[1]:(w>1&&a===0&&Math.abs(b)<2)?B[3]:B[2]);}if(!w)for(let b=-3;b<=3;b++)C.set(ci+','+(cj+b),B[2]);jaD(c,g,C);}};

/* ---------- Graft: the side posts are two trunks, apple on the left and cherry on the right, each bound with raffia where it was grafted; at each top corner the trunk puts out a short leafy branch with blossom and fruit; petals fall from them at a merge ---------- */
JAB.graft=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n,nh}=g,T=RMO?0:t,fr=RMO?0:Math.floor(T*1.4)%2;
 jaK(c,g,'gfb'+fr,-8,-24,n+16,nh+25,k=>{const M=new Map();
  for(const s of[-1,1]){const R=GFB[s<0?0:1],i0=s<0?-5:n+2;jaPo(M,i0,-6,nh,R,(a,j)=>a===0?R[3]:a===3?R[0]:(s>0&&j%5===0&&a!==0)?R[0]:(j*7+a*3)%11===0?R[1]:R[2]);
   const gj=Math.round(nh*.35);for(let a=-1;a<=4;a++)for(let b=0;b<3;b++)M.set((i0+a)+','+(gj+b),(a+b)%3===0?'#a8864a':b===0?'#fff1c8':'#e8cf8a');
   /* the branch over the corner */
   const bx=s<0?-3:n+3;for(let q=0;q<=14;q++){const x=Math.round(bx+s*(q*.9)),y=Math.round(-6-q*.55+q*q*.02);M.set(x+','+y,R[2]);M.set(x+','+(y+1),R[1]);}
   const L2=GFL[s<0?0:1];for(const[cx,cy,r]of[[bx+s*5,-12,4.2],[bx+s*11,-13,3.6],[bx+s*1,-10,3.4],[bx+s*14,-10,2.8]])for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++){const d=Math.hypot(a*.85,b);if(d>r+(hsh(a*3.1+b*7.3+cx+fr*.7)<.3?.7:0))continue;const l=(-a*.5-b*.85)/r;let c2=l>.45?L2[3]:l>0?L2[2]:l>-.45?L2[1]:L2[0];M.set((cx+a)+','+(cy+b),c2);}
   for(const[a,b]of[[3,-15],[9,-16],[13,-12],[6,-11]]){const P=s<0?['#ffd1dc','#ffffff']:['#ff6b96','#ffb3c8'],i=bx+s*a,j=b;for(const[p,q2]of[[-1,0],[1,0],[0,-1],[0,1]])M.set((i+p)+','+(j+q2),(p+q2)>0?P[0]:P[1]);M.set(i+','+j,'#ffd43b');}
   if(s<0){jL(M,bx+9,-11,bx+9,-9,GFB[0][1]);jD(M,bx+9,-7,1.9,['#8f1d2c','#c0392b','#e63946','#ff8b96']);M.set((bx+10)+',-10',L2[3]);}else{jL(M,bx-8,-11,bx-7,-8,L2[1]);jL(M,bx-8,-11,bx-10,-7,L2[1]);jD(M,bx-7,-7,1.4,['#5e0f1c','#a3122e','#e0244a','#ff7090']);jD(M,bx-10,-6,1.4,['#5e0f1c','#a3122e','#e0244a','#ff7090']);}}
  /* a grafted vine along the rim, apple leaves from the left, cherry from the right, blossom where they meet */
  for(let i=-4;i<=n+4;i++){const j=-2+Math.round(Math.sin(i*.45)),L3=i<n/2?GFL[0]:GFL[1];M.set(i+','+j,i<n/2?GFB[0][2]:GFB[1][2]);if((i+600)%7===0){const up=Math.floor(i/7)%2?-1:1;M.set(i+','+(j+up),L3[2]);M.set((i+1)+','+(j+up),L3[3]);M.set((i+1)+','+(j+2*up),L3[1]);}if((i+600)%23===11){M.set(i+','+(j-1),i<n/2?'#ffffff':'#ff8fab');M.set((i-1)+','+(j-1),i<n/2?'#ffd1dc':'#ff6b96');M.set((i+1)+','+(j-1),i<n/2?'#ffd1dc':'#ff6b96');M.set(i+','+(j-2),i<n/2?'#ffd1dc':'#ff6b96');}}
  jaCM(k,g.X,g.Y,g.Q,M,JA.o);});
 if(RMO)return;const am=jaAg('merge'),me=JAS.e.merge;if(am<2){const P=new Map(),f=am/2,nb=me&&me.l>=6?16:8;for(let q=0;q<nb;q++){const s=q%2?1:-1,i=Math.round((s<0?6:n-6)+s*(hsh(q*1.9)*8+f*6)+Math.sin(T*3+q)*1.5),j=Math.round(-12+f*26*(0.5+hsh(q*4.1)));P.set(i+','+j,s<0?'#ffffff':'#ff8fab');}jaCM(c,g.X,g.Y,g.Q,P,'#c94466');}};

/* ---------- Hourglass: turned wooden posts with brass bands and caps either side of the jar and a top board with a brass inlay, as on a real hourglass; the pinched glass and its sand are the jar's own (draw.js) ---------- */
function jaHgBack(c,L,Rw,line,bot,hY,u){const g=jaG(L,Rw,line,bot,bot+12,u),{n,nb}=g,W=JA.w,hj=Math.round((hY-g.Y)/g.Q);
 jaK(c,g,'hgb',-8,-14,n+16,nb+16,k=>{const M=new Map();
  for(const s of[-1,1]){const pc=s<0?-4:n+3;for(let j=-6;j<=nb+1;j++){const f=[2,Math.round(nb*.22),hj,Math.round(nb*.78),nb-2].reduce((a,y)=>Math.min(a,Math.abs(j-y)),99),w=f<1?3:f<2?2:f<4?2:1;for(let a=-w;a<=w;a++)M.set((pc+a)+','+j,a===-w?W[4]:a===w?W[1]:a<0?W[3]:W[2]);if(f===0)for(let a=-w;a<=w;a++)M.set((pc+a)+','+j,a<0?JA.b[3]:JA.b[1]);}
   for(const j of[-7,-8,nb+2])for(let a=-3;a<=3;a++)M.set((pc+a)+','+j,j===-8?JA.b[3]:JA.b[2]);M.set(pc+',-9',JA.b[3]);M.set(pc+',-10',JA.b[2]);M.set((pc-1)+',-9',JA.b[1]);M.set((pc+1)+',-9',JA.b[1]);M.set(pc+',-11',JA.b[3]);}
  for(let i=-7;i<=n+7;i++)for(let j=-5;j<=-1;j++)M.set(i+','+j,j===-5?W[4]:j===-1?W[0]:j===-3?((i%6)?JA.b[2]:JA.b[3]):W[2]);
  jaCM(k,g.X,g.Y,g.Q,M,JA.o);});}

/* ---------- Clockwork: a riveted brass band along the rim and brass pillars; on the left corner a little clock face showing the jar's time left (red under 10 s), on the right two gears turning ---------- */
const jGear=(M,ci,cj,r,tn,rot,R)=>{const k=Math.ceil(r+2);for(let a=-k;a<=k;a++)for(let b=-k;b<=k;b++){const d=Math.hypot(a,b);if(d>r+1.6)continue;const an=Math.atan2(b,a),tt=((an/(2*Math.PI)*tn+rot)%1+1)%1,lt=(-a*.6-b*.8)/(d||1);if(d>r){if(tt<.5)M.set((ci+a)+','+(cj+b),lt>.2?R[3]:R[1]);continue;}if(d>r-1.6){M.set((ci+a)+','+(cj+b),lt>.3?R[3]:lt<-.3?R[0]:R[2]);continue;}if(d<2.2){M.set((ci+a)+','+(cj+b),d<1?R[0]:R[3]);continue;}const sp=((an/(2*Math.PI)*4+rot/tn*4)%1+1)%1;if(sp<.22||d>r-2.6)M.set((ci+a)+','+(cj+b),lt>0?R[2]:R[1]);}},
 CKB=['#5c3d0e','#8a5a12','#c08a24','#e8b94a','#fff0b0'];
JAB.clock=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n,nh}=g,T=RMO?0:t,S=JA.s;
 if((JAS.ck||0)>(JAS.ck0||0))JAS.ck0=JAS.ck;const left=JAS.ck0?Math.max(0,JAS.ck/JAS.ck0):1,hot=JAS.ck>0&&JAS.ck<10;
 jaKB(c,g,'ckb',k=>{const M=new Map();for(const s of[-1,1])jaPo(M,s<0?-5:n+2,-4,nh,CKB,(a,j)=>a===0?CKB[4]:a===3?CKB[1]:(j%12===4&&(a===1||a===2))?CKB[4]:(j%12===5&&(a===1||a===2))?CKB[1]:CKB[2]);
  jaBand(M,g,-4,-1,(i,j)=>j===-4?CKB[4]:j===-1?CKB[1]:((i+600)%8===3&&j===-3)?CKB[4]:((i+600)%8===3&&j===-2)?CKB[1]:CKB[2]);jaCM(k,g.X,g.Y,g.Q,M,JA.o);});
 const st=RMO?0:Math.floor(T*4)%8,G=new Map();jGear(G,n-9,-10,5.5,10,st/8,CKB);jGear(G,n,-21,4.2,8,-st/8+.06,CKB);jaD(c,g,G);
 /* the clock face */
 const cx=9,cy=-11,R=6,Hn=new Map();for(let a=-R-1;a<=R+1;a++)for(let b=-R-1;b<=R+1;b++){const d=Math.hypot(a,b);if(d>R+1.2)continue;const lt=(-a*.6-b*.8)/(d||1);Hn.set((cx+a)+','+(cy+b),d>R?(lt>0?CKB[4]:CKB[1]):(hot&&!RMO&&Math.floor(T*4)%2)?'#ffd6da':'#fbf3dc');}
 for(let h=0;h<12;h+=3){const an=h*Math.PI/6;Hn.set(Math.round(cx+Math.cos(an)*(R-1))+','+Math.round(cy+Math.sin(an)*(R-1)),'#3b2346');}
 if(JAS.ck0)for(let q=0;q<=Math.round(left*24);q++){const an=-Math.PI/2+q/24*Math.PI*2;Hn.set(Math.round(cx+Math.cos(an)*(R-.4))+','+Math.round(cy+Math.sin(an)*(R-.4)),hot?'#e63946':'#26a69a');}
 const am=(1-left)*Math.PI*2-Math.PI/2;for(let r=0;r<=R-2;r+=.5)Hn.set(Math.round(cx+Math.cos(am)*r)+','+Math.round(cy+Math.sin(am)*r),'#2a1a3a');Hn.set(cx+','+cy,CKB[3]);for(let a=-1;a<=1;a++)Hn.set((cx+a)+','+(cy-R-2),CKB[2]);Hn.set(cx+','+(cy-R-3),CKB[3]);
 jaD(c,g,Hn);};

/* ---------- Giant: the posts are beanstalks, twin strands twisting up the sides; over each top corner the stalk curls out with big bean leaves and a puff of cloud at its foot; a merge of a Pear or bigger is a giant's footstep that shakes the leaves ---------- */
const GTG=['#1d5a1f','#2f7a2a','#4f9e3a','#86cc5a','#c4ec8a'],GTLF=[['..hLL.......','.hLLLLL.....','hLLLLLLLL...','LLLLLLLLLLL.','mmmmmmmmmmmm','DDDDDDDDDD..','DDDDDDDD....','.DDDDD......','..DD........'],['............','..hLL.......','.hLLLLLL....','hLLLLLLLLL..','mmmmmmmmmmmm','DDDDDDDDDDD.','.DDDDDDDD...','..DDDDD.....','...DD.......']];
JAB.giant=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n,nh}=g,T=RMO?0:t,me=JAS.e.merge,am=jaAg('merge'),big=me&&me.l>=6&&am<.8,fr=big&&!RMO?Math.floor(am*12)%2:(RMO?0:Math.floor(T*.9)%2),sh=big&&!RMO?(Math.floor(am*20)%2?1:-1):0;
 c.save();c.translate(sh*g.Q*.5,0);jaK(c,g,'gtb'+fr,-8,-24,n+16,nh+25,k=>{const M=new Map(),G=GTG;
  for(const s of[-1,1]){const base=s<0?-3:n+3;for(let j=nh;j>=-6;j--){for(const st of[0,1]){const ox=Math.round(Math.sin(j*.35+st*Math.PI)*1.4);for(let a=-1;a<=1;a++)M.set((base+ox+a)+','+j,a===-1?G[st?2:3]:a===1?G[0]:G[st?1:2]);}}
   for(let q=0;q<=12;q++){const x=Math.round(base+s*q*.5),y=-6-q;for(let a=-1;a<=1;a++)M.set((x+a)+','+y,a===-1?G[3]:a===1?G[0]:G[2]);}
   const cx=base+s*2,cy=-19;for(let q=0;q<36;q++){const an=q*.3,r=4.5-q*.11;if(r<.6)break;const i=Math.round(cx+s*Math.cos(an)*r),j=Math.round(cy+Math.sin(an)*r);M.set(i+','+j,G[1]);M.set(i+','+(j+1),G[0]);}
   for(const[lj,ld]of[[-9,1],[-14,-1]]){const sd=ld*s;jS(M,sd<0?base-11+(s<0?0:0):base+1,lj-4,GTLF[(fr+(lj&1))%2],{h:G[4],L:G[3],m:G[1],D:G[2]},sd<0);}
   for(const[ox,oy,r]of[[-2,-4,3],[2,-3,3.6],[5,-4,2.6]])for(let a=-5;a<=5;a++)for(let b=-4;b<=1;b++){const d=Math.hypot(a*.7,b);if(d>r||b>0)continue;M.set((base+s*(ox+2)+a)+','+(oy+b),(-a*.35-b*.95)/r>.5?'#ffffff':'#eaf0fa');}}
  jaCM(k,g.X,g.Y,g.Q,M,JA.o);});c.restore();};

/* ---------- Moon: a riveted hull band along the rim with a hazard stripe, steel pillars, a flag planted on the left corner and an antenna on the right whose light blinks and flashes at each merge ---------- */
const MNS=['#2f3340','#4a5060','#6e7688','#9aa2b4','#c9cfdc'];
JAB.moon=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n,nh}=g,T=RMO?0:t,S=MNS;
 jaKB(c,g,'mnb',k=>{const M=new Map();for(const s of[-1,1])jaPo(M,s<0?-5:n+2,-5,nh,S,(a,j)=>a===0?S[4]:a===3?S[1]:(j%10===5&&a>0&&a<3)?S[4]:S[2]);
  jaBand(M,g,-5,-1,(i,j)=>j===-5?S[4]:j===-1?S[0]:j===-3?((Math.floor((i+600)/3)%2)?'#ffd43b':'#2a1a3a'):((i+600)%12===6&&j===-4)?S[4]:S[2]);
  /* the flag on the left */
  for(let j=-20;j<=-6;j++)M.set('6,'+j,S[3]);for(let a=1;a<=10;a++)for(let b=0;b<7;b++){if(Math.abs(b-3)>3.5-a*.3)continue;M.set((6+a)+','+(-20+b),b<2?'#ff8fab':b>4?'#c94466':'#ff4d8d');}for(const[a,b]of[[3,-17],[2,-17],[4,-17],[3,-18],[3,-16]])M.set((6+a)+','+b,'#ffffff');
  /* the antenna mast on the right */
  for(let j=-22;j<=-6;j++)M.set((n-6)+','+j,S[3]);for(let q=1;q<5;q++){M.set((n-6-q)+','+(-16+q),S[2]);M.set((n-6+q)+','+(-16+q),S[2]);}for(let a=-4;a<=4;a++){const y=-11+Math.round(a*a*.12);M.set((n-13+a)+','+y,S[3]);M.set((n-13+a)+','+(y-1),a<0?S[4]:S[2]);}jL(M,n-13,-12,n-10,-16,S[1]);
  jaCM(k,g.X,g.Y,g.Q,M,JA.o);});
 const am=jaAg('merge'),bl=RMO||Math.floor(T*1.5)%2||am<.6,P=new Map();P.set((n-6)+',-23',am<.6?'#ffffff':bl?'#ff4d5e':'#6a1a24');if(am<.6&&!RMO)for(const[a,b]of[[-1,0],[1,0],[0,-1]])P.set((n-6+a)+','+(-23+b),'#ff8b96');P.set((n-10)+',-17',Math.floor(T*2.3)%2?'#4cd964':'#1f5a2a');jaCM(c,g.X,g.Y,g.Q,P,null);};

/* ---------- Tool Kit: a wooden folding rule along the rim, a tape measure down the left post, C-clamps on the frame; a spanner and a screwdriver hang on the corners and the one for the tool used jumps and sparks ---------- */
const TKP={S:'#e6e9f0',s:'#9aa2b4',k:'#5c6070',W:'#d9985a',w:'#8a4f2b',R:'#e63946',r:'#8f1d2c',Y:'#ffd43b',y:'#c98a00'};
JAB.kit=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n,nh}=g,T=RMO?0:t,W=JA.w;
 jaKB(c,g,'tkb',k=>{const M=new Map();
  jaPo(M,-5,-4,nh,null,(a,j)=>a===0?'#fff6b8':a===3?'#c98a00':(j%3===0&&a===1)?'#2a1a3a':(j%9===0&&a===2)?'#2a1a3a':'#ffd43b');jaPo(M,n+2,-4,nh,W);
  jaBand(M,g,-4,-1,(i,j)=>j===-4?'#f5dca0':j===-1?'#a87a3a':((i+600)%20===0)?'#8a5a2e':(j===-3&&(i+600)%2===0)?'#3b2a20':(j===-3&&(i+600)%10===5)?'#3b2a20':(j===-2&&(i+600)%10===0)?'#3b2a20':'#e8c07a');
  for(const s of[-1,1]){const ci=s<0?-1:n+1,cj=Math.round(nh*.45);for(let b=-4;b<=4;b++)M.set((ci+s*3)+','+(cj+b),'#c0392b');for(const b of[-4,4])for(let a=0;a<=3;a++)M.set((ci+s*a)+','+(cj+b),'#c0392b');for(let a=-1;a<=1;a++)M.set((ci+a*s)+','+(cj+5),TKP.s);}
  jaCM(k,g.X,g.Y,g.Q,M,JA.o);});
 const te=JAS.e.tool,ta=jaAg('tool'),hit=te&&ta<1.2?Math.abs([...String(te.id)].reduce((a,ch)=>a*31+ch.charCodeAt(0),7))%2:-1,P=new Map();
 const sp=[['.S...S.','SS...SS','SSS.SSs','.SSSSs.','..SSs..','..SSs..','..SSs..','..SSs..','..SSs..','.SSSSs.','SS...Ss','.SSSSs.'],['..YYy..','.YYYYy.','.YyYyy.','.YYYYy.','.YyYyy.','..YYy..','...S...','...S...','...S...','...s...','...k...']];
 for(let q=0;q<2;q++){const pi=q?n-9:9,jb=hit===q&&!RMO?-Math.round(Math.abs(Math.sin(ta*12))*(1-ta/1.2)*4):0;P.set(pi+',-6','#3b3542');P.set(pi+',-7','#6b6476');jS(P,pi-3,-5-12+jb-(q?0:1),sp[q],TKP);}jaD(c,g,P);
 if(hit>=0&&ta<.6&&!RMO){const Z=new Map(),pi=hit?n-9:9,f=ta/.6;for(let q=0;q<8;q++){const an=q*.785,r=2+f*6;Z.set(Math.round(pi+Math.cos(an)*r)+','+Math.round(-12+Math.sin(an)*r*.7),q%2?'#ffd43b':'#fff6b8');}jaCM(c,g.X,g.Y,g.Q,Z,null);}};

/* ---------- Crate Jar: the frame is boxed in shipping-crate planks with nails, iron corner brackets, a This Way Up arrow stencilled on each post and straw poking out at the corners, which puffs at a big merge ---------- */
const CRJ=['#4a2a16','#7a4a24','#a8703a','#cf9a5c','#ecc48a'];
JAB.bare=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n,nh}=g,T=RMO?0:t,R=CRJ;
 jaKB(c,g,'crb',k=>{const M=new Map();
  for(const s of[-1,1]){const i0=s<0?-5:n+2;jaPo(M,i0,-5,nh,R,(a,j)=>a===0?R[4]:a===3?R[1]:(j%14===0)?R[1]:(j%14===1&&a===1)?'#8f889b':R[3-((j>>2)%2)]);const aj=Math.round(nh*.3);for(let q=0;q<5;q++)M.set((i0+1)+','+(aj+q),'#3b2a20'),M.set((i0+2)+','+(aj+q),'#3b2a20');M.set(i0+','+(aj+1),'#3b2a20');M.set((i0+3)+','+(aj+1),'#3b2a20');}
  jaBand(M,g,-5,-1,(i,j)=>j===-5?R[4]:j===-1?R[0]:((i+600)%18===0)?R[1]:((i+600)%18===2&&j===-3)?'#8f889b':j===-3?R[2]:R[3]);
  for(const s of[-1,1]){const i0=s<0?-6:n-1;for(let a=0;a<7;a++)for(let b=0;b<2;b++)M.set((i0+a)+','+(-5+b),b===0?'#b4afbb':'#6b6476');M.set((i0+3)+',-5','#3b3542');}
  jaCM(k,g.X,g.Y,g.Q,M,JA.o);});
 const am=jaAg('merge'),me=JAS.e.merge,pf=me&&me.l>=5&&am<.7&&!RMO,S=new Map();for(const s of[-1,1])for(let q=0;q<7;q++){const i=(s<0?2:n-2)+s*(q-3),h=1+Math.round(1.5+Math.sin(q*1.9)*1.2)+(pf?Math.round(Math.sin(am/.7*Math.PI)*3*(q%2)):0);for(let b=1;b<=h;b++)S.set(i+','+(-5-b),hsh(q*3+b+s)<.4?'#e8c050':hsh(q+b*7)<.5?'#f5dc80':'#c9a030');}jaD(c,g,S,'#7a5a10');
 if(pf){const P=new Map(),f=am/.7;for(let q=0;q<10;q++){const s=q%2?1:-1,i=Math.round((s<0?2:n-2)+s*f*(2+q)),j=Math.round(-9-f*6+f*f*8);P.set(i+','+j,'#f5dc80');}jaCM(c,g.X,g.Y,g.Q,P,null);}};
