/* ---------- var-hybrids.js: twelve fruit made of two variants. Drawing only, no rules.
   Load it straight after var-looks.js (it paints with VLP and vlDraw). Each look keeps the strongest sign of both variants and joins them into one thing.
   A cell i covers i to i+1 from the centre, on the fruit sprite's own grid, as in var-looks.js. Painted once per size, frame and state, then one drawImage a fruit.
   HYB: key, [first variant, second variant], name, [frames a second, frames], s = state, q = frames that look the same share one picture. The keys are only names for the drawing: pick others by renaming them here */
const HYB={
 dop:{p:['ghost','cham'],n:'Doppelgänger',a:[8,14],s:(f,h)=>(f.cm||0)+(h?3:0)},
 twn:{p:['ghost','yolk'],n:'Twin Spirits',a:[6,8],s:(f,h)=>h?1:0},
 pip:{p:['ghost','pod'],n:'Pip Ghost',a:[7,16],s:(f,h)=>h?1:0},
 geo:{p:['ovr','glass'],n:'Amethyst',a:[8,16],s:f=>Math.max(0,Math.min(4,4-Math.ceil(f.ov==null?4:f.ov)))},
 chd:{p:['glass','thorn'],n:'Chandelier',a:[8,16],s:()=>0},
 aut:{p:['ovr','cham'],n:'Autumn Leaf',a:[8,14],s:f=>(f.cm||0)*5+Math.max(0,Math.min(4,4-Math.ceil(f.ov==null?4:f.ov)))},
 hot:{p:['balloon','yolk'],n:'Hot Air Balloon',a:[6,8],s:f=>Math.min(9,f.bl==null?5:Math.max(0,Math.ceil(f.bl)))},
 pnt:{p:['cham','yolk'],n:'Painted Egg',a:[8,14],s:f=>f.cm||0},
 con:{p:['thorn','pod'],n:'Conker',a:[8,24],s:()=>0,q:k=>k>1&&k<8?k&6:0},
 pom:{p:['pod','yolk'],n:'Pomegranate',a:[6,24],s:()=>0,q:k=>k<3?0:k>7&&k<11?8:4},
 brb:{p:['bridge','thorn'],n:'Barbed Wire',a:[8,24],s:f=>f.bu==null?3:f.bu,q:k=>k<8||k>11&&k<16?k:8},
 mse:{p:['coil','thorn'],n:'Mousetrap',a:[8,24],s:f=>f.cs===1?1:f.cs===3?2:0,q:(k,s)=>s===1?k&7:k<8?k:8}};
const HYH=['#2fa84f','#7bc950','#ffd43b','#fb8500','#e63946','#8e44ec','#1592c4']; /* the Chameleon's running rainbow */
/* parts used by more than one look */
const HYP={
 /* the Ghost's sheet: its outline, and on(i,j) = inside it */
 sheet({R,d,fr},T0=.3){const T=Math.max(2,Math.round(R*T0)),n=R>9?4:3,w=(fr%8)*.7854,HM=new Map(),hem=i=>{let v=HM.get(i);if(v==null)HM.set(i,v=hm(i));return v;},hm=i=>{const u=(i+.5+R)/(2*R)*n+Math.sin(w)*.18,k=Math.abs((u%1+1)%1-.5)*2;return R*.86+T*(1-k*k)+Math.sin(i/R*3+w)*Math.max(.6,R*.05);},on=(i,j)=>{const e=d(i,j);return j<0?e<=R+.6:Math.abs(i+.5)<=R+.6&&j<=hem(i);};return{T,hem,on,N:Math.ceil(R)+1};},
 edge:(on,i,j)=>on(i+1,j)||on(i-1,j)||on(i,j+1)||on(i,j-1),
 /* Glass: the pale fill, the white and blue rim with its gaps, and the shine that sweeps over (frames 0 to 8 of 24) */
 glass({R,put,d,fr},a='4c'){const N=Math.ceil(R),sw=fr<9?(fr/8*3.4-1.7)*R:1e9;for(let j=-N;j<=N;j++)for(let i=-N;i<=N;i++){const e=d(i,j),t=(i+j)/R;if(e>R-.9)continue;const s=i+j-sw;put(i,j,s>=0&&s<Math.max(1.5,R*.13)?'#ffffffd0':s>=R*.24&&s<R*.24+1.5?'#ffffff80':e>R-(R>13?3:2)&&Math.abs(t)>.42?(t<0?'#ffffffee':t>.9?'#1f78bce6':'#3aa0e0e0'):(i*3+j*5+300)%7===0?'#f0fdff8c':'#bfefff'+a);}},
 /* two fruit flies, c = body colours */
 flies({R,put,fr},n,c=['#1a1020','#3a2a48']){for(let k=0;k<n;k++){const a=fr*.7854*(k&1?-1:1)+k*2.3,i=Math.round(Math.cos(a)*(R*.75+2)),j=Math.round(-R*.95+Math.sin(a*2+k)*Math.max(1.5,R*.16))-1,g=(fr+k)&1;for(const[x,y,z]of[[0,0,c[0]],[1,0,c[0]],[0,1,c[1]],[1,1,c[1]]])put(i+x,j+y,z);for(const x of[-1,2])put(i+x,j-(g?1:0),g?'#b8c8dc':'#8fa0bc');}},
 /* a ring of thorns: n of them, L long, W wide at the foot, hk = how far they hook, c = tip, mid, light, dark, line */
 thorns({R,sol,ph},n,L,W,hk,c,skip){for(let k=0;k<n;k++){const a=(k+(ph||0)%1)/n*6.2832;if(skip&&skip(a))continue;const ca=Math.cos(a),sa=Math.sin(a);sol(q=>{for(let u=-.5;u<=L;u+=.4){const w=W*(1-Math.max(0,u)/L),o=u*u/L*hk;for(let v=-w;v<=w+.01;v+=.4){const x=R+.4+u,y=v+o;q(Math.floor(ca*x-sa*y),Math.floor(sa*x+ca*y),u>L*.7?c[0]:u>L*.42?c[1]:v<0?c[2]:c[3]);}}},c[4]);}},
 /* the Bramble's leaf */
 leaf({R,put},a,f,c,r=R-.5){const F=R>9?['..kk..','.kghk.','kgghhk','kghhGk','.kGGk.','..kk..']:['.kk.','kghk','kGGk','.kk.'],w=F.length,X=Math.floor(Math.cos(a)*r)-(w>>1),Y=Math.floor(Math.sin(a)*r)-(w>>1);F.forEach((s,j)=>[...s].forEach((z,i)=>{if(z!=='.')put(X+(f?w-1-i:i),Y+j,c['kghG'.indexOf(z)]);}));},
 /* a four-point glint */
 star(put,X,Y,m,c='#ffffff'){for(let q=-m;q<=m;q++){put(X+q,Y,c);put(X,Y+q,c);}},
 /* the seam of a Seedpod: where it runs, and how wide it is open at height j */
 seam(R,wd,u=.3,h=.8,o=.62){const H=R*h,op=H*o;return{H,op,x:j=>Math.sqrt(Math.max(0,R*R-(j+.5)*(j+.5)))*u,w:j=>Math.abs(j+.5)<op?Math.max(.8,wd*Math.sqrt(1-((j+.5)/op)**2)):0};},
 /* a ball: a yolk or a seed, lit from the upper left. c = line, light, mid, dark, glint */
 ball(put,X,Y,r,c,sq=1){const n=Math.ceil(r)+1;for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const e=Math.hypot(i,j/sq);if(e>r+.95||c[0]===0&&e>r+.1)continue;put(X+i,Y+j,e>r+.1?c[0]:i+j<-r*.55?c[1]:i+j>r*.7?c[3]:c[2]);}if(c[4])put(X-Math.round(r*.4),Y-Math.round(r*.4),c[4]);},
 /* the Chameleon's wash: a colour pass and a shade pass, laid on with blend modes so the fruit under it shows (hyWash) */
 washC({R,put,d,st}){const M=CMOC[st%3],N=Math.ceil(R),s=R*.35;for(let j=-N;j<=N;j++)for(let i=-N;i<=N;i++)if(d(i,j)<=R-.9)put(i,j,(i+j<-s?M[2]:i+j>s?M[1]:M[0])+'e6');},
 washM({R,put,d,st}){const M=CMOC[st%3],N=Math.ceil(R);for(let j=-N;j<=N;j++)for(let i=-N;i<=N;i++)if(d(i,j)<=R-.9)put(i,j,M[0]+'70');}};
