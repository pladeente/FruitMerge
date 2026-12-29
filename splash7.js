/* splash7.js (v1.280): the scenes of the hybrids' own fusions (DESIGN.md "The twelve hybrids"). All of them listen to the event the hybrids already send, fx.ev('hyb',{dv,k}) (engine.js hyF, d4Mg, d4Up, hdT).
   On the jar rim, solid: Stunt Double, Spirit Level, Opera House, One Basket, Egg Hunt, Horse Chestnut, On the Fence, Cheese Board. Small bits out of the fruit, in place of the ones every jar has (hybfx, splash6.js): Trail Mix, Rock Candy, New Leaf, Grenadine.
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
  return bits['l'+f+c]||(bits['l'+f+c]=Z('nl'+f+c,24,24,G=>{K.part(G,()=>r.forEach((q,j)=>[...q].forEach((z,i)=>z!=='.'&&I(G,i-5,j-(r.length>>1),P[z]))),{ol:R[0]});for(const[x,y]of st)I(G,x,y,R[0]);}));},
 /* One Basket: a small hot air balloon, tied to the rim. fl = the burner's flame (0 none, 1 pilot, 2 and 3 roaring), up = cells off the rim (the ropes stretch). Two eggs ride in its one basket */
 hab:(fl,up)=>Z('hb'+fl+','+up,100,120,G=>{const wk=['#5a3018','#8a5228','#b87a3c','#dca45c','#f4cc8a'],y=-up;
  for(const d of[-1,1]){K.line(G,d*7,y-3,d*17,-1,C.cream[1]);K.part(G,()=>K.rect(G,d*17-1,-3,3,3,(i,j)=>j?C.wood[1]:C.wood[3]));}
  /* the envelope: eight gores that meet at the crown and at the mouth */
  K.part(G,()=>{for(let j=-42;j<=-15;j++){const v=j+.5,h=v<-27?Math.sqrt(Math.max(0,1-((v+27)/15.6)**2))*17:17-Math.pow((v+27)/12.5,1.7)*12.4;for(let i=-18;i<=17;i++){const x=i+.5;if(Math.abs(x)>h)continue;const u=Math.asin(Math.max(-1,Math.min(1,x/h)))/1.5708,g=Math.floor((u+1)*3.5),R=[C.red,gd,C.teal][g%3],L=.56-.34*u-(v+27)*.012+(fl>1&&v>-25?.2:0);I(G,i,y+j,j>-18?(i%3?C.red[1]:C.red[2]):Math.abs((u+1)*3.5-g-.5)>.43&&h>7?R[1]:K.shade(R,Math.max(.15,L),i,j,.25));}}});
  if(fl>1)K.part(G,()=>K.poly(G,[[-3,y-11],[3,y-11],[fl===2?2.4:3.4,y-17],[fl===2?.6:-.8,y-22],[fl===2?-3:-2.2,y-17]],(i,j)=>Math.abs(i+.5)<1.4&&j>y-18?'#fff6c0':j>y-19?'#ffd43b':'#ff8a1a'),{ol:'#a83808'});else if(fl)I(G,-1,y-13,'#4cc9f0'),I(G,0,y-13,'#c8f4ff'),I(G,0,y-14,'#ffd43b');
  for(const d of[-1,1]){K.line(G,d*6-(d>0?1:0),y-9,d*4-(d>0?1:0),y-15,'#40242c');}
  K.part(G,()=>K.rect(G,-3,y-12,6,2,(i,j)=>C.steel[i<2?4:i<4?3:1]));
  for(const[x,c]of[[-3.4,['#a86a3a','#d89860','#f0c090','#ffe4c4']],[3.4,['#3a86b8','#6ab4e0','#a4dcf4','#e8fbff']]])K.part(G,()=>K.ell(G,x,y-9.6,2.9,3.6,(i,j,u,v)=>K.shade(c,.72-.4*u-.35*v,i,j,.1)));
  K.part(G,()=>K.poly(G,[[-8,y-9],[8,y-9],[6.6,y],[-6.6,y]],(i,j,u)=>j-y<-7?K.shade(wk,1.1-.5*u,i,j,.1):wk[Math.max(0,Math.min(4,3-Math.round(u*1.8)-((i+((j&2)?2:0))%4===0?1:0)+(((i>>1)+(j>>1))&1?0:-1)))]));}),
 /* Egg Hunt: a painted egg in its cup. m = the colour a Chameleon pays (0 green, 1 gold, 2 red), k = its pattern, a = it rocks (-1 0 1) */
 egg:(m,k,a)=>Z('eg'+m+k+','+a,80,120,G=>{const R=[['#0e4a2c','#1f7a3c','#2fb45a','#7ee07c','#d4ffb8'],['#8a4a08','#c87a08','#ffb81c','#ffe066','#fff6c0'],['#6a0c2c','#a81c3c','#ee3c4c','#ff8a72','#ffd0b8']][m],Q=[['#ffffff','#ffd43b','#1f9c8a'],['#ffffff','#e6489a','#2f6fd0'],['#ffffff','#4cc9f0','#ffd43b']][m],an=a*.13,c=Math.cos(an),s=Math.sin(an);
  K.part(G,()=>{for(let j=-46;j<=-8;j++)for(let i=-19;i<=18;i++){const X=i+.5,Y=j+.5+13,x=X*c+Y*s,y=-X*s+Y*c+0,H=y<-10?Math.sqrt(Math.max(0,1-((y+10)/21)**2))*(14.4+(y+10)*.12):Math.sqrt(Math.max(0,1-((y+10)/16)**2))*14.4;if(Math.abs(x)>H)continue;const u=x/15,v=(y+13)/20,b=y+13,z=((Math.round(x*(1+.25*u*u))%8)+8)%8;let q=null;
   if(k===0){if(Math.abs(b-(z<4?z:8-z)*.9+1)<1.5)q=0;else if(Math.abs(b+9)<1.1||Math.abs(b-7.6)<1.1)q=1;else if(b<-11.5&&b>-14.5&&z<3)q=2;}
   else if(k===1){if(Math.hypot(z-4,b)<2.3)q=Math.hypot(z-4,b)<1.1?1:0;else if(Math.abs(b+6)<.9||Math.abs(b-6)<.9)q=2;else if(Math.abs(b+10.4)<1.2&&z<4)q=0;}
   else{if(Math.abs(b+4)<1.5||Math.abs(b-5)<1.5)q=((z+(b>0?4:0))&7)<4?0:1;else if(Math.abs(b-.5)<1.6&&z>2&&z<6)q=2;else if(b<-9&&b>-12&&z>3)q=2;}
   const L=.52-.36*u-.24*v;I(G,i,j,q==null?K.shade(R,L,i,j,.25):L<.26?NBK.mix(Q[q],'#3a1a4a',.35):Q[q]);}});
  for(const[i,j]of[[-7,-33],[-6,-34],[-8,-32],[-8,-31],[-7,-32]])I(G,i,j,'#ffffff');
  const W=['#4a5a9a','#8a9cd0','#c4d2f0','#eef4ff','#ffffff'];K.part(G,()=>K.poly(G,[[-14,-16],[14,-16],[11,-8],[4,-5],[-4,-5],[-11,-8]],(i,j,u,v)=>j===-13||j===-12?((i+40)%4<2?'#2f6fd0':W[3]):K.shade(W,1.02-.6*u-.15*v,i,j,.2)));
  K.part(G,()=>K.poly(G,[[-3,-5],[3,-5],[9,0],[-9,0]],(i,j,u)=>j===-2?'#2f6fd0':K.shade(W,.98-.6*u,i,j,.2)));}),
 /* Horse Chestnut: two conkers hang from a frame of branches. a, b = how far each has swung (-4 to 4), n = cracks in the right one (0 to 3) */
 conk:(a,b,n)=>Z('ck7'+a+','+b+','+n,120,120,G=>{const nut=['#240a08','#4e180c','#7e2c12','#b4521e','#e89850'];
  for(const d of[-1,1]){K.part(G,()=>K.chain(G,[[d*24,-3.4,2.4],[d*22.6,-18,2],[d*21,-37,2]],(i,j,t,q)=>(j*3+i)%11===0?C.wood[0]:K.shade(C.wood,.78-.45*q-(d>0?.12:0),i,j,.25)));K.part(G,()=>K.rect(G,d*24-5,-2,10,2,(i,j,w)=>K.shade(C.wood,.7-.5*i/w,i,j,.2)));}
  K.part(G,()=>K.chain(G,[[-26,-38.4,1.9],[-8,-40,2.2],[10,-39.4,2.1],[26,-41,1.7]],(i,j,t,q)=>(i*3+j)%13===0?C.wood[0]:K.shade(C.wood,.85-.45*q-.2*t,i,j,.25)));
  for(const[x,y,d]of[[-20,-41,-1],[19,-42,1],[23,-39,1]])K.part(G,()=>K.poly(G,[[x,y],[x+d*3,y-3.4],[x+d*8,y-2.6],[x+d*6,y+1]],(i,j,u,v)=>K.shade(C.grn,1.05-.5*u-.35*v,i,j,.2)));
  [[-6.4,a],[6.4,b]].forEach(([x,q],k)=>{const an=q*.27,ex=x-Math.sin(an)*22,ey=-37+Math.cos(an)*22;K.line(G,x,-37,ex,ey,'#f6e6c8');K.line(G,x+1,-37,ex+1,ey,'#a8845c');K.part(G,()=>K.rect(G,x-2,-38,4,2,'#f6e6c8'));
   K.part(G,()=>K.ell(G,ex,ey+3,6.2,5.8,(i,j,u,v,w)=>v<-.72&&Math.abs(u)<.5?['#d8bc84','#b89058'][u>0?1:0]:K.shade(nut,K.lit(u,v,w)*.92,i,j,.25)));I(G,ex-3,ey+1,'#ffffff');I(G,ex-4,ey+2,'#ffe6c8');I(G,ex-2,ey+1,'#ffe6c8');
   if(k&&n)for(const[i,j]of[[1,-1],[2,0],[1,1],[2,2],...(n>1?[[3,3],[2,4],[-1,3],[0,2]]:[]),...(n>2?[[-2,4],[-3,5],[3,-1],[4,0],[-1,1]]:[])])I(G,ex+i,ey+2+j,'#1c0804');});}),
 /* a chip of conker shell, four turns */
 husk:f=>g('hk'+f,[['wa.','.ab'],['.w','aa','b.'],['.wa','ab.'],['w.','aa','.b']][f],{w:'#e89850',a:'#a8481c',b:'#5a1e0c'},'#240a08'),
 /* Grenadine: a jewel of a pomegranate seed, three turns, and a splash drop */
 aril:f=>g('ar'+f,[['..wa.','.waab','aarbb','aabb.','.bb..'],['.wa..','waab.','aarbb','.aabb','..bb.'],['.wa.','waab','aarb','aabb','.bb.']][f],{w:'#ffe0e6',a:'#f0284c',r:'#ffb0a0',b:'#a00c34'},'#4a0420'),
 /* On the Fence: n = strands of wire (0 to 3), t = the newest one hums (-1 0 1). A fruit sits on the left post, drawn by the scene */
 fence:(n,t)=>Z('fn'+n+','+t,110,90,G=>{const zc=['#26304e','#5a7094','#a8bcd4','#e2ecf6','#ffffff'];
  for(let q=0;q<n;q++){const y=-6-q*8,h=q===n-1?t:0,Y=i=>y+Math.round(Math.sin((i+22)/44*Math.PI)*(1.2+h*1.8));for(let i=-23;i<=22;i++){const j=Y(i);I(G,i,j-1,'#141a30');I(G,i,j+1,'#141a30');}for(let i=-23;i<=22;i++)I(G,i,Y(i),zc[(i+90)%4<2?3:2]);
   for(const x of[-17,-6,5,16]){const j=Y(x+q);for(const[a,b]of[[-2,-2],[-1,-1],[0,0],[1,1],[2,2],[2,-2],[1,-1],[-1,1],[-2,2]]){for(const[c,d]of[[1,0],[-1,0],[0,1],[0,-1]])if(!K.get||Math.abs(b+d)>1)I(G,x+q+a+c,j+b+d,'#141a30');}for(const[a,b]of[[-2,-2],[-1,-1],[0,0],[1,1],[2,2],[2,-2],[1,-1],[-1,1],[-2,2]])I(G,x+q+a,j+b,a+b<0?zc[4]:zc[2]);}}
  for(const d of[-1,1]){K.part(G,()=>K.poly(G,[[d*27-4,-28],[d*27+4,-28],[d*27+4.6,0],[d*27-4.6,0]],(i,j,u)=>j<-26?C.wood[4]:(i*5+j)%17===0||(i+60)%4===0&&j%9<6?C.wood[1]:K.shade(C.wood,.95-.62*u-(d>0?.08:0),i,j,.25)));for(let q=0;q<n;q++){const y=-6-q*8;K.part(G,()=>K.rect(G,d*27-4,y-1,8,2,(i,j)=>zc[j?1:3]));}}
  for(const x of[-32,-22,21,32])for(const[a,h]of[[-1,3],[0,5],[1,4]]){for(let j=0;j<h;j++)I(G,x+a+(j>2?a:0),-1-j,C.grn[j>h-2?3:j?2:1]);}}),
 /* Cheese Board: a mousetrap on a board beside its cheese. s = 0 set, 1 the bar halfway, 2 shut, 3 shut and jumping, w = the cheese's crumb is gone */
 trap:s=>Z('mt'+s,120,80,G=>{const up=s===3?3:0,bar=['#26304e','#6a7c9c','#b8c8dc','#f2f8ff'],ch=['#a85a08','#e09600','#ffc83a','#ffe680','#fffbd0'];
  K.part(G,()=>K.rect(G,-32,-5,58,5,(i,j,w)=>j===0?C.wood[4]:(i*7+j*3)%23===0?C.wood[0]:K.shade(C.wood,.85-.5*i/w-.08*j,i,j,.2)));K.part(G,()=>K.poly(G,[[26,-5],[33,-4.4],[35,-2.5],[33,-.6],[26,0]],(i,j)=>i===31&&(j===-3||j===-2)?'#40242c':C.wood[j<-3?3:2]));
  /* the big wedge at the back */
  K.part(G,()=>K.poly(G,[[3,-6],[25,-6],[25,-26],[22,-28]],(i,j,u,v)=>K.shade(ch,.82-.3*u-.12*v,i,j,.15)));K.part(G,()=>K.poly(G,[[22,-28],[25,-26],[25,-6],[28,-9],[28,-26]],(i,j)=>i>25?ch[0]:ch[1]),{ol:null});for(const[x,y,r]of[[19,-20,2.2],[14,-11,2],[21,-12,2.6],[11,-9,1]])K.ell(G,x,y,r,r,(i,j,u,v)=>u+v<0?ch[0]:ch[1]);
  /* the trap: its plank, spring, bait and bar */
  K.part(G,()=>K.rect(G,-30,-10-up,34,4,(i,j,w)=>j===0?'#f4dcae':K.shade(['#8a5a30','#c08a50','#e4b878','#f4dcae'],.8-.45*i/w-.1*j,i,j,.2)));
  const B=(P)=>K.part(G,()=>{for(let q=0;q<P.length-1;q++)K.line(G,P[q][0],P[q][1]-up,P[q+1][0],P[q+1][1]-up,bar[2]);for(let q=0;q<P.length-1;q++)K.line(G,P[q][0],P[q][1]-1-up,P[q+1][0],P[q+1][1]-1-up,bar[3]);});
  if(s===0)B([[-13,-12],[-27,-14],[-28,-12]]);if(s===1)B([[-13,-12],[-15,-28],[-11,-28],[-10,-12]]);
  K.part(G,()=>K.poly(G,[[-6,-11-up],[2,-11-up],[2,-17-up],[0,-18-up]],(i,j,u)=>j+up===-13&&i===-1?ch[0]:K.shade(ch,.9-.4*u,i,j,.1)));
  if(s>1)B([[-13,-12],[-1,-16],[4,-12]]);
  K.part(G,()=>{for(let q=0;q<4;q++)K.rect(G,-17+q*2,-14-up,2,4,(i,j)=>i?bar[1]:bar[j?2:3]);});
  if(s===0){K.part(G,()=>K.line(G,-27,-13,-7,-11,bar[1]));}})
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
 nleaf:{ev(s,n,o,A){if(n!=='hyb'||o.dv!=='aut'||!(s.p>0))return;const m=Math.min(3,o.k==='up'?Math.max(0,(o.n||1)-1):o.n||0);spBits(A,o.x,o.y-o.r*.5,o.k==='mg'?12:7,{v:175,sp:4,G:150,T:2.3,dl:.02},(c,x,y,P,t,k)=>{const q=RMO?0:Math.sin(t*4+k*1.9),f=RMO?k&1:q>.6?1:q<-.6?0:q>0?2:3;NBK.draw(c,SP7.leaf(f,Math.max(0,m-(k%4===3?1:0))),Math.max(A.g.L+7*P,Math.min(A.g.R-7*P,x+(RMO?0:Math.round(q*3))*P)),y-4*P,P);});}},
 /* the balloon stands tied to the rim. A Hot Air Balloon's pair goes up: its burner roars and it lifts off as far as its ropes let it */
 obask:{x:g=>fxBX('obask',.3,42,g),ev(s,n,o,A){if(n==='hyb'&&o.dv==='hot'&&s.p>0&&(o.k==='go'||!(s.fq>A.t-1)))s.fq=A.t;},back:spBk((c,x,y,g,f,t)=>{const on=f>=0&&f<26,q=RMO?0:SPX.stp(t,2)%8,up=on?[0,0,1,2,3,3,4,4,4,4,4,4,4,4,4,4,3,3,2,2,2,1,1,0,0,0][f]:q===3||q===4?1:0,fl=on&&f<17?2+(f>>1&1):RMO||q%4<3?1:0;spD(c,SP7.hab(fl,up),x,y,g);})},
 /* the egg wears the colour a Chameleon pays right now. A Painted Egg merges: it rocks in its cup and comes round with another pattern */
 ehunt:{x:g=>fxBX('ehunt',.7,34,g),ev(s,n,o,A){if(n==='hyb'&&o.dv==='pnt'&&s.p>0&&!(s.fq>A.t-.6)){s.fq=A.t;s.k0=s.k1||0;s.k1=(s.k0+1)%3;}},back(c,g,s,t,A){spBk((c,x,y,g,f,t)=>{const P=g.P,on=f>=0&&f<18,m=typeof CHMD==='number'?CHMD:0,a=on?[1,1,-1,-1,1,1,-1,-1,1,0,-1,0,0,0,0,0,0,0][f]:0;spD(c,SP7.egg(m,on&&f<6?s.k0||0:s.k1||0,a),x,y,g);if(on&&f>4)for(let k=0;k<4;k++){const w=-2.6+k*.7,r=16+(f-5)*.8;if(f<13||(f+k)&1)fxStar(c,fq(x+Math.cos(w)*r*P,P),fq(y-23*P+Math.sin(w)*r*P,P),P,(f+k)&2?2:1,k&1?'y':'w');}}).call(this,c,g,s,t,A);}},
 /* the left conker swings out and hits the right one. Each hit cracks it, the third breaks it and a new one hangs there */
 hchest:{x:g=>fxBX('hchest',.24,60,g),ev(s,n,o,A){if(n==='hyb'&&o.dv==='con'&&s.p>0&&!(s.fq>A.t-.7)){s.fq=A.t;s.c0=(s.c1||0)%3;s.c1=s.c0+1;}},back(c,g,s,t,A){spBk((c,x,y,g,f,t)=>{const P=g.P,on=f>=0&&f<26,q=RMO?0:SPX.stp(t,4)%24,a=on?[1,3,4,4,2,0,0,0,0,1,1,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0][f]:q===6||q===7?1:0,b=on?[0,0,0,0,0,-2,-4,-4,-2,0,0,-1,-2,-1,0,0,-1,0,0,0,0,0,0,0,0,0][f]:q===8||q===9?-1:0,n=on&&f<5?s.c0||0:on||(s.c1||0)<3?s.c1||0:0;spD(c,SP7.conk(a,b,n),x,y,g);
   if(on&&f>4&&f<13){const u=f-5;for(let k=0;k<5;k++){const vx=[-2.2,-1,.3,1.3,2.4][k],vy=[-1.5,-2.8,-2.1,-3.1,-1.7][k];if(u>0)NBK.draw(c,SP7.husk((k+u)&3),fq(x+vx*u*P,P),fq(y+(-13+vy*u+.34*u*u)*P,P),P);}if(u<2)fxStar(c,fq(x,P),fq(y-13*P,P),P,3,'w');}}).call(this,c,g,s,t,A);}},
 /* red syrup bursts out with jewels of seeds in it, and runs down the glass on both sides */
 grena:{ev(s,n,o,A,g){if(n!=='hyb'||o.dv!=='pom'||!(s.p>0)||o.k==='go')return;
  spBits(A,o.x,o.y,14,{v:240,sp:4.6,G:560,T:1.5},(c,x,y,P,t,k)=>NBK.draw(c,SP7.aril(RMO?k%3:(Math.floor(t*9)+k)%3),x,y,P));
  spWet(A,o.x,o.y-o.r*.3,16,['#6a0826','#d81c48','#ffb0b8'],{v:380});}},
 /* a strand of wire for each pair Barbed Wire joins, three at most, and then it starts again. The fruit on the post jumps when the wire hums */
 ofence:{x:g=>fxBX('ofence',.72,68,g),ev(s,n,o,A){if(n==='jar')s.w=0;if(n==='hyb'&&o.dv==='brb'&&o.k==='go'&&s.p>0){s.fq=A.t;s.w=(s.w||0)%3+1;}},back(c,g,s,t,A){spBk((c,x,y,g,f,t)=>{const P=g.P,on=f>=0&&f<18,h=on?[2,4,6,6,6,4,2,0,1,2,1,0,0,0,0,0,0,0][f]:0,n=Math.max(0,s.w||0);spD(c,SP7.fence(n,on&&n?[1,-1,1,-1,1,-1,0,1,0,-1,0,0,0,0,0,0,0,0][f]:0),x,y,g);spF(c,1,x-26.5*P,y-(34.4+h)*P,6*P);if(on&&f<9){const y0=-6-(n-1)*8;for(let k=0;k<3;k++){const X=((f*7+k*17)%44)-22;fxStar(c,fq(x+X*P,P),fq(y+(y0+1)*P,P),P,f+k&1?2:1,k?'y':'w');}}}).call(this,c,g,s,t,A);}},
 /* the trap is set while a Mousetrap can still spring. It snaps when one does, and is set again if there is another */
 cboard:{x:g=>fxBX('cboard',.24,72,g),ev(s,n,o,A){if(n==='hyb'&&o.dv==='mse'&&s.p>0&&(o.k==='go'||!(s.fq>A.t-.6)))s.fq=A.t;},back(c,g,s,t,A){spBk((c,x,y,g,f,t)=>{const P=g.P,up=!!(s.l&&s.l.up),on=f>=0&&f<20;if(s.u0!==up){s.u0=up;s.ut=t;}const z=on?[0,1,3,3,2,3,2,2,2,2,2,2,2,2,2,2,2,2,2,2][f]:t-s.ut<.16?1:up?0:2;spD(c,SP7.trap(z),x,y,g);if(on&&f>0&&f<8)for(let k=0;k<5;k++){const w=-2.7+k*.55,r=[5,8,11,13,14,15,16][f-1];fxR(c,fq(x+(-1+Math.cos(w)*r)*P,P),fq(y+(-15+Math.sin(w)*r*.8)*P,P),P,f<5?'#ffd43b':'#e09600',2,2);}}).call(this,c,g,s,t,A);}}
});
/* these four throw bits of their own: the hybrid's plain ones (hybfx) stay out while the fusion is held */
{const e=FXS.hybfx.ev,W={pip:'tmix',geo:'rcandy',aut:'nleaf',pom:'grena'};FXS.hybfx.ev=function(s,n,o,A){const k=n==='hyb'&&W[o.dv],q=k&&A.S&&A.S[k];if(q&&q.p>0)return;return e.apply(this,arguments);};}
