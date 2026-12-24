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
function jaSs(c,L,Rw,bot,H,o,t,u){const g=jaG(L,Rw,bot-40,bot,H,u),Q=g.Q,X=L-6,n=Math.round((Rw-L+12)/Q),m=Math.round(n/2),Y=bot+6,nh=Math.round((H-Y)/Q)+1,T=RMO?0:t,W=JA.w,lv=Math.abs(o)<.15,M=new Map(),tl=j=>Math.round(Math.max(-1,Math.min(1,o))*3*j/m); /* v1.143 (the user): the heavy side goes down */
 /* the sandpit and the A-frame */
 for(let i=-10;i<=n+10;i++)for(let j=nh-1;j<=nh+1;j++)M.set(i+','+j,j===nh-1?'#f5dca0':(i+j)%4===0?'#c9a46a':'#e8c88a');
 for(let j=4;j<=nh-1;j++){const w=Math.round((j-4)*1.3)+2;for(let a=-w;a<=w;a++){const e=Math.abs(a)>=w-2;if(!e&&j!==nh-4)continue;M.set((m+a)+','+j,j===nh-4&&!e?SSB[1]:a<0?(Math.abs(a)===w?SSB[3]:SSB[2]):(Math.abs(a)===w?SSB[0]:SSB[1]));}}for(let a=-3;a<=3;a++){M.set((m+a)+',3',SSB[2]);M.set((m+a)+',4',SSB[1]);}
 /* the plank, tipped by the lean, with bolts, red seats and steel handles at the ends */
 for(let i=-8;i<=n+8;i++){const d=tl(i-m);for(let b=0;b<5;b++)M.set(i+','+(d+b),b===0?W[4]:b===4?W[0]:b===3?W[1]:(i%14===0?W[1]:b===1?W[3]:W[2]));if(i%14===7)M.set(i+','+(2+d),JA.s[3]);}
 for(const s of[-1,1]){const ei=s<0?-6:n+6,d=tl(ei-m);for(let a=-4;a<=4;a++){M.set((ei+a)+','+(d-1),jaRd[2]);M.set((ei+a)+','+(d-2),a===-4||a===4?jaRd[1]:jaRd[3]);}const hi=ei-s*7;for(let b=1;b<=7;b++){M.set(hi+','+(tl(hi-m)-b),JA.s[2]);M.set((hi+s)+','+(tl(hi-m)-b),JA.s[1]);}for(let a=-1;a<=3;a++)M.set((hi+s*a)+','+(tl(hi-m)-7),JA.s[3]);}
 /* the spirit level (v1.143, the user's ask: big enough to read the weight at a glance): a brass housing across the middle of the plank, its vial tipping with it; the bubble drifts to the high side, green when level, amber, then red */
 const sl=m-11,ok=lv?0:Math.abs(o)<.4?1:2,VC=[['#4cd964','#c8ffd4','#2f9e4a'],['#ffd43b','#fff6b8','#c98a00'],['#e63946','#ffb3b8','#a3202c']][ok],bx=m-Math.round(Math.max(-1,Math.min(1,o*2))*7);
 for(let a=0;a<=22;a++){const i=sl+a,d=tl(i-m),e=a===0||a===22;M.set(i+','+d,e?JA.b[1]:JA.b[4]);M.set(i+','+(d+4),JA.b[1]);for(let r=1;r<=3;r++)M.set(i+','+(d+r),e?JA.b[2]:a===1||a===21?JA.b[3]:r===1?'#e6f7c4':'#c4ec8a');}
 for(const q of[-3,3])for(let r=1;r<=3;r++)M.set((m+q)+','+(tl(q)+r),JA.b[1]);
 for(let a=-1;a<=1;a++){const d=tl(bx+a-m);M.set((bx+a)+','+(d+1),a?VC[0]:VC[1]);M.set((bx+a)+','+(d+2),a?VC[2]:VC[0]);}
 jaCM(c,X,Y,Q,M,JA.o);
 if(lv&&!RMO&&Math.floor(T*3)%3===0){const Sp=new Map(),d=tl(0);Sp.set(m+','+(d-1),'#ffffff');Sp.set(m+','+(d-2),'#c8ffd4');jaCM(c,X,Y,Q,Sp,null);}};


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

/* ---------- Hardcore (v1.154, start with nothing): cracked black stone posts bound with iron and gold rivets, a black iron band along the rim with a gold inlay; an iron brazier on the left corner whose stepped flame flares and throws sparks at a big merge, a skull on a spike on the right corner whose eyes glint at each drop and burn red at a big merge ---------- */
const HCS=['#16121c','#2a2433','#3e3648','#575062','#746c80'],HCG=['#6b4a0c','#a87318','#e0b23a','#ffe48a'],HCK=['.WWWWW.','WwwwwwW','wkkwkkW','wkkwkkW','.wwkwW.','.wkwkW.'];
JAB.hard=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n,nh}=g,T=RMO?0:t,S=HCS,Gd=HCG,ki=n-7;
 jaKB(c,g,'hcb',k=>{const M=new Map();
  for(const s of[-1,1]){const i0=s<0?-5:n+2;jaPo(M,i0,-5,nh,S,(a,j)=>{const r=(j+600)%12;return r===3||r===4?(a===1&&r===3?Gd[3]:a===2&&r===3?Gd[2]:r===3?S[4]:S[0]):hsh(a*5.1+j*3.7+s)<.07?S[0]:a===0?S[3]:a===3?S[1]:S[2];});for(let j=2;j<nh;j+=17){M.set((i0+1)+','+j,S[0]);M.set((i0+2)+','+(j+1),S[0]);M.set((i0+2)+','+(j+2),S[1]);M.set((i0+1)+','+(j+3),S[0]);}}
  jaBand(M,g,-5,-1,(i,j)=>{const r=(i+600)%8;return j===-5?S[4]:j===-4?(r===0?Gd[3]:Gd[2]):j===-1?S[0]:(r===4&&j===-2)?Gd[3]:(r===4&&j===-3)?Gd[1]:hsh(i*2.3+j)<.06?S[1]:S[2];});
  /* the brazier: three iron legs, a bowl with a gold lip, coals */
  jL(M,4,-10,3,-6,S[2]);jL(M,8,-10,9,-6,S[2]);jL(M,6,-10,6,-6,S[3]);
  for(let a=2;a<=10;a++)M.set(a+',-13',a<4?Gd[3]:a>8?Gd[1]:Gd[2]);for(let a=3;a<=9;a++)M.set(a+',-12',a<5?S[4]:a>7?S[1]:S[3]);for(let a=4;a<=8;a++)M.set(a+',-11',a<6?S[3]:S[1]);
  for(let a=3;a<=9;a++)M.set(a+',-14',(a%2)?'#8f1d2c':'#c0392b');
  /* the skull on its spike */
  for(let j=-12;j<=-6;j++){M.set(ki+','+j,j<-10?S[4]:S[3]);M.set((ki+1)+','+j,S[1]);}M.set((ki-1)+',-6',S[2]);M.set((ki+2)+',-6',S[1]);
  jS(M,ki-3,-18,HCK,{w:'#e8e2d0',W:'#b8b0a0',k:'#1a1020'});
  jaCM(k,g.X,g.Y,g.Q,M,JA.o);});
 const am=jaAg('merge'),me=JAS.e.merge,big=me&&me.l>=6&&am<1.2,ad=jaAg('drop'),F=new Map(),fr=RMO?0:Math.floor(T*8),h=big?8:5;
 for(let a=-3;a<=3;a++){const hh=Math.max(0,Math.round(h-Math.abs(a)*1.3+(RMO?0:(hsh(a*3.3+fr)-.5)*2)));for(let b=0;b<hh;b++){const q=b/(hh||1);F.set((6+a)+','+(-15-b),Math.abs(a)>=2||q>.75?'#e63946':Math.abs(a)===1||q>.45?'#fb8500':q>.2?'#ffd43b':'#fff6b8');}}
 if(big&&!RMO){const f=am/1.2;for(let q=0;q<8;q++){const i=Math.round(6+(hsh(q*2.7)-.5)*10*f),j=Math.round(-16-f*(8+hsh(q*1.3)*10));F.set(i+','+j,q%2?'#ffd43b':'#fb8500');}}
 jaCM(c,g.X,g.Y,g.Q,F,'#5e1714');
 const E=new Map(),ec=big?(fr%2?'#ff3b3b':'#ff8b6a'):ad<.45?'#ffd43b':null;if(ec)for(const[a,b]of[[1,2],[2,2],[4,2],[5,2],[1,3],[4,3]])E.set((ki-3+a)+','+(-18+b),b===3?'#a3202c':ec);if(E.size)jaCM(c,g.X,g.Y,g.Q,E,null);};

/* ---------- Random (v1.154, a random start): posts of stacked dice, red and white, a rainbow band along the rim; a big die on the left corner that tumbles to a new face at every drop, a prize wheel on a brass stand on the right corner that spins at each merge and ticks to a stop under its pointer ---------- */
const RDC=[['#a3202c','#e63946','#ff8b96'],['#a85a00','#fb8500','#ffb35c'],['#a87318','#ffd43b','#fff6b8'],['#2f7a2a','#7bc950','#c4ec8a'],['#1f7fb0','#4cc9f0','#b8ecfa'],['#6b3fb0','#b388eb','#e0ccff']],RDP={1:[[0,0]],2:[[-2,-2],[2,2]],3:[[-2,-2],[0,0],[2,2]],4:[[-2,-2],[2,-2],[-2,2],[2,2]],5:[[-2,-2],[2,-2],[-2,2],[2,2],[0,0]],6:[[-2,-2],[2,-2],[-2,2],[2,2],[-2,0],[2,0]]};
JAB.rand=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n,nh}=g,T=RMO?0:t,wi=n-7,B=JA.b;
 jaKB(c,g,'rdb',k=>{const M=new Map();
  for(const s of[-1,1])jaPo(M,s<0?-5:n+2,-5,nh,null,(a,j)=>{const q=Math.floor((j+600)/5)+(s>0?1:0),b=(j+600)%5,rd=q%2,P=rd?['#a3202c','#e63946','#ff6b6b']:['#8f889b','#d6d2dc','#ffffff'];if(b===4)return '#3b2346';const pp=[[[1,1],[2,2]],[[1,2],[2,1]],[[1,1],[2,1],[1,2],[2,2]]][q%3];if(a>0&&a<3&&b>0&&b<3&&pp.some(([x,y])=>x===a&&y===b))return rd?'#ffffff':'#2a1a3a';return a===0||b===0?P[2]:a===3||b===3?P[0]:P[1];});
  jaBand(M,g,-5,-1,(i,j)=>{const C=RDC[Math.floor((i+600)/6)%6];return j===-5?C[2]:j===-1?C[0]:C[1];});
  /* the wheel's brass stand and its red pointer */
  jL(M,wi-3,-6,wi,-9,B[1]);jL(M,wi+3,-6,wi,-9,B[2]);jL(M,wi-2,-6,wi,-8,B[3]);
  for(let a=-1;a<=1;a++)M.set((wi+a)+',-21','#a3202c');M.set(wi+',-20','#e63946');
  jaCM(k,g.X,g.Y,g.Q,M,JA.o);});
 /* the die: a new face for each drop, a tumble as it lands */
 const dr=JAS.e.drop,ad=jaAg('drop'),D=new Map(),v=dr?1+Math.floor(hsh(Math.floor(dr.t*997))*6):5,tf=RMO||ad>.42?-1:Math.floor(ad*12),hop=tf<0?0:[2,4,4,2,1][tf]||0,dj=-11-hop;
 if(tf>=0&&tf%2===0){for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++){const d=Math.abs(a)+Math.abs(b);if(d>5)continue;D.set((6+a)+','+(dj+b),a+b<-2?'#ffffff':a+b>2?'#b4afbb':'#f4f1f8');}D.set('6,'+dj,'#2a1a3a');}
 else{for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)D.set((6+a)+','+(dj+b),a===-3||b===-3?'#ffffff':a===3||b===3?'#b4afbb':'#f4f1f8');for(const[a,b]of RDP[tf>=0?1+((tf+v)%6):v])D.set((6+a)+','+(dj+b),v===1&&tf<0?'#e63946':'#2a1a3a');}
 jaD(c,g,D);
 /* the wheel: six coloured wedges and a gold rim; it spins at a merge and eases to a stop, ticking round in steps */
 const me=JAS.e.merge,am=jaAg('merge'),sd=me?hsh(Math.floor(me.t*613)):0,tot=me?Math.PI*4+sd*Math.PI*2:0,f=me&&!RMO?Math.min(1,Math.floor(am*12)/12/1.6):1,ang=tot*(1-Math.pow(1-f,3)),W=new Map(),r=5.6;
 for(let a=-6;a<=6;a++)for(let b=-6;b<=6;b++){const d=Math.hypot(a,b);if(d>r)continue;const th=((Math.atan2(b,a)-ang)%(Math.PI*2)+Math.PI*4)%(Math.PI*2),C=RDC[Math.floor(th/(Math.PI/3))%6];W.set((wi+a)+','+(-14+b),d>r-1?((a+b)<0?B[3]:B[1]):d<1.2?'#ffffff':(-a-b)>2?C[2]:(a+b)>3?C[0]:C[1]);}
 jaD(c,g,W);};

