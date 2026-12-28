/* mealy-wool.js (v1.263.4): Mealybugs, the sticky fruit. Loads after curses2.js, whose cuMark it takes over for the marks w (wool) and y (what is stuck).
   A woolly fruit wears a fleece in three clumps, and a baby mealybug sits on each: one bug for each drop left. The whole fleece stays on until the last one goes (v1.267.2, the user: the whole fruit is mealy). */
const MWC={W:'#ffffff',e:'#eae5f2',a:'#cac8d4',b:'#9894aa',c:'#6c6882',k:'#2a1a3a',y:'#ffe870',o:'#ffc020',n:'#d07c10',q:'#f0789c',r:'#ffb0bc',s:'#ffe4dc',p:'#c23c74'};
/* locks of wool, each drawn whole and lit from the upper left. x 4 cells, s 5, m 7, l 9. Of each size the first two are plain puffs, the third has a curl */
const MWLK={
 x:[['.WW.','WWWe','WWea','.ab.'],['.We.','WWWe','eWWa','.ab.'],['.WW.','WWea','WabW','.ab.']],
 s:[['.WWW.','WWWWe','WWWea','eWeaa','.aab.'],['.WWe.','WWWWe','WWWWa','eeWaa','.aab.'],['.WWW.','WWWWe','WWaWa','eWbaa','.aab.']],
 m:[['..WWW..','.WWWWWe','WWWWWWe','WWWWWea','WWWWeaa','.eeeaab','..aab..'],['.WWWe..','WWWWWWe','WWWWWWe','WWWWWWa','eWWWeaa','.eeaaab','...ab..'],['..WWW..','.WWWWWe','WWWaaWe','WWaWWaa','WWabWaa','.eWaaab','..abbb.']],
 l:[['...WWWW..','.WWWWWWe.','WWWWWWWWe','WWWWWWWea','WWWWWWWea','WWWWWWeaa','eWWWWeaab','.eeeeaabb','..aabbb..'],['..WWWWe..','.WWWWWWWe','WWWWWWWWe','WWWWWWWWa','WWWWWWeea','eWWWWWeaa','eeWWeeaab','.eeeaaabb','...abbb..'],['...WWWe..','.WWWWWWe.','WWWWWWWWe','WWWWaaWWa','WWWaWWaWa','WWWabWaaa','eWWWaaaab','.eeWWaabb','...abbb..']]};
/* which of the three lock number k is: a curl now and then, never two together */
const MWV=(k,s)=>(k+s)%4===2?2:(k*3+s)%2;
/* a scrap of wool a lost clump leaves on the rim, small and big fruit */
const MWS={s:['.WWe.','WWWWa','eWaab','.aab.'],b:['...WWe...','.WWWWWe..','WWWaaWWe.','eWWWWWaWa','.eaaWWaab','...abaab.']};
/* the baby mealybug (a crawler: pink and bare, it has no wool of its own yet), climbing, seen from above: banded back, six legs, two feelers. 0 and 1 are its two steps, b = big fruit, s = small. Legs and feelers are the k cells outside the body, so only the body gets the dark line */
const MWG={b:[{b:['.srr.','skrkq','srrrq','sqpqp','srrrq','sqpqp','.rqp.'],l:[[0,-2],[-1,-3],[4,-2],[5,-3],[-2,2],[-3,1],[6,2],[7,1],[-2,4],[-3,4],[6,4],[7,4],[-2,6],[-3,7],[6,6],[7,7]]},{b:['.srr.','skrkq','srrrq','sqpqp','srrrq','sqpqp','.rqp.'],l:[[0,-2],[0,-3],[4,-2],[4,-3],[-2,2],[-3,2],[6,1],[7,0],[-2,4],[-3,5],[6,4],[7,3],[-2,6],[-3,6],[6,6],[7,6]]}],
 m:[{b:['.sr.','skkq','srrq','sqpp','.qp.'],l:[[0,-2],[3,-2],[-2,1],[5,1],[-2,3],[5,3]]},{b:['.sr.','skkq','srrq','sqpp','.qp.'],l:[[-1,-2],[4,-2],[-2,2],[5,0],[-2,4],[5,3]]}],
 s:[{b:['srq','krk','sqp','rqp'],l:[]},{b:['srq','krk','sqp','rqp'],l:[]}],x:[{b:['srq','kqk','rqp'],l:[]},{b:['srq','kqk','rqp'],l:[]}]};