VLP.hyC=HYP.washC;VLP.hyM=HYP.washM;
Object.assign(VLP,{
 /* Ghost + Chameleon: the sheet is Chameleon skin. The cloth is see-through green (the mood's colour) with scales, its hem runs with the rainbow, and one corner ends in a curled tail */
 dop(K){const{R,put,d,fr,st,sol}=K,M=CMOC[st%3],hd=st>2,{hem,on,N,T}=HYP.sheet(K),B=R>13?2:1;
  const ra=Math.max(2.6,R*.31),cx=R+ra*.55,cy=R*.92,P=[],tn=R>16?10.2:R>9?8.6:6.4,tw=R>16?1:.5;
  for(let u=0;u<=1;u+=.4/(R*2.4)){const a=3.3+u*tn,q=ra*(1-u*(R>9?.86:.8));P.push([cx+Math.cos(a)*q,cy+Math.sin(a)*q,u]);}for(let u=0;u<4;u++)P.unshift([cx-ra*1.02-u*.6,cy-.4+u*.5,0]);
  for(let j=-N-1;j<=N+T+2;j++)for(let i=-N-1;i<=N;i++){if(!on(i,j)){if(HYP.edge(on,i,j))put(i,j,'#5a4fa8');continue;}const e=d(i,j),t=(i+j)/R,k=j<0?e:Math.max(Math.abs(i+.5),e>R?0:e),bt=hem(i)-j,o=j<0?e>R-.6-B+1:Math.abs(i+.5)>R-.6-B+1||bt<B;
   if(o){const s=j<0?Math.atan2(j+.5,i+.5)*R:i<0&&bt>=B?-3.1416*R-j:bt<B?i*1.0+R*4:j;put(i,j,HYH[((Math.floor(s/(R>13?2:1.4))+fr)%7+7)%7]+(R<9?'f0':'ff'));continue;}
   const sc=R>9&&(i+(j>>1&1?2:0)+400)%4===0&&(j&1);
   if(e>R-B-2.2&&j<R*.3)put(i,j,(t<-.4?M[2]:M[0])+'b8');else put(i,j,(sc?M[2]:t<-.5?M[2]:t>.7?M[1]:M[0])+(j>R*.72?'c0':sc?'a0':R<9?'48':hd?'70':'5c'));}
  for(const u of[-.46,.02,.5]){const X=Math.round(u*R);for(let j=Math.round(R*.66);j<=hem(X)-1-B;j++)if(on(X,j))put(X+(j>R*.9&&fr&4?1:0),j,M[1]);}
  sol(q=>{for(const[x,y,u]of P){const w=u>.6?tw*.6:tw;for(let b=-w;b<=w;b+=.5)for(let a=-w;a<=w;a+=.5)if(a*a+b*b<=w*w+.1){const i=Math.floor(x+a),j=Math.floor(y+b);q(i,j,(Math.floor(u*(R>9?14:7)+fr/2)%3)===0?M[2]:b>0?M[1]:M[0]);}}},'#2a2050');},
 /* Ghost + Double Yolk: a fried egg draped over the fruit like a Ghost's sheet, its hem toasted, and the two yolks have come loose as little spirits */
 twn(K){const{R,put,d,fr,st,sol}=K,{hem,on,N,T}=HYP.sheet(K,.32);
  for(let j=-N-1;j<=N+T+2;j++)for(let i=-N-1;i<=N;i++){if(!on(i,j)){if(HYP.edge(on,i,j))put(i,j,j>R*.55?'#7a4418':'#6f62b8');continue;}const e=d(i,j),t=(i+j)/R,bt=hem(i)-j;
   if(j>R*.5&&bt<1){put(i,j,'#d08a34');continue;}if(j>R*.5&&bt<(R>9?2:1)){put(i,j,'#f6cf86');continue;}
   if(e>R-.6||Math.abs(i+.5)>R-.6)put(i,j,t>.7?'#c9bff4':'#ffffff');else if(e>R-(R<11?1.6:2.4))put(i,j,t>.7?'#cdc4f0b0':'#ffffffe0');
   else{const ex=i+.5-R*.2,ey=j+.5+R*.44,w=1+.09*Math.sin(Math.atan2(ey,ex)*3+.6),E=Math.hypot(ex/(R*.62),ey/(R*.5))/w;if(E<1)put(i,j,E>1-1.5/R/.5?'#b79f86':t>.1?'#e6d8bf':t<-.75?'#ffffff':'#fbf6ea');else put(i,j,j>R*.72?'#fbf6eab0':st?'#f6f0ff70':(i+j)&1&&j>R*.45?'#f6f0ff80':'#f6f0ff38');}}
  for(const u of[-.46,.02,.5]){const X=Math.round(u*R);for(let j=Math.round(R*.66);j<=hem(X)-2;j++)if(on(X,j))put(X+(j>R*.9&&fr&4?1:0),j,'#b8a8dc');}
  const r=Math.max(1.4,R*.185);[[.04,-.66,0],[.42,-.26,4]].forEach(([u,v,p])=>{const w=(fr+p)%8,X=Math.round(u*R),Y=Math.round(v*R-[0,0,1,1,2,1,1,0][w]*(R>9?1:.5)),L=Math.max(1,Math.round(r*.8));
   sol(q=>{const n=Math.ceil(r);for(let j=-n;j<=n+L;j++)for(let i=-n;i<=n;i++){const e=Math.hypot(i,Math.min(0,j));if(e>r+.1)continue;const h=r*.5+L*(R>9?.55+.45*Math.cos((i/r+w*.25)*3.1416*(R>13?1.6:1.1)):((i+w/4|0)&1?1:.4));if(j>h)continue;q(X+i,Y+j,i+j<-r*.5?'#fffbe0':j>r*.6?'#f08c00':i+j>r*.7?'#ffb71f':'#ffd93b');}},'#a84c06');if(R>9)put(X-Math.round(r*.35),Y-Math.round(r*.4),'#ffffff');});},
 /* Ghost + Seedpod: the sheet has split down its seam like a pod, seeds glow in the gap, and ghost pips drop out from under the hem */
 pip(K){const{R,put,d,fr,st,sol}=K,{hem,on,N,T}=HYP.sheet(K),S=HYP.seam(R,R<11?Math.max(1.05,R*.16):R*.17,.24,.86,.72),dk='#4a2a18';
  for(let j=-N-1;j<=N+T+2;j++)for(let i=-N-1;i<=N;i++){if(!on(i,j)){if(HYP.edge(on,i,j))put(i,j,'#6f62b8');continue;}const e=d(i,j),t=(i+j)/R;
   if(e>R-.6&&j<R*.5||Math.abs(i+.5)>R-.6)put(i,j,t>.9?'#b9aef0':t>.2?'#ddd6ff':'#ffffff');else if(e>R-(R<11?1.6:2.4))put(i,j,t>.7?'#a79ce8a0':t<-.4?'#ffffffe0':'#efeaffb0');else put(i,j,j>R*.72?'#efeaffa0':st?'#efeaff70':j>R*.45&&(i+j)&1?'#efeaff70':'#efeaff30');}
  for(const u of[-.5,-.08]){const X=Math.round(u*R);for(let j=Math.round(R*.66);j<=hem(X)-1;j++)if(on(X,j))put(X+(j>R*.9&&fr&4?1:0),j,'#a79ce8');}
  /* the seam: closed at the crown and at the hem, open between them, its lips folded back */
  for(let j=-Math.round(R)+1;j<=hem(Math.round(R*.24))-1;j++){const x=j<R*.86?S.x(j):S.x(R*.86),w=S.w(j),X=Math.floor(x);if(!w){put(X,j,'#6b3f1e');put(X+1,j,'#fff8e8');continue;}const a=Math.round(x-w),b=Math.round(x+w);put(a-2,j,'#ffffff');put(a-1,j,'#c8a070');for(let i=a;i<=b;i++)put(i,j,i===a?dk:'#3a200c');put(b+1,j,'#c8a070');put(b+2,j,'#8a7cc8');}
  put(Math.floor(S.x(-R+1)),-Math.round(R)-1,'#6b3f1e');put(Math.floor(S.x(-R+1))+1,-Math.round(R)-2,'#8fbf4a');
  const r=R>19?2.3:R>11?1.5:Math.max(1,R*.11),st0=Math.max(3,Math.round(r*2+1.6)),n=Math.max(1,Math.floor((S.op-r)/st0));for(let k=-n;k<=n;k++){const Y=k*st0,X=Math.floor(S.x(Y)),g=(fr+k*3+30)%8<2;if(r<1.4){put(X,Y,g?'#ffffff':'#fff6d0');put(X,Y+1,'#e8d8a0');put(X+1,Y,'#f2e6b8');put(X+1,Y+1,'#c9a86a');}else HYP.ball(put,X,Y,r,[0,'#ffffff',g?'#fffbe0':'#f2e6b8','#c9a86a',g?'#ffffff':0]);}
  /* two pips falling, each with a wisp behind it */
  for(const[u,p]of[[-.42,0],[.5,8]]){const q=(fr+p)%16;if(q>11)continue;const X=Math.round(u*R),Y=Math.round(R*.9+q*(R*.06+.5)),a=q>8?'80':q>5?'c0':'ff';sol(z=>{z(X,Y,'#fff6d0'+a);z(X+1,Y,'#f2e6b8'+a);z(X,Y+1,'#e8d8a0'+a);z(X+1,Y+1,'#c9a86a'+a);},'#6f62b8'+a);for(let k=1;k<=2+(R>9?2:0);k++)put(X+(k+fr>>1&1),Y-1-k,k>2?'#efeaff60':'#efeaffc0');}},
 /* Overripe + Glass: a Geode. The fruit is glass, and where an Overripe one would split its juice has set into crystal. More spots, a wider split and longer drips as it ripens */
 geo(K){const{R,put,d,sol,line,fr,st,fc}=K,N=Math.ceil(R),C=['#2a0f42','#6b2fa0','#a35ae0','#d6a0ff','#fbeaff'],sp=[[.5,.44,1],[-.5,.5,.85],[.02,.76,.9],[-.74,-.02,.75],[.76,-.1,.8],[-.3,-.72,.7]];
  for(let j=-N;j<=N;j++)for(let i=-N;i<=N;i++){const q=j/R+Math.abs(i/R)*.25-(.72-st*.17);if(d(i,j)<R-1&&(q>.16||q>0&&(i+j)&1))put(i,j,'#6a341c60');}
  {HYP.glass({...K,put:(i,j,z)=>{const q=j/R+Math.abs(i/R)*.25-(.72-st*.17);put(i,j,z.length>7&&z.endsWith('4c')&&q>.16?'#a88a8a78':z);}});}
  /* the spots are sunk under the glass: brown, with a hard glint */
  sp.slice(0,2+st).forEach(([u,v,s])=>{const a=Math.max(1.1,R*.13*s*(1+st*.1)),X=u*R,Y=v*R;for(let j=-N;j<=N;j++)for(let i=-N;i<=N;i++){const e=Math.abs(i+.5-X)*.8+Math.abs(j+.5-Y)*.8;if(d(i,j)>R-1||e>a*1.15+.9)continue;put(i,j,e>a*1.15?'#8a5a3cd0':e<a*.55?'#3e1a14':'#6e3818');}put(Math.floor(X-a*.5),Math.floor(Y-a*.5),'#f4e2d0');});
  /* the split */
  const w=Math.max(R<8?.9:1.5,R*(.11+st*.024)),G=u=>[R*(-.4+u*1.08),R*(-.64+u*.26+Math.sin(u*3.1)*.05)],m=Math.max(3,Math.round(R*.21)),wd=u=>w*Math.pow(Math.sin(Math.min(3.1,.1+u*2.95)),.6);
  sol(q=>{for(let u=0;u<=1;u+=.3/R){const[X,Y]=G(u),h=wd(u),k=(u*m)%1,z=Math.floor(u*m),tu=h*(1-Math.abs(k-.5)*2)*1.05,td=h*(1-Math.abs(((k+.5)%1)-.5)*2)*1.05;for(let v=-h;v<=h;v+=.5){const i=Math.floor(X-v*.25),j=Math.floor(Y+v);if(d(i,j)>R-.6)continue;const up=v+h<tu*1.25,dn=h-v<td*1.35;q(i,j,dn?(((k+.5)%1)<.5?C[4]:C[2]):up?(k<.5?C[3]:C[1]):C[0]);}}},C[0]);
  {const[X,Y]=G(1),[A,B]=G(0);line([[A/R,B/R],[A/R-.16,B/R+.12],[A/R-.22,B/R+.34]],(i,j)=>{if(d(i,j)<R-1){put(i,j,'#1f78bc');if(R>9)put(i+1,j,'#ffffff');}});if(st>1)line([[X/R,Y/R],[X/R+.12,Y/R+.16],[X/R+.08,Y/R+.36]],(i,j)=>{if(d(i,j)<R-1){put(i,j,'#1f78bc');if(R>9)put(i+1,j,'#ffffff');}});}
  (st<1?[[.6,.26]]:st<3?[[.35,.3],[.74,.4]]:[[.24,.3],[.52,.6],[.82,.4]]).forEach(([u,h])=>{const[X,Y]=G(u),i=Math.floor(X),j=Math.floor(Y+wd(u)),L=Math.round(R*(h+st*.06)*(R<8?.6:1)),z=R>11?1:0;if(R<11&&u>.7)return;sol(q=>{for(let v=0;v<=L;v++)for(let x=0;x<=(v<L*.55?z+(R>18?1:0):v<L?z:0);x++)q(i+x,j+v,x>1?C[1]:x?C[2]:v>L-2?C[4]:C[3]);},C[0]);});
  const g=fr%8-2;if(g>=0&&g<4&&fr>9){const[X,Y]=G(.5);HYP.star(put,Math.floor(X),Math.floor(Y),[1,2,2,1][g]*(R>9?1:0)+(R>9?0:g&1));}
  HYP.flies(K,st>2?3:2);},
 /* Glass + Thorny: the bramble and its hooked thorns are blown glass, and the tips catch the light one after another */
 chd(K){const{R,put,d,ang,fr}=K,N=Math.ceil(R)+2,n=Math.max(7,Math.min(12,Math.round(R*.62))),L=Math.max(3.4,R*.3+1);
  HYP.glass(K);
  HYP.thorns(K,n,L,R>11?1.9:1.2,.42,['#ffffff','#d4f6ff','#8fdcfa','#3f9cdc','#123a6a']);
  for(let j=-N;j<=N;j++)for(let i=-N;i<=N;i++){const e=d(i,j);if(e>R+1.5||e<R-(R>9?1.8:1))continue;const u=((ang(i,j)*Math.max(10,Math.round(R*1.1))+(e-R)*.35)%1+1)%1;put(i,j,e>R+.8?'#0d3440':u<.2?'#0f5a50':i+j<-R*.3?(u<.4?'#ffffff':u<.65?'#a4f0b8':'#4fc48a'):u<.45?'#8fe8a8':u<.65?'#4fc48a':'#1f8a6a');}
  const c=['#0d3440','#ffffff','#7fe0a0','#2f9a70'];HYP.leaf(K,4.05,0,c);HYP.leaf(K,.75,1,c);
  const k=(fr>>2)*5%n,g=fr&3,a=(k+(K.ph||0)%1)/n*6.2832+.3/n*3,q=R+L*.95,X=Math.floor(Math.cos(a)*q),Y=Math.floor(Math.sin(a)*q);if(g<3)HYP.star(put,X,Y,[1,R>9?2:1,1][g]);},
 /* Overripe + Chameleon: it turns like an autumn leaf. The rim still runs with colours, browning as it ripens; the split and its juice change colour too */
 aut(K){const{R,put,d,ang,sol,fr,st:S0,fc}=K,st=S0%5,M=CMOC[S0/5|0],N=Math.ceil(R),B=R>13?2:1,h=(i,j)=>Math.abs(Math.sin(i*12.9+j*78.2)*437.5)%1,sp=[[.5,.4,1],[-.52,.46,.85],[.04,.76,.9],[-.72,-.1,.7],[.74,-.14,.8],[-.3,-.7,.7]];
  for(let j=-N;j<=N;j++)for(let i=-N;i<=N;i++){const e=d(i,j);if(e>R-.9)continue;if(e>R-.9-B){const s=ang(i,j)*Math.round(6.2832*R/(R>13?2:1.4)),b=h(Math.floor(s),3)<[.12,.22,.34,.46,.6][st]*(R<11?.6:1);put(i,j,b?(i+j<0?'#a8642a':'#6e3818'):HYH[((Math.floor(s)+fr)%7+7)%7]);continue;}
   const q=j/R+Math.abs(i/R)*.3+Math.sin(i/R*7+1)*.07-(.62-st*.2);if(q>.5)put(i,j,'#8a2f14b0');else if(q>.24||q>.16&&(i+j)&1)put(i,j,'#e0581cb0');else if(q>0||q>-.08&&(i+j)&1)put(i,j,'#ffb52eb0');}
  sp.slice(0,R<8?1+(st>1):2+st).forEach(([u,v,s],n)=>{const a=Math.max(R<8?.8:1.1,R*.13*s*(1+st*.1)),X=u*R,Y=v*R;for(let j=-N;j<=N;j++)for(let i=-N;i<=N;i++){const e=Math.hypot(i+.5-X,(j+.5-Y)*1.1);if(d(i,j)>R-.9||e>a+(R>17?1.9:0))continue;put(i,j,e>a+.9?'#3e1a14':e>a?HYH[(Math.floor((Math.atan2(j-Y,i-X)/6.2832+1)*7)+fr+n*2)%7]:e<a*.5?'#3e1a14':'#6e3818');}});
  const jc=n=>HYH[((Math.floor(fr/2)+n*3)%7+7)%7],w=Math.max(.9,R*(R<11?.07:.09)+R*st*.026),G=u=>[R*(-.12+u*.8),R*(-.66+u*.3+Math.sin(u*3.1)*.06)];
  sol(q=>{for(let u=0;u<=1;u+=.3/R){const[X,Y]=G(u),z=w*Math.pow(Math.sin(Math.min(3.1,.1+u*2.95)),.7);for(let v=-z;v<=z;v+=.5){const i=Math.floor(X-v*.3),j=Math.floor(Y+v);if(d(i,j)<R-.9)q(i,j,R<11?(v<0?'#fff0a0':'#ffb52e'):v<-z*.4?'#fff8d8':HYH[((Math.floor(u*4)+(fr>>1))%7+7)%7]);}}},'#3e1a14');
  (R<11?[[.62,.1]]:st<1?[[.6,.3]]:st<3?[[.35,.34],[.72,.46]]:[[.24,.34],[.5,.66],[.8,.46]]).forEach(([u,z],n)=>{const[X,Y]=G(u),i=Math.floor(X),j=Math.floor(Y+w),L=Math.round(R*(z+st*.07)),b=R>11?1:0;sol(q=>{for(let v=0;v<=L;v++)for(let x=0;x<=b;x++)q(i+x,j+v,v===L&&!x?'#ffffff':x?vMx(jc(n),'#2a0c10',.3):jc(n));},'#3e1a14');});
  HYP.flies(K,st>2?3:2,[M[1],M[0]]);},
 /* Balloon + Double Yolk: a tight rubber balloon with the fried egg on it, flying an eggshell for a basket. The ropes shorten with the drops it has left, and it blinks on the last */
 hot(K){const{R,put,d,sol,fr,st,fc}=K,dk=vMx(fc,'#2a0818',.62),md=vMx(fc,'#2a0818',.25),lt=vMx(fc,'#ffffff',.72),N=Math.ceil(R),B=Math.round(R),low=st<=1,bk=low&&fr&2;
  const sw=Math.round(Math.sin(fr*.7854)*(R>9?1.2:.8)),y0=B+(R>13?3:2),g=Math.max(1,Math.round((R>9?1.3:.9)*st+(R>9?1:0))),by=y0+g,bw=Math.max(3,Math.round(R*.44)),bh=Math.max(3,Math.round(R*.4));
  if(!bk)for(let v=-1;v<g+1;v++){const u=v/(g+1),x=Math.round((bw-1)*(.35+.65*u)),s=Math.round(sw*u);put(-x-1+s,y0+v,v&1?'#8a5a2b':'#c89858');put(x+s,y0+v,v&1?'#6a4020':'#a87840');}
  /* the shell: half an egg, its edge broken in points, the inside dark */
  sol(q=>{for(let j=0;j<=bh;j++){const w=bw*Math.sqrt(Math.max(0,1-(j/(bh+.6))**2));for(let i=-Math.round(w);i<Math.round(w);i++){if(j===0&&(i+90)%(R>9?3:2)===0)continue;q(i+sw,by+j,j<(R>9?2:1)&&Math.abs(i+.5)<w-1.4?'#8a6a4a':i+j<-bw*.2?'#ffffff':i>bw*.35||j>bh*.7?'#d8c4a0':'#fbf0dc');}}},'#5a4030');
  if(R>9)for(const[a,b]of[[-.45,.5],[.2,.62],[.5,.35]])put(Math.round(a*bw)+sw,by+Math.round(b*bh),'#c08a5a');
  sol(q=>{const z=R>13?2:1;for(let j=-1;j<=z+1;j++){const w=j<z?1:z+1;for(let i=-w;i<w;i++)q(i,B+j,j===z+1&&i===-1?dk:i<0?fc:md);}},dk);
  for(let j=-N;j<=N;j++)for(let i=-N;i<=N;i++){const e=d(i,j);if(e>R)continue;const t=(i+j)/R;if(e>R-1)put(i,j,dk);else if(e>R-2.2&&t>.55)put(i,j,lt+'e0');else if(e>R-3.4&&e<R-2&&t>.3)put(i,j,md+'c0');else if(e>R*.55&&t<-.75&&(i+j)&1)put(i,j,'#ffffff6c');}
  HYP.egg(K,R>8?.2:0,0);
  const w=(a0,a1,r0,r1)=>{for(let j=-N;j<0;j++)for(let i=-N;i<0;i++){const e=d(i,j)/R,a=Math.atan2(-j-.5,-i-.5);if(e>r0&&e<r1&&a>a0&&a<a1)put(i,j,'#ffffff');}};w(.5,.95,.66,.86);w(.2,.36,.7,.86);
  if(bk)for(let j=-N;j<=N;j++)for(let i=-N;i<=N;i++)if(d(i,j)<R-1&&(i+j)&1)put(i,j,'#ffffffa0');},
 /* Chameleon + Double Yolk: a Painted Egg. The Chameleon's colours are brushed on round the fruit as an egg's zigzag and dots, and move along it; the fried egg's edge runs with them */
 pnt(K){const{R,put,d,ang,fr,st}=K,M=CMOC[st%3],N=Math.ceil(R),B=R>13?2:1,F=k=>HYH[((Math.floor(k)+fr)%7+7)%7],y0=R*(R>9?.47:.42),z=Math.max(2,Math.round(R*.2)),cv=i=>-(((i+.5)/R)**2)*R*.2;
  for(let j=-N;j<=N;j++)for(let i=-N;i<=N;i++){const e=d(i,j);if(e>R-.9)continue;if(e>R-.9-B&&j<y0+cv(i)){put(i,j,F(ang(i,j)*Math.round(6.2832*R/(R>13?2:1.4))));continue;}
   const v=j-y0-cv(i);if(v<0)continue;const sh=i>R*.45||e>R-2?1:0,wt=sh?'#d8c4e0':i<-R*.4?'#ffffff':'#fbf4ea',p=2*z,u=((i%p)+p)%p,zz=Math.abs(u-z+.5),k=Math.floor((i+N*p)/p);
   if(v<1){put(i,j,'#5a4030');continue;}if(v<2){put(i,j,wt);continue;}
   const y=v-2,t=z-zz;put(i,j,y<=t&&y>t-Math.max(1.6,R*.11)?F(k):y<=t?wt:y>z+(R>9?1:0)&&y<z+(R>9?1:0)+Math.max(1.4,R*.1)?F(-k-2):y>z*2+1&&R>9?F(k+3):wt);}
  HYP.egg(K,0,0,(i,j,X,Y)=>F(Math.atan2(j,i*.8)/6.2832*(R>9?14:7)+14));},
 /* Thorny + Seedpod: a Conker's husk. The bramble has grown into a thick green shell of short spikes, split down the pod's seam, with glossy conkers for its seeds */
 con(K){const{R,put,d,ang,sol,fr}=K,N=Math.ceil(R)+2,n=Math.max(10,Math.min(20,Math.round(R*.95))),G=['#d4ec7a','#94c23a','#5f8f24','#35601a','#14240a'],th=Math.max(1,R*(R<9?.1:.15));
  HYP.thorns(K,n,Math.max(2,R*.17+1),R>11?1.9:1.1,0,['#fff0c8','#e8d070','#94c23a','#4a7a1c','#14240a']);
  for(let j=-N;j<=N;j++)for(let i=-N;i<=N;i++){const e=d(i,j),t=(i+j)/R,tk=th*(1+.16*Math.sin(ang(i,j)*6.2832*7));if(e>R+1.4||e<R-tk-1)continue;put(i,j,e>R+.6?G[4]:e<R-tk?G[3]:t<-.9?G[0]:t<.2?G[1]:t<1?G[2]:G[3]);}
  if(R>8)for(let k=0;k<n;k++){const a=(k+.5+(K.ph||0)%1)/n*6.2832,X=Math.floor(Math.cos(a)*(R-th*.45)),Y=Math.floor(Math.sin(a)*(R-th*.45));put(X,Y,'#fff0c8');put(X+1,Y+1,G[3]);}
  /* the split: husk lips with little spikes, white pith inside, three conkers */
  const S=HYP.seam(R,Math.max(1.4,R*.2),.36,.98,.74),lp=Math.max(1,Math.round(R*.09));
  for(let j=-Math.round(R)+1;j<R-1;j++){const x=S.x(j),w=S.w(j),X=Math.floor(x);if(!w){const q=Math.abs(j+.5)<R*.92?1:0;put(X-1,j,G[1]);put(X,j,G[4]);put(X+1,j,G[2]);continue;}const a=Math.round(x-w),b=Math.round(x+w);
   put(a-lp-1,j,G[4]);for(let q=1;q<=lp;q++)put(a-q,j,q===lp?G[0]:G[1]);for(let i=a;i<=b;i++)put(i,j,i===a||i===b?'#f6ecd0':'#3a1a0c');for(let q=1;q<=lp;q++)put(b+q,j,q===1?G[1]:G[2]);put(b+lp+1,j,G[3]);for(let i=b+lp+2;d(i,j)<R-th*.6;i++)put(i,j,(i*3+j*5+300)%11===0&&R>8?G[1]:G[2]);}
  const r=Math.max(1.1,R*.15);for(const k of[-1,0,1]){const Y=Math.round(k*S.op*.62),X=Math.round(S.x(Y));if(r<1.4){put(X,Y,'#e0884a');put(X-1,Y,'#a8481c');put(X,Y+1,'#7a2c10');put(X-1,Y+1,'#a8481c');continue;}HYP.ball(put,X,Y,r,['#3a1408','#d8783a','#a8481c','#6e2a10','#ffe8c8']);if(r>2.2){for(let i=-1;i<=1;i++)put(X+i,Y+Math.round(r*.65),'#f0d8b0');}if((fr>>1)===k+2)HYP.star(put,X-Math.round(r*.4),Y-Math.round(r*.4),1);}},
 /* Seedpod + Double Yolk: a Pomegranate. The pod's seam gapes, egg white lines it, and two yolks sit among the red seeds; a crown on top */
 pom(K){const{R,put,d,sol,fr,fc}=K,dk=vMx(fc,'#2a1608',.66),md=vMx(fc,'#2a1608',.3),lt=vMx(fc,'#ffffff',.55),S=HYP.seam(R,Math.max(2.3,R*.33),.22,.96,.78);
  const cw=Math.max(2,Math.round(R*.3)),ch=Math.max(2,Math.round(R*.26)),T=-Math.round(R);
  sol(q=>{for(let j=0;j<=ch;j++)for(let i=-cw;i<cw;i++){const u=Math.abs((((i+cw)/(2*cw)*3)%1)-.5)*2,sp=i<0?Math.round(j*.35):-Math.round(j*.35);if(j>ch*(.35+.65*(1-u)))continue;q(i-(j>ch*.4?(i<-cw*.34?1:i>=cw*.34?-1:0):0),T+1-j,j===0?md:i<-cw*.3?lt:i<cw*.4?fc:md);}},dk);
  for(let j=-Math.round(R)+1;j<R-1;j++){const x=S.x(j),w=S.w(j),X=Math.floor(x);if(!w){if(Math.abs(j+.5)>S.H)continue;put(X,j,dk);put(X+1,j,md);continue;}const a=Math.round(x-w),b=Math.round(x+w);put(a-2,j,lt);put(a-1,j,dk);
   for(let i=a;i<=b;i++){const e=Math.min(i-a,b-i);put(i,j,e<1?(i<x?'#ffffff':'#e6d8bf'):e<Math.max(1,R*.08)&&R>9?'#fbf6ea':'#7a1024');}put(b+1,j,dk);put(b+2,j,md);}
  /* red seeds fill the gap, the two yolks sit on them */
  const s=R>16?3:2;for(let j=-Math.round(S.op);j<S.op;j+=s)for(let i=-Math.ceil(R);i<Math.ceil(R);i+=s){const o=((j/s)&1)*(s>>1),x=S.x(j),w=S.w(j)-Math.max(1.2,R*.1)-.4;if(w<.6)continue;for(let y=0;y<s;y++)for(let q=0;q<s;q++){const X=i+o+q,Y=j+y,wz=S.w(Y)-Math.max(1,R*.08)-1;if(Math.abs(X+.5-S.x(Y))>wz)continue;put(X,Y,q===0&&y===0?'#ff9ab0':y===s-1||q===s-1?'#a5142a':'#e8304e');}}
  const r=Math.max(1.4,R*.21);[[-.36,0],[.34,8]].forEach(([v,p],k)=>{const Y=Math.round(v*R),X=Math.round(S.x(Y)+(k?R*.05:-R*.05)),g=(fr+24-p)%24<3;HYP.ball(put,X,Y,r,['#a84c06','#ffe066','#ffb71f','#f08c00',r>1.6||g?'#ffffff':'#fffbe0']);if(g&&R>9)HYP.star(put,X-Math.round(r*.4),Y-Math.round(r*.4),1);});},
 /* Bridge + Thorny: the fruit is solid silver, and the bramble round it is barbed wire: a green stem twisted with steel, hooked steel barbs, knots of wire */
 brb(K){const{R,put,d,ang,sol,fr,st}=K,N=Math.ceil(R)+2,n=Math.max(6,Math.min(10,Math.round(R*.5))),L=Math.max(3.2,R*.27+1),k1=Math.max(9,Math.round(R*.9)),o0=(K.ph||0)%1;
  HYP.thorns(K,n,L,R>11?1.5:1,.42,['#ffffff','#e2eefa','#a9b8cc','#64748e','#1c2236']);
  HYP.thorns({...K,ph:o0+.16},n,L*.8,R>11?1.3:.9,-.42,['#ffffff','#c6d1dd','#8596b4','#505e7a','#1c2236']);
  for(let j=-N;j<=N;j++)for(let i=-N;i<=N;i++){const e=d(i,j),a=ang(i,j)*k1*3.1416,wv=Math.sin(a*2)*(R>9?.9:.5),t=i+j<-R*.3;if(e>R+2||e<R-(R>9?2.2:1.3))continue;const g=Math.abs(e-(R-.1+wv)),s=Math.abs(e-(R-.1-wv)),c0=Math.cos(a*2)>0,hw=R>9?.85:.62;
   const G=g<hw,S=s<hw;if(G&&(!S||c0))put(i,j,g<hw*.45?(t?'#a4d048':'#6f9a2c'):t?'#6f9a2c':'#3f6a16');else if(S)put(i,j,s<hw*.45?(t?'#ffffff':'#c6d1dd'):t?'#a9b8cc':'#64748e');else if(g<hw+.8||s<hw+.8)put(i,j,'#1c2236');}
  /* a knot where each pair of barbs crosses the wire */
  for(let k=0;k<n;k++){const a=(k+o0+.08)/n*6.2832,X=Math.floor(Math.cos(a)*(R+.4)),Y=Math.floor(Math.sin(a)*(R+.4));if(R<9){put(X,Y,'#ffffff');continue;}for(const[i,j,c]of[[-1,-1,'#1c2236'],[0,-1,'#ffffff'],[1,-1,'#c6d1dd'],[-1,0,'#ffffff'],[0,0,'#e2eefa'],[1,0,'#64748e'],[-1,1,'#c6d1dd'],[0,1,'#64748e'],[1,1,'#1c2236']])put(X+i,Y+j,c);}
  const c=['#14240a','#a4d048','#6fb030','#3f7a1c'];HYP.leaf(K,4.05,0,c);HYP.leaf(K,.75,1,c);
  if(st>1&&fr<8){const b=Math.round((fr/7*4-2)*R);for(let j=-N;j<=N;j++)for(let i=-N;i<=N;i++){const e=i+j-b;if(e>=0&&e<2&&d(i,j)<R-2.6)put(i,j,'#ffffffa0');}}
  const g=fr%12;if(g<4){const k=(fr/12|0)*3+1,a=(k+o0)/n*6.2832+.16,X=Math.floor(Math.cos(a)*(R+L)),Y=Math.floor(Math.sin(a)*(R+L));HYP.star(put,X,Y,[1,2,2,1][g]-(R>9?0:1));}},
 /* Coiled + Thorny: a Mousetrap. The bramble ring is sprung: copper turns wind over it and through it, barbed on their top edge, and it stands on a copper foot with a thorn at each side. It stretches as it springs */
 mse(K){const{R,put,d,ang,sol,fr,st}=K,up=st===1,N=Math.ceil(R)+2,th=Math.max(2,Math.round(R*.13)),pt=Math.max(5,Math.round(R*(R<11?.86:.62))),of=up?Math.floor((fr%8)/8*pt):0,sw=fr<8&&!up?(fr/7*2.6-1.3)*R:1e9,Y=(i,b)=>{const q=Math.max(-1,Math.min(1,(i+.5)/R));return b*pt+of-R*(R<11?.5:.12)+i*.2+Math.sqrt(1-q*q)*R*.24;},CO=['#4a2208','#ffe0ac','#f2ac62','#c8753a','#96501e'],
   n=Math.max(7,Math.min(11,Math.round(R*.55))),L=Math.max(3,R*.24+1);
  HYP.thorns(K,n,L,R>11?1.6:1,.42,['#fff0c8','#e8a860','#b0503c','#7a2c34','#260f1c'],a=>a>1.05&&a<2.09);
  /* the foot, under the ring */
  const m=up?5:st===2?4:3,g=up?3:2,w=Math.max(3,Math.round(R*.38)),B=Math.round(R)-1;for(let k=0;k<=m;k++){const j0=B+k*g;for(let i=-w-1;i<=w;i++){const j=j0+Math.round((i+w)/(2*w)*g*.7);put(i,j,i===w||i===-w-1?CO[0]:i<-w*.4?CO[1]:i<0?CO[2]:CO[3]);put(i,j+1,CO[0]);}}
  for(const s of[-1,1]){const x=s<0?-w-2:w+1,y=B+g*m;sol(q=>{q(x,y,'#7a2c34');q(x+s,y,'#b0503c');q(x+s,y-1,'#e8a860');if(R>9){q(x+s*2,y-1,'#e8a860');q(x+s*2,y-2,'#fff0c8');}else q(x+s,y-2,'#fff0c8');},'#260f1c');}
  /* the ring: green, copper where a turn comes round it */
  const rows=R<11?(up?[-1,0,1]:[0,1]):up?[-2,-1,0,1]:[-1,0,1];
  for(let j=-N;j<=N;j++)for(let i=-N;i<=N;i++){const e=d(i,j);if(e>R+1.5||e<R-(R>9?1.8:1))continue;const u=((ang(i,j)*Math.max(10,Math.round(R*1.1))+(e-R)*.35)%1+1)%1;put(i,j,e>R+.8?'#14240a':u<.2?'#1f3a10':i+j<-R*.3?(u<.6?'#a4d048':'#6f9a2c'):u<.6?'#6f9a2c':'#3f6a16');}
  for(const b of rows)for(let i=-N;i<=N;i++){const j0=Math.round(Y(i,b)),q=(i+.5)/R;for(let k=-1;k<=th;k++){const j=j0+k;if(d(i,j)>R+1.7||j<-R*.72)continue;put(i,j,k<0||k===th||d(i,j)>R+.9?CO[0]:Math.abs(i+k-sw)<Math.max(1,R*.08)?'#fff6e0':k===0?(q<-.15?CO[1]:CO[2]):q>.5?CO[4]:CO[3]);}}
  /* barbs on the top edge of each turn, leaning along it */
  const bh=R>16?4:R>11?3:2;if(R>7)for(const b of rows)for(const u of R>16?[-.66,-.22,.24,.66]:[-.5,.5]){const X=Math.round((u+(b&1)*.12)*R),j=Math.round(Y(X,b))-1;if(j<-R*.66||d(X,j-bh)>R-1.5)continue;for(let k=0;k<bh;k++){const x=X+(R>11?Math.round(k*.6):0),t=k===bh-1;put(x-1,j-k,'#260f1c');put(x,j-k,t?'#fff0c8':k?'#e8a860':'#b0503c');if(!t&&bh>2)put(x+1,j-k,'#7a2c34');put(x+(t||bh<3?1:2),j-k,'#260f1c');}put(X+(R>11?Math.round((bh-1)*.6):0),j-bh,'#260f1c');}
  const F=['#14240a','#a4d048','#6fb030','#3f7a1c'];HYP.leaf(K,4.05,0,F);if(R>9)HYP.leaf(K,.9,1,F);}
});
/* the Double Yolk's own fried egg (YEG), nudged by dx,dy of the radius; rim(i,j) recolours its outline */
HYP.egg=function({R,put,fr},dx,dy,rim){const E=yeFit(R),g=E.g,X=E.ox+Math.round(dx*R),Y=E.oy+Math.round(dy*R),w=g[0].length,h=g.length;g.forEach((s,j)=>{for(let i=0;i<w;i++){const z=s[i];if(z!=='.')put(X+i,Y+j,z==='k'&&rim?rim(i-w/2+.5,j-h/2+.5):z==='h'&&(fr%24)<2?'#ffffff':YEP[z]);}});};
/* the Chameleon's wash, laid on with the same blend modes as its own look */
function hyWash(c,f,x,y,r){const m=f.cm||0,g=c.globalCompositeOperation;c.globalCompositeOperation='color';vlDraw(c,'hyC',f,x,y,r,0,m);c.globalCompositeOperation=m===1?'screen':'multiply';vlDraw(c,'hyM',f,x,y,r,0,m);c.globalCompositeOperation=g;}
function drawHyb(c,k,f,x,y,r,t){const H=HYB[k],h=f.x==null,l=f.l!=null?f.l:3,q=(SPR[l]?ARS[l]||1:1)*r,gh=H.p[0]==='ghost'&&f.sp==='ghost'&&f.lit?f.gs||0:0,ph=H.p[0]==='thorn'||H.p[1]==='thorn'?Math.round(((f.seed||0)*7%1)*4)/4:0,a=c.globalAlpha;
 if(gh>0){c.save();c.globalAlpha=a*gh;drawVar(c,f,x,y,r,t,H.p[1]);c.restore();} /* a Ghost turning solid: its other half comes through */
 if(gh>.98)return;c.globalAlpha=a*(1-gh);
 if(k==='brb'&&h&&!f.gold){const im=silvSpr(l,f.bu==null?3:f.bu);if(im)c.drawImage(im,x-q,y-q,q*2,q*2);} /* in the hand and in Next the engine has not made it silver yet */
 if(k==='aut'||k==='pnt')hyWash(c,f,x,y,r);
 const s=H.s(f,h);let n=RMO?(k==='geo'||k==='chd'?11:k==='brb'||k==='mse'?8:0):Math.floor(t*H.a[0]+(f.seed||0)*7)%H.a[1];if(H.q)n=H.q(n,s);vlDraw(c,k,f,x,y,r,n,s,ph);c.globalAlpha=a;}
/* the hook: these keys draw here, every other double as before */
{const m0=drawMix;drawMix=function(c,f,x,y,r,t,v){if(HYB[v])return drawHyb(c,v,f,x,y,r,t);return m0(c,f,x,y,r,t,v);};for(const k in HYB)MXV[k]=1;}