/* v1.141 round 3 (the user: they liked round 1's backgrounds, but with less going on, only as background, more transparent and bigger, so the charm scenes in front read clearly, since charms are what change play). Round 1's scenes are kept here as backdrops: each is drawn once, frozen (no animation, no reactions), 18% bigger about the rim's centre, cached, and laid behind the jar and every scene at 42% (JBA). The frame trim above (round 2) stays crisp on top. R1 is round 1's code unchanged but for its cache keys. */
const R1=(()=>{const JAB={},JAF={};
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

/* ---------- Kennel: a red shingled doghouse gable over the jar, a puppy asleep in its round window who wakes and looks at each drop and grins at a big merge; plank corner posts, a lead on a hook, a food bowl, a water bowl and a bone on the frame ---------- */
const KNP={k:'#2a1a2a',E:'#5c321a',e:'#8a5028',t:'#c98444',T:'#eab06e',w:'#fff6e8',W:'#e2cfb8',p:'#ff6b8a',P:'#c94466'},
 KNS={look:['....tTTTTTt....','..tTTTTTTTTTt..','.EeTTTTTTTTTeE.','EEeTTTTTTTTTeEE','EEeThkTTThkTeEE','EEeTkkTTTkkTeEE','EEesTTTwTTTseEE','EEe.sTwwwTs.eEE','.Ee.TwnnnwT.eE.','.E..wwwnwww..E.','....wWkwkWw....','.....WWWWW.....'],
  sleep:['....tTTTTTt....','..tTTTTTTTTTt..','.EeTTTTTTTTTeE.','EEeTTTTTTTTTeEE','EEeTTTTTTTTTeEE','EEeTkkTTTkkTeEE','EEesTTTwTTTseEE','EEe.sTwwwTs.eEE','.Ee.TwnnnwT.eE.','.E..wwwnwww..E.','....wWWWWWw....','.....WWWWW.....'],
  happy:['.E..tTTTTTt..E.','EetTTTTTTTTTteE','.EeTTTTTTTTTeE.','EEeTTTTTTTTTeEE','EEeTTkTTTkTTeEE','EEeTkTkTkTkTeEE','EEesTTTwTTTseEE','EEe.sTwwwTs.eEE','.Ee.TwnnnwT.eE.','.E..wwwnwww..E.','....wkpppkw....','.....pPPp......']},
 knRoof=g=>{const{n,m}=g,ov=5;return i=>{const d=Math.abs(i-m),hw=m+ov;return d>hw?null:Math.round(-9-35*(1-d/hw));};},
 knBack=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n,m,nh}=g,T=RMO?0:t,W=JA.w,r=knRoof(g);
  jaK(c,g,'r1knb',-7,-52,n+14,nh+52,k=>{const M=new Map(),Wl=new Map();
   /* the gable wall: vertical boards with dark seams, grain and nails */
   for(let i=0;i<=n;i++){const top=r(i)+8;for(let j=top;j<=-1;j++){const b=Math.floor(i/5),sm=i%5===0;Wl.set(i+','+j,sm?W[1]:j===top?W[1]:hsh(i*3.1+j*7.7)<.08?W[2]:b%2?W[2]:W[3]);}if(i%5===2)for(let j=top+3;j<=-2;j+=9)Wl.set(i+','+j,W[0]);}
   /* the round window and its frame */
   const wy=-24;for(let a=-9;a<=9;a++)for(let b=-9;b<=9;b++){const d=Math.hypot(a,b);if(d<=7.4)Wl.set((m+a)+','+(wy+b),d>6.4?'#14091c':b>3?'#3a2648':'#2c1d36');else if(d<=9.2)Wl.set((m+a)+','+(wy+b),(-a-b)>3?'#ffffff':(-a-b)<-4?'#b8b2c6':'#ece8f2');}
   jaCM(k,g.X,g.Y,g.Q,Wl,JA.o);
   /* the roof: shingle courses, staggered, a ridge cap and gable boards under the eaves */
   for(let i=-5;i<=n+5;i++){const top=r(i);if(top===null)continue;for(let j=top;j<top+6;j++){const cr=Math.floor((j+60)/2),st=(i+(cr%2)*3)%6===0,lo=(j+60)%2===1;M.set(i+','+j,j===top?jaRd[3]:st?jaRd[0]:lo?jaRd[1]:jaRd[2]);}M.set(i+','+(top+6),'#f4f1ea');M.set(i+','+(top+7),'#c9c2b6');}
   for(let j=-48;j<=-45;j++)for(let i=m-1;i<=m+1;i++)M.set(i+','+j,i===m+1?jaRd[1]:jaRd[3]);M.set(m+',-49',JA.b[2]);M.set(m+',-50',JA.b[3]);M.set((m-1)+',-50',JA.b[1]);M.set((m+1)+',-50',JA.b[1]);M.set(m+',-51',JA.b[2]);
   /* corner posts down both sides */
   for(const s of[-1,1]){const i0=s<0?-5:n+1;jR(M,i0,-10,4,nh+11,W,(a,b)=>a===0?W[3]:a===3?W[1]:(b%6===0)?W[1]:W[2]);for(let b=2;b<nh;b+=12)M.set((i0+1)+','+b,W[0]);}
   /* a bone sign under the window, paw prints on the boards */
   jS(M,m-8,-12,['.ww...........ww.','wWWww.......wwWWw','.wwwwwwwwwwwwwwW.','wwWW.........WWww','.ww...........ww.'],{w:'#fff6e8',W:'#d9c8b2'});
   jaCM(k,g.X,g.Y,g.Q,M,JA.o);
   const Pw=new Map();for(const[pi,pj]of[[m-20,-6],[m-26,-10],[m+20,-7],[m+27,-11]])for(const[a,b]of[[0,0],[1,0],[0,1],[1,1],[-1,-1],[2,-1],[0,-2],[1,-2]])Pw.set((pi+a)+','+(pj+b),'#5a322088');jaCM(k,g.X,g.Y,g.Q,Pw,null);});
  /* the puppy in the window: asleep with Zs, awake looking at the last drop, grinning after a big merge or a combo */
  const wy=-24,ad=jaAg('drop'),am=jaAg('merge'),me=JAS.e.merge,dr=JAS.e.drop,hp=am<1.6&&me&&(me.l>=6||me.cb>=2),aw=ad<3.5||am<2.5,pose=hp?'happy':aw?'look':'sleep',P=new Map(),lx=aw&&!hp&&dr?Math.max(-1,Math.min(1,Math.round((dr.x-(L+Rw)/2)/((Rw-L)/5)))):0,bob=pose==='sleep'?(Math.floor(T*1.2)%2):hp?(Math.floor(T*8)%2):0;
  jS(P,m-7+lx,wy-6+bob,KNS[pose],KNP);jaCM(c,g.X,g.Y,g.Q,P,null);
  if(pose==='sleep'&&!RMO){const Z=new Map();for(let q=0;q<2;q++){const f=((T*.5+q*.5)%1),zi=m+5+Math.round(f*5),zj=wy-6-Math.round(f*9);if(f>.85)continue;const col=f>.6?'#b8b2c6':'#ece8f2';for(const[a,b]of[[0,0],[1,0],[2,0],[1,1],[0,2],[1,2],[2,2]])Z.set((zi+a)+','+(zj+b),col);}jaD(c,g,Z);}
  if(hp){const E=new Map();jTx(E,m+7,wy-10-(Math.floor(T*6)%2),'!','#ffd43b');jaD(c,g,E);}},
 knFront=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n,m}=g,T=RMO?0:t,W=JA.w;
  jaK(c,g,'r1knf',-2,-26,n+4,26,k=>{const M=new Map();
   /* on the rim: a red food bowl heaped with kibble on the left, a blue water bowl on the right, a bone sign under the window */
   const bw=15,bi=7;for(let a=0;a<bw;a++){for(let b=0;b<4;b++){if(b===3&&(a<2||a>bw-3))continue;M.set((bi+a)+','+(-4+b),b===0?jaRd[3]:b===3?jaRd[0]:a<3?jaRd[3]:a>bw-4?jaRd[1]:jaRd[2]);}if(a>0&&a<bw-1)for(let b=-1;b>=(a>2&&a<bw-3?-3:-2);b--)M.set((bi+a)+','+(-4+b),hsh(a*5.3+b)<.35?'#7a4a24':hsh(a*2.1+b)<.6?'#a86a32':'#d39a56');}
   for(let a=3;a<bw-3;a+=3)M.set((bi+a)+',-2','#ffd43b');
   const wi=n-bw-7;for(let a=0;a<bw;a++)for(let b=0;b<4;b++){if(b===3&&(a<2||a>bw-3))continue;M.set((wi+a)+','+(-4+b),b===0?'#8fd6ff':b===3?'#1f5fa8':a<3?'#6ab4f0':a>bw-4?'#2f74c0':'#3f8fdc');}for(let a=1;a<bw-1;a++)M.set((wi+a)+',-5',a%5===2?'#ffffff':'#bfe8ff');
   jaCM(k,g.X,g.Y,g.Q,M,JA.o);
});
  /* a red lead on a brass hook on the wall, swaying (the wall steps aside on a boss jar) */
  {const _a=jaBA();if(_a>0){c.save();c.globalAlpha=_a;}if(_a>0){const sw=RMO?0:Math.round(Math.sin(T*1.7)),M=new Map(),hi=m+17,hj=-26;M.set(hi+','+hj,JA.b[3]);M.set((hi+1)+','+hj,JA.b[2]);for(let b=1;b<10;b++){const x=hi+Math.round(Math.sin(b/10*Math.PI)*(1.5+sw*.8));M.set(x+','+(hj+b),b%3?jaRd[2]:jaRd[1]);}for(let a=-2;a<=2;a++)M.set((hi+sw+a)+','+(hj+10),jaRd[2]);M.set((hi+sw-2)+','+(hj+11),jaRd[1]);M.set((hi+sw+2)+','+(hj+11),jaRd[1]);for(let a=-1;a<=1;a++)M.set((hi+sw+a)+','+(hj+12),jaRd[1]);jaD(c,g,M);c.restore();}}
  /* a tennis ball on the rim that bounces at every merge */
  const ba=jaAg('merge'),bh=ba<1.1?Math.round(Math.abs(Math.sin(ba/1.1*Math.PI*2))*(1-ba/2.2)*(JAS.e.merge&&JAS.e.merge.l>=6?18:11)):0,B=new Map(),bi=n-34;jD(B,bi,-4-bh,3.3,['#6f9a12','#a6d41c','#d4f04a','#f4ffb0']);for(const[a,b]of[[-2,-1],[-1,0],[0,0],[1,0],[2,-1]])B.set((bi+a)+','+(-4-bh+b+ (a===0?1:0)),'#ffffff');jaD(c,g,B);};
JAB.kennel=knBack;JAF.kennel=knFront;

/* ---------- Quarry: a cliff of banded rock behind the jar with gems that glint, a timber headframe whose pulley wheel turns at each drop and lowers a bucket, a lantern on its beam, a mine cart of rocks on the rim that jolts when a merge breaks rocks; timber props down both sides ---------- */
const QRS=['#5a3a26','#7a4a2a','#9c6233','#c08040','#d9a35c','#e8c48a'],QRG=['#3b3542','#5f5a6b','#8f889b','#b4afbb'],
 qrH=(g,i)=>{const{n}=g,e=Math.min(i+6,n+6-i)/(n+12);return Math.round(8+Math.min(1,e*5)*(14+9*Math.sin(i*.061+1.3)+5*Math.sin(i*.17+.4)+2*Math.sin(i*.53)));}, /* the cliff's height at column i */
 qrBack=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n,nh}=g,T=RMO?0:t,W=JA.w,hi=Math.round(n*.2);
  jaK(c,g,'r1qrb',-7,-52,n+14,nh+52,k=>{const M=new Map();
   /* the quarry wall: four cut benches stepping back, each face banded with drill marks, light ledges, rubble on the ledges, a ladder, gems */
   const TR=[[0,8],[9,15],[20,22],[32,29]],tw=k=>Math.round(TR[k][0]*n/133);for(let k=0;k<4;k++){const a0=-6+tw(k),a1=n+6-tw(k),top=-TR[k][1]-(k===3?0:0),bot=k?-TR[k-1][1]-1:-1;for(let i=a0;i<=a1;i++)for(let j=top;j<=bot;j++){const d=j-top,band=Math.floor((j+80)/3)%3;const sk=k<2?0:1,Rk=k<2?QRS:['#6e4a30','#93633e','#b98a55','#d4aa6c','#e6c793','#f4e0b8'];let col=d===0?Rk[5]:d===1?Rk[4]:band===0?Rk[3-sk+sk]:band===1?Rk[4]:Rk[2+sk];if(d===2)col=Rk[2];if(i===a0||i===a0+1)col=Rk[5];if(i===a1||i===a1-1)col=Rk[1];if(d>2&&(i*3+k*7)%9===0&&d<6)col=Rk[1];if(d>2&&(i*3+k*7)%9===0&&d===6)col=Rk[2];if(hsh(i*7.3+j*3.1)<.02)col=Rk[1];M.set(i+','+j,col);}}
   for(let k=0;k<3;k++){const a0=-6+tw(k),a1=n+6-tw(k),top=-TR[k][1];for(const i0 of[a0+4+k*5,a1-10-k*3,Math.round((a0+a1)/2)+k*9-9])for(const[a,b,cl]of[[0,0,QRG[2]],[1,0,QRG[3]],[2,0,QRG[2]],[1,-1,QRG[3]],[3,0,QRG[1]],[0,-1,QRG[2]]])M.set((i0+a)+','+(top-1+b),cl);}
   for(const bi of[Math.round(n*.42),Math.round(n*.58),Math.round(n*.47)]){const bj=-TR[3][1]-1;for(const[x,y,cl]of[[0,0,'#2f7a2a'],[1,0,'#3f9a35'],[2,0,'#2f7a2a'],[0,-1,'#3f9a35'],[1,-1,'#5fb84a'],[2,-1,'#3f9a35'],[1,-2,'#8fdc6a'],[-1,0,'#2f7a2a'],[3,0,'#2f7a2a']])M.set((bi+x)+','+(bj+y),cl);}
   {const li=Math.round(n*.62),j0=-TR[1][1]-1,j1=-TR[2][1];for(let j=j1-1;j<=j0;j++){M.set(li+','+j,W[1]);M.set((li+3)+','+j,W[1]);if((j-j1)%3===0){M.set((li+1)+','+j,W[2]);M.set((li+2)+','+j,W[2]);}}}
   for(const[gi,k,col]of[[Math.round(n*.3),1,'#4dd8e8'],[Math.round(n*.52),2,'#b388eb'],[Math.round(n*.84),1,'#4dd8e8'],[Math.round(n*.7),3,'#ff6b8a'],[Math.round(n*.12),0,'#b388eb']]){const gj=-TR[k][1]+4;for(const[a,b,cc]of[[0,-1,'#ffffff'],[-1,0,col],[0,0,col],[1,0,'#2a1a3a'],[0,1,'#2a1a3a'],[1,-1,col],[-1,1,col]])M.set((gi+a)+','+(gj+b),cc);}
   /* the headframe: two splayed legs, a cross beam, a brace */
   const Wd=['#3a2014','#5a3220','#8a4f2b'];for(const s of[-1,1])for(let q=0;q<=38;q++){const x=Math.round(hi+s*(10-q*9/39)),y=-1-q;M.set(x+','+y,Wd[2]);M.set((x+s)+','+y,s<0?W[2]:Wd[1]);M.set((x-s)+','+y,s<0?Wd[1]:W[2]);}
   for(const y of[-14,-27]){const w=Math.round(10-(-y)*9/39);jR(M,hi-w,y,2*w+1,2,Wd);}jL(M,hi-9,-3,hi+7,-14,Wd[1]);jL(M,hi-8,-3,hi+8,-14,Wd[2]);jL(M,hi+7,-15,hi-6,-27,Wd[1]);jR(M,hi-3,-41,7,2,Wd);
   /* timber props down both sides */
   for(const s of[-1,1]){const i0=s<0?-5:n+1;jR(M,i0,-6,4,nh+7,W,(a,b)=>a===0?W[3]:a===3?W[1]:(b%9===0)?W[1]:W[2]);for(let b=4;b<nh;b+=24){for(let a=0;a<4;a++)M.set((i0+a)+','+b,QRG[1]);M.set((i0+1)+','+b,QRG[3]);}}
   jaCM(k,g.X,g.Y,g.Q,M,JA.o);});
  /* the pulley wheel turns a step at each drop; the bucket rides its rope */
  const ad=jaAg('drop'),rot=Math.floor((RMO?0:T*.5)+(ad<1.2?ad*6:0))%4,M=new Map(),wy=-45;
  for(let a=-7;a<=7;a++)for(let b=-7;b<=7;b++){const d=Math.hypot(a,b);if(d>7.3)continue;if(d>5.6)M.set((hi+a)+','+(wy+b),(-a-b)>3?'#8f3f22':(-a-b)<-3?'#4a1d10':'#6b2c18');else if(d<1.6)M.set((hi+a)+','+(wy+b),d<.6?JA.b[3]:JA.b[1]);}
  const an=rot*Math.PI/8;for(const o of[0,Math.PI/3,2*Math.PI/3])for(let r=2;r<=5;r++)for(const sg of[-1,1])M.set(Math.round(hi+sg*Math.cos(an+o)*r)+','+Math.round(wy+sg*Math.sin(an+o)*r),'#8f3f22');
  const by=-20+Math.round((RMO?0:Math.sin(T*.6))*4)+(ad<1.2?Math.round(Math.sin(ad/1.2*Math.PI)*-5):0);for(let j=wy;j<by;j++)M.set((hi+7)+','+j,'#d9c08a');for(let a=-3;a<=3;a++)for(let b=0;b<4;b++)M.set((hi+7+a)+','+(by+b),b===0?'#c0392b':Math.abs(a)===3?'#5e1714':b===3?'#5e1714':'#8f2a22');for(const[a,b]of[[-2,-1],[0,-1],[1,-2],[2,-1],[-1,-2]])M.set((hi+7+a)+','+(by+b),hsh(a+b)<.5?QRG[2]:QRG[3]);
  jaD(c,g,M);
  /* the lantern on the beam, its flame flickering */
  const fl=RMO?1:Math.floor(T*9)%3,Ln=new Map(),li=hi-5,lj=-12;Ln.set(li+','+lj,QRG[2]);for(let a=-1;a<=1;a++){Ln.set((li+a)+','+(lj+1),JA.b[1]);Ln.set((li+a)+','+(lj+5),JA.b[1]);}for(const a of[-1,1])for(let b=2;b<5;b++)Ln.set((li+a)+','+(lj+b),JA.b[2]);for(let b=2;b<5;b++)Ln.set(li+','+(lj+b),b===2&&fl?'#fff6b8':b===3?'#ffd43b':'#fb8500');jaD(c,g,Ln);
  if(!RMO){const _ga=c.globalAlpha;c.globalAlpha=_ga*(.16+.06*fl);c.fillStyle='#ffd43b';const G2=new Map();for(let a=-4;a<=4;a++)for(let b=-3;b<=5;b++)if(Math.hypot(a,b-1.5)<4.6&&Math.abs(a)>1)G2.set((li+a)+','+(lj+2+b),'#ffd43b');jaCM(c,g.X,g.Y,g.Q,G2,null);c.globalAlpha=_ga;}},
 qrFront=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n}=g,T=RMO?0:t,W=JA.w,ra=jaAg('rock'),sh=ra<.6&&!RMO?(Math.floor(ra*20)%2?1:-1):0,ci=n-30;
  jaK(c,g,'r1qrf',ci-6,-3,30,3,k=>{const M=new Map();for(let i=ci-5;i<=ci+22;i++){M.set(i+',-2',QRG[2]);if((i-ci)%4===0)M.set(i+',-1',W[1]);}jaCM(k,g.X,g.Y,g.Q,M,JA.o);});
  /* the mine cart full of rocks, jolting and spilling a rock when a merge breaks rocks */
  const M=new Map(),x=ci+sh,Cr=['#4a1d10','#6b2c18','#8f3f22','#b5582e'];jR(M,x,-9,16,6,Cr,(a,b)=>b===0?Cr[3]:a===0?Cr[3]:a===15?Cr[0]:b===5?Cr[0]:(a%5===0?Cr[0]:b===1?Cr[2]:Cr[1]));for(const a of[2,13])M.set((x+a)+',-7',JA.b[2]);for(let a=1;a<15;a++){const hh=1+Math.round(1.5+1.2*Math.sin(a*1.7)+hsh(a));for(let b=1;b<=hh;b++)M.set((x+a)+','+(-9-b),hsh(a*3+b)<.5?QRG[2]:hsh(a+b*5)<.5?QRG[3]:QRG[1]);}
  for(const wx of[x+3,x+12])jD(M,wx,-3,1.6,[QRG[0],QRG[1],QRG[2],QRG[3]]);
  if(ra<1.2&&!RMO){const f=ra/1.2,px=x+16+Math.round(f*6),py=-12+Math.round(f*f*14-f*6);if(py<-2)jD(M,px,py,1.2,QRG);}
  jaD(c,g,M);
  /* dust where a merge broke rocks, drifting up the cliff */
  if(ra<1.4&&JAS.e.rock&&!RMO){const D=new Map(),f=ra/1.4,e=JAS.e.rock,di=Math.round((e.x-g.X)/g.Q),dj=Math.round((e.y-g.Y)/g.Q);for(let q=0;q<18;q++){const a=q*2.4,r=3+f*10*hsh(q),i=Math.round(di+Math.cos(a)*r),j=Math.round(dj+Math.sin(a)*r*.6-f*8);D.set(i+','+j,q%3?'#d9c8b2':'#b4afbb');}const _ga=c.globalAlpha;c.globalAlpha=_ga*((1-f)*.8);jaCM(c,g.X,g.Y,g.Q,D,null);c.globalAlpha=_ga;}};