/* the shade side: the same lock a step darker */
const MWD={W:'e',e:'a',a:'b'};
const MWL={
 put(m,x,y,rows){rows.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!=='.')m.set((x+i)+','+(y+j),MWC[r[i]]);});},
 at(m,x,y,rows){MWL.put(m,Math.round(x-rows[0].length/2+.01),Math.round(y-rows.length/2+.01),rows);},
 /* a dark line one cell wide round everything in m */
 edge(m){for(const k of[...m.keys()]){const c=k.indexOf(','),i=+k.slice(0,c),j=+k.slice(c+1);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const q=(i+a)+','+(j+b);if(!m.has(q))m.set(q,MWC.k);}}return m;},
 /* the middle of each clump, in the order they stay: upper left, right, bottom */
 C:[-2.25,-.15,1.95],P:(t,d)=>[Math.cos(t)*d,Math.sin(t)*d],
 K:R=>R<8?['x',2]:R<15?['s',2.5]:R<21?['m',3.5]:['l',4.5],
 /* clump i on a fruit R cells wide from the middle, with its own line round it */
 clump(R,i){const m=new Map(),L=[],C=MWL.C[i],[z,w]=MWL.K(R),D=R+(R<8?1.1:1.8)-w,h=.98-.9/D,n=Math.max(2,Math.round(h*2*D/(w*1.4)));
  for(let k=0;k<=n;k++){const u=k/n*2-1;L.push([...MWL.P(C+u*h,D+(k%2?.6:-.1)),z]);}
  if(R>12){const q=R<21?'s':R<30?'m':'l',v={s:2.5,m:3.5,l:4.5}[q],d=D-w*.5-v*.6,c=Math.max(1,Math.round(h*d/(v*1.7)));for(let k=0;k<=c;k++){const u=c?k/c*2-1:0;L.push([...MWL.P(C+u*h*.52,d+(k%2?.6:0)),q]);}}
  L.map((o,k)=>[...o,k]).sort((a,b)=>b[1]-a[1]).forEach(([x,y,s,k])=>{const V=MWLK[s],r=V[MWV(k,R+i)];MWL.at(m,x,y,x+y>R*.8?r.map(q=>q.replace(/[Wea]/g,c=>MWD[c])):r);});
  MWL.edge(m);for(const[k,c]of[...m])if(c===MWC.k){const q=k.indexOf(','),i=+k.slice(0,q),j=+k.slice(q+1);let n=0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const z=m.get((i+a)+','+(j+b));if(z&&z!==MWC.k)n++;}if(n>2)m.set(k,MWC.b);} /* no dark pits between two locks */
  return m;},
 /* a gluey strand from a to b: thick where it holds on, thin in the middle, sagging by g, a drop on the big ones */
 strand(m,a,b,g,fat){const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])*2)+2,B=new Map();for(let i=0;i<=n;i++){const t=i/n,x=Math.round(a[0]+(b[0]-a[0])*t),y=Math.round(a[1]+(b[1]-a[1])*t+g*4*t*(1-t));B.set(x+','+y,MWC.W);if(fat&&Math.abs(t-.5)>.26||fat>1)B.set(x+','+(y+1),MWC.a);}for(const[k,c]of B)if(!m.has(k)||c===MWC.W)m.set(k,c);},
 drop(m,x,y,h,big){const B=new Map();for(let j=0;j<h;j++)B.set(x+','+(y+j),MWC.W);MWL.put(B,x-(big?1:0),y+h,big?['.yo.','yooo','yoon','.nn.']:['yo','on']);MWL.edge(B);for(const[k,c]of B)if(c!==MWC.k||!m.has(k))m.set(k,c);},
 coat(R,n){const m=new Map(),P=MWL.P,C=MWL.C,fat=R>20?1:0,E=R-(MWL.K(R)[1]*(R>12?2.4:1.6));
  /* the strands, behind the wool: from clump to clump, or to the scrap a lost clump left on the rim */
  const S=(a,b,g)=>MWL.strand(m,P(a[0],n>a[2]?E:R-2),P(b[0],n>b[2]?E:R-2),g,fat);
  if(R>8){const B1=n>1?C[1]:C[1]-.12,B2=n>1?C[1]:C[1]+.12;
  if(R>12)S([C[0]+.2,0,0],[B1-(n>1?.45:0),0,1],R*.2);S([C[0]-.55,0,0],[B2+(n>1?.45:0),0,1],R*.17);}
  for(let i=2;i>=n;i--){const[x,y]=P(C[i],R-(R<15?.6:1.4)),q=new Map();MWL.at(q,x,y,MWS[R<15?'s':'b']);MWL.edge(q);for(const[k,c]of q)m.set(k,c);}
  let q=null;for(let i=n-1;i>=0;i--){const c=MWL.clump(R,i);if(!q)q=c;for(const[k,z]of c)m.set(k,z);}
  /* honeydew hangs from the lowest wool of the last clump */
  const bot={};for(const[k,c]of q)if(c!==MWC.k){const[i,j]=k.split(',').map(Number);if(bot[i]==null||j>bot[i])bot[i]=j;}
  const X=Object.keys(bot).map(Number).sort((a,b)=>bot[b]-bot[a]||a-b),x0=X[0],y0=bot[x0];MWL.drop(m,x0,y0+1,1,R>18);
  if(n>2&&R>8){const x1=X.find(x=>Math.abs(x-x0)>R*.55&&bot[x]>R*.6);if(x1!=null)MWL.drop(m,x1,bot[x1]+1,R>12?2:1,0);}
  return m;},
 /* where the bug of clump i sits */
 seat(R,i){const w=MWL.K(R)[1];return MWL.P(MWL.C[i],R>12?R-w*1.05:R-w*.6);},
 bug(R,p){const m=new Map(),g=MWG[R>18?'b':R>12?'m':R>8?'s':'x'][p],w=g.b[0].length>>1,h=g.b.length>>1;MWL.put(m,-w,-h,g.b);MWL.edge(m);for(const[x,y]of g.l)m.set((x-w)+','+(y-h),MWC.k);return m;},

 /* what lands on it: the wool swells up round the point they touch into a cup that holds the other fruit, and gluey strings run on up it, each with a drop at its end.
    R = the smaller of the two in cells, n = the way to the stuck fruit (0 to 31, clockwise from the right), u = 1 to 3 how far it has got */
 grip(R,n,u){const T=n/32*6.2832,cx=Math.cos(T),cy=Math.sin(T),to=(a,v)=>[a*cx-v*cy,a*cy+v*cx],m=new Map(),big=R>14,w=Math.max(3.4,Math.min(12,R*.74))*[0,.5,1.08,1][u],S=R<8?'xx':R<14?'sx':R<21?'ms':'lm',e=R<8?1.9:R<14?2.3:R<21?3.2:4,k=Math.max(1,Math.round(w/(e*1.25))),L=[];
  for(let i=-k;i<=k;i++){const v=i/k*w;L.push([...to(v*v/(2.1*R)+(i%2?.8:.2),v),S[Math.abs(i)===k?1:0],i+k]);}
  L.sort((a,b)=>b[1]-a[1]).forEach(([x,y,z,i])=>MWL.at(m,x,y,MWLK[z][MWV(i,n)]));MWL.edge(m);
  if(u>1&&R>7)for(const s of[-1,1]){const l=Math.min(9,R*.55)*(s<0?.7:1)*(u<3?.6:1),v0=s*w*.6;let px=0,py=0;for(let d=0;d<=l;d+=.4){const t=d/l,[x,y]=to(v0*v0/(2.1*R)+d,v0*(1-.3*t*t)).map(Math.round);px=x;py=y;for(const[K,c]of[[x+','+y,MWC.W],...(big&&t<.5?[[Math.abs(cy)>.7?(x+1)+','+y:x+','+(y+1),MWC.a]]:[])])if(!m.has(K))m.set(K,c);}}
  return m;}
};
/* pictures of the maps above, drawn once and kept (fzC would put a second line round them) */
const MWI=new Map();
function mwD(c,key,x,y,P,mk){key+='|'+P;let o=MWI.get(key);if(!o){const m=mk();let a=1e9,b=1e9,e=-1e9,f=-1e9;const L=[];for(const[k,z]of m){const q=k.indexOf(','),i=+k.slice(0,q),j=+k.slice(q+1);L.push(i,j,z);if(i<a)a=i;if(j<b)b=j;if(i>e)e=i;if(j>f)f=j;}
  const cv=document.createElement('canvas');cv.width=Math.max(1,(e-a+1)*P);cv.height=Math.max(1,(f-b+1)*P);const x2=cv.getContext('2d');for(let i=0;i<L.length;i+=3){x2.fillStyle=L[i+2];x2.fillRect((L[i]-a)*P,(L[i+1]-b)*P,P,P);}
  if(MWI.size>420)MWI.delete(MWI.keys().next().value);MWI.set(key,o={cv,a,b});}
 c.drawImage(o.cv,fq(x,P)+o.a*P,fq(y,P)+o.b*P);}
