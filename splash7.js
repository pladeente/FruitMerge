/* splash7.js (v1.280): the scenes of the hybrids' own fusions (DESIGN.md "The twelve hybrids"). All of them listen to the event the hybrids already send, fx.ev('hyb',{dv,k}) (engine.js hyF, d4Mg, d4Up, hdT).
   On the jar rim, solid: Stunt Double, Spirit Level, Opera House. Small bits out of the fruit, in place of the ones every jar has (hybfx, splash6.js): Trail Mix, Rock Candy, New Leaf.
   SP7 = their poses, made with the kit of splash2.js. Loads after splash6.js. */
const SP7=(()=>{const{Z,S,L,F,T,C}=SP2,K=NBK,I=(G,i,j,c)=>K.put(G,i,j,c),blk=['#0e0a1c','#1f1a34','#35304e','#5a5478','#8a84a8'],vel=['#4a0818','#86102c','#c01c3c','#e84a58','#ff8f86'],gd=['#6a3018','#a85a12','#e09600','#ffd43b','#fff3a0'],lime=['#4a7a10','#86b81c','#c0e63a','#e4fa7a','#fbffd0'],yel=['#8a4a00','#d08400','#ffc21a','#ffe066','#fff6c0'];
 const bits={},g=(k,r,P,ol)=>bits[k]||(bits[k]=Z('s7'+k,24,24,G=>{K.part(G,()=>r.forEach((q,j)=>[...q].forEach((z,i)=>z!=='.'&&I(G,i-(q.length>>1),j-(r.length>>1),P[z]))),ol?{ol}:undefined);}));
return{
 /* the clapperboard on its little stand: a = how far its stick is up (0 shut to 3). The scene draws the last fruit on it */
 clap:a=>Z('cl'+a,110,150,G=>{for(const d of[-1,1])K.part(G,()=>K.poly(G,[[d*12-2,-5],[d*12+2,-5],[d*14+3,0],[d*14-3,0]],(i,j,u)=>K.shade(C.wood,.95-.6*u,i,j,.2)));
  K.part(G,()=>K.rect(G,-21,-31,42,27,(i,j,w,h)=>i<1||j>h-2||i>w-2?blk[1]:K.shade(blk,.62-.3*i/w-.006*j,i,j,.2)));
  /* the slate's white rules and chalk marks */
  for(let i=-19;i<=18;i++)for(const y of[-12])I(G,i,y,'#dcd8ec');for(let j=-28;j<=-13;j++)I(G,5,j,'#dcd8ec');for(let i=6;i<=18;i++)I(G,i,-20,'#dcd8ec');for(const x of[-7,6])for(let j=-11;j<=-7;j++)I(G,x,j,'#dcd8ec');
  for(const[x,y,w]of[[8,-23,8],[8,-17,3],[13,-17,4],[-17,-9,7],[-4,-9,7],[9,-9,7]])for(let k=0;k<w;k++)I(G,x+k,y-(k%3===1?1:0),'#ffffff');
  /* the stick turns on its hinge at the left */
  const w=[0,-.09,-.18,-.27][a],st=(y0,an)=>K.part(G,()=>{const c=Math.cos(an),s=Math.sin(an);K.poly(G,T([[-1,y0],[42,y0],[42,y0+5],[-1,y0+5]],an,-20,-31),(i,j)=>{const x=(i+.5+20)*c+(j+.5+31)*s,y=-(i+.5+20)*s+(j+.5+31)*c;return Math.floor((x+(y-y0)*1.1)/5.4)&1?K.shade(blk,.5-.03*(y-y0),i,j,.1):y-y0<1.6?'#ffffff':y-y0<3.6?'#ece8f6':'#b8b2d0';});});
  st(-1,0);st(-7,w);K.part(G,()=>K.ell(G,-19.5,-31.5,2.7,2.7,S(gd)));I(G,-20,-32,gd[0]);I(G,-19,-31,gd[0]);}),
 /* the stunt helmet, from its front left: white, a red stripe over the top, a gold star, a dark visor. t = tipped by the bang */
 helm:t=>Z('hm'+t,60,60,G=>{const a=[0,-.16,.1][t],W=['#6b6590','#a8a2c8','#dcd8ec','#f6f4ff','#ffffff'];K.part(G,()=>K.poly(G,T([[-11,-1],[-12,-9],[-9.4,-16],[-3.6,-19.6],[3.6,-19.6],[9.4,-16],[12,-9],[11,-1],[7,0],[-7,0]],a),(i,j,u,v)=>{const x=i*Math.cos(a)+j*Math.sin(a);return Math.abs(x)<3?K.shade(C.red,1-.35*u-.35*v,i,j,.15):Math.abs(x)<4?gd[2]:K.shade(W,1.02-.45*u-.35*v,i,j,.2);}));
  K.part(G,()=>K.poly(G,T([[-10,-11],[10,-11],[9.6,-4.6],[-9.6,-4.6]],a),(i,j,u,v)=>u-v*.4>.12&&u-v*.4<.24?'#8ac8f0':K.shade(['#101634','#1c2a5a','#2c4a8a','#4c7cc0'],.7-.55*u-.2*v,i,j,.15)));
  const[x,y]=T([[0,-14.6]],a)[0];for(const[i,j]of[[0,-2],[-2,-1],[-1,-1],[0,-1],[1,-1],[2,-1],[-1,0],[0,0],[1,0],[-1,1],[1,1]])I(G,x+i,y+j,'#ffd43b');}),
 /* the spirit level on two bricks. b = how close its two spirits are (0 at the ends to 5 touching), w = their hem moves, on = the glass lights up */
 level:(b,w,on)=>Z('lv'+b+w+(on?1:0),110,60,G=>{const br=['#5c1c14','#94382a','#c85c3c','#e88a5c','#ffbe90'];
  for(const d of[-1,1])K.part(G,()=>K.rect(G,d*20-7,-8,14,8,(i,j,q)=>j===4&&i>1&&i<q-2?br[1]:K.shade(br,1-.6*i/q-.05*j,i,j,.25)));
  K.part(G,()=>K.rect(G,-31,-29,62,21,(i,j,q,h)=>j<3?K.shade(yel,1.08-.5*i/q,i,j,.15):j>h-4?K.shade(yel,.62-.4*i/q,i,j,.15):K.shade(yel,.8-.5*i/q,i,j,.15)));
  for(let i=-30;i<=29;i++){I(G,i,-26,yel[1]);I(G,i,-12,yel[0]);}
  K.part(G,()=>K.rect(G,-31,-29,4,21,(i,j)=>blk[j<3?3:i<2?2:1]));K.part(G,()=>K.rect(G,27,-29,4,21,(i,j)=>blk[j<3?2:i<2?1:0]));
  /* the glass: green spirit, two dark rings */
  K.part(G,()=>K.poly(G,[[-20,-27],[20,-27],[22.6,-24],[22.6,-14],[20,-11],[-20,-11],[-22.6,-14],[-22.6,-24]],(i,j)=>{const v=(j+27)/16;return v<.14?lime[4]:K.shade(lime,(on?1.08:.86)-.62*v,i,j,.3);}));
  for(const d of[-1,1])for(let j=-26;j<=-12;j++)I(G,d*9+(d<0?0:-1),j,'#2c4a0c');
  for(const d of[-1,1]){const x=Math.round(d*(16.4-b*2.24)),y=-19;K.part(G,()=>{for(let j=-6;j<=5;j++)for(let i=-4;i<=3;i++){const m=Math.abs(i+.5),r=j<-2?Math.sqrt(Math.max(0,1-((j+2)/4.6)**2))*4.2:4.2;if(m>r)continue;if(j===5&&((i+4+w*2)>>1)%2===0)continue;I(G,x+i,y+j,i<-1&&j<1?'#ffffff':i>1||j>3?'#c8bff0':'#f2eeff');}},{ol:'#4a3f8a'});
   for(const q of[-2,1]){I(G,x+q-(d<0?0:0),y-2,'#2a1a4a');I(G,x+q,y-1,'#2a1a4a');}if(on){I(G,x-1,y+1,'#ff6a8a');I(G,x,y+1,'#ff6a8a');}else I(G,x-(d<0?0:1),y+1,'#2a1a4a');}
  for(let i=-19;i<=-9;i++)I(G,i,-26,'#ffffff');}),
 /* the little opera house. c = the curtain (0 up and open to 5 closed), l = the lamp: 0 not there, 1 hangs and burns, 2 the same, flames the other way, 3 to 6 on its way down, 7 in pieces */
 opera:(c,l)=>Z('op'+c+','+l,120,120,G=>{const mar=['#5a3a5c','#8c6a8e','#c0a2bc','#e6d2de','#fff6fa'];
  /* the stage behind the arch: a night set with a moon */
  K.rect(G,-22,-34,44,27,(i,j)=>{const x=i-22,y=j-34;return y>-13-Math.round(Math.abs(Math.sin(x*.31))*5)?'#141440':j<9?'#232468':j<16?'#2c2f7a':'#3b3f98';});for(const[i,j]of[[-16,-26],[-13,-21],[13,-26],[16,-21],[11,-18],[-15,-17]])I(G,i,j,'#fff3c0');
  K.rect(G,-22,-10,44,3,(i,j)=>j?(i+3)%6===0?C.wood[0]:C.wood[2]:C.wood[3]);
  /* the lamp */
  if(l){const d=[0,0,0,3,8,14,19,0][l];if(l<7){if(l<3)for(let j=-34;j<=-24;j++)I(G,j&1?0:-1,j,gd[j&1?3:2]);const y=-23+d*.53;
    K.part(G,()=>{K.ell(G,-.5,y,2,2,S(gd));K.chain(G,[[-9,y+1,1],[-6,y+5,1.1],[-.5,y+3,1.1],[5,y+5,1.1],[8,y+1,1]],(i,j,s,n)=>K.shade(gd,.72-.4*n,i,j,.1));K.rect(G,-1,y,2,6,gd[2]);});
    for(const[x,h]of[[-9,0],[-5,3],[4,3],[8,0]]){K.rect(G,x,y+h-3,1,3,'#fff6e0');if(l<3){const q=l===1?0:1;I(G,x,y+h-4,'#ffd43b');I(G,x+(q?0:0),y+h-5,q?'#ff9a1a':'#fff3a0');if((x+q)&1)I(G,x,y+h-6,'#ff9a1a');}}
    for(const[x,h]of[[-9,3],[-7,6],[-4,7],[-1,8],[3,7],[6,6],[8,3]]){I(G,x,y+h,'#c8f4ff');I(G,x,y+h+1,'#8ad0f0');}}
   else{for(const[x,y,q]of[[-13,-11,0],[-9,-12,1],[-6,-11,2],[-5,-13,2],[-2,-12,1],[1,-11,0],[2,-14,2],[5,-12,2],[8,-11,1],[12,-12,0]]){I(G,x,y,q===2?gd[3]:'#ffffff');I(G,x+1,y,q===2?gd[1]:'#8ad0f0');if(q)I(G,x,y-1,q===2?gd[2]:'#c8f4ff');}}}
  /* the curtain: two halves and the swag over them */
  const w=[4,7,11,15,19,22][c];for(const d of[-1,1])K.part(G,()=>{for(let j=-35;j<=-8;j++){const tie=c===0?1-.45*Math.exp(-(((j+19)/5)**2)):1,W=Math.max(2,Math.round(w*tie));for(let i=0;i<W;i++){const x=d<0?-22+i:21-i,f=((i*(22/Math.max(6,w)))+(j>-20?0:0))%5.5;I(G,x,j,j>-10?gd[i%3===1?3:2]:vel[f<1.1?1:f<2.3?3:f<3.2&&d<0?3:f<4.4?2:1]);}}},{ol:'#2a0614'});
  if(c===0)for(const d of[-1,1])K.part(G,()=>K.rect(G,d<0?-22:19,-19,3,2,gd[3]));
  K.part(G,()=>{for(let i=-22;i<=21;i++){const u=((i+22)%11)/11,h=4+Math.round(Math.sin(u*Math.PI)*3.4);for(let j=0;j<=h;j++)I(G,i,-36+j,j===h?gd[3]:vel[u<.2?1:u<.55?3-(j>3?1:0):u<.8?2:1]);}},{ol:'#2a0614'});
  /* the marble arch, its posts and steps, the gold crest */
  for(const d of[-1,1]){K.part(G,()=>K.rect(G,d<0?-29:22,-36,7,32,(i,j)=>(i===2||i===4)&&j>2&&j<29?mar[1]:K.shade(mar,(d<0?1:.82)-.1*i,i,j,.15)));K.part(G,()=>K.rect(G,d<0?-30:21,-39,9,3,(i,j,q)=>K.shade(gd,1-.5*i/q-.15*j,i,j,.15)));}
  K.part(G,()=>K.poly(G,[[-31,-39],[31,-39],[31,-42],[14,-44],[0,-47],[-14,-44],[-31,-42]],(i,j,u,v)=>v>.82?gd[1]:K.shade(mar,1.05-.4*u-.25*v,i,j,.2)));K.rect(G,-22,-38,44,2,(i,j)=>j?'#2a0614':mar[0]);K.part(G,()=>K.ell(G,-.5,-42,3,2.8,S(gd)));I(G,-1,-43,C.red[3]);I(G,0,-43,C.red[2]);I(G,-1,-42,C.red[2]);I(G,0,-42,C.red[1]);
  K.part(G,()=>K.rect(G,-31,-7,62,4,(i,j,q)=>j===0?C.wood[4]:K.shade(C.wood,.95-.55*i/q-.1*j,i,j,.2)));K.part(G,()=>K.rect(G,-34,-3,68,3,(i,j,q)=>K.shade(mar,.95-.5*i/q-.14*j,i,j,.2)));
  for(let k=-3;k<=3;k++){const on=c<4;K.part(G,()=>K.rect(G,k*8-2,-9,3,2,(i,j)=>j?gd[1]:on?'#fff3a0':gd[2]),{ol:'#40242c'});}}),
 shard:f=>g('sh'+f,[['w.','ab'],['.w','wb','a.'],['wab'],['a','w','b']][f],{w:'#ffffff',a:'#c8f4ff',b:'#4ca8d8'}),
 /* Trail Mix: a peanut, an almond, a raisin, a cashew, a sweet in its shell (c), three turns each */
 nut:(k,f,c)=>k===0?g('pn'+f,[['.aab...','aawb...','aabbaa.','.bbaawb','..baabb','...bbb.'],['...aa..','..awab.','..aabb.','..abb..','.awaab.','.aaabb.','..bbb..'],['...aab.','..aawb.','.aaabb.','aawbb..','aabb...','.bb....']][f],{w:'#ffe9b8',a:'#e8b468',b:'#b87830'},'#5a3414')
  :k===1?g('al'+f,[['...ab.','.aabb.','aacab.','acabb.','.bbb..'],['..a..','.aab.','.acb.','aacbb','aabbb','.bbb.'],['.ab...','.aabb.','.acaab','.bbcab','..bbb.']][f],{a:'#c87a3c',b:'#8a4418',c:'#e8a868'},'#3c1a0c')
  :k===2?g('rs'+f,[['.aab.','abcab','acbbb','.bbb.'],['.ab.','aacb','abcb','cabb','.bb.'],['.aab.','abacb','abcbb','.bbb.']][f],{a:'#7a4a8a',b:'#4a2458',c:'#2c1238'},'#1c0a24')
  :k===3?g('cs'+f,[['.aaaa.','aawwab','ab..bb','ab....','.b....'],['.aa...','aab...','aw....','aa..a.','aawab.','.bbb..'],['....a.','....ab','aa..ab','bawwab','.bbbb.']][f],{w:'#fff6d8',a:'#f0d49a',b:'#c89a58'},'#6a4420')
  :g('sw'+c,['.aab.','awaab','aaabb','.bbb.'],[{w:'#ffffff',a:'#ff5a4a',b:'#b81c2c'},{w:'#ffffff',a:'#4cb8f0',b:'#1f6fb0'},{w:'#ffffff',a:'#ffd43b',b:'#d08400'}][c]),
 /* Rock Candy: rough sugar crystals in three colours, and the candy on its stick, four turns */
 sugar:(f,c)=>g('sg'+f+c,[['.ww..','wwaa.','waabb','.abb.'],['..w..','.wab.','wwabb','aabbb','.bb..'],['ww.','wab','abb'],['.wa.','wwab','aabb']][f],[{w:'#ffffff',a:'#ffb0d8',b:'#e85aa8'},{w:'#ffffff',a:'#a8e4ff',b:'#4aa8e0'},{w:'#ffffff',a:'#d8b8ff',b:'#9a5ae0'}][c]),
 stick:(f,c)=>Z('rc'+f+c,50,50,G=>{const a=f*.7854,p=P=>T(P,a),R=[['#8a1c5c','#d8449a','#ff8cc8','#ffd0ea','#ffffff'],['#1a4a8a','#3a94d8','#7accf8','#c8f0ff','#ffffff']][c];K.part(G,()=>K.poly(G,p([[-1,2],[1,2],[1,13],[-1,13]]),(i,j)=>C.cream[2]),{ol:C.wood[1]});
  K.part(G,()=>{for(const[x,y,r]of[[0,3,2.6],[-2,0,3],[2,-1,3],[-1.6,-4,3],[1.8,-5,2.8],[0,-8,2.6]]){const[q,z]=p([[x,y]])[0];K.poly(G,[[q-r,z],[q,z-r],[q+r,z],[q,z+r]],(i,j)=>{const u=i+.5-q,v=j+.5-z;return R[u+v<-r*.45?4:u<0&&v<0?3:u+v<r*.4?2:1];});}},{ol:R[0]});}),
 /* New Leaf: a maple leaf, four ways up, c = green, gold, orange, red */
 leaf:(f,c)=>{const R=[C.grn.slice(0,5),['#8a4a08','#d08400','#ffc21a','#ffe066'],['#7a2c08','#c8500e','#fb8a1a','#ffb85a'],['#5a0c18','#a81c28','#e63c3c','#ff7a5a']][c],[r,st]=[[['.....w.....','....waa....','..w.wab.a..','..wwabaab..','w..wabaaa.b','waawabaaabb','.waababbab.','..aaabbab..','.aaaababbb.','..a..a..b..'],[[0,5],[0,6],[1,7]]],[['...w..aa...','...waaaab..','.w.waaabaaa','.wwaaabaab.','..waabaabb.','.waabaaab..','waaabbbbbb.','.aabaaabb..','...aaab....','...aa.b....'],[[-4,4],[-5,5],[-6,5]]],[['..w...a....','.wwa.waa.a.','wwaaaaaaaab','.bbbbbbbbbb','..b..bb..b.'],[[6,1],[7,1],[8,0]]],[['...aa..w...','..waaaab...','waaabaab.b.','.waabaabbb.','.waabaabb..','..waaabaab.','.waaaaabaab','..waaabaab.','....aaab...','....a.bb...'],[[4,4],[5,5],[6,5]]]][f],P={w:R[3],a:R[2],b:R[1]};
  return bits['l'+f+c]||(bits['l'+f+c]=Z('nl'+f+c,24,24,G=>{K.part(G,()=>r.forEach((q,j)=>[...q].forEach((z,i)=>z!=='.'&&I(G,i-5,j-(r.length>>1),P[z]))),{ol:R[0]});for(const[x,y]of st)I(G,x,y,R[0]);}));}
};})();
Object.assign(FXS,{
 /* the board shows the last fruit the Doppelgänger passed. At the floor it takes that size, and the stick snaps shut */
 stunt:{x:g=>fxBX('stunt',.24,54,g),ev(s,n,o,A){if(n==='jar'){s.pl=null;s.cp=0;}if(n!=='hyb'||o.dv!=='dop'||!(s.p>0))return;if(o.k==='pass'){s.pl=o.l;s.pt=A.t;}else if(o.k==='go'){s.pl=o.l;s.fq=A.t;}},
  back(c,g,s,t,A){spBk((c,x,y,g,f,t)=>{const P=g.P,X=x-7*P,on=f>=0&&f<16,q=RMO?0:SPX.stp(t,3)%26,a=on?[2,0,0,0,0,0,0,0,0,1,1,2,2,3,2,2][f]:q===20?3:2;spD(c,SP7.clap(a),X,y,g);if(s.pl!=null){const nw=t-s.pt<.25;spF(c,s.pl,X-7.5*P,y-20.5*P,(nw?7.6:6.6)*P);}
   spD(c,SP7.helm(on&&f<6?1+(f>>1&1):0),x+27*P,y,g);if(on&&f>0&&f<6)for(let k=0;k<5;k++){const w=-2.7+k*.55,r=[6,9,11,12,13][f-1];fxR(c,X+(13+Math.round(Math.cos(w)*r))*P,y+(-36+Math.round(Math.sin(w)*r*.8))*P,P,f<4?'#ffd43b':'#e09600',2,2);}}).call(this,c,g,s,t,A);}},
 /* two spirits in the level's glass: they drift, and slide together when a Twin Spirits' match comes */
 slevel:{x:g=>fxBX('slevel',.74,64,g),ev(s,n,o,A){if(n==='hyb'&&o.dv==='twn'&&s.p>0&&(o.k==='go'||!(s.fq>A.t-1)))s.fq=A.t;},back:spBk((c,x,y,g,f,t)=>{const on=f>=0&&f<26,z=RMO?0:SPX.stp(t,1.5)%8,b=on?[1,2,3,4,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,4,3,3,2,2,1][f]:[0,0,1,1,1,0,0,1][z],w=RMO?0:SPX.stp(t,on?7:3)&1;spD(c,SP7.level(b,w,on&&f>3&&f<21),x,y,g);if(on&&f>4&&f<20){const P=g.P,h=(f-4)*1.3;for(const d of[-1,1])if(f<13||f&1)fxStar(c,x+d*(5+(f>>2))*P,y-Math.round(31+h*.6)*P,P,f&2?2:1,d<0?'y':'w');}})},
 /* a Chandelier in the jar: the curtain is up and its lamp burns on the stage. It shatters: the lamp comes down, then the curtain */
 ophouse:{x:g=>fxBX('ophouse',.26,70,g),ev(s,n,o,A){if(n==='jar')s.cv=5;if(n==='hyb'&&o.dv==='chd'&&o.k==='go'&&s.p>0)s.fq=A.t;},back(c,g,s,t,A){spBk((c,x,y,g,f,t)=>{const up=!!(s.l&&s.l.up),on=f>=0&&f<22,P=g.P;if(s.cv==null)s.cv=5;const T=SPX.stp(t);if(s.ct!==T){s.ct=T;const w=up||on&&f<13?0:5;s.cv+=Math.sign(w-s.cv)*(RMO?5:1);s.cv=Math.max(0,Math.min(5,s.cv));}
   const cv=on&&f<4?0:s.cv,l=on?(f<4?3+f:f<20?7:0):up||cv<5?(up?1+(RMO?0:SPX.stp(t,5)&1):0):0;spD(c,SP7.opera(cv,l),x,y,g);if(on&&f>=4&&f<10){const q=f-4;for(let k=0;k<9;k++){const w=-2.9+k*.33,r=3+q*3.2,X=x+Math.round(Math.cos(w)*r)*P,Y=y+Math.round(-11+Math.sin(w)*r+q*q*.55)*P;if(Math.abs(X-x)<20*P&&Y<y-9*P)NBK.draw(c,SP7.shard((k+q)&3),X,Y,P);}if(q<2)fxStar(c,x,y-14*P,P,3,'w');}}).call(this,c,g,s,t,A);}},
 /* nuts, raisins and sweets fall out with each Cherry */
 tmix:{ev(s,n,o,A){if(n!=='hyb'||o.dv!=='pip'||!(s.p>0))return;spBits(A,o.x,o.y-o.r*.4,o.k==='mg'?13:7,{v:o.k==='mg'?230:190,sp:o.k==='mg'?4.2:2.8,G:560,T:1.6},(c,x,y,P,t,k)=>NBK.draw(c,SP7.nut(k%5,RMO?0:(Math.floor(t*8)+k)%3,(k/5|0)%3),x,y,P));}},
 /* sugar crystals come off it as it grows. It shatters, or merges: a burst of them, and two candies on their sticks */
 rcandy:{ev(s,n,o,A){if(n!=='hyb'||o.dv!=='geo'||!(s.p>0))return;const up=o.k==='up';spBits(A,o.x,o.y-(up?o.r*.6:0),up?7:15,{v:up?130:240,sp:up?3:5,G:up?210:540,T:up?1.1:1.45},(c,x,y,P,t,k)=>NBK.draw(c,SP7.sugar(RMO?0:(Math.floor(t*9)+k)&3,k%3),x,y,P));
  if(!up)spBits(A,o.x,o.y,2,{v:270,sp:1.3,G:640,T:1.7},(c,x,y,P,t,k)=>NBK.draw(c,SP7.stick(RMO?k*7:(Math.floor(t*10)*(k?1:7)+k*3)&7,k),x,y-6*P,P));
  spBits(A,o.x,o.y,up?4:7,{v:120,sp:5.6,G:-40,T:.8},(c,x,y,P,t,k)=>fxStar(c,x,y,P,(Math.floor(t*8)+k)&1?2:1,'w'));}},
 /* leaves rock down to the floor: green the first time it grows, then gold, orange and red */
 nleaf:{ev(s,n,o,A){if(n!=='hyb'||o.dv!=='aut'||!(s.p>0))return;const m=Math.min(3,o.k==='up'?Math.max(0,(o.n||1)-1):o.n||0);spBits(A,o.x,o.y-o.r*.5,o.k==='mg'?12:7,{v:175,sp:4,G:150,T:2.3,dl:.02},(c,x,y,P,t,k)=>{const q=RMO?0:Math.sin(t*4+k*1.9),f=RMO?k&1:q>.6?1:q<-.6?0:q>0?2:3;NBK.draw(c,SP7.leaf(f,Math.max(0,m-(k%4===3?1:0))),Math.max(A.g.L+7*P,Math.min(A.g.R-7*P,x+(RMO?0:Math.round(q*3))*P)),y-4*P,P);});}}
});
/* these three throw bits of their own: the hybrid's plain ones (hybfx) stay out while the fusion is held */
{const e=FXS.hybfx.ev,W={pip:'tmix',geo:'rcandy',aut:'nleaf'};FXS.hybfx.ev=function(s,n,o,A){const k=n==='hyb'&&W[o.dv],q=k&&A.S&&A.S[k];if(q&&q.p>0)return;return e.apply(this,arguments);};}