JAB.quarry=qrBack;JAF.quarry=qrFront;

/* ---------- Jester: a jester's cap rises over a harlequin valance hung across the jar; eight bells under the valance light one per drop and all ring when the Wildcard comes up; a comedy mask in the middle laughs at a Wildcard merge; harlequin pillars down the sides ---------- */
const JSP=[['#8f1d2c','#d63447','#ff6b7f'],['#a87318','#e8b72e','#ffe07a'],['#4a2470','#7b3fb0','#b388eb'],['#1b6b5f','#26a69a','#7fe0d0']],
 jsVal=g=>{const{n}=g,sw=n/8;return i=>{const k=Math.floor(i/sw),f=(i-k*sw)/sw;return{k,b:-20+Math.round(3.4*Math.sin(Math.PI*f))};};},
 jsBack=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n,m,nh}=g,T=RMO?0:t,V=jsVal(g),B=JA.b,ad=jaAg('drop'),sw=ad<.8&&!RMO?[1,0,-1,0][Math.floor(ad*10)%4]:0;
  jaK(c,g,'r1jsb',-7,-66,n+14,nh+66,k=>{const M=new Map();
   /* the cap: a gold band, three points, the outer two curling out */
   const hb=-36;for(let i=m-17;i<=m+17;i++)for(let j=hb;j<=hb+2;j++)M.set(i+','+j,j===hb?B[3]:j===hb+2?B[1]:B[2]);for(const gi of[m-11,m,m+11]){M.set(gi+','+(hb+1),gi===m?'#4dd8e8':'#ff6b7f');M.set((gi-1)+','+(hb+1),B[3]);}
   const pt=(bx,bw,cx,cy,tx,ty,R)=>{for(let q=0;q<=60;q++){const f=q/60,x=(1-f)*(1-f)*bx+2*(1-f)*f*cx+f*f*tx,y=(1-f)*(1-f)*(hb-1)+2*(1-f)*f*cy+f*f*ty,hw=bw*(1-f)+.7,dx=2*(1-f)*(cx-bx)+2*f*(tx-cx),dy=2*(1-f)*(cy-hb+1)+2*f*(ty-cy),l=Math.hypot(dx,dy),nx=-dy/l,ny=dx/l;for(let a=-hw;a<=hw;a+=.5){const i=Math.round(x+nx*a),j=Math.round(y+ny*a),sd=a*(nx<0?-1:1)*(ny<0?1:-1);M.set(i+','+j,Math.abs(a)>hw-.8?(a<0?R[2]:R[0]):((q>>2)%3===0&&f>.15?R[0]:R[1]));}}};
   pt(m-11,6,m-26,-62,m-34,-40,JSP[0]);pt(m+11,6,m+26,-62,m+34,-40,JSP[0]);pt(m,6,m-2,-50,m+2,-55,JSP[2]);
   const hb2=hb;for(let i=m-17;i<=m+17;i++)for(let j=hb2;j<=hb2+2;j++)M.set(i+','+j,j===hb2?B[3]:j===hb2+2?B[1]:B[2]);for(const gi of[m-11,m,m+11]){M.set(gi+','+(hb2+1),gi===m?'#4dd8e8':'#ff6b7f');M.set((gi-1)+','+(hb2+1),B[3]);}
   /* the valance: harlequin diamonds in two colourways, a gold rail on top, gold trim along the scallops */
   for(let i=-4;i<=n+4;i++){const ii=Math.max(0,Math.min(n,i)),v=V(ii);for(let j=-30;j<=v.b;j++){const P1=JSP[v.k%2?2:0],P2=JSP[v.k%2?3:1],d=(Math.floor((i+j+200)/4)+Math.floor((i-j+200)/4))%2,R=d?P1:P2,e=((i+j+200)%4===0||(i-j+200)%4===0);M.set(i+','+j,j>=v.b-1?(j===v.b?B[1]:B[3]):e?R[0]:((i+j)%4===1?R[2]:R[1]));}for(let j=-32;j<=-31;j++)M.set(i+','+j,j===-32?B[3]:B[1]);}
   /* tassels between the scallops */
   for(let k2=1;k2<8;k2++){const ti=Math.round(k2*n/8);for(let j=-19;j<=-15;j++)M.set(ti+','+j,j===-19?B[1]:j>-17?(j===-15?B[1]:B[3]):B[2]);M.set((ti-1)+',-15',B[2]);M.set((ti+1)+',-15',B[1]);}
   /* harlequin pillars outside the frame */
   for(const s of[-1,1]){const i0=s<0?-5:n+1;for(let a=0;a<4;a++)for(let j=-30;j<=nh;j++){const d=Math.floor((j+600)/4)%2,R=d?JSP[0]:JSP[1];M.set((i0+a)+','+j,a===0?R[2]:a===3?R[0]:R[1]);}for(let j=-30;j<=nh;j+=4)for(let a=0;a<4;a++)M.set((i0+a)+','+j,B[1]);}
   jaCM(k,g.X,g.Y,g.Q,M,JA.o);});
  /* the bells: one lit per drop since the last Wildcard, all lit and swinging when it is up */
  const q=((JAS.seq||0)%8+8)%8,M=new Map();for(let k2=0;k2<8;k2++){const v=V(Math.round((k2+.5)*n/8)),bi=Math.round((k2+.5)*n/8)+(k2===q-1||q===7?sw:0),bj=v.b+2,lit=q===7||k2<q,R=lit?[B[1],B[2],B[3],'#fff6b8']:['#5a4a5e','#7d6e82','#a093a6','#c9bfcc'];M.set(bi+','+(bj-1),'#3b2346');for(let a=-2;a<=2;a++)for(let b=0;b<3;b++){if(b===0&&Math.abs(a)>1)continue;M.set((bi+a)+','+(bj+b),a<0&&b<2?R[2]:a>1?R[0]:R[1]);}M.set((bi-1)+','+bj,R[3]);M.set(bi+','+(bj+3),R[0]);}
  /* the cap's tip bells */
  for(const[x,y]of[[m-34,-38],[m+34,-38],[m+2,-57]])jD(M,x+sw,y,2.2,[B[1],B[2],B[3],'#fff6b8']);
  jaD(c,g,M);
  /* the mask in the middle: smiling, laughing after a Wildcard merge */
  const me=JAS.e.merge,lw=me&&me.w&&jaAg('merge')<2,Mk=new Map(),mj=-27,mf=['.wwwwwww.','wwwwwwwww',lw?'wkwwwwwkw':'wkkwwwkkw',lw?'kwkwwwkwk':'wwwwwwwww','wwwwwwwww','wkwwwwwkw','wwkkkkkww','.wwkkkww.','..wwwww..'];jS(Mk,m-4,mj+(lw&&!RMO?Math.floor(T*8)%2:0),mf,{w:'#fff6e8',k:'#2a1a3a'});for(let a=-6;a<=6;a++)for(let b=-6;b<=6;b++){const d=Math.hypot(a,b*1.05);if(d>5.6&&d<=6.8)Mk.set((m+a)+','+(mj+4+b),(-a-b)>2?B[3]:B[1]);}jaD(c,g,Mk);
  if(lw&&!RMO){const C=new Map(),f=jaAg('merge')/2,cols=['#ff6b7f','#ffe07a','#b388eb','#7fe0d0','#ffffff'];for(let q2=0;q2<40;q2++){const i=Math.round(hsh(q2*3.7)*n),j=Math.round(-50+f*60*(0.6+hsh(q2*1.3)*.8)+Math.sin(T*6+q2)*1.5);C.set(i+','+j,cols[q2%5]);}jaCM(c,g.X,g.Y,g.Q,C,null);}};
JAB.jester=jsBack;JAF.jester=()=>{};

/* ---------- Relay: a grandstand full of fans behind the jar under a striped roof, a scoreboard over it counting the combo with the combo window draining under it, chequered flags; the crowd stands and cheers as a combo grows, a finish tape across the rim snaps at a combo of 4 ---------- */
const RLT=['#1b2a4a','#2b3f6b','#3f5a94'],RLS=[['#f0c08a','#d9985a'],['#c98444','#a86a32'],['#8a5a3a','#6e4420'],['#ffe0bd','#f0c08a']],RLC=['#e63946','#ffd43b','#26a69a','#7b3fb0','#3f8fdc','#fb8500','#ffffff','#5fb84a'],
 a2c=sk=>sk[0],shd=c=>'#'+c.slice(1).match(/../g).map(x=>Math.round(parseInt(x,16)*.7).toString(16).padStart(2,'0')).join(''),
 rlSt=(g,k)=>Math.round(k*4*g.n/133),
 rlTx2=(M,i,j,s,c,d)=>{for(const ch of s){const f=JFD[ch];if(f)f.forEach((r,b)=>{for(let a=0;a<3;a++)if(r[a]==='1')for(const[p,q]of[[0,0],[1,0],[0,1],[1,1]])M.set((i+a*2+p)+','+(j+b*2+q),(q===1&&d)?d:c);});i+=8;}},
 rlBack=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n,m,nh}=g,T=RMO?0:t,S=JA.s,cb=JAS.cb||0;
  jaK(c,g,'r1rlb',-7,-56,n+14,nh+56,k=>{const M=new Map();
   /* the stands: four tiers of benches stepping back */
   for(let k2=0;k2<3;k2++){const a0=-6+rlSt(g,k2),a1=n+6-rlSt(g,k2),top=-9-k2*7,bt=top+6;for(let i=a0;i<=a1;i++)for(let j=top;j<=bt;j++)M.set(i+','+j,j===bt?S[2]:j===bt-1?S[4]:j===top?RLT[2]:(i-a0)%16===0?RLT[0]:RLT[1]);}
   for(let i=-6;i<=n+6;i++)for(let j=-2;j<=-1;j++)M.set(i+','+j,j===-2?'#e63946':'#8f1d2c');for(let i=-6;i<=n+6;i+=6)M.set(i+',-2','#ffffff');
   /* the roof: posts and a striped canopy */
   const ra=-6+rlSt(g,2),rb=n+6-rlSt(g,2);for(const pi of[ra+1,rb-1,Math.round((ra+rb)/2)-22,Math.round((ra+rb)/2)+22])for(let j=-34;j<=-24;j++){M.set(pi+','+j,S[1]);M.set((pi+1)+','+j,S[2]);}
   for(let i=ra-3;i<=rb+3;i++)for(let j=-38;j<=-34;j++){const st=Math.floor((i+600)/5)%2;M.set(i+','+j,j===-38?(st?'#ff8b96':'#ffffff'):j===-34?(st?'#8f1d2c':'#c9c2b6'):st?'#e63946':'#f4f1ea');}for(let i=ra-3;i<=rb+3;i++)if((i+600)%5===2)M.set(i+',-33',Math.floor((i+600)/5)%2?'#8f1d2c':'#c9c2b6');
   /* the scoreboard on two legs over the roof */
   const sx=m-17;for(const lx of[sx+6,sx+27])for(let j=-41;j<=-39;j++){M.set(lx+','+j,S[1]);M.set((lx+1)+','+j,S[2]);}jR(M,sx-1,-55,37,16,[JA.b[1],JA.b[2],JA.b[3]]);jR(M,sx+1,-53,33,11,['#0a0a12','#141420','#1f1f30']);
   /* side posts: track red with white lane bands */
   for(const s of[-1,1]){const i0=s<0?-5:n+1;jR(M,i0,-2,4,nh+3,['#8f1d2c','#c0392b','#e8604e'],(a,b)=>(b%10<2)?(a===3?'#c9c2b6':'#ffffff'):a===0?'#e8604e':a===3?'#8f1d2c':'#c0392b');}
   jaCM(k,g.X,g.Y,g.Q,M,JA.o);});
  /* the crowd: a fan per 3 columns on each tier, standing and waving as the combo grows */
  const F=new Map(),hot=Math.min(1,cb/5);for(let k2=0;k2<3;k2++){const a0=-6+rlSt(g,k2),a1=n+6-rlSt(g,k2),top=-9-k2*7;for(let i=a0+2+(k2%2)*3;i<=a1-5;i+=6){const h=hsh(i*1.7+k2*31),up=!RMO&&(hsh(i*.3+k2)<hot||(cb===0&&hsh(i*.9+k2+Math.floor(T*.7))<.05)),jump=up&&Math.floor(T*6+h*6)%2,y=top+5-(jump?1:0),sk=RLS[Math.floor(h*4)],sh=RLC[Math.floor(hsh(i*5.1+k2)*8)],hr=['#3b2346','#8a5028','#ffd43b','#c0392b','#1a1020'][Math.floor(hsh(i*2.9+k2)*5)];
   for(let a=0;a<3;a++){F.set((i+1+a)+','+(y-5),hr);F.set((i+1+a)+','+(y-4),a===2?sk[1]:sk[0]);F.set((i+1+a)+','+(y-3),a===2?sk[1]:sk[0]);}F.set((i+1)+','+(y-4),hr);F.set((i+2)+','+(y-3),'#2a1a3a');F.set((i+3+(h<.5?0:0))+','+(y-3),a2c(sk));for(let a=0;a<5;a++){F.set((i+a)+','+(y-2),sh);F.set((i+a)+','+(y-1),a===4?shd(sh):sh);F.set((i+a)+','+y,shd(sh));}
   if(up){F.set((i-1)+','+(y-4-(jump?1:0)),sk[0]);F.set((i-1)+','+(y-3-(jump?1:0)),sh);F.set((i-1)+','+(y-2),sh);F.set((i+5)+','+(y-4-(jump?0:1)),sk[0]);F.set((i+5)+','+(y-3-(jump?0:1)),sh);F.set((i+5)+','+(y-2),sh);}}}
  jaCM(c,g.X,g.Y,g.Q,F,null);
  /* the scoreboard: COMBO and its count, the combo window draining under it */
  const sx=m-17,D=new Map(),win=JAS.cw||1,left=cb>0?Math.max(0,1-((JAS.now||0)-(JAS.lm||0))/win):0;if(cb>0){rlTx2(D,sx+8,-53,'x'+Math.min(99,cb+1),cb>=3?'#ffd43b':'#ff9f1c',cb>=3?'#e09600':'#c96a00');for(let a=0;a<Math.round(29*left);a++)D.set((sx+3+a)+',-42',left<.35?'#e63946':'#26a69a');}else{for(let a=0;a<3;a++)for(const q of[0,1])D.set((sx+12+a*4)+','+(-49+q),'#3a3a52');}
  jaCM(c,g.X,g.Y,g.Q,D,null);
  /* chequered flags waving on the roof ends */
  const Fl=new Map(),ra=-6+rlSt(g,2),rb=n+6-rlSt(g,2);for(const[px,dr]of[[ra-2,-1],[rb+2,1]]){for(let j=-50;j<=-38;j++)Fl.set(px+','+j,'#8f889b');for(let a=1;a<=9;a++)for(let b=0;b<6;b++){const w=RMO?0:Math.round(Math.sin(T*7-a*.8)*.8*(a/9)),cl=(Math.floor((a-1)/2)+Math.floor(b/2))%2?'#1a1020':'#ffffff';Fl.set((px+dr*a)+','+(-50+b+w),cl);}}jaD(c,g,Fl);},
 rlFront=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n}=g,T=RMO?0:t,me=JAS.e.merge,sn=me&&me.cb>=3&&jaAg('merge')<2.5,M=new Map();
  /* the finish tape across the rim: snaps at a combo of 4 and hangs in two halves, then is tied again */
  for(const pi of[3,n-3]){for(let j=-9;j<=-1;j++)M.set(pi+','+j,'#f4f1ea');M.set(pi+',-10','#e63946');}
  if(!sn){for(let i=4;i<n-3;i++){const sg=Math.round(Math.sin((i-4)/(n-7)*Math.PI)*2+(RMO?0:Math.sin(T*3+i*.2)*.6));M.set(i+','+(-8+sg),'#e63946');if(i%3===0)M.set(i+','+(-7+sg),'#8f1d2c');}}else{const f=Math.min(1,jaAg('merge')*3);for(const s of[-1,1]){const p0=s<0?4:n-4;for(let q=0;q<(n-7)/2;q++){const a=q/((n-7)/2),x=p0-s*q*(1-f*.85),y=-8+a*a*f*14;M.set(Math.round(x)+','+Math.round(y),'#e63946');}}}
  jaD(c,g,M);};