/* what each woolly fruit wore when it was last drawn, and since when each stuck fruit has been held */
const MWF=new Map(),MWH=new WeakMap();
/* clump i comes off fruit q (m 1: only its bug jumps off, 2: only the wool): it lifts away from the fruit, comes apart into three tufts that float down, and its bug jumps clear */
function mwShed(q,i,g,m){const A=FXC;if(!A||RMO||!g)return;const P=g.P,R=Math.max(3,Math.round(q.r/P)),C=MWL.C[i],[dx,dy]=MWL.P(C,1),f=q.f,Z=MWL.K(R)[0],[bx,by]=MWL.seat(R,i),X=f.x,Y=f.y;
 if(m!==1){fxAd(A,{k:'fn',x:X,y:Y,T:.16,fa:1,ly:1,d:(c,p,g2)=>{const k=p.t<.08?1:3;mwD(c,'mc'+R+'.'+i,f.x+dx*k*P,f.y+dy*k*P-(k>1?P:0),P,()=>MWL.clump(R,i));}});
 const N=R<9?2:3,V=MWLK[Z];for(let k=0;k<N;k++){const s=N>1?k/(N-1)*2-1:0,[tx,ty]=MWL.P(C+s*.6,R+2),vx=(dx*34+s*-dy*30)*g.K,ph=i*2+k*1.7;
  fxAd(A,{k:'fn',x:X+tx*P,y:Y+ty*P,vx,vy:(dy*30-46)*g.K,g:150*g.K,dr:1.6,T:1.05,dl:.16,fa:1,ly:1,fy:g.bot-3*P,d:(c,p,g2)=>{const u=(p.t-.16)/1.05,st=u<.55?3:u<.72?2:u<.88?1:0,sw=Math.sin((p.t-.16)*7+ph)*5*g2.K;mwD(c,'mt'+Z+k+st,p.x+sw,p.y,P,()=>{const m=new Map();MWL.at(m,0,0,V[2-k]);MWL.edge(m);return st>2?m:fxFade(m,[.3,.5,.75][st]);});}});}}
 if(m===2)return;const bv=dx<0?-1:1;fxAd(A,{k:'fn',x:X+bx*P,y:Y+by*P,vx:bv*(46+i*14)*g.K,vy:-150*g.K,g:620*g.K,T:.85,dl:.08,fa:.85,ly:1,fy:g.bot-(R>18?4:2)*P,d:(c,p,g2)=>{mwBug(c,R,fst(p.t,12)%2,p.x,p.y,P);}});}