JAB.relay=rlBack;JAF.relay=rlFront;

/* ---------- Market: a fruit stall. A striped awning over the jar with a fluttering scalloped edge and string lights, a painted shop sign above it, crates of fruit on shelves under it, a brass scale that dips at each merge and a coin that flips up at a gold merge; green stall posts ---------- */
const MKF=[['#a34a00','#fb8500','#ffb35c'],['#8f1d2c','#e63946','#ff8b96'],['#a87318','#ffd43b','#fff6b8'],['#4a2470','#7b3fb0','#b388eb'],['#3f7a1a','#7cc242','#c4ec8a']],MKG=['#1d4a24','#2f7a2a','#3f9a35','#5fb84a'],
 mkFr=(M,i,j,R)=>{M.set(i+','+j,R[2]);M.set((i+1)+','+j,R[1]);M.set(i+','+(j+1),R[1]);M.set((i+1)+','+(j+1),R[0]);},
 mkBack=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n,m,nh}=g,T=RMO?0:t,W=JA.w;
  jaK(c,g,'r1mkb',-7,-56,n+14,nh+56,k=>{const M=new Map();
   /* the back wall: planks, then two shelves of crates heaped with fruit, price tags */
   for(let i=0;i<=n;i++)for(let j=-26;j<=-1;j++)M.set(i+','+j,i%7===0?W[1]:j%9===0?W[1]:W[2]);
   for(const[sj,off]of[[-14,0],[-2,5]]){for(let i=0;i<=n;i++){M.set(i+','+sj,W[3]);M.set(i+','+(sj+1),W[0]);}for(let i=2+off,q=0;i<n-10;i+=12,q++){const R=MKF[(q+off)%5];jR(M,i,sj-5,11,5,W,(a,b)=>b===0?W[4]:a===0?W[3]:a===10?W[1]:b===4?W[1]:(b===2?W[1]:W[2]));for(let a=1;a<10;a+=2)for(const r of[0,1])if(!(r===1&&(a===1||a===9)))mkFr(M,i+a-(r?0:0),sj-7-r*2+(a%4===1?0:0),R);if(q%2===0){jR(M,i+3,sj-3,5,3,['#c9c2b6','#f4f1ea','#ffffff']);M.set((i+4)+','+(sj-2),'#3b2346');M.set((i+5)+','+(sj-2),'#3b2346');}}}
   /* green stall posts */
   for(const s of[-1,1]){const i0=s<0?-5:n+1;jR(M,i0,-30,4,nh+31,MKG,(a,b)=>a===0?MKG[3]:a===3?MKG[0]:(b%14===0?MKG[0]:MKG[2]));}
   /* the awning: stripes fanning from the back edge to the front, a rail on top */
   for(let j=-41;j<=-31;j++){const f=(j+41)/10,a0=Math.round(6-12*f),a1=Math.round(n-6+12*f);for(let i=a0;i<=a1;i++){const x=(i-m)/(1+f*(n+12-(n-12))/(n-12)),st=Math.floor((x+300)/6)%2;M.set(i+','+j,j===-41?W[3]:st?(i<m-10&&f<.4?'#ff8b96':'#e63946'):(f<.25?'#ffffff':'#f4ecdc'));}}
   for(let i=4;i<=n-4;i++)M.set(i+',-42',W[1]);
   /* the shop sign on two posts over the awning, painted with a pear, an apple and a cherry */
   const si=m-20;for(const px of[si+6,si+34])for(let j=-46;j<=-43;j++){M.set(px+','+j,W[1]);M.set((px+1)+','+j,W[3]);}jR(M,si,-53,41,8,W,(a,b)=>b===0||a===0?W[4]:b===7||a===40?W[1]:b===1||a===1||b===6||a===39?W[0]:'#f4e4c4');
   for(const[ox,R,st]of[[10,MKF[4],1],[19,MKF[1],1],[28,MKF[1],0]]){const fx=si+ox,fy=-50;if(st){jD(M,fx,fy+1,2.3,['#3b2346',R[0],R[1],R[2]]);M.set(fx+','+(fy-2),'#6e4420');M.set((fx+1)+','+(fy-2),MKG[3]);}else{jD(M,fx-1,fy+2,1.5,['#3b2346',R[0],R[1],R[2]]);jD(M,fx+2,fy+2,1.5,['#3b2346',R[0],R[1],R[2]]);jL(M,fx-1,fy,fx+1,fy-2,MKG[1]);jL(M,fx+2,fy,fx+1,fy-2,MKG[1]);}}
   jaCM(k,g.X,g.Y,g.Q,M,JA.o);});
  /* the scalloped edge, fluttering, with string lights twinkling along it */
  const V=new Map(),fl=RMO?0:Math.floor(T*2.2)%2;for(let i=-6;i<=n+6;i++){const sc=Math.floor((i+600)/6),f=((i+600)%6)/6,dp=Math.round(Math.sin(f*Math.PI)*2.4+(fl&&sc%2?1:0)),st=sc%2;for(let j=-30;j<=-28+dp;j++)V.set(i+','+j,j===-30?(st?'#8f1d2c':'#c9bfa8'):st?'#e63946':'#f4ecdc');}
  for(let i=-3;i<=n+3;i+=5){const on=RMO||Math.floor(T*3+i*.37)%3>0;V.set(i+',-31','#3b2346');V.set(i+',-32',on?['#ffd43b','#ff6b8a','#4dd8e8','#9bdc5a'][(i/5|0)%4]:'#6e6478');}
  jaD(c,g,V);
  /* the brass scale: dips at each merge, one pan heavier */
  const am=jaAg('merge'),tp=RMO?0:am<1.4?Math.round(Math.sin(am*9)*(1-am/1.4)*4):Math.round(Math.sin(T*.9)*.5),S=new Map(),B=JA.b,si=n-22;for(let j=-27;j<=-22;j++)S.set(si+','+j,B[1]);for(let a=-8;a<=8;a++)S.set((si+a)+','+(-21+Math.round(a/8*tp)),B[2]);S.set(si+',-21',B[3]);
  for(const s of[-1,1]){const px=si+s*8,py=-21+s*tp;for(let b=1;b<5;b++)S.set((px+(b<3?-s:0))+','+(py+b),B[1]);for(let a=-3;a<=3;a++)S.set((px+a)+','+(py+5),a<0?B[3]:B[2]);for(let a=-2;a<=2;a++)S.set((px+a)+','+(py+6),B[1]);}
  mkFr(S,si-9,-17+(-tp),MKF[1]);mkFr(S,si+7,-17+tp,MKF[2]);mkFr(S,si+9,-17+tp,MKF[0]);jaD(c,g,S);
  /* a coin flips up out of the stall at a gold merge */
  const me=JAS.e.merge;if(me&&me.g&&am<1.1&&!RMO){const f=am/1.1,C=new Map(),ci=m+Math.round((me.x-(L+Rw)/2)/g.Q*.3),cj=-8-Math.round(Math.sin(f*Math.PI)*24),w=[4,2,0,2][Math.floor(am*14)%4];for(let a=-w;a<=w;a++)for(let b=-4;b<=4;b++){if(Math.abs(a)===w&&w>1&&Math.abs(b)>2)continue;if(Math.abs(b)===4&&Math.abs(a)>=w-1&&w>1)continue;C.set((ci+a)+','+(cj+b),a===-w?B[4]:a===w&&w?B[1]:Math.abs(b)===4?B[1]:(w>2&&Math.abs(a)<2&&Math.abs(b)<3)?B[3]:B[2]);}if(!w)for(let b=-4;b<=4;b++)C.set(ci+','+(cj+b),B[2]);jaD(c,g,C);const Sp=new Map();for(let q=0;q<6;q++){const an=q*1.047+am*4,r=6+f*6;if(Math.floor(am*10+q)%2)Sp.set(Math.round(ci+Math.cos(an)*r)+','+Math.round(cj+Math.sin(an)*r),q%2?'#fff6b8':'#ffd43b');}jaCM(c,g.X,g.Y,g.Q,Sp,null);}};
JAB.market=mkBack;JAF.market=()=>{};

/* ---------- Graft: an apple tree and a cherry tree stand either side of the jar and their boughs arch over it to meet in a graft bound with raffia; apple blossom and an apple on the left, cherry blossom and cherries on the right, both at the union; leaves rustle, petals drift, a merge shakes petals loose from the graft ---------- */
const GFB=[['#3d3530','#5e544c','#867a6e','#a89c8e'],['#4a1d18','#6e2c22','#94402e','#b8604a']],GFL=[['#1f5a22','#2f7a2a','#4f9e3a','#86cc5a'],['#18452a','#246b3c','#2f8a4a','#5fb86a']],
 gfBz=(f,a,b,c)=>(1-f)*(1-f)*a+2*(1-f)*f*b+f*f*c,
 gfBld=(k,g,fr)=>{const{n,m,nh}=g,M=new Map(),B=new Map(),cl=[],fl=[];
  for(const s of[-1,1]){const R=GFB[s<0?0:1],ti=s<0?-4:n+4,ux=m+s*1;
   for(let j=-6;j<=nh;j++)for(let a=-2;a<=2;a++)M.set((ti+a)+','+j,a===-2?R[3]:a===2?R[0]:(s>0&&(j%5===0)&&a!==0)?R[0]:(j*7+a*3)%11===0?R[1]:R[2]);
   for(let q=0;q<=80;q++){const f=q/80,x=gfBz(f,ti,s<0?14:n-14,ux),y=gfBz(f,-6,-56,-40),w=3.6-1.8*f;for(let a=-w;a<=w;a+=.5){const i=Math.round(x),j=Math.round(y+a);M.set(i+','+j,a<-w*.4?R[3]:a>w*.4?R[0]:R[2]);}if(q%6===3&&f<.95){cl.push([Math.round(x),Math.round(y)-3,s,f]);if(q%12===3)cl.push([Math.round(x+s*2),Math.round(y)+3,s,f]);}}
   for(const[f0,dy,len]of[[.3,1,10],[.55,1,8],[.7,-1,7]]){const x0=gfBz(f0,ti,s<0?14:n-14,ux),y0=gfBz(f0,-6,-56,-40);for(let q=0;q<len;q++){const i=Math.round(x0+s*q*.9),j=Math.round(y0+dy*q*.6+(dy>0?q*q*.04:0));M.set(i+','+j,R[1]);M.set(i+','+(j+1),R[0]);}cl.push([Math.round(x0+s*len*.9),Math.round(y0+dy*len*.6+(dy>0?len*len*.04:0)),s,f0]);}}
  /* leaf clusters: apple round and lighter on the left, cherry darker on the right, blossom on both */
  for(const[ci,cj,s,f]of cl){const L2=GFL[s<0?0:1],r=4.2+hsh(ci*1.3+cj)*2;for(let a=-6;a<=6;a++)for(let b=-5;b<=5;b++){const d=Math.hypot(a*.85,b);if(d>r+(hsh(a*3.1+b*7.3+ci+fr*.7)<.3?.8:0))continue;const l=(-a*.5-b*.85)/r,i=ci+a,j=cj+b-1;if(M.has(i+','+j)&&d>r*.5)continue;let c2=l>.45?L2[3]:l>0?L2[2]:l>-.45?L2[1]:L2[0];if(hsh(i*5.7+j*2.3)<.035&&l>-.3)fl.push([i,j,s]);if(s>0&&(i+j+fr)%5===0&&l<0)c2=L2[0];B.set(i+','+j,c2);}}
  for(const[k2,v]of B)M.set(k2,v);
  for(const[i,j,s]of fl){const P=s<0?['#ffd1dc','#ffffff']:['#ff6b96','#ffb3c8'];for(const[a,b]of[[-1,0],[1,0],[0,-1],[0,1]])M.set((i+a)+','+(j+b),(a+b)>0?P[0]:P[1]);M.set(i+','+j,'#ffd43b');}
  /* the fruit: an apple on the left, a pair of cherries on the right */
  {const ax=Math.round(gfBz(.42,-4,14,m-1)),ay=Math.round(gfBz(.42,-6,-56,-40))+6;jL(M,ax,ay-4,ax,ay-2,GFB[0][1]);jD(M,ax,ay,2.4,['#8f1d2c','#c0392b','#e63946','#ff8b96']);M.set((ax+1)+','+(ay-3),GFL[0][3]);
   {const bx=Math.round(gfBz(.75,-4,14,m-1)),by=Math.round(gfBz(.75,-6,-56,-40))+6;jL(M,bx,by-4,bx,by-2,GFB[0][1]);jD(M,bx,by,2.2,['#5c6e12','#8fb21c','#b8d83a','#e6f59a']);}
   {const bx=Math.round(gfBz(.72,n+4,n-14,m+1)),by=Math.round(gfBz(.72,-6,-56,-40))+5;jL(M,bx,by-4,bx-2,by,GFL[1][1]);jL(M,bx,by-4,bx+2,by+1,GFL[1][1]);jD(M,bx-2,by+1,1.6,['#5e0f1c','#a3122e','#e0244a','#ff7090']);jD(M,bx+2,by+2,1.6,['#5e0f1c','#a3122e','#e0244a','#ff7090']);}
   const cx2=Math.round(gfBz(.45,n+4,n-14,m+1)),cy=Math.round(gfBz(.45,-6,-56,-40))+5;jL(M,cx2,cy-4,cx2-2,cy,GFL[1][1]);jL(M,cx2,cy-4,cx2+2,cy+1,GFL[1][1]);jD(M,cx2-2,cy+1,1.6,['#5e0f1c','#a3122e','#e0244a','#ff7090']);jD(M,cx2+2,cy+2,1.6,['#5e0f1c','#a3122e','#e0244a','#ff7090']);}
  /* the graft: raffia wrapped round the union, a dab of wax */
  for(let a=-4;a<=4;a++)for(let b=-3;b<=2;b++){if(Math.abs(a)===4&&Math.abs(b)>1)continue;M.set((m+a)+','+(-40+b),(a+b+20)%3===0?'#a8864a':b===-3?'#fff1c8':'#e8cf8a');}M.set(m+',-41','#c0392b');M.set((m+1)+',-41','#e63946');M.set(m+',-40','#8f1d2c');
  jaCM(k,g.X,g.Y,g.Q,M,JA.o);},
 gfBack=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n,m,nh}=g,T=RMO?0:t,fr=RMO?0:Math.floor(T*1.4)%2;
  jaK(c,g,'r1gfb'+fr,-8,-60,n+16,nh+60,k=>gfBld(k,g,fr));
  /* petals drifting down, and a burst of them from the graft at a merge */
  if(RMO)return;const P=new Map(),am=jaAg('merge'),me=JAS.e.merge;for(let q=0;q<7;q++){const ph=(T*.09+hsh(q*3.3))%1,i=Math.round(hsh(q*7.1)*n+Math.sin(T*1.3+q)*3+ph*8),j=Math.round(-46+ph*44);P.set(i+','+j,q%2?'#ff8fab':'#ffffff');if(Math.floor(T*4+q)%2)P.set((i+1)+','+j,q%2?'#ffc2d4':'#ffd1dc');}
  if(am<1.6){const f=am/1.6,nb=me&&me.l>=6?22:12;for(let q=0;q<nb;q++){const a=hsh(q*1.9)*Math.PI*2,r=f*(6+hsh(q*4.1)*12),i=Math.round(m+Math.cos(a)*r*1.4),j=Math.round(-40+Math.sin(a)*r*.6+f*f*14);P.set(i+','+j,q%3?'#ff8fab':'#ffffff');}}
  jaCM(c,g.X,g.Y,g.Q,P,'#c94466');};