function mwBug(c,R,f,x,y,P){mwD(c,'mb'+(R>18?3:R>12?2:R>8?1:0)+f,x,y,P,()=>MWL.bug(R,f));}
function mwCoat(c,g,q,t){const P=g.P,R=Math.max(3,Math.round(q.r/P)),n=q.f?Math.max(1,Math.min(3,q.n)):q.n,W=q.f?3:n;if(n<1)return;const fl=q.y+q.r>g.bot-6*P;if(fl){c.save();c.beginPath();c.rect(g.L-4*P,-9999,g.R-g.L+8*P,9999+g.bot);c.clip();}
 mwD(c,'mw'+R+'.'+W,q.x,q.y,P,()=>MWL.coat(R,W));
 for(let i=0;i<n;i++){const[x,y]=MWL.seat(R,i),v=RMO?0:Math.sin(t*.9+i*2.1+(q.f?q.f.seed||0:0)),w=R>8?Math.round(v*(R>18?2:1)):0,mv=!RMO&&Math.abs(Math.cos(t*.9+i*2.1+(q.f?q.f.seed||0:0)))>.55,C=MWL.C[i];mwBug(c,R,mv?fst(t,6)%2:0,q.x+(x-Math.sin(C)*w)*P,q.y+(y+Math.cos(C)*w)*P,P);}if(fl)c.restore();}
{const o=cuMark;cuMark=function(c,g,q,t){
 if(q.k==='w')return mwCoat(c,g,q,t);
 if(q.k==='y'){const P=g.P,R=Math.max(3,Math.round(q.r/P)),w=q.ws;let u=3;if(w&&!RMO){let t0=MWH.get(w);if(t0==null)MWH.set(w,t0=t);const a=t-t0;u=a<.05?1:a<.14?2:3;}
  const n=((Math.round(Math.atan2(-q.dy,-q.dx)/6.2832*32)%32)+32)%32;return mwD(c,'my'+R+'.'+n+'.'+u,q.x,q.y,P,()=>MWL.grip(R,n,u));}
 return o(c,g,q,t);};}