JAB.graft=gfBack;JAF.graft=()=>{};

/* ---------- Blender: the jar is the blender's jug on a chunky red motor base (its buttons light, the dial turns and the base buzzes at a merge), a handle on its side, measuring marks and turning blades inside; behind it a tiled kitchen wall with a shelf (smoothie, fruit bowl, honey, squeezer) and utensils swinging on a rail; a merge splashes juice up the glass ---------- */
const BLR=['#5e1714','#a3241d','#d9483b','#f07a6a'],BLS=['#3b3542','#6b6476','#9a93a5','#c9c3d1','#ecebf0'],
 blBack=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n,m,nb,nh}=g,T=RMO?0:t,W=JA.w;
  jaK(c,g,'r1blb',-8,-44,n+16,nh+44,k=>{const M=new Map();
   /* an arched alcove of subway tiles, mint and white, in a white painted arch */
   const a0=Math.round(n*.06),a1=n-a0,at=i=>-13-Math.round(25*Math.sqrt(Math.max(0,1-((i-m)/(m-a0+.5))**2)));
   for(let i=a0-2;i<=a1+2;i++){const tp=at(Math.max(a0,Math.min(a1,i)));for(let j=tp-2;j<=-1;j++){const inn=i>=a0&&i<=a1&&j>=tp;if(inn){const r=Math.floor((j+440)/4),o=r%2?3:0,tx=(i+o+600)%6,ty=(j+440)%4;M.set(i+','+j,tx===0||ty===0?'#9ccfc4':(r+Math.floor((i+o+600)/6))%5===0?'#c7f0e6':ty===1&&tx<3?'#ffffff':'#e6f7f2');}else M.set(i+','+j,j<tp-1||i<a0-1?'#ffffff':'#d9d2e0');}}
   /* the shelf and what stands on it */
   const sj=-12;for(let i=4;i<=n-4;i++){M.set(i+','+sj,W[3]);M.set(i+','+(sj+1),W[1]);}for(const bi of[10,n-10])for(let b=2;b<5;b++)M.set(bi+','+(sj+b-(b>3?1:0)),W[1]);
   {const x=14;for(let a=0;a<6;a++)for(let b=1;b<=9;b++)M.set((x+a)+','+(sj-b),a===0||a===5?'#c9eef7':b>6?'#ffd1dc':b>2?'#ff8fab':'#ff6b96');for(let a=1;a<5;a++)M.set((x+a)+','+(sj-9),'#fff1f5');jL(M,x+4,sj-9,x+6,sj-14,'#ffffff');jL(M,x+5,sj-9,x+7,sj-14,'#4dd8e8');}
   {const x=Math.round(n*.3);for(let a=-6;a<=6;a++)for(let b=0;b<4;b++)if(Math.abs(a)<=6-b)M.set((x+a)+','+(sj-1-b),b===3?'#7fd1ff':a<0?'#5ab0f0':'#3f8fdc');jD(M,x-3,sj-6,2.2,MKF[1].concat([])); jD(M,x+2,sj-6,2.2,MKF[2]);jD(M,x,sj-8,2,MKF[0]);}
   {const x=Math.round(n*.62);for(let a=0;a<7;a++)for(let b=1;b<=8;b++)M.set((x+a)+','+(sj-b),a===0?'#ffd86b':a===6?'#c98a00':b===8?'#f0f0f0':b===7?'#c9c3d1':'#f5b31a');for(let a=1;a<6;a++)M.set((x+a)+','+(sj-4),'#fff6e8');M.set((x+3)+','+(sj-4),'#e09600');}
   {const x=n-24;for(let a=-4;a<=4;a++)M.set((x+a)+','+(sj-1),BLS[2]);for(let a=-3;a<=3;a++)M.set((x+a)+','+(sj-2),BLS[3]);for(let b=3;b<=6;b++)for(let a=-1-Math.floor((6-b)/2);a<=1+Math.floor((6-b)/2);a++)M.set((x+a)+','+(sj-b),(a+b)%2?'#ffd43b':'#e8b72e');}
   /* the utensil rail */
   
   /* the motor base under the jug: red, rounded, a steel band, feet */
   const b0=nb+1;for(let j=b0;j<=nh;j++){const d=j-b0,ins=Math.min(d,3),a0=-3+ins,a1=n+3-ins;for(let i=a0;i<=a1;i++)M.set(i+','+j,j===b0?BLS[3]:j===b0+1?BLS[2]:i<=a0+1?BLR[3]:i>=a1-1?BLR[0]:d===2?BLR[3]:d===3&&i%9<5?BLR[3]:BLR[2]);}for(const fi of[2,n-6])for(let a=0;a<5;a++){M.set((fi+a)+','+(nh+1),'#2a1a2a');}
   /* the handle on the right: a loop in the jug's frame colours */
   const hf=jaF(1),he=jaE(1),h0=Math.round(nb*.14),h1=Math.round(nb*.6);for(let j=h0;j<=h1;j++){const e=j<h0+3||j>h1-3;for(let a=1;a<=6;a++){if(!e&&a<3)continue;const ed=a===6||j===h1||(!e&&a===3);M.set((n+a)+','+j,ed?he:(!e&&a===4)||j===h0?'#ffffff':(!e&&a===5&&(j-h0)%4===0)?he:hf);}}
   jaCM(k,g.X,g.Y,g.Q,M,JA.o);});
  /* utensils on the rail, swinging */
  const U=new Map(),sw=RMO?0:Math.round(Math.sin(T*1.3)*1.2);let q=0;for(const ui of[Math.round(n*.42),Math.round(n*.48),Math.round(n*.54)]){const s2=q%2?-sw:sw;U.set(ui+',-30',BLS[1]);for(let b=1;b<=8;b++)U.set((ui+Math.round(s2*b/9))+','+(-30+b),q===1?W[2]:BLS[3]);const ex=ui+s2,ey=-21;U.set((ui-1)+',-31',BLS[2]);U.set((ui+1)+',-31',BLS[2]);if(q===0){for(const[a,b]of[[-1,0],[1,0],[-2,1],[2,1],[-2,2],[2,2],[-1,3],[1,3],[0,4],[0,1],[0,2],[0,3]])U.set((ex+a)+','+(ey+b),BLS[(a+b)%2?2:3]);}else if(q===1){for(let a=-2;a<=2;a++)for(let b=0;b<4;b++)U.set((ex+a)+','+(ey+b),b===0?W[3]:a===2?W[1]:W[2]);}else{for(let a=-2;a<=2;a++)for(let b=0;b<3;b++)if(!(b===2&&Math.abs(a)===2))U.set((ex+a)+','+(ey+b),a<0?BLS[4]:BLS[2]);}q++;}jaD(c,g,U);
  /* the base's face: three buttons (the lit one moves at each merge), a speed dial, buzzing at a merge */
  const am=jaAg('merge'),bz=am<.7&&!RMO?(Math.floor(am*30)%2):0,b0=nb+1,P=new Map(),lit=((JAS.e.merge?Math.round(JAS.e.merge.t*7):0)%3+3)%3;for(let q2=0;q2<3;q2++){const bi=m-20+q2*8+bz,bj=b0+4;for(let a=0;a<6;a++)for(let b=0;b<4;b++)P.set((bi+a)+','+(bj+b),q2===lit?(b===0?'#fff6b8':'#ffd43b'):(b===0?BLS[3]:BLS[2]));}
  {const di=m+14+bz,dj=b0+6,an=(am<1?am*12:0)+(RMO?0:T*.4);jD(P,di,dj,3.6,BLS);for(const r of[1,2,3])P.set(Math.round(di+Math.cos(an)*r)+','+Math.round(dj+Math.sin(an)*r),'#2a1a3a');for(let q3=0;q3<5;q3++){const a2=Math.PI*(.8+q3*.35);P.set(Math.round(di+Math.cos(a2)*5)+','+Math.round(dj+Math.sin(a2)*5),q3<=Math.min(4,(JAS.cb||0))?'#ffd43b':BLS[1]);}}
  jaD(c,g,P);},
 blFront=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n,m,nb}=g,T=RMO?0:t,am=jaAg('merge'),me=JAS.e.merge;
  /* measuring marks up the left of the glass, cached */
  jaK(c,g,'r1blm',2,0,14,nb,k=>{const M=new Map();for(let q=1;q<8;q++){const j=nb-Math.round((nb-2)*q/8);for(let a=0;a<(q%2?3:6);a++)M.set((3+a)+','+j,'#3b234666');if(q%2===0)jTx(M,10,j-2,String(q/2),'#3b234666');}jaCM(k,g.X,g.Y,g.Q,M,null);});
  /* the blades turning at the floor, faster after a merge */
  const sp=RMO?0:T*(am<1.2?14:4),B=new Map(),hj=nb-3;for(let b=0;b<3;b++)B.set(m+','+(hj+b),BLS[1]);for(const o of[0,Math.PI/2]){const e=Math.cos(sp+o),len=Math.round(Math.abs(e)*9);for(let a=1;a<=len;a++)B.set((m+Math.sign(e)*a)+','+(hj+(Math.sin(sp+o)>0?(a>5?-1:0):(a>5?1:0))),a===len?BLS[2]:BLS[3]);}jD(B,m,hj,1.4,BLS);jaD(c,g,B);
  /* juice splashing up the glass from a merge */
  if(me&&am<1.2&&!RMO){const S=new Map(),f=am/1.2,ci=Math.round((me.x-g.X)/g.Q),cj=Math.round((me.y-g.Y)/g.Q),R=MKF[[1,1,3,3,2,0,0,4,4,2,1][me.l]||0];for(let q=0;q<14;q++){const a=-Math.PI/2+(hsh(q*2.7)-.5)*2.2,v=8+hsh(q*1.9)*10,x=ci+Math.cos(a)*v*f,y=cj+Math.sin(a)*v*f+f*f*16;S.set(Math.round(x)+','+Math.round(y),q%3?R[1]:R[2]);}const _ga=c.globalAlpha;c.globalAlpha=_ga*(1-f*.6);jaCM(c,g.X,g.Y,g.Q,S,null);c.globalAlpha=_ga;}};
JAB.blend=blBack;JAF.blend=blFront;

/* ---------- Seesaw: the jar rides a wooden see-saw plank (tipped by the lean, red seats, steel handles, a spirit level that goes green while level) on a blue steel A-frame in a sandpit; behind the jar a park: a hill and hedge, an oak on the left, a lamp post on the right, and a sparrow that hops to the high end ---------- */
const SSB=['#173a6b','#2456a0','#3f7fd0','#7fb3f0'],SSG=['#2f6a22','#4a8f2e','#6db33f','#9bd46a'],
 ssBack=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n,m}=g,T=RMO?0:t,B=JA.b,o=Math.max(-1,Math.min(1,JAS.ss||0)),lv=Math.abs(o)<.15,py=-30;
  /* the stand: a brass column on a stepped stone plinth on the rim, a crest on top */
  jaK(c,g,'r1ssb2',m-14,-36,29,36,k=>{const M=new Map(),S=JA.s;for(let j=-6;j<=-1;j++){const w=j>-3?11:j>-5?8:6;for(let a=-w;a<=w;a++)M.set((m+a)+','+j,j===-6||j===-4||j===-2?S[4]:a===w?S[1]:a<-w+2?S[3]:S[2]);}
   for(let j=py+3;j<=-7;j++){const w=(j-py)%9===0?3:2;for(let a=-w;a<=w;a++)M.set((m+a)+','+j,a===-w?B[4]:a===w?B[1]:a<0?B[3]:B[2]);}
   for(let a=-3;a<=3;a++)for(let b=0;b<3;b++)M.set((m+a)+','+(py+b),b===0?B[4]:a===3?B[1]:B[2]);
   jaCM(k,g.X,g.Y,g.Q,M,JA.o);});
  /* the beam tips with the jar's lean; pans hang plumb on chains, the heavy one carries the bigger heap */
  const P=new Map(),bw=46,ang=o*.16,ex=s2=>[Math.round(m+s2*Math.cos(ang)*bw),Math.round(py-1+s2*Math.sin(ang)*bw)];
  for(let q=-bw;q<=bw;q++){const x=Math.round(m+Math.cos(ang)*q),y=Math.round(py-1+Math.sin(ang)*q),tap=1+Math.round((1-Math.abs(q)/bw)*1);for(let b=-tap;b<=tap-1;b++)P.set(x+','+(y+b),b===-tap?B[4]:b===tap-1?B[1]:B[2]);}
  for(const s2 of[-1,1]){const[x,y]=ex(s2);jD(P,x,y,1.6,[B[0],B[1],B[3],B[4]]);for(let q=2;q<=12;q++)for(const sd of[-1,1])P.set((x+sd*Math.round(8*q/12))+','+(y+q),q%2?'#8f889b':'#5f5a6b');
   const pj=y+13;for(let a=-9;a<=9;a++){M2(P,x+a,pj,a<-5?B[4]:a>5?B[1]:B[3]);if(Math.abs(a)<8)M2(P,x+a,pj+1,a>3?B[0]:B[1]);if(Math.abs(a)<5)M2(P,x+a,pj+2,B[0]);}
   const heavy=s2*o>.08,hn=heavy?3:s2*o<-.08?1:2,FR=[MKF[1],MKF[0],MKF[2],MKF[3]];for(let q=0;q<hn;q++){const fx=x+(q-(hn-1)/2)*6,fy=pj-3-(q===1&&hn===3?4:0);jD(P,Math.round(fx),fy,2.8,['#3b2346'].concat(FR[(q+(s2>0?1:0))%4]));}}
  jaD(c,g,P);
  /* the dial at the pivot: a green middle band, a needle that follows the lean, sparkles while level */
  const D=new Map(),dj=py+12;for(let a=-7;a<=7;a++)for(let b=-7;b<=0;b++){const d=Math.hypot(a,b);if(d>7.3)continue;const an=Math.atan2(-b,a);D.set((m+a)+','+(dj+b),d>6.2?B[2]:Math.abs(an-Math.PI/2)<.32?'#7ee081':Math.abs(an-Math.PI/2)<.9?'#ffe07a':'#ff8b96');}for(let a=-7;a<=7;a++)D.set((m+a)+','+(dj+1),B[1]);
  const na=Math.PI/2-o*1.3;for(let r=0;r<=6;r+=.5)D.set(Math.round(m+Math.cos(na)*r)+','+Math.round(dj-Math.sin(na)*r),'#2a1a3a');D.set(m+','+dj,B[4]);jaD(c,g,D);
  if(lv&&!RMO){const Z=new Map(),ph=Math.floor(T*6)%4;for(const[a,b]of[[-10,-4],[10,-5],[-8,-9],[8,-10]]){if((a+b+ph)%2)continue;Z.set((m+a)+','+(dj+b),'#ffffff');Z.set((m+a+1)+','+(dj+b),'#c8ffd4');Z.set((m+a-1)+','+(dj+b),'#c8ffd4');Z.set((m+a)+','+(dj+b-1),'#c8ffd4');Z.set((m+a)+','+(dj+b+1),'#c8ffd4');}jaCM(c,g.X,g.Y,g.Q,Z,null);}};