/* the curse's own front layer: the grips go over every coat, and a coat that got smaller sheds what it lost */
{const f0=FXS.C_en.front;FXS.C_en.front=(c,g,s,t)=>{const l=s.l;if(l.p&&s.dnt==null&&l.mk){if(l.mk.some(q=>q.k==='y'))l.mk.sort((a,b)=>(a.k==='y')-(b.k==='y'));
  const now=new Set();for(const q of l.mk)if(q.k==='w'){now.add(q.f);const n=Math.min(3,q.n),w=MWF.get(q.f);if(w&&n<w.n)for(let i=n;i<w.n;i++)mwShed(q,i,g,1);MWF.set(q.f,{n,r:q.r});}
  for(const[f,w]of MWF)if(!now.has(f)){MWF.delete(f);if(!f.dead&&!(f.wl>0)&&(!FXC||!FXC.live||FXC.live(f)))for(let i=0;i<3;i++)mwShed({f,r:w.r},i,g,i<w.n?0:2);}}else if(MWF.size)MWF.clear();
  f0(c,g,s,t);};
 /* on the fruit in your hand the wool goes on clump by clump as the bug's tuft hits it */
 const t0=FXS.C_en.top,top=(c,g,s,t)=>{const l=s.l;if(s.k!=='mealy')return t0(c,g,s,t);if(l.p&&s.dnt==null&&l.hot&&l.hx!=null&&(RMO||s.at==null||s.at>.54))mwCoat(c,g,{x:l.hx,y:l.hy,r:l.hr,n:RMO||s.at==null?3:Math.min(3,1+Math.floor((s.at-.54)/.07))},t);};
 FXS.C_en.top=FXS.C_e2.top=top;}