const M2=(M,i,j,c)=>M.set(i+','+j,c);
JAB.see=ssBack;
/* the see-saw itself, under the jar (the engine lifts this jar by JY to make room) */
function jaSs(c,L,Rw,bot,H,o,t,u){const g=jaG(L,Rw,bot-40,bot,H,u),Q=g.Q,X=L-6,n=Math.round((Rw-L+12)/Q),m=Math.round(n/2),Y=bot+6,nh=Math.round((H-Y)/Q)+1,T=RMO?0:t,W=JA.w,lv=Math.abs(o)<.15,M=new Map(),tl=j=>Math.round(Math.max(-1,Math.min(1,o))*3*j/m); /* v1.143 (the user): the heavy side goes down */
 /* the sandpit and the A-frame */
 for(let i=-10;i<=n+10;i++)for(let j=nh-1;j<=nh+1;j++)M.set(i+','+j,j===nh-1?'#f5dca0':(i+j)%4===0?'#c9a46a':'#e8c88a');
 for(let j=4;j<=nh-1;j++){const w=Math.round((j-4)*1.3)+2;for(let a=-w;a<=w;a++){const e=Math.abs(a)>=w-2;if(!e&&j!==nh-4)continue;M.set((m+a)+','+j,j===nh-4&&!e?SSB[1]:a<0?(Math.abs(a)===w?SSB[3]:SSB[2]):(Math.abs(a)===w?SSB[0]:SSB[1]));}}for(let a=-3;a<=3;a++){M.set((m+a)+',3',SSB[2]);M.set((m+a)+',4',SSB[1]);}
 /* the plank, tipped by the lean, with bolts, red seats and steel handles at the ends */
 for(let i=-8;i<=n+8;i++){const d=tl(i-m);for(let b=0;b<5;b++)M.set(i+','+(d+b),b===0?W[4]:b===4?W[0]:b===3?W[1]:(i%14===0?W[1]:b===1?W[3]:W[2]));if(i%14===7)M.set(i+','+(2+d),JA.s[3]);}
 for(const s of[-1,1]){const ei=s<0?-6:n+6,d=tl(ei-m);for(let a=-4;a<=4;a++){M.set((ei+a)+','+(d-1),jaRd[2]);M.set((ei+a)+','+(d-2),a===-4||a===4?jaRd[1]:jaRd[3]);}const hi=ei-s*7;for(let b=1;b<=7;b++){M.set(hi+','+(tl(hi-m)-b),JA.s[2]);M.set((hi+s)+','+(tl(hi-m)-b),JA.s[1]);}for(let a=-1;a<=3;a++)M.set((hi+s*a)+','+(tl(hi-m)-7),JA.s[3]);}
 /* the spirit level (v1.143, the user's ask: big enough to read the weight at a glance): a brass housing across the middle of the plank, its vial tipping with it; the bubble drifts to the high side, green when level, amber, then red */
 const sl=m-11,ok=lv?0:Math.abs(o)<.4?1:2,VC=[['#4cd964','#c8ffd4','#2f9e4a'],['#ffd43b','#fff6b8','#c98a00'],['#e63946','#ffb3b8','#a3202c']][ok],bx=m-Math.round(Math.max(-1,Math.min(1,o*2))*7);
 for(let a=0;a<=22;a++){const i=sl+a,d=tl(i-m),e=a===0||a===22;M.set(i+','+d,e?JA.b[1]:JA.b[4]);M.set(i+','+(d+4),JA.b[1]);for(let r=1;r<=3;r++)M.set(i+','+(d+r),e?JA.b[2]:a===1||a===21?JA.b[3]:r===1?'#e6f7c4':'#c4ec8a');}
 for(const q of[-3,3])for(let r=1;r<=3;r++)M.set((m+q)+','+(tl(q)+r),JA.b[1]);
 for(let a=-1;a<=1;a++){const d=tl(bx+a-m);M.set((bx+a)+','+(d+1),a?VC[0]:VC[1]);M.set((bx+a)+','+(d+2),a?VC[2]:VC[0]);}
 jaCM(c,X,Y,Q,M,JA.o);
 if(lv&&!RMO&&Math.floor(T*3)%3===0){const Sp=new Map(),d=tl(0);Sp.set(m+','+(d-1),'#ffffff');Sp.set(m+','+(d-2),'#c8ffd4');jaCM(c,X,Y,Q,Sp,null);}};

/* ---------- Hourglass: turned wooden posts with brass caps and bands either side of the jar, and over the rim a winged hourglass in brass (tempus fugit) whose own sand runs down and turns over; its wings catch a glint; a drop shakes sand loose from the neck. The pinched glass stays the jar's own (draw.js) ---------- */
const HGB=['#5c3d0e','#8a5a12','#c08a24','#e8b94a','#fff0b0'],
 hgCrest=(M,m)=>{const B=HGB,cy=-28;
  /* wings: three rows of feathers fanning out and down from the glass */
  for(const s of[-1,1]){for(let r=0;r<3;r++){const nf=[6,5,4][r],len=[40,29,18][r];for(let f=0;f<nf;f++){const a=(-.5+f*(1/(nf-1)))*.75-.2,L2=len-f*(r?2:3.2)+(r===0?0:0),x0=m+s*9,y0=cy-4+r*3,dx=Math.cos(a),dy=Math.sin(a);for(let q=0;q<L2;q+=.5){const i=Math.round(x0+s*dx*q),j=Math.round(y0+dy*q*.55+q*q*.004*(f+1)+f*1.3),tp=L2-q;for(const w of[0,1,2,3]){if(tp<1.2&&(w===0||w===3))continue;if(tp<2.4&&w===3)continue;const k2=i+','+(j+w);if(w===3&&M.has(k2))continue;M.set(k2,w===3?B[0]:w===2?(f%2?B[2]:B[1]):w===1?(r===2?B[3]:f%2?B[3]:B[2]):(r===2?B[4]:B[3]));}}}}}
  /* the hourglass: two bars, two posts, the glass */
  for(let a=-8;a<=8;a++){for(const j of[-43,-42,-15,-14])M.set((m+a)+','+j,j===-43||j===-15?B[3]:B[1]);}for(const j of[-44,-13])for(let a=-6;a<=6;a++)M.set((m+a)+','+j,B[2]);
  for(const s of[-1,1])for(let j=-41;j<=-16;j++){M.set((m+s*7)+','+j,s<0?B[3]:B[1]);M.set((m+s*6)+','+j,B[2]);if((j+41)%6===3){M.set((m+s*7)+','+j,B[4]);M.set((m+s*8)+','+j,B[2]);}}
  for(let j=-41;j<=-16;j++){const d=Math.abs(j+28.5),w=Math.max(1,Math.round(1+(d/12.5)*3.6));for(let a=-w;a<=w;a++)M.set((m+a)+','+j,a===-w?'#e8f6fb':'#c9e8f2a0');}},
 hgSand=(M,m,T)=>{const p=RMO?.4:(T%18)/16,D=JA.d;if(p>1)return; /* upper heap shrinking, a stream, lower heap growing; then it turns over */
  for(let j=-41;j<=-29;j++){const d=Math.abs(j+28.5),w=Math.max(0,Math.round((d/12.5)*3.6));if((j+41)/12<p*.95)continue;for(let a=-w;a<=w;a++)M.set((m+a)+','+j,a<0?D[2]:D[1]);}
  for(let j=-28;j<=-17;j++)if(Math.floor(T*12+j)%3)M.set(m+','+j,D[1]);
  const hh=Math.round(p*8);for(let b=0;b<hh;b++){const w=Math.round(4.6-b*.45);for(let a=-w;a<=w;a++)M.set((m+a)+','+(-16-b),b===hh-1?D[2]:a>0?D[0]:D[1]);}};
function jaHgBack(c,L,Rw,line,bot,hY,u){const g=jaG(L,Rw,line,bot,bot+12,u),{n,m,nb}=g,T=RMO?0:((JAS.now)||0),W=JA.w,hj=Math.round((hY-g.Y)/g.Q);
 jaK(c,g,'r1hgb',-8,-48,n+16,nb+50,k=>{const M=new Map();
  /* turned posts: bulbs, rings and brass caps */
  for(const s of[-1,1]){const pc=s<0?-4:n+3;for(let j=-6;j<=nb+1;j++){const f=[2,Math.round(nb*.22),hj,Math.round(nb*.78),nb-2].reduce((a,y)=>Math.min(a,Math.abs(j-y)),99),w=f<1?3:f<2?2:f<4?2:1;for(let a=-w;a<=w;a++)M.set((pc+a)+','+j,a===-w?W[4]:a===w?W[1]:a<0?W[3]:W[2]);if(f===0)for(let a=-w;a<=w;a++)M.set((pc+a)+','+j,a<0?JA.b[3]:JA.b[1]);}
   for(const j of[-7,-8,nb+2])for(let a=-3;a<=3;a++)M.set((pc+a)+','+j,j===-8?JA.b[3]:JA.b[2]);M.set(pc+',-9',JA.b[3]);M.set(pc+',-10',JA.b[2]);}
  /* the top board across the posts, a brass inlay */
  for(let i=-7;i<=n+7;i++)for(let j=-5;j<=-1;j++)M.set(i+','+j,j===-5?W[4]:j===-1?W[0]:j===-3?((i%6)?JA.b[2]:JA.b[3]):W[2]);
  jaCM(k,g.X,g.Y,g.Q,M,JA.o);});
 const ja=jaBA();if(ja<=0)return; /* on a boss jar the boss brings its own place: the crest fades away */
 c.save();c.globalAlpha=ja;jaK(c,g,'r1hgc',m-48,-48,97,44,k=>{const C0=new Map();hgCrest(C0,m);HGC.k=[...C0.keys()];jaCM(k,g.X,g.Y,g.Q,C0,JA.o);});
 const S=new Map();hgSand(S,m,T);jaCM(c,g.X,g.Y,g.Q,S,null);
 /* a glint that sweeps the wings every 6 s */
 const ph=(T%6)/1.2;if(ph<1&&!RMO&&HGC.k){const G2=new Map(),x0=m-46+ph*92;for(const k2 of HGC.k){const p2=k2.indexOf(','),i=+k2.slice(0,p2),j=+k2.slice(p2+1),d=i-(x0+(j+24)*.4);if(d>=0&&d<2)G2.set(k2,d<1?'#fff6d0':'#fff6d080');}jaCM(c,g.X,g.Y,g.Q,G2,null);}c.restore();};
const HGC={};

/* ---------- Clockwork: an alarm clock over the jar whose face is the jar's clock (the minute hand counts down the seconds left, red under 10 s, its hammer rattles the bells at 10 and 5 s), brass gears turning behind it and at the rim corners, riveted brass pillars down the sides ---------- */
const jGear=(M,ci,cj,r,tn,rot,R)=>{const k=Math.ceil(r+2);for(let a=-k;a<=k;a++)for(let b=-k;b<=k;b++){const d=Math.hypot(a,b);if(d>r+1.6)continue;const an=Math.atan2(b,a),tt=((an/(2*Math.PI)*tn+rot)%1+1)%1,lt=(-a*.6-b*.8)/(d||1);if(d>r){if(tt<.5)M.set((ci+a)+','+(cj+b),lt>.2?R[3]:R[1]);continue;}if(d>r-1.6){M.set((ci+a)+','+(cj+b),lt>.3?R[3]:lt<-.3?R[0]:R[2]);continue;}if(d<2.2){M.set((ci+a)+','+(cj+b),d<1?R[0]:R[3]);continue;}const sp=((an/(2*Math.PI)*4+rot/tn*4)%1+1)%1;if(sp<.22||d>r-2.6)M.set((ci+a)+','+(cj+b),lt>0?R[2]:R[1]);}},
 CKB=['#5c3d0e','#8a5a12','#c08a24','#e8b94a','#fff0b0'],
 ckBack=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n,m,nh}=g,T=RMO?0:t,cy=-30,R=15;
  if((JAS.ck||0)>(JAS.ck0||0))JAS.ck0=JAS.ck;const left=JAS.ck0?Math.max(0,JAS.ck/JAS.ck0):1,hot=JAS.ck>0&&JAS.ck<10;
  /* gears behind the clock, turning in steps; cached per step */
  const st=RMO?0:Math.floor(T*4)%8;jaK(c,g,'r1ckg'+st,-8,-54,n+16,nh+56,k=>{const M=new Map(),S=JA.s;
   jGear(M,m-24,-36,11,14,st/8,[S[0],S[1],S[2],S[3]]);jGear(M,m+25,-24,9,12,-st/8+.25,[S[0],S[1],S[2],S[3]]);jGear(M,m+36,-42,6,9,st/8,CKB);jGear(M,m-38,-18,7,10,-st/8,CKB);
   jGear(M,6,-4,5,8,st/8,CKB);jGear(M,n-6,-4,5,8,-st/8,CKB);
   /* riveted brass pillars */
   for(const s of[-1,1]){const i0=s<0?-5:n+1;jR(M,i0,-8,4,nh+9,CKB,(a,b)=>a===0?CKB[4]:a===3?CKB[1]:(b%12===4&&(a===1||a===2))?CKB[4]:(b%12===5&&(a===1||a===2))?CKB[1]:CKB[2]);for(const b of[-9,-10])for(let a=-1;a<=4;a++)M.set((i0+a)+','+b,b===-10?CKB[4]:CKB[2]);}
   jaCM(k,g.X,g.Y,g.Q,M,JA.o);});
  /* the alarm clock: legs, a case, two bells and a hammer, the face */
  jaK(c,g,'r1ckc',m-24,-56,49,40,k=>{const M=new Map();
   for(const s of[-1,1])for(let q=0;q<5;q++){M.set((m+s*(10+q))+','+(cy+12+q),CKB[1]);M.set((m+s*(10+q))+','+(cy+13+q),CKB[2]);}
   for(let a=-R-2;a<=R+2;a++)for(let b=-R-2;b<=R+2;b++){const d=Math.hypot(a,b);if(d>R+2.2)continue;const lt=(-a*.6-b*.8)/(d||1);M.set((m+a)+','+(cy+b),d>R+.8?(lt>.3?'#ff8b96':lt<-.3?'#8f1d2c':'#e63946'):d>R-.4?(lt>0?CKB[4]:CKB[1]):'#fbf3dc');}
   for(let h=0;h<12;h++){const an=h*Math.PI/6,big=h%3===0;for(let r=R-(big?4:2.4);r<=R-1.2;r+=.5)M.set(Math.round(m+Math.cos(an)*r)+','+Math.round(cy+Math.sin(an)*r),big?'#3b2346':'#8f889b');}
   for(const s of[-1,1]){jD(M,m+s*11,cy-15,5,[CKB[0],CKB[1],CKB[2],CKB[4]]);for(let q=0;q<3;q++)M.set((m+s*(8-q))+','+(cy-10-q),CKB[1]);}for(let j=cy-21;j<=cy-17;j++)M.set(m+','+j,CKB[1]);for(let a=-2;a<=2;a++)M.set((m+a)+','+(cy-22),CKB[2]);
   jaCM(k,g.X,g.Y,g.Q,M,JA.o);});
  /* the hands: the minute hand shows the time left (a full turn = the jar's time), the second hand ticks, the dial reddens under 10 s */
  const Hn=new Map(),am=(1-left)*Math.PI*2-Math.PI/2,sa=Math.floor(RMO?0:T)*Math.PI/30-Math.PI/2;if(hot&&!RMO&&Math.floor(T*4)%2)for(let a=-R+2;a<=R-2;a++)for(let b=-R+2;b<=R-2;b++)if(Math.hypot(a,b)<R-2.6)Hn.set((m+a)+','+(cy+b),'#ffd6da');
  if(JAS.ck0)for(let q=0;q<=Math.round(left*60);q++){const an=-Math.PI/2+q/60*Math.PI*2;Hn.set(Math.round(m+Math.cos(an)*(R-3.2))+','+Math.round(cy+Math.sin(an)*(R-3.2)),hot?'#e63946':'#26a69a');}
  for(let r=0;r<=R-4;r+=.5)Hn.set(Math.round(m+Math.cos(am)*r)+','+Math.round(cy+Math.sin(am)*r),'#2a1a3a');for(let r=0;r<=R-6;r+=.5)Hn.set(Math.round(m+Math.cos(am*0+(-Math.PI/2+left*.8))*r*.6)+','+Math.round(cy+Math.sin(-Math.PI/2+left*.8)*r*.6),'#2a1a3a');
  for(let r=-2;r<=R-3;r+=.5)Hn.set(Math.round(m+Math.cos(sa)*r)+','+Math.round(cy+Math.sin(sa)*r),'#e63946');jD(Hn,m,cy,1.2,[CKB[1],CKB[2],CKB[3],CKB[4]]);
  /* the hammer rattles between the bells at 10 and 5 seconds left */
  const rg=hot&&(Math.ceil(JAS.ck)>8||(Math.ceil(JAS.ck)<=5&&Math.ceil(JAS.ck)>3))&&!RMO,hx=rg?(Math.floor(T*16)%2?-3:3):0;for(let j=cy-21;j<=cy-17;j++)Hn.set((m+Math.round(hx*(cy-17-j)/4))+','+j,CKB[2]);jD(Hn,m+hx,cy-22,1.4,['#8f1d2c','#c0392b','#e63946','#ff8b96']);
  jaCM(c,g.X,g.Y,g.Q,Hn,null);
  if(rg){const Z=new Map();for(const s of[-1,1])for(let q=0;q<3;q++)Z.set((m+s*(18+q))+','+(cy-18-q*2+(Math.floor(T*16)%2)),'#3b2346');jaCM(c,g.X,g.Y,g.Q,Z,null);}};
JAB.clock=ckBack;

/* ---------- Giant: the jar stands up in the clouds. A giant's castle on a far cloud, a bank of cloud round the rim drifting past, two beanstalks climbing out from behind the jar's corners with huge leaves and curling tops; a big merge (Pear or bigger) is a giant's footstep that shakes the leaves and puffs the clouds ---------- */
const GTG=['#1d5a1f','#2f7a2a','#4f9e3a','#86cc5a','#c4ec8a'],GTC=['#9fb4d6','#c9d6ec','#eaf0fa','#ffffff'],
 GTLF=[['..hLL.......','.hLLLLL.....','hLLLLLLLL...','LLLLLLLLLLL.','mmmmmmmmmmmm','DDDDDDDDDD..','DDDDDDDD....','.DDDDD......','..DD........'],['............','..hLL.......','.hLLLLLL....','hLLLLLLLLL..','mmmmmmmmmmmm','DDDDDDDDDDD.','.DDDDDDDD...','..DDDDD.....','...DD.......']],
 gtLeaf=(M,ci,cj,s,fr)=>jS(M,s<0?ci-11:ci,cj-4,GTLF[fr],{h:GTG[4],L:GTG[3],m:GTG[1],D:GTG[2]},s<0),
 gtBld=(k,g,fr)=>{const{n,m,nh}=g,M=new Map(),G=GTG;
  /* the castle on its far cloud: pale stone, blue cones, pennants */
  const cx=m+4,cb=-23,S2=['#9a93b8','#b8b2d0','#d6d2ea'];for(let i=cx-16;i<=cx+16;i++)for(let j=cb-8;j<=cb;j++)M.set(i+','+j,(i+j)%5===0?S2[0]:j===cb-8?S2[2]:S2[1]);for(let i=cx-16;i<=cx+16;i+=3)M.set(i+','+(cb-9),S2[1]);
  for(const[tx,th,tw]of[[cx-14,16,5],[cx+14,16,5],[cx,24,7],[cx-6,12,4],[cx+7,14,4]]){for(let i=tx-Math.floor(tw/2);i<=tx+Math.floor(tw/2);i++)for(let j=cb-th;j<=cb;j++)M.set(i+','+j,i===tx-Math.floor(tw/2)?S2[2]:i===tx+Math.floor(tw/2)?S2[0]:S2[1]);for(let q=0;q<=tw;q++){const w=Math.floor((tw+2-q)/2);for(let a=-w;a<=w;a++)M.set((tx+a)+','+(cb-th-1-q),a<0?'#7fa8e0':'#4f7fc8');}M.set(tx+','+(cb-th-tw-3),'#8f889b');M.set(tx+','+(cb-th-tw-4),'#8f889b');M.set((tx+1)+','+(cb-th-tw-4),'#e63946');M.set((tx+2)+','+(cb-th-tw-4),'#e63946');M.set((tx+1)+','+(cb-th-tw-3),'#e63946');if(th>13)M.set(tx+','+(cb-th+5),'#3b2346');}
  for(let a=-2;a<=2;a++)for(let b=-4;b<=0;b++)if(Math.abs(a)<2||b>-4)M.set((cx+a)+','+(cb+b),'#5c4a6e');
  for(const[ox,oy,r]of[[-18,2,4],[-10,0,5.5],[0,1,5],[10,0,5.5],[19,2,4]])for(let a=-7;a<=7;a++)for(let b=-6;b<=4;b++){const d=Math.hypot(a*.8,b);if(d>r)continue;const i=cx+ox+a,j=cb+oy+b+1;if(j<=cb&&Math.abs(i-cx)<=16&&M.has(i+','+j))continue;const lt=(-a*.4-b*.9)/r;M.set(i+','+j,lt>.5?GTC[3]:lt>0?GTC[2]:GTC[1]);}
  /* two beanstalks: twin twisting strands climbing from behind the corners, curling inward at the top */
  for(const s of[-1,1]){const base=s<0?-1:n+1,top=-48;let px=base,py=nh;for(let j=nh;j>=top;j--){const f=(nh-j)/(nh-top),x=base+s*(-1)*Math.round(f>.82?(f-.82)/.18*12:0)+Math.round(Math.sin(j*.18)*2);for(const st of[0,1]){const ox=Math.round(Math.sin(j*.35+st*Math.PI)*1.6);for(let a=-1;a<=1;a++)M.set((x+ox+a)+','+j,a===-1?G[st?2:3]:a===1?G[0]:G[st?1:2]);}px=x;py=j;}
   const cxl=px-s*4,cyl=py+1;for(let q=0;q<40;q++){const an=q*.28,r=5-q*.11;if(r<.6)break;const i=Math.round(cxl+Math.cos(an+(s<0?0:Math.PI))*r*s),j=Math.round(cyl+Math.sin(an)*r);M.set(i+','+j,G[1]);M.set((i)+','+(j+1),G[0]);}
   /* leaves along it, swaying with fr */
   for(let q=0;q<5;q++){const j=-6-q*9,f=(nh-j)/(nh-top),x=base+s*(-1)*Math.round(f>.82?(f-.82)/.18*12:0)+Math.round(Math.sin(j*.18)*2),sd=q%2?-s:s;gtLeaf(M,x+sd*2,j,sd,(fr+q)%2);if(q%2===0)for(let t2=0;t2<6;t2++){const an=t2*.7;M.set(Math.round(x-sd*2-sd*Math.cos(an)*2)+','+Math.round(j-3+Math.sin(an)*2-t2*.4),G[3]);}}}
  jaCM(k,g.X,g.Y,g.Q,M,JA.o);},
 gtBack=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n,m,nh}=g,T=RMO?0:t,me=JAS.e.merge,am=jaAg('merge'),big=me&&me.l>=6&&am<.8,fr=big&&!RMO?Math.floor(am*12)%2:(RMO?0:Math.floor(T*.9)%2),sh=big&&!RMO?(Math.floor(am*20)%2?1:-1):0;
  /* a bank of cloud along the rim, drifting: drawn from a wide cached strip */
  const cw=n+40,off=RMO?0:Math.floor(T*1.5)%40;jaK(c,g,'r1gtcl',-20,-16,cw+40,17,k=>{const M=new Map();for(let q=0;q<Math.ceil((cw+40)/13)+1;q++){const ci=-20+q*13+((q*7)%5),r=5+((q*5)%4)*1.7,cy2=((q*3)%2)?0:1;for(let a=-12;a<=12;a++)for(let b=-11;b<=1;b++){const d=Math.hypot(a*.62,b);if(d>r||b>0)continue;const lt=(-a*.35-b*.95)/r;M.set((ci+a)+','+(cy2+b),lt>.6?GTC[3]:lt>.2?GTC[2]:GTC[1]);}}jaCM(k,g.X,g.Y,g.Q,M,'#7d8fb8');});
  c.save();c.beginPath();c.rect(g.X-6*g.Q,g.Y-60*g.Q,(n+12)*g.Q,(nh+60)*g.Q);c.clip();c.translate(-off*g.Q,0);jaK(c,g,'r1gtcl',-20,-16,cw+40,17,()=>{});c.restore();
  c.save();c.translate(sh*g.Q,0);jaK(c,g,'r1gtb'+fr,-10,-60,n+20,nh+60,k=>gtBld(k,g,fr));c.restore();
  if(big&&!RMO){const P=new Map(),f=am/.8;for(const s of[-1,1])for(let q=0;q<10;q++){const i=Math.round((s<0?6:n-6)+s*f*(4+q*1.5)),j=Math.round(-3-f*3-(q%3));P.set(i+','+j,q%2?GTC[2]:GTC[3]);}const _ga=c.globalAlpha;c.globalAlpha=_ga*(1-f);jaCM(c,g.X,g.Y,g.Q,P,null);c.globalAlpha=_ga;}};
JAB.giant=gtBack;

/* ---------- Moon: the jar is a moon base module. A riveted hull band along the rim with a big porthole looking out on space (stars twinkling, the Earth over the lunar horizon, a satellite crossing), antennas with blinking lights, a flag planted on the rim, and an astronaut drifting on a tether who waves at every merge ---------- */
const MNS=['#2f3340','#4a5060','#6e7688','#9aa2b4','#c9cfdc'],
 mnBack=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n,m,nh}=g,T=RMO?0:t,pc=-26,pr=17;
  jaK(c,g,'r1mnb',-8,-56,n+16,nh+56,k=>{const M=new Map(),S=MNS;
   /* the hull band: panels, seams, rivets, and pillars down the sides */
   for(let i=-6;i<=n+6;i++)for(let j=-14;j<=-1;j++){const pw=Math.round((n+12)/6),x=(i+6)%pw;M.set(i+','+j,j===-14?S[4]:j===-13?S[3]:j===-1?S[0]:x===0?S[1]:x===1?S[3]:(x===3&&(j+14)%4===2)?S[4]:(i+j)%11===0?S[1]:S[2]);}
   for(let i=-6;i<=n+6;i+=4){M.set(i+',-10',(i/4)%2?'#ffd43b':'#2a1a3a');}
   for(const s of[-1,1]){const i0=s<0?-5:n+1;jR(M,i0,-14,4,nh+15,S,(a,b)=>a===0?S[4]:a===3?S[1]:b%10===5&&a>0&&a<3?S[4]:S[2]);}
   /* the porthole: a thick riveted steel ring and the view inside */
   for(let a=-pr-4;a<=pr+4;a++)for(let b=-pr-4;b<=pr+4;b++){const d=Math.hypot(a,b),i=m+a,j=pc+b;if(d>pr+3.6)continue;const lt=(-a*.6-b*.8)/(d||1);if(d>pr){const rv=Math.round(Math.atan2(b,a)/(Math.PI*2)*16+16)%2===0&&d>pr+1.3&&d<pr+2.4;M.set(i+','+j,rv?S[4]:lt>.3?S[3]:lt<-.3?S[1]:S[2]);continue;}
    let col=b>pr*.45?'#5c6070':'#0e1330';if(b>pr*.45){const h=pr*.45+Math.sin(a*.3)*1.2;col=b<h+1?'#c9cfdc':(a*7+b*3)%13===0?'#3b3f4e':'#8a90a2';if(Math.hypot(a+6,b-pr*.7)<2.2)col=b<pr*.7?'#5c6070':'#c9cfdc';if(Math.hypot(a-7,b-pr*.62)<1.6)col='#5c6070';}else if(b>pr*.45-1.5&&b<=pr*.45)col='#9aa2b4';
    M.set(i+','+j,col);}
   /* the Earth over the horizon */
   for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++){const d=Math.hypot(a,b);if(d>5.2)continue;const lt=(-a*.7-b*.7)/5;const land=hsh(Math.round(a/2)*3.1+Math.round(b/2)*7.7)<.4;M.set((m+8+a)+','+(pc-6+b),lt<-.45?'#1a2a5a':land?(lt>.3?'#8fdc6a':'#3f9a35'):(lt>.35?'#7fd1ff':'#3f8fdc'));}
   /* antennas on the hull */
   for(const[ai,h]of[[10,16],[n-10,22]]){for(let j=-14-h;j<=-15;j++)M.set(ai+','+j,S[3]);for(let q=1;q<4;q++){M.set((ai-q)+','+(-14-h+4+q),S[2]);M.set((ai+q)+','+(-14-h+4+q),S[2]);}jD(M,ai,-14-h+9,0,[S[3],S[3],S[3]]);}
   {const di=Math.round(n*.25);for(let a=-5;a<=5;a++){const y=-18+Math.round(a*a*.12);M.set((di+a)+','+y,S[3]);M.set((di+a)+','+(y-1),a<0?S[4]:S[2]);}for(let j=-17;j<=-15;j++)M.set(di+','+j,S[1]);jL(M,di,-19,di+3,-24,S[1]);M.set((di+3)+',-25','#e63946');}
   jaCM(k,g.X,g.Y,g.Q,M,JA.o);});
  /* stars twinkling and a satellite crossing inside the porthole */
  const P=new Map();for(let q=0;q<16;q++){const a=Math.round((hsh(q*3.7)-.5)*pr*1.7),b=Math.round(-hsh(q*5.1)*pr*.95+pr*.3);if(Math.hypot(a,b)>pr-1||(Math.abs(a-8)<7&&Math.abs(b+6)<7))continue;const tw=RMO?1:Math.floor(T*2+q*1.3)%4;P.set((m+a)+','+(pc+b),tw===0?'#3a4a7a':tw===1?'#ffffff':'#c9d6ff');if(tw===1&&q%3===0){P.set((m+a+1)+','+(pc+b),'#7d8fd0');P.set((m+a-1)+','+(pc+b),'#7d8fd0');}}
  if(!RMO){const ph=(T%11)/4;if(ph<1){const a=Math.round(-pr+ph*pr*2),b=Math.round(-pr*.5+ph*4);if(Math.hypot(a,b)<pr-1){P.set((m+a)+','+(pc+b),'#ffd43b');P.set((m+a-1)+','+(pc+b),'#7fd1ff');P.set((m+a+1)+','+(pc+b),'#7fd1ff');}}}
  /* blinking antenna lights */
  const bl=RMO||Math.floor(T*1.5)%2;P.set('10,-31',bl?'#ff4d5e':'#6a1a24');P.set((n-10)+',-37',bl?'#6a1a24':'#4cd964');jaCM(c,g.X,g.Y,g.Q,P,null);
  /* the astronaut on a tether, drifting, waving after a merge */
  const am=jaAg('merge'),wv=am<1.5&&!RMO,ax=Math.round(m+28+(RMO?0:Math.sin(T*.4)*5)),ay=Math.round(-34+(RMO?0:Math.sin(T*.55)*3)),A=new Map();for(let q=1;q<10;q++){const f=q/10,x=Math.round(m+pr+2+(ax-m-pr-2)*f),y=Math.round(-20+(ay+3+20)*f+Math.sin(f*Math.PI)*3);A.set(x+','+y,'#c9cfdc');}
  const wf=wv&&Math.floor(T*6)%2;jS(A,ax-5,ay-7+(wv&&!wf?-1:0),[wf?'.........WW':'...........',wv?'...WWWWW..W':'...WWWWW...',wv?'..WVVVVVW.W':'..WVVVVVW..',wv?'..WVvVVVW.W':'..WVvVVVW..',wv?'..WVVVVVW.W':'..WVVVVVW..','...WWWWW.W.',wv?'.WWWWWWWWW.':'WWWWWWWWWW.',wv?'W.WWsWWW...':'W.WWsWWW.W.','W.WWWWWW.W.','..WWWWWW...','..WW..WW...','.WWW..WWW..'],{W:'#f4f6fb',V:'#3f8fdc',v:'#bfe8ff',s:'#e63946'},ax>m+30);if(wv&&wf){const Hb=new Map();for(const[a,b]of[[0,0],[2,0],[-1,1],[0,1],[1,1],[2,1],[3,1],[0,2],[1,2],[2,2],[1,3]])Hb.set((ax+6+a)+','+(ay-12+b),'#ff6b8a');jaCM(c,g.X,g.Y,g.Q,Hb,JA.o);}jaD(c,g,A);
  /* moon dust drifting up */
  if(!RMO){const D=new Map();for(let q=0;q<8;q++){const ph=(T*.05+hsh(q*2.9))%1,i=Math.round(hsh(q*6.3)*n+Math.sin(T*.5+q)*2),j=Math.round(-2-ph*30);D.set(i+','+j,'#b8b2c6');}const _ga=c.globalAlpha;c.globalAlpha=_ga*(.7);jaCM(c,g.X,g.Y,g.Q,D,null);c.globalAlpha=_ga;}};
JAB.moon=mnBack;

/* ---------- Tool Kit: a workshop pegboard over the jar with tools hung on pegs (hammer, spanner, screwdriver, saw, pliers), an angled work lamp clamped on top lighting it, a tape measure down the left post and C-clamps holding the frame; using a tool makes one on the board swing and spark ---------- */
const TKP={S:'#e6e9f0',s:'#9aa2b4',k:'#5c6070',W:'#d9985a',w:'#8a4f2b',R:'#e63946',r:'#8f1d2c',Y:'#ffd43b',y:'#c98a00',B:'#3f8fdc',b:'#1f5fa8'},
 TKT=[['SSSSSSSs.','SsssssssS','SSSSSSSs.','...Ww....','...Ww....','...Ww....','...Ww....','...Ww....','...Ww....','...RR....','...Rr....','...Rr....','...Rr....','...rr....'],
  ['.S...S.','SS...SS','SSS.SSs','.SSSSs.','..SSs..','..SSs..','..SSs..','..SSs..','..SSs..','..SSs..','..SSs..','.SSSSs.','SS...Ss','SS...Ss','.SSSSs.'],
  ['..YYy..','.YYYYy.','.YyYyy.','.YYYYy.','.YyYyy.','.YYYYy.','..YYy..','...S...','...S...','...S...','...S...','...s...','...s...','...k...'],
  ['WWWWw..............','W..Ww.SSSSSSSSSSSSs','W..WwSSSSSSSSSSSSSs','WWWWwSSSSSSSSSSSs..','.WWwwSSSSSSSSSs....','.....ksksksksk.....'],
  ['..S.S..','.SS.Ss.','.SSSSs.','..SSs..','..SsS..','.Rr.Rr.','.Rr.Rr.','Rr...Rr','Rr...Rr','Rr...Rr','r.....r']],
 tkBack=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n,m,nh}=g,T=RMO?0:t,W=JA.w,p0=14,p1=n-14,pt=-46;
  jaK(c,g,'r1tkb',-8,-56,n+16,nh+56,k=>{const M=new Map();
   /* the pegboard in a wooden frame, a grid of holes */
   for(let i=p0;i<=p1;i++)for(let j=pt;j<=-1;j++){const e=i<p0+2||i>p1-2||j<pt+2;M.set(i+','+j,e?(i<p0+1||j<pt+1?W[3]:i>p1-1?W[1]:W[2]):((i-p0)%4===2&&(j-pt)%4===2)?'#5a3a24':((i+j)%9===0?'#b8865a':'#c9965e'));}
   /* a long spirit level hung under the tools, a shelf of jars and tins, a red toolbox on the rim */
   {const l0=Math.round(p0+(p1-p0)*.3),l1=Math.round(p0+(p1-p0)*.7);for(let i=l0;i<=l1;i++)for(let b=0;b<3;b++)M.set(i+','+(-24+b),b===0?'#ffe07a':b===2?'#c98a00':'#ffd43b');for(let i=-3;i<=3;i++)M.set((Math.round((l0+l1)/2)+i)+',-23',Math.abs(i)<2?'#4cd964':'#c4ec8a');M.set((l0+2)+',-25','#3b3542');M.set((l1-2)+',-25','#3b3542');}
   {const sj=-9;for(let i=p0+3;i<=p1-3;i++){M.set(i+','+sj,W[3]);M.set(i+','+(sj+1),W[1]);}for(const[ox,kind]of[[.12,0],[.2,0],[.3,1],[.62,2],[.74,0],[.86,1]]){const x=Math.round(p0+(p1-p0)*ox);if(kind===0){for(let a=0;a<5;a++)for(let b=1;b<=6;b++)M.set((x+a)+','+(sj-b),b===6?'#c0392b':a===0?'#e6f7fb':a===4?'#9cc4d0':(hsh(x+a*3+b*7)<.5?'#8f889b':'#d6d2dc'));}else if(kind===1){for(let a=0;a<6;a++)for(let b=1;b<=7;b++)M.set((x+a)+','+(sj-b),b===7?'#c9c3d1':a===0?'#7fb3f0':a===5?'#1f5fa8':'#3f8fdc');M.set((x+2)+','+(sj-7),'#3f8fdc');M.set((x+2)+','+(sj-6),'#3f8fdc');M.set((x+3)+',-12','#ffffff');}else{for(let a=-3;a<=3;a++)for(let b=1;b<=5;b++){const d=Math.hypot(a,b-3);if(d<=3.2&&d>1.4)M.set((x+a)+','+(sj-b),a<0?'#ecebf0':'#9aa2b4');}}}}
   {const bi=-4;for(let a=0;a<16;a++)for(let b=0;b<6;b++)M.set((bi+a)+','+(-7+b),b===0?'#ff8b96':b===2?'#8f1d2c':a===0?'#ff6b7f':a===15?'#8f1d2c':'#e63946');for(let a=4;a<12;a++)M.set((bi+a)+',-9',TKP.k);M.set((bi+4)+',-8',TKP.k);M.set((bi+11)+',-8',TKP.k);M.set((bi+7)+',-5',TKP.S);M.set((bi+8)+',-5',TKP.S);}
   /* tape measure down the left post, C-clamps on both sides of the frame */
   for(let j=-2;j<=nh;j++)for(let a=-5;a<=-2;a++)M.set(a+','+j,a===-5?'#fff6b8':a===-2?'#c98a00':(j%3===0&&a===-4)?'#2a1a3a':(j%9===0&&a===-3)?'#2a1a3a':'#ffd43b');
   for(const s of[-1,1]){const ci=s<0?-1:n+1,cj=Math.round(nh*.45);for(let b=-4;b<=4;b++)M.set((ci+s*3)+','+(cj+b),'#c0392b');for(const b of[-4,4])for(let a=0;a<=3;a++)M.set((ci+s*a)+','+(cj+b),'#c0392b');for(let a=-1;a<=1;a++)M.set((ci+a*s)+','+(cj+5),TKP.s);}
   jaCM(k,g.X,g.Y,g.Q,M,JA.o);});
  /* the tools on their pegs; the one that matches the last tool used swings and sparks */
  const te=JAS.e.tool,ta=jaAg('tool'),hit=te&&ta<1.4?Math.abs([...String(te.id)].reduce((a,ch)=>a*31+ch.charCodeAt(0),7))%5:-1,P=new Map(),xs=[.2,.36,.52,.66,.84];
  for(let q=0;q<5;q++){const sp=TKT[q],w=sp[0].length,pi=Math.round(p0+(p1-p0)*xs[q]),pj=pt+6,sw=q===hit&&!RMO?Math.round(Math.sin(ta*14)*(1-ta/1.4)*2.4):RMO?0:Math.round(Math.sin(T*.8+q*1.7)*.4);P.set(pi+','+(pj-1),'#3b3542');P.set(pi+','+(pj-2),'#6b6476');jS(P,pi-Math.floor(w/2)+sw,pj+(q===3?3:0),sp,TKP);}
  jaD(c,g,P);
  if(hit>=0&&ta<.6&&!RMO){const Z=new Map(),pi=Math.round(p0+(p1-p0)*xs[hit]),f=ta/.6;for(let q=0;q<8;q++){const an=q*.785,r=3+f*7;Z.set(Math.round(pi+Math.cos(an)*r)+','+Math.round(pt+12+Math.sin(an)*r*.7),q%2?'#ffd43b':'#fff6b8');}jaCM(c,g.X,g.Y,g.Q,Z,null);}
  /* the work lamp clamped to the top right of the board, its light pooling on the board */
  const Lp=new Map(),li=p1-10,lj=pt;for(let j=lj-6;j<=lj;j++)Lp.set((li+6)+','+j,TKP.s);jL(Lp,li+6,lj-6,li-2,lj-12,'#3f8fdc');jL(Lp,li+5,lj-6,li-3,lj-12,'#1f5fa8');for(let a=-4;a<=3;a++)for(let b=0;b<4;b++){if(b<2&&Math.abs(a+1)>2)continue;Lp.set((li-4+a)+','+(lj-12+b),b===3?'#fff6b8':a<-1?'#7fd1ff':'#3f8fdc');}for(let a=-2;a<=2;a++)Lp.set((li+6+a)+','+(lj+1),'#3b3542');jaD(c,g,Lp);
  const fl=RMO?1:.85+.15*Math.sin(T*3);const _ga=c.globalAlpha;c.globalAlpha=_ga*(.13*fl);const Lg=new Map();for(let j=lj+1;j<=lj+22;j++){const w=Math.round((j-lj)*.7)+2;for(let a=-w;a<=w;a++)Lg.set((li-5+a-Math.round((j-lj)*.5))+','+j,'#fff6b8');}jaCM(c,g.X,g.Y,g.Q,Lg,null);c.globalAlpha=_ga;};
JAB.kit=tkBack;

/* ---------- Crate Jar: a stack of shipping crates behind the jar (planks, braces, stencilled fruit and This Way Up arrows, straw poking out of an open one), a crane hook lowering a crate on chains that swings at a big merge, a crowbar leaning on the stack, iron corner brackets on the rim ---------- */
const CRJ=['#4a2a16','#7a4a24','#a8703a','#cf9a5c','#ecc48a'],
 crBox=(M,i,j,w,h,st,op)=>{const R=CRJ;for(let a=0;a<w;a++)for(let b=0;b<h;b++){const e=a<2||a>w-3||b<2||b>h-3;let col=e?(a===0||b===0?R[3]:a===w-1||b===h-1?R[0]:R[2]):((b-2)%4===3?R[1]:R[3-((b>>2)%2)]);M.set((i+a)+','+(j+b),col);}if(st===0){jL(M,i+2,j+h-4,i+w-4,j+2,R[1]);jL(M,i+2,j+h-3,i+w-3,j+2,R[0]);jL(M,i+3,j+h-3,i+w-3,j+3,R[4]);}for(const[a,b]of[[1,1],[w-2,1],[1,h-2],[w-2,h-2]])M.set((i+a)+','+(j+b),'#8f889b');
  const cx=i+Math.floor(w/2),cy=j+Math.floor(h/2),ink='#3b2a20';if(st===1){jD(M,cx-2,cy+2,1.7,[ink,ink,ink]);jD(M,cx+2,cy+2,1.7,[ink,ink,ink]);jL(M,cx,cy-3,cx-2,cy,ink);jL(M,cx,cy-3,cx+2,cy,ink);M.set((cx+1)+','+(cy-3),ink);}
  else if(st===2){for(const ox of[-3,3]){for(let q=-1;q<4;q++)M.set((cx+ox)+','+(cy+q),ink);for(const d of[1,2]){M.set((cx+ox-d)+','+(cy-2+d),ink);M.set((cx+ox+d)+','+(cy-2+d),ink);}M.set((cx+ox)+','+(cy-2),ink);}for(let a=-5;a<=5;a++)M.set((cx+a)+','+(cy+4),ink);}
  else if(st===3){jD(M,cx,cy+1,2.6,[ink,ink,ink]);M.set(cx+','+(cy-2),ink);M.set(cx+','+(cy-3),ink);M.set((cx+1)+','+(cy-3),ink);M.set((cx+2)+','+(cy-4),ink);}
  if(op)for(let a=2;a<w-2;a++)for(let b=1;b<=1+Math.round(1.5+Math.sin(a*1.9)*1.2+hsh(a));b++)M.set((i+a)+','+(j-b),hsh(a*3+b)<.4?'#e8c050':hsh(a+b*7)<.5?'#f5dc80':'#c9a030');},
 crBack=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n,m,nh}=g,T=RMO?0:t;
  jaK(c,g,'r1crb',-8,-56,n+16,nh+56,k=>{const M=new Map(),W2=Math.round((n+12)/6);
   /* the stack: six along the bottom, four on them, two on top, set off a little */
   for(let q=0;q<6;q++)crBox(M,-6+q*W2,-14,W2-1,14,[1,2,0,3,1,2][q],q===4);
   for(let q=1;q<4;q++)crBox(M,-6+Math.round(W2*(q+.5))+(q%2),-27,W2-1,13,[3,0,2,1][q],0);
   for(let q=0;q<2;q++)crBox(M,-6+Math.round(W2*(q+3.1))+q*2,-39,W2-1,12,[2,0][q],q===0);
   /* a crowbar leaning on the stack */
   jL(M,n-14,-1,n-6,-24,'#c0392b');jL(M,n-13,-1,n-5,-24,'#8f1d2c');M.set((n-5)+',-25','#c0392b');M.set((n-4)+',-25','#c0392b');M.set((n-14)+',0','#c0392b');
   jaCM(k,g.X,g.Y,g.Q,M,JA.o);});
  /* the crane hook: chains to a crate that swings, more after a big merge */
  const am=jaAg('merge'),me=JAS.e.merge,big=me&&me.l>=5&&am<2,sw=RMO?0:Math.sin(T*1.1)*1.2+(big?Math.sin(am*7)*(1-am/2)*4:0),hx=Math.round(n*.14),C=new Map();
  for(let j=-56;j<=-48;j++)C.set(hx+','+j,j%2?'#8f889b':'#5f5a6b');for(let a=-2;a<=2;a++)C.set((hx+a)+',-47','#5f5a6b');C.set((hx-2)+',-46','#5f5a6b');C.set((hx-1)+',-45','#5f5a6b');C.set(hx+',-45','#8f889b');
  const bx=Math.round(hx+sw*2),by=-38;for(const s of[-1,1])for(let q=0;q<8;q++){const f=q/8;C.set(Math.round(hx+(bx+s*5-hx)*f)+','+Math.round(-45+(by+45)*f),q%2?'#8f889b':'#5f5a6b');}crBox(C,bx-6,by,13,10,1,0);jaD(c,g,C);};
JAB.bare=crBack;
JAF.bare=(c,L,Rw,line,bot,H,t,u)=>{const g=jaG(L,Rw,line,bot,H,u),{n}=g;jaK(c,g,'r1crf',-2,-1,n+4,6,k=>{const M=new Map();for(const s of[-1,1]){const i0=s<0?-1:n-5;for(let a=0;a<7;a++)for(let b=0;b<2;b++)M.set((i0+a)+','+(b),b===0?'#b4afbb':'#6b6476');for(let b=2;b<6;b++)for(let a=0;a<2;a++)M.set((s<0?i0+a:i0+5+a)+','+b,a===0?'#b4afbb':'#6b6476');M.set((i0+3)+',0','#3b3542');M.set((s<0?i0:i0+6)+',4','#3b3542');}jaCM(k,g.X,g.Y,g.Q,M,JA.o);});};

return {B:JAB,hg:jaHgBack};})(),
 JBG=R1.B,JBA=.42,JBS=1.18;
JBG.hour=(c,L,Rw,line,bot,H,t,u)=>R1.hg(c,L,Rw,line,bot,(line+bot)/2,u);
JBG.green=ghBack;JAB.green=null; /* the Greenhouse's glass house becomes its backdrop too; its gutter, ivy and posts (JAF) stay */
/* draw a jar's backdrop: frozen, enlarged, cached once per box and skin, faded */
function jaBgD(c,jar,L,Rw,line,bot,H,u){const f=JBG[jar];if(!f)return;const W=Rw-L,cx=(L+Rw)/2,top=line-10,x0=L-6-W*.3,y0=top-W*.8,w=W*1.6+12,h=H-y0;
 c.save();if(G.wd){c.beginPath();if(/^(clock|hour|jester|market|kit)$/.test(jar))c.rect(L-6,y0,W+12,top-y0);else c.rect(x0,y0,w,top-y0);c.clip();} /* sideways the enlarged pillars would show as a second frame beside the jar (upright they are off the screen): stop at the rim */c.globalAlpha*=JBA;jaCache(c,'bg_'+jar,x0,y0,w,h,k=>{const sv={...JAS};Object.assign(JAS,{e:{},seq:0,cb:0,ss:0,ck:0,ck0:0,now:0,lm:-9,bj:false});k.translate(cx,top);k.scale(JBS,JBS);k.translate(-cx,-top);try{f(k,L,Rw,line,bot,H,0,u);}finally{Object.assign(JAS,sv);}});c.restore();}
