/* splash2.js (v1.271): the scenes of the first eight fusions and two charms of the user's go of 29 Dec (tools/icons/ideas-go.json). Seven are rim pieces: they stand on the jar rim while the item is held, solid, and act there when it fires (ART.md "What the animations are for"). Day Off sits on the rim at the start of its jar. bfest and punnet play over the fruit, 25% see-through (SPA, splash.js; the user, 29 Dec: keep them).
   SP2 = the poses, built from whole parts with NBK (boss-maestro.js), each kept by its key, one drawImage each. Loads after splash.js and boss-maestro.js. */
const SP2=(()=>{const M=new Map(),N=()=>NBK,Z=(k,w,h,fn,o)=>{let v=M.get(k);if(v===undefined){if(M.size>400)M.clear();const G=N().grid(w,h);fn(G);v=N().bake(G,o);M.set(k,v);}return v;},
 S=(R,a)=>(i,j,u,v,w)=>N().shade(R,N().lit(u,v,w,a),i,j,.3),
 /* a round post or limb lit from the upper left whatever way it points */
 L=(G,x0,y0,r0,x1,y1,r1,R)=>{const d=Math.hypot(x1-x0,y1-y0)||1,k=((y1-y0)*-.55+(x1-x0)*.68)/d;N().cap(G,x0,y0,r0,x1,y1,r1,(i,j,s,n,q)=>N().shade(R,.52+.62*k*n+.2*(1-q),i,j,.3));},
 F=(G,P,R,a=1,b=0)=>N().poly(G,P,(i,j,u,v)=>N().shade(R,a-(.45*u+.5*v)*(1-b),i,j,.3)),
 /* points turned by a round 0,0 and moved */
 T=(P,a,x=0,y=0)=>{const c=Math.cos(a),s=Math.sin(a);return P.map(([u,v])=>[x+u*c-v*s,y+u*s+v*c]);},
 C={brass:['#6a3018','#a85a12','#e09600','#ffd43b','#fff3a0'],wood:['#40242c','#6e4420','#a9713a','#dca064','#f6cf92'],plum:['#24123c','#41247c','#6b3fb0','#9a6ede','#c9a8ff'],stone:['#2e2540','#4a3f66','#71648c','#a297b8','#d6cee4'],steel:['#2f3a58','#4d6282','#8fa3bd','#d2dcea','#ffffff'],bull:['#2a1418','#4a2420','#74402c','#9c6038','#c48a54'],horn:['#a08058','#d8bc90','#fff2d8'],chn:['#8fa3bd','#c8d6e8','#f0f6ff','#ffffff'],grn:['#133a3c','#1d5a38','#38862a','#7bc950','#b8ec6e'],pink:['#7a1450','#c02878','#ff4d8d','#ff9ab8','#ffd3de'],red:['#6a1236','#a3202c','#e63946','#ff7a55','#ffc9a8'],org:['#a03a10','#d85a08','#fb8500','#ffb03a','#ffe08a'],teal:['#0f4a50','#1d7d74','#35c2b4','#86e3d6','#d6fff4'],blue:['#1a2c58','#234a86','#1f7fb0','#4cc9f0','#c8f4ff'],cake:['#7a3c14','#b8682a','#e0983e','#f6c468','#ffe6a4'],syr:['#5e2a0c','#8a4310','#c96f12','#f0a030','#ffd98a'],cream:['#c9a878','#ecd0a6','#fff2d8','#ffffff'],card:['#1d5a38','#38862a','#62ac3c','#94d45c','#c8f088']},
 I=(G,i,j,c)=>N().put(G,i,j,c);
 return{Z,S,L,F,T,C,
 /* the school bell in its wooden frame, feet at 0,0, the bell swung to a (it hangs from the beam) */
 yard:a=>Z('yd'+a,80,120,G=>{const K=N(),oy=-40,[c0,c1]=[Math.cos(a),Math.sin(a)],p=P=>T(P,a,0,oy),q=(x,y)=>[x*c0-y*c1,oy+x*c1+y*c0];
  for(const d of[-1,1]){K.part(G,()=>L(G,d*25,-1,1.5,d*18,-12,1.4,C.wood));K.part(G,()=>K.rect(G,d*19-2,-41,4,41,(i,j,w)=>K.shade(C.wood,.95-.75*i/w-(j>36?.1:0),i,j,.25)));K.part(G,()=>K.rect(G,d*19-4,-3,8,3,(i,j,w)=>K.shade(C.stone,.95-.7*i/w-.1*j,i,j,.2)));}
  K.part(G,()=>{const[x,y]=q(-Math.sign(a)*3.6,31);K.ell(G,x,y,2.6,2.6,S(C.steel));});
  K.part(G,()=>{const R=[[13.6,26],[12.2,22.6],[10.4,18.4],[9.4,14],[8.4,9.6],[5.8,6.6],[2.2,5.4]],LL=R.map(([x,y])=>[-x,y]).reverse(),O=p([...LL,[-13.6,29],[13.6,29],...R]);
   K.poly(G,O,(i,j)=>{const X=i+.5,Y=j+.5-oy,x=X*c0+Y*c1,y=-X*c1+Y*c0,w=y<6.6?4:y<9.6?7.4:y<22.6?8.8+(y-9.6)*.24:12.6+(y-22.6)*.4,u=x/w,g=.62-.42*(u*c0)-.12*Math.abs(u)+(u<-.3&&u>-.64?.24:0);return y>24.4&&y<25.7?C.brass[0]:y>25.7?K.shade(C.brass,g+.12,i,j,.2):y>11.4&&y<12.6?C.brass[1]:K.shade(C.brass,g,i,j,.3);});});
  K.part(G,()=>{const[x0,y0]=q(0,0),[x1,y1]=q(0,6);L(G,x0,y0,1.7,x1,y1,1.7,C.steel);});
  K.part(G,()=>K.rect(G,-24,-44,48,4,(i,j,w)=>K.shade(C.wood,.98-.6*i/w-.13*j,i,j,.25)));
  K.part(G,()=>K.poly(G,[[-27,-44],[-22,-49],[22,-49],[27,-44]],(i,j,u,v)=>(i-j+90)%7===0?C.red[0]:K.shade(C.red,.9-.5*u-.3*v,i,j,.25)));for(const d of[-1,1])I(G,d*19,-42,C.steel[3]);}),
 /* sound: three arcs on one side, k of them */
 arc:(k,f)=>Z('ar'+k+','+(f?1:0),60,60,G=>{const K=N();for(let n=0;n<k;n++)K.part(G,()=>{const R=7+n*6;for(let j=-R;j<=R;j++)for(let i=0;i<=R+1;i++){const d=Math.hypot(i,j),t=Math.atan2(j,i);if(d>R-1.1&&d<=R+.9&&Math.abs(t)<.66)K.put(G,f?-i:i,j,d<R-.1?'#fff3a0':'#ffd43b');}});}),
 /* the belfry: a crooked timber tower with a witch's hat, violet light inside, its bell at swing b (-1, 0, 1), eyes in the dark when e */
 tower:(b,e)=>Z('tw'+b+(e?1:0),80,120,G=>{const K=N();
  K.part(G,()=>K.poly(G,[[-13,0],[-11.5,-24],[11.5,-24],[13,0]],(i,j,u)=>(j+60)%5===0||i===-5&&j%10<-4||i===4&&j%10>-6?C.stone[0]:K.shade(C.stone,.78-.62*u-(j>-3?.1:0),i,j,.3)));
  K.part(G,()=>{for(let j=-23;j<=-5;j++)for(let i=-8;i<=8;i++){const w=j<-15?Math.sqrt(Math.max(0,1-((-15-j)/8.6)**2))*8:8;if(Math.abs(i+.0)>w)continue;const d=Math.hypot(i,(j+13)*.8);K.put(G,i,j,d<4?'#f4e6ff':d<6.5?'#c9a8ff':d<8.6?'#9a6ede':'#6b3fb0');}});
  K.part(G,()=>{K.rect(G,-8,-23,17,2,(i,j)=>C.wood[j?1:2]);});
  K.part(G,()=>{const x=b*1.6;K.poly(G,[[x-1.4,-21],[x+1.4,-21],[x+2.8+b*.6,-16],[x+4.6+b*1.1,-11.6-b*.9],[x-4.6+b*1.1,-11.6+b*.9],[x-2.8+b*.6,-16]],(i,j,u,v)=>Math.abs(i)>7?null:K.shade(['#1c0f2c','#3a2a58','#5f4c88','#9080b8'],.86-.7*u,i,j,.2));});K.part(G,()=>K.ell(G,b*4,-10.4,1.6,1.4,'#1c0f2c'),{ol:null});
  K.part(G,()=>K.rect(G,-15,-4,31,4,(i,j,w)=>K.shade(C.wood,.85-.6*i/w-.12*j,i,j,.2)));
  K.part(G,()=>K.poly(G,[[-19,-22],[-11,-29],[-6,-37],[-1,-44],[6,-48],[4,-43],[6,-37],[11,-29],[19,-22]],(i,j,u,v)=>{const r=Math.floor((j+90)/4),o=(i+r*3+60)%6;return (j+90)%4===3?C.plum[0]:o===0?C.plum[1]:K.shade(C.plum,.95-.85*u-.08*v,i,j,.3);}));
  K.part(G,()=>K.poly(G,[[-20,-23],[20,-23],[18,-19.6],[-18,-19.6]],(i,j,u)=>K.shade(C.wood,.9-.7*u,i,j,.2)));
  K.part(G,()=>{K.ell(G,7,-49,2,2,S(C.brass));});if(e)for(const x of[-7,-5,5,7])I(G,x,-7,'#ffd43b');}),
 /* a bat, wings up, level or down */
 bat:f=>Z('bt'+f,50,40,G=>{const K=N(),W=['#1c0f2c','#3a2458','#5c3f86','#8a68b8'],w=[[[2,-1],[8,-9],[15,-12],[14,-5],[11,-4],[9,0],[6,0],[4,3]],[[2,-1],[9,-5],[17,-3],[15,2],[12,1],[10,4],[7,2],[4,3]],[[2,-1],[8,0],[14,6],[14,11],[11,8],[9,9],[6,5],[4,4]]][f];
  for(const s of[-1,1])K.part(G,()=>{K.poly(G,w.map(([x,y])=>[s*x,y]),(i,j,u,v)=>K.shade(W,.8-.5*v-(s>0?.2:0),i,j,.2));const[a,b]=w[2],[c,d]=w[5];K.line(G,s*3,0,s*(a-2),b+2,W[0]);K.line(G,s*4,1,s*(c-1),d-1,W[0]);});
  K.part(G,()=>{K.ell(G,0,1.5,3.6,4.6,S(['#2c1c44','#4c3470','#7352a0','#a884d4']));K.poly(G,[[-3.4,-2],[-3.4,-6.5],[-.6,-3]],W[2]);K.poly(G,[[3.4,-2],[3.4,-6.5],[.6,-3]],W[1]);});I(G,-2,0,'#ffd43b');I(G,1,0,'#ffd43b');I(G,-1,3,'#ffffff');I(G,0,3,'#ffffff');}),
 /* the bull, facing right, its hooves on 0. h = the head: 0 up, 1 down and pawing, 2 thrust out into the plates */
 ox:h=>Z('ox'+h,120,100,G=>{const K=N(),B=C.bull,far=['#1c0e12','#321a1a','#4a2a22','#5e3828'],leg=(x,y,a,b,R)=>{const kx=x+a*.5+1,ky=y+b*.5;K.part(G,()=>{L(G,x,y,3.2,kx,ky,2.2,R);L(G,kx,ky,2.1,x+a,y+b,1.7,R);});K.part(G,()=>K.rect(G,x+a-2,y+b,5,2,(i,j)=>i<2&&!j?'#6a6278':'#3a3248'));};
  const s=h===2?4:h===1?-1:0;
  leg(-30+s,-11,1,9,far);leg(-10+s,-11,1,9,far);
  K.part(G,()=>K.chain(G,h===2?[[-40+s,-20,1.1],[-45+s,-23,1],[-50+s,-21,.9]]:h===1?[[-40+s,-20,1.1],[-45+s,-26,1],[-47+s,-31,.9]]:[[-40+s,-20,1.1],[-44+s,-17,1],[-45+s,-11,.9]],()=>B[1]));
  K.part(G,()=>{const[x,y]=h===2?[-51,-20]:h===1?[-48,-33]:[-45,-9];K.ell(G,x+s,y,2,h?2:2.8,S(far));});
  K.part(G,()=>{K.ell(G,-31+s,-17,9.4,8.4,S(B));K.ell(G,-22+s,-17,10.4,7.8,S(B));K.ell(G,-13+s,-19,9.6,10,S(B));});
  K.line(G,-23+s,-22,-22+s,-15,B[1]);for(const x of[-27,-24,-21])I(G,x+s,-11,B[0]);
  leg(-35+s,-11,h===2?-3:0,9,B.slice(0,4));if(h===1)K.part(G,()=>{L(G,-9+s,-11,3,-2+s,-9,2.2,B);L(G,-2+s,-9,2.1,-4+s,-4,1.7,B);}),K.part(G,()=>K.rect(G,-7+s,-4,5,2,'#3a3248'));else leg(-12+s,-11,h===2?-2:0,9,B.slice(0,4));
  const a=[0,.5,.42][h],[hx,hy]=[[-2,-25],[2,-17],[7,-17]][h],q=P=>T(P,a,hx,hy),e=(x,y)=>q([[x,y]])[0];
  K.part(G,()=>K.poly(G,q([[1,-4],[5,-6],[8,-12],[9.4,-6],[6,-1.6],[2,-1]]),(i,j,u,v)=>K.shade(C.horn,.75-.35*u-.2*v,i,j,.2)));
  K.part(G,()=>{K.ell(G,hx,hy,6.6,6,S(B));const[x0,y0]=e(1,1),[x1,y1]=e(7,3.4);L(G,x0,y0,5,x1,y1,3.4,B);});
  K.part(G,()=>{const[x,y]=e(8.6,4.4);K.ell(G,x,y,3.5,3.1,S(['#7a4a3c','#b0786a','#dca898','#f8d8c8']));});
  for(const[x,y]of[[8.4,3.4],[10.6,3.4]]){const[u,v]=e(x,y);I(G,u,v,'#2a1418');}
  K.part(G,()=>{for(let k=0;k<9;k++){const t=k/8*3.1416,[u,v]=e(9.6-Math.cos(t)*2,6.4+Math.sin(t)*2.6);I(G,u,v,k<4?C.brass[4]:C.brass[2]);}});
  K.part(G,()=>K.poly(G,q([[-3.4,-3.4],[-10,-5],[-10,-1.6],[-4.4,-.4]]),(i,j,u,v)=>K.shade(B,.7-.4*v,i,j,.2)));
  K.part(G,()=>K.poly(G,q([[-4,-3.6],[-4,-8],[-.6,-13],[3.4,-16],[2.4,-10],[0,-6.4],[0,-3]]),(i,j,u,v)=>K.shade(C.horn,1.1-.6*v-.15*u,i,j,.2)));
  {const[x,y]=e(2.6,-1);K.rect(G,x-1,y-1,3,2,'#ffffff');I(G,x+1,y,'#2a1418');I(G,x+1,y-1,'#2a1418');const[u,v]=e(0,-3.6),[m,n]=e(5.4,-2.4);K.line(G,u,v,m,n,'#2a1418');}}),
 /* willow plates: whole (seen face on, tipped by k), half, and slivers */
 plate:k=>Z('pl'+k,40,40,G=>{const K=N(),rx=[10,10,6,3][k],ry=[10,6,10,10][k];K.part(G,()=>K.ell(G,0,0,rx,ry,(i,j,u,v,w)=>{const d=Math.hypot(u,v),n=Math.floor((Math.atan2(v,u)+4)*3);return d>.86?(n%2?'#1f7fb0':'#4cc9f0'):d>.72?K.shade(C.chn,.9-.3*(u+v),i,j,.2):d>.62?'#8fa3bd':d<.3&&(i+j)%2?'#1f7fb0':d<.2?'#234a86':K.shade(C.chn,.8-.4*(u+v),i,j,.2);}));}),
 /* n plates in a pile, the lowest at 0 */
 stack:n=>Z('stk'+n,40,50,G=>{const K=N();for(let k=0;k<n;k++){const x=[0,1,-1,1,0,-1,1][k%7],y=-2-k*3.4;K.part(G,()=>{K.ell(G,x,y,10.6,2.3,(i,j,u,v)=>k>n-2&&v<-.1&&Math.abs(u)<.62?((i+j)%3?'#c8d6e8':'#1f7fb0'):v>.35?K.shade(C.chn,.6-.5*u,i,j,.2):v>-.1?(u<.3?'#4cc9f0':'#1f7fb0'):'#ffffff');});}}),
 piece:(k,a)=>Z('pc'+k+','+a,30,30,G=>{const P=[[[-6,-4],[2,-7],[5,0],[0,3],[-3,1]],[[-5,-2],[0,-5],[4,2],[-1,4]],[[-3,-3],[3,-1],[0,3]]][k%3];N().part(G,()=>F(G,T(P,a*.52),C.chn,1.15));const[[x,y]]=T([[-1,-3]],a*.52);I(G,x,y,'#1f7fb0');I(G,x+1,y,'#4cc9f0');}),
 /* the prickly pear in its clay pot, foot at 0,0, leaning by w cells, its flowers at fl (1 in bud, 2 open) */
 pear:(fl,w)=>Z('pp'+fl+','+w,80,130,G=>{const K=N(),Gn=C.grn,pad=(x,y,rx,ry,a)=>{const c=Math.cos(a),s=Math.sin(a);K.part(G,()=>{const R=Math.max(rx,ry)+1;for(let j=Math.floor(y-R);j<=y+R;j++)for(let i=Math.floor(x-R);i<=x+R;i++){const X=(i+.5-x)*c+(j+.5-y)*s,Y=-(i+.5-x)*s+(j+.5-y)*c,wd=rx*(1-.16*Y/ry),U=X/wd,V=Y/ry,d=U*U+V*V;if(d>1)continue;const uu=(i+.5-x)/rx,vv=(j+.5-y)/ry;K.put(G,i,j,K.shade(Gn,.62-.34*uu-.3*vv-(d>.8?.12:0),i,j,.3));}});
   for(let q=-3;q<=3;q++)for(let p=-2;p<=2;p++){const X=(p+(q&1?.5:0))*rx*.46,Y=q*ry*.27;if((X/rx)**2+(Y/ry)**2>.7)continue;const i=x+X*c-Y*s,j=y+X*s+Y*c;I(G,i,j,'#fff2d8');I(G,i,j+1,Gn[0]);}},
  bl=(x,y,k)=>{if(fl<1)return;if(fl<2)return K.part(G,()=>K.ell(G,x,y-1,2.4,3,S(C.pink)));const R=k?C.org:C.pink,pt=(a,l,w,q)=>K.part(G,()=>K.poly(G,T([[-1.2,0],[-w,-l*.55],[-w*.5,-l*.85],[0,-l],[w*.5,-l*.85],[w,-l*.55],[1.2,0]],a,x,y+.5),(i,j)=>R[Math.max(0,Math.min(4,q+((j-y)/l<-.62?1:0)))]));pt(-.42,9,2.4,1);pt(.42,9,2.4,1);K.part(G,()=>{for(const i of[-2,0,2]){K.rect(G,x+i,y-(i?6:7),1,3,C.brass[2]);I(G,x+i,y-(i?7:8),C.brass[4]);}},{ol:null});pt(-1.05,8,2.4,3);pt(1.05,8,2.4,2);pt(0,6.4,3,3);};
  const X=(x,y)=>x+w*Math.min(1,-y/40),pd=(x,y,a,b,t)=>pad(X(x,y),y,a,b,t+w*.04);
  pd(0,-14,7.4,9,0);pd(-9,-26,6.4,8,-.42);pd(8.6,-27.5,6.8,8.4,.38);pd(-.4,-34.4,5,6.2,.05);
  for(const[x,y,k]of[[-13.6,-33,0],[13,-35,1],[-.6,-40,0],[-5.6,-32.4,1]])bl(X(x,y),y,k);
  K.part(G,()=>K.poly(G,[[-8.6,-7],[8.6,-7],[6.6,0],[-6.6,0]],(i,j,u,v)=>K.shade(C.org,.66-.55*u-.1*v,i,j,.25)));K.part(G,()=>K.rect(G,-10,-10,20,4,(i,j,W)=>K.shade(C.org,.85-.6*i/W-.08*j,i,j,.2)));}),
 /* hot air balloon k (its stripes), fr = the burner's flame */
 hab:(k,fr)=>Z('ha'+k+','+fr,60,80,G=>{const K=N(),A=[[C.red,C.cream],[C.teal,C.brass],[C.plum,C.org]][k];
  K.part(G,()=>{for(const s of[-1,1]){K.line(G,s*6,4,s*4,14,C.wood[1]);K.line(G,s*3,5,s*2,14,C.wood[1]);}},{ol:null});
  K.part(G,()=>{const R=16,cy=-15;for(let j=-31;j<=6;j++){const w=j<cy+3?Math.sqrt(Math.max(0,1-((j+.5-cy)/16.4)**2))*R:R*Math.pow(Math.max(0,1-(j-cy-3)/21),.62)*.985;const W=Math.max(w,j>2?6:0);for(let i=-R;i<=R;i++){if(Math.abs(i+.5)>W)continue;const u=(i+.5)/W,g=Math.asin(Math.max(-1,Math.min(1,u)))/1.5708,st=Math.floor((g+1)*3.5),v=(j-cy)/18;K.put(G,i,j,st%2?K.shade(A[1],.78-.5*u*.8-.3*v,i,j,.3):K.shade(A[0],.72-.45*u-.32*v,i,j,.3));}}
   });
  K.part(G,()=>{K.poly(G,[[-17,-16],[17,-16],[16.4,-12],[-16.4,-12]],(i,j,u)=>{const z=(i+60)%6;return Math.abs(z-3)<=((j+16)%4)?K.shade(C.brass,1-.7*u,i,j,.2):K.shade(A[0],.55-.4*u,i,j,.2);});});
  K.part(G,()=>K.rect(G,-6,3,12,2,(i)=>C.wood[i<4?3:i<9?2:1]));
  K.poly(G,fr?[[-2.6,12],[-1,7],[0,5.6],[1.4,7.4],[2.6,12]]:[[-2,12],[0,8],[2,12]],(i,j,u,v)=>v>.62?'#ffffff':v>.3?'#ffd43b':'#fb8500');
  K.part(G,()=>{K.poly(G,[[-5,13],[5,13],[4,20.4],[-4,20.4]],(i,j,u)=>(i+j)%2?K.shade(C.wood,.9-.7*u,i,j,0):K.shade(C.wood,.65-.6*u,i,j,0));});K.part(G,()=>K.rect(G,-6,12,12,2,i=>C.wood[i<5?4:i<9?3:2]));}),
 /* three pancakes on a plate, the syrup over them at stage s (0 none to 4 on the plate) */
 cakes:s=>Z('ck'+s,60,50,G=>{const K=N();
  K.part(G,()=>K.ell(G,0,-1.4,18.6,3,(i,j,u,v)=>v>.2?K.shade(C.chn,.7-.6*u,i,j,.2):(Math.abs(u)>.86?'#35c2b4':'#f0f6ff')));
  for(let k=0;k<3;k++){const x=[0,1,-1][k],y=-4.6-k*4.6;K.part(G,()=>{K.ell(G,x,y,14-k*.4,3.5,(i,j,u,v)=>v>.25?K.shade(C.cake,.42-.3*u,i,j,.3):v<-.35?C.cake[k===2?3:1]:K.shade(C.cake,.95-.35*u,i,j,.2));});}
  if(s){const D=[.62,.3,1,.45,.85,.25,.7],top=-15,mx=[0,3,6,9,12.6][s],W=[0,8,11,13,13][s];K.part(G,()=>{K.ell(G,-1,top,W,[0,2.4,2.8,3,3][s],(i,j,u,v)=>v<-.35?C.syr[4]:v<0?C.syr[3]:C.syr[2]);
   for(let i=-W+1;i<W;i++){const q=(i+W)/(W*2)*D.length,k=Math.min(D.length-1,Math.floor(q)),e=(q-k)*2-1,l=2+mx*(.16+.84*D[k]*Math.sqrt(Math.max(0,1-e*e*.96))),y0=top+Math.sqrt(Math.max(0,1-(i/W)**2))*2;for(let j=0;j<l;j++)K.put(G,i-1,y0+j,j>l-1.6?C.syr[1]:e<-.45&&j>1?C.syr[4]:e<.1?C.syr[3]:e<.62?C.syr[2]:j>3?C.syr[0]:C.syr[1]);}});
   if(s>3)K.part(G,()=>{K.ell(G,-7,-1.8,5,1.5,(i,j,u,v)=>v<-.2?C.syr[3]:C.syr[2]);K.ell(G,6,-1.5,5.4,1.5,(i,j,u,v)=>v<-.2?C.syr[3]:C.syr[1]);});}
  K.part(G,()=>K.poly(G,[[-5,-18],[2,-19.4],[4.6,-17.6],[4.6,-15],[-2.4,-13.6],[-5,-15.4]],(i,j,u,v)=>K.shade(['#e0a020','#ffd43b','#fff3a0','#ffffff'],1.05-.5*u-.5*v,i,j,.1)));}),
 /* the syrup jug, tipped by a; its lip is at 0,0 */
 jug:a=>Z('jg'+a,80,80,G=>{const K=N(),k=.78,q=P=>T(P.map(([x,y])=>[x*k,y*k]),a),c=Math.cos(a),s=Math.sin(a);
  K.part(G,()=>{const O=[];for(let n=0;n<=12;n++){const t=-1.3+n/12*2.9;O.push([23+Math.cos(t)*8,12+Math.sin(t)*8]);}K.chain(G,q(O).map(([x,y])=>[x,y,1.5]),(i,j,t,n)=>K.shade(C.wood,.6-.4*n,i,j,.2));});
  K.part(G,()=>K.poly(G,q([[0,0],[5,-1.6],[18,-1.6],[18.6,3],[23.5,11],[23,22],[19,26],[7,26],[3,22],[2.6,11],[5,4]]),(i,j)=>{const X=((i+.5)*c+(j+.5)*s)/k,Y=(-(i+.5)*s+(j+.5)*c)/k,u=(X-13)/11;return Y>7.6&&Y<20.4?(Y<9.2||Y>18.8?C.org[1]:K.shade(C.cream,.85-.4*u,i,j,.2)):K.shade(C.cake,.66-.5*u-.012*Y,i,j,.3);}));
  const lf=[[0,-4],[1.2,-2],[3.4,-2.6],[2.8,-.4],[4,.6],[1.6,1.6],[.8,3.4],[-.8,3.4],[-1.6,1.6],[-4,.6],[-2.8,-.4],[-3.4,-2.6],[-1.2,-2]].map(([x,y])=>[x*1.35+12.6,y*1.25+14]);K.poly(G,q(lf),(i,j,u)=>u<.5?C.red[2]:C.red[1]);}),
 /* the popgun, muzzle at 0,0, pointing right, tipped by a; ck = the cork is in */
 gun:(a,ck)=>Z('gn'+a+','+(ck?1:0),130,80,G=>{const K=N(),z=.8,q=P=>T(P.map(([x,y])=>[x*z,y*z]),a),c=Math.cos(a),s=Math.sin(a),lc=(i,j)=>[((i+.5)*c+(j+.5)*s)/z,(-(i+.5)*s+(j+.5)*c)/z];
  if(ck)K.part(G,()=>K.poly(G,q([[0,-4],[7,-3],[7,3],[0,4]]),(i,j,u,v)=>K.shade(C.wood,1.1-.6*v,i,j,.3)));
  K.part(G,()=>K.poly(G,q([[-38,-3],[-34,-3.6],[-32,3],[-38,6],[-46,13],[-54,15],[-56,3],[-48,0]]),(i,j)=>{const[X,Y]=lc(i,j);return(Math.round(Y*1.3+X*.3)+60)%6===0?C.wood[1]:K.shade(C.wood,.78-.045*(Y+2),i,j,.3);}));
  K.part(G,()=>{const O=[];for(let k=0;k<=8;k++){const t=k/8*3.1416;O.push([-32+Math.cos(t)*5,4+Math.sin(t)*5.6]);}K.chain(G,q(O).map(([x,y])=>[x,y,1]),()=>C.steel[2]);});K.part(G,()=>{const[[x,y],[u,v]]=q([[-32,4],[-31,8]]);L(G,x,y,1.2,u,v,1,C.brass);});
  K.part(G,()=>K.poly(G,q([[-36,-4.6],[0,-4.6],[0,4.6],[-36,4.6]]),(i,j)=>{const[X,Y]=lc(i,j);return K.shade((Math.floor((X-Y*.9)/5)&1)?C.cream:C.red,.64-.1*Y+(Math.abs(Y+2.4)<.6?.2:0),i,j,.2);}));
  K.part(G,()=>K.poly(G,q([[-22,3],[-8,3],[-8,7.4],[-22,7.4]]),(i,j)=>{const[X,Y]=lc(i,j);return Math.round(X)%3===0?C.wood[1]:K.shade(C.wood,1.3-.13*Y,i,j,.2);}));
  for(const x of[-36])K.part(G,()=>K.poly(G,q([[x-1,-5.6],[x+3,-5.6],[x+3,5.6],[x-1,5.6]]),(i,j)=>{const[X,Y]=lc(i,j);return K.shade(C.brass,.62-.11*Y,i,j,.2);}));
  K.part(G,()=>K.poly(G,q([[-9,-5],[-4,-5.6],[0,-8.6],[2,-8.6],[2,8.6],[0,8.6],[-4,5.6],[-9,5]]),(i,j)=>{const[X,Y]=lc(i,j);return X>0?K.shade(C.brass,.9-.06*Y,i,j,.2):K.shade(C.brass,.6-.09*Y,i,j,.2);}));}),
 /* the cork on its own, and the wooden stand the gun rests on */
 cork:()=>Z('co',20,20,G=>N().part(G,()=>N().poly(G,[[-3,-3.4],[3.4,-2.6],[3.4,2.6],[-3,3.4]],(i,j,u,v)=>N().shade(C.wood,1.1-.6*v,i,j,.3)))),
 rack:()=>Z('rk',80,40,G=>{const K=N();for(const x of[-13,13])K.part(G,()=>K.rect(G,x-1.5,-13,4,11,(i,j,w)=>K.shade(C.wood,.9-.7*i/w,i,j,.25)));for(const x of[-13,13])K.part(G,()=>{L(G,x,-13,1.4,x-4,-18,1.2,C.wood);L(G,x,-13,1.4,x+4,-18,1.2,C.wood);});K.part(G,()=>K.rect(G,-20,-4,40,4,(i,j,w)=>K.shade(C.wood,.95-.6*i/w-.14*j,i,j,.25)));for(const x of[-17,16])I(G,x,-2,C.brass[3]);}),
 /* the pop: a star with a white heart, n = its size */
 pop:(R,k)=>Z('po'+R+','+k,70,70,G=>{const K=N(),P=[];for(let q=0;q<18;q++){const a=q/18*6.2832+k*.2,r=q%2?R*.52:R*(q%4?1:.8);P.push([Math.cos(a)*r,Math.sin(a)*r]);}K.part(G,()=>K.poly(G,P,(i,j)=>{const d=Math.hypot(i+.5,j+.5);return d<R*.34?'#ffffff':d<R*.55?'#fff3a0':d<R*.8?'#ffd43b':'#fb8500';}));}),
 /* a smoke ring or puff, n = its age */
 puff:(n,col)=>Z('pu'+n+(col||''),50,50,G=>{const K=N(),R=col==='d'?['#c9a878','#ecd0a6','#fff2d8']:['#a9b4c8','#dfe6f0','#ffffff'],r=[2.6,4.2,5.2,5.6][n],q=[3,4.4,4.2,2.6][n];K.part(G,()=>{for(let k=0;k<7;k++){const a=k/7*6.2832+n;K.ell(G,Math.cos(a)*r,Math.sin(a)*r*.86,q*(k%2?.8:1),q*(k%2?.8:1),(i,j)=>{const t=(i*.5+j*.7)/(r+q);return t<-.1?R[2]:t<.45?R[1]:R[0];});}if(n<2)K.ell(G,0,0,r,r,(i,j)=>i+j<1?R[2]:R[1]);},{ol:col==='d'?'#8a6a4a':'#5d7189'});}),
 /* the deckchair, facing right, striped; the glass of juice beside it is a part of its own */
 chair:()=>Z('dc',110,100,G=>{const K=N(),cv=t=>[-16+t*27,-31+t*20+Math.sin(t*3.1416)*5],D=[15,-8];
  K.part(G,()=>L(G,9+D[0],-1+D[1],1.3,-16+D[0],-32+D[1],1.3,C.wood));K.part(G,()=>L(G,-13+D[0],-1+D[1],1.3,12+D[0],-11+D[1],1.3,C.wood));
  K.part(G,()=>{for(let k=0;k<=70;k++){const t=k/70,[x,y]=cv(t);for(let n=4;n<=40;n++){const d=n/40,b=Math.floor(d*5)%2,i=x+D[0]*d,j=y+D[1]*d,l=1-.75*t+(t>.72?.5*(t-.72)/.28:0);K.put(G,i,j,K.shade(b?C.cream:C.teal.slice(0,4),l*(b?1:.95),Math.floor(i),Math.floor(j),.2));K.put(G,i,j+1,K.shade(b?C.cream:C.teal.slice(0,4),l*(b?1:.95),Math.floor(i),Math.floor(j)+1,.2));}}});
  for(const t of[0,1])K.part(G,()=>{const[x,y]=cv(t);L(G,x-1.6,y+.4,1.5,x+D[0]+1.6,y+D[1]-1.2,1.5,C.wood);});
  K.part(G,()=>L(G,9,-1,1.3,-16,-32,1.3,C.wood));K.part(G,()=>L(G,-13,-1,1.3,12,-11,1.3,C.wood));K.part(G,()=>K.ell(G,-2,-13.4,1.4,1.4,S(C.brass)));
  K.part(G,()=>L(G,38,-9,.8,41,-18,.8,C.pink));K.part(G,()=>K.poly(G,[[32,-10],[42,-10],[40.4,1],[33.6,1]],(i,j,u,v)=>v<.16?'#e6eef8':K.shade(C.org,1.05-.7*u,i,j,.2)));K.part(G,()=>K.ell(G,33,-11,3.4,3.4,(i,j,u,v)=>{const d=Math.hypot(u,v);return d>.78?C.grn[2]:d>.62?'#ffffff':Math.abs(i-33)<.6||Math.abs(j+11)<.6?'#ffffff':C.grn[4];}));}),
 /* the kite, two leans */
 kite:f=>Z('kt'+f,60,110,G=>{const K=N(),a=f?.22:.05,q=P=>T(P,a);for(const[P,R,l]of[[[[0,-15],[-10,-3],[0,-3]],C.red,1],[[[0,-15],[0,-3],[10,-3]],C.brass,.95],[[[-10,-3],[0,-3],[0,15]],C.brass,.7],[[[0,-3],[10,-3],[0,15]],C.red,.62]])K.part(G,()=>F(G,q(P),R,l,.35));
  const[[x0,y0]]=T([[0,15]],a);for(let k=0;k<5;k++){const y=y0+3+k*4.6,x=x0+Math.sin(k*1.3+(f?1.6:0))*3;K.part(G,()=>{K.poly(G,[[x,y],[x-3.4,y-2],[x-3.4,y+2]],k%2?C.teal[2]:C.pink[2]);K.poly(G,[[x,y],[x+3.4,y-2],[x+3.4,y+2]],k%2?C.teal[1]:C.pink[1]);});}}),
 /* the gas bottle, its foot at 0,0; op = the valve is open */
 gas:op=>Z('gs'+op,60,70,G=>{const K=N();
  K.part(G,()=>{L(G,4,-26,1.2,11,-27,1.4,C.steel);});K.part(G,()=>K.rect(G,-1.5,-29,4,6,(i,j)=>K.shade(C.brass,.95-.22*i,i,j,.1)));
  K.part(G,()=>{const w=op?5:4;K.rect(G,-w+.5,-32-(op?1:0),w*2,3,(i,j,W)=>K.shade(C.red,1-.75*i/W-.1*j,i,j,.1));});
  K.part(G,()=>{for(let j=-24;j<=0;j++){const w=j<-18?7.4*Math.sqrt(Math.max(0,1-((-18-j)/6.6)**2)):7.4;for(let i=-8;i<=7;i++){const u=(i+.5)/Math.max(.1,w);if(Math.abs(u)>1)continue;const v=.66-.5*u+(u>-.62&&u<-.36?.26:0);K.put(G,i,j,j>-16&&j<-4?(j===-15||j===-5?C.cream[0]:K.shade(C.cream,.9-.5*u,i,j,.2)):K.shade(C.blue,v,i,j,.25));}}});
  K.ell(G,0,-11,3,3.4,(i,j,u,v)=>C.red[u+v<-.55?4:u+v<.35?3:2]);I(G,-1,-8,C.red[1]);I(G,0,-8,C.red[1]);I(G,0,-7,'#8a6a4a');
  K.part(G,()=>K.rect(G,-8,-2,16,3,(i,j,W)=>K.shade(C.steel,.75-.6*i/W,i,j,.2)));}),
 /* the balloon it fills, R big; its knot is at 0,0 */
 ball:R=>Z('ba'+R,60,110,G=>{const K=N();K.part(G,()=>{for(let j=-R*2.3;j<=0;j++)for(let i=-R;i<=R;i++){const y=(j+R*1.22)/(R*1.12),w=y>.1?R*Math.sqrt(Math.max(0,1-y*y))*(1-.12*y):R*Math.sqrt(Math.max(0,1-y*y)),u=(i+.5)/Math.max(.1,w);if(Math.abs(u)>1)continue;K.put(G,i,j,K.shade(C.red,N().lit(u*.9,y*.9,Math.sqrt(Math.max(0,1-Math.min(1,u*u*.8+y*y*.8))),.02),i,j,.3));}});if(R>5){I(G,-R*.45,-R*1.75,'#ffffff');I(G,-R*.45+1,-R*1.75,'#ffffff');I(G,-R*.45-1,-R*1.6,'#ffffff');I(G,-R*.45,-R*1.6,'#ffffff');}K.part(G,()=>K.poly(G,[[0,-1],[-2.4,2],[2.4,2]],C.red[1]));}),
 /* the punnet: b = its back and inside, else the front; w = pushed down by what fell in */
 pun:(b,w)=>Z('pn'+(b?1:0)+w,60,40,G=>{const K=N(),t=-14+w,W=17+w;if(b){K.part(G,()=>K.poly(G,[[-W+2,t-3],[W-2,t-3],[W,t+3],[-W,t+3]],(i,j,u,v)=>K.shade(C.card,.34-.2*u,i,j,.2)));return;}
  K.part(G,()=>K.poly(G,[[-W,t],[W,t],[13,0],[-13,0]],(i,j,u,v)=>{const r=(j+40)%5;return r===0?C.card[0]:(i+40)%7===0&&r>1?C.card[1]:K.shade(C.card,.86-.6*u-.12*v,i,j,.25);}));
  K.part(G,()=>K.rect(G,-W-1,t-2,W*2+2,3,(i,j,q)=>K.shade(C.card,1.05-.6*i/q-.16*j,i,j,.2)));
  K.part(G,()=>K.poly(G,[[-7,t+3],[7,t+3],[7,t+11.5],[-7,t+11.5]],(i,j,u,v)=>K.shade(C.cream,1-.4*u-.3*v,i,j,.1)));['.gGgg.','rGrrRR','rwrrwR','.rrwR.','..rR..'].forEach((q,j)=>[...q].forEach((z,i)=>z!=='.'&&I(G,i-3,t+5+j-(w>1?1:0),{g:C.grn[2],G:C.grn[1],r:C.red[2],R:C.red[1],w:'#fff3a0'}[z])));})
 };})();
/* spX keeps a piece inside the walls, spD draws a pose (fl = mirrored), spF a real fruit */
const spX=(g,x,w)=>Math.max(g.L+w*g.P,Math.min(g.R-w*g.P,x)),spD=(c,b,x,y,g,fl)=>{if(!b)return;if(!fl)return NBK.draw(c,b,x,y,g.P);c.save();c.translate(2*fq(x,g.P),0);c.scale(-1,1);NBK.draw(c,b,x,y,g.P);c.restore();},spO=t=>1-(1-t)*(1-t),spF=(c,l,x,y,r)=>drawFruit(c,x,y,r,l);
const spEv=(id,T,gap)=>(s,n,o,A)=>{if(n===id&&s.p>0&&!(s.fq>A.t-(gap||T*.6)))s.fq=A.t;},spR=(s,A,T)=>s.fq==null||A.t-s.fq>T?-1:RMO?Math.min(5,SPX.stp(A.t-s.fq)):SPX.stp(A.t-s.fq);
/* a rim piece's back layer: the set piece grid at three quarters (finer cells), solid */
const spBk=f=>function(c,g,s,t,A){if(!(s.p>0))return;const P=Math.max(2,Math.round(fxBP(g)*.75)),G={P,L:g.L,R:g.R,K:g.K};c.save();c.globalAlpha=s.p;f(c,fq(this.x(g),P),fq(fxRim(g),P),G,spR(s,A,3),t);c.restore();};
Object.assign(FXS,{
 /* v1.271, the rim pieces (the user, 29 Dec: a merge effect is like Small Fry or Juicer, anything else stands on the jar rim, solid). Each stands there while its item is held and acts in place when it fires. spR: the frame since it fired, 12 a second, or -1. The six fusions stand in the set piece row (fxBX), Helium with the charms (fxRX) */
 /* the school bell rings */
 recess:{x:g=>fxBX('recess',.3,40,g),ev:spEv('recess',1.5),back:spBk((c,x,y,g,f)=>{const a=f<0||f>17?0:[-.2,-.34,-.2,.2,.34,.2][f%6]*(f>11?.5:1);spD(c,SP2.yard(a),x,y,g);if(f>=0&&f<17&&f%3){const k=f%3;for(const l of[0,1])spD(c,SP2.arc(k,l),x+(l?-1:1)*25*g.P,y-24*g.P,g);}})},
 /* the bell in the tower swings, and the bats fly round the roof and home again */
 belfry:{x:g=>fxBX('belfry',.42,33,g),ev:spEv('belfry',2.2),back:spBk((c,x,y,g,f,t)=>{const P=g.P,on=f>=0&&f<26,fly=k=>{const u=(f-3-k*3)/18;if(f<0||u<=0||u>=1)return;const e=Math.min(1,Math.min(u,1-u)*4),w=(k%2?-1:1)*(u*1.5+.25)*6.283,X=x+Math.sin(w)*25*e*P,Y=y-(12+20*e)*P-Math.cos(w)*7*e*P;return[X,Y,Math.cos(w)<0];};const b=[0,1,2].map(fly),dr=q=>q&&spD(c,SP2.bat([0,1,2,1][f&3]),q[0],q[1],g);
   for(const q of b)if(q&&q[2])dr(q);spD(c,SP2.tower(on?[0,1,1,0,-1,-1][f%6]:0,!on&&!RMO&&SPX.stp(t,4)%14>1),x,y,g);for(const q of b)if(q&&!q[2])dr(q);})},
 /* the bull paws, butts the pile, three plates fly up and land back on it, one breaks */
 china:{x:g=>fxBX('china',.6,54,g),ev:spEv('china',2,.6),back:spBk((c,x,y,g,f,t)=>{const P=g.P,h=f<0||f>7?(f<0&&!RMO&&SPX.stp(t,3)%17>14?1:0):f<4?1:2,sx=x+23*P,up=f<4?0:3-Math.min(3,Math.max(0,Math.floor((f-13)/2)+1)),n=6;spD(c,SP2.ox(h),x-7*P,y,g);if(h===1&&f>=0&&f&1)spD(c,SP2.puff(0,'d'),x-16*P,y-2*P,g);spD(c,SP2.stack(n-(f<0?0:up)),sx+(f===4||f===5?2:0)*P,y,g);if(f<4||f>20)return;
   for(let k=0;k<3;k++){const e=13+k*2,u=(f-4)/(e-4);if(u>=1)continue;const Y0=8+k*3.4;spD(c,SP2.plate((f+k)%4),fq(sx+Math.sin(u*3.1416)*(k-1)*13*P,P),fq(y-(Y0+Math.sin(u*3.1416)*(16+k*4))*P-3*P,P),g);}
   for(let k=0;k<5;k++){const t=(f-4)/12,X=sx+(k*5.6-9+[-16,-8,4,12,20][k]*t)*P,Y=y-(12+[34,48,54,44,30][k]*t-74*t*t)*P;if(Y<y-2*P)spD(c,SP2.piece(k,(f*(k%2?1:11)+k)%12),fq(X,P),fq(Y,P),g);}})},
 /* the prickly pear in its pot shakes and its flowers open */
 ppear:{x:g=>fxBX('ppear',.8,30,g),ev:spEv('ppear',2.6),back:spBk((c,x,y,g,f)=>{const on=f>=0&&f<31;spD(c,SP2.pear(on&&f>3?2:1,on&&f<8?[1,2,1,-1,-2,-1,1,0][f]:0),x,y,g);if(on&&f>3&&f<9)for(const[d,h]of[[-19,43],[19,45],[-8,48]])fxStar(c,fq(x+d*g.P,g.P),fq(y-h*g.P,g.P),g.P,(f+d&1)+1,'h');})},
 /* the jug is lifted over the pancakes, pours and is put back */
 syrup:{x:g=>fxBX('syrup',.24,46,g),ev:spEv('syrup',2.9),back:spBk((c,x,y,g,f)=>{const P=g.P,X=x-11*P,on=f>=0&&f<34,st=!on||f<7?0:f<15?Math.min(4,1+((f-7)>>1)):f<27?4:Math.max(0,4-((f-26)>>1)),u=!on?0:f<4?(f+1)/4:f<16?1:f<20?(19-f)/4:0,a=!on||f<3||f>17?0:f<4||f>15?-.5:-.9,jx=X+(16-14*u)*P,jy=y-(20+14*u)*P;spD(c,SP2.cakes(st),X,y,g);if(on&&f>4&&f<16){const l=Math.round((y-15*P-jy)/P),n=f===5?l>>1:l;for(let j=1;j<n;j++){const z=(j+f)%7<3;for(let i=-1;i<=1;i++)fxR(c,fq(jx,P)+(i-1)*P,fq(jy,P)+j*P,P,i<0?'#5e2a0c':i?'#c96f12':z?'#ffd98a':'#f0a030');}}spD(c,SP2.jug(a),jx,jy,g);})},
 /* the popgun on its stand: three shots, the cork flies out on its string and is pulled back in */
 trigger:{x:g=>fxBX('trigger',.5,44,g),ev:spEv('trigger',1.6),back:spBk((c,x,y,g,f,t)=>{const P=g.P,on=f>=0&&f<18,k=on?f%6:0,out=on&&k<5?[14,22,20,12,5][k]:0,mx=x+(23-(on&&k<2?3-k:0))*P,my=y-24*P;spD(c,SP2.rack(),x,y,g);
   if(out){const X=fq(mx+out*P,P),Y=fq(my+(out>16?[0,1,3][k]||0:2)*P,P);for(let i=1;i<out-2;i++)fxR(c,fq(mx,P)+i*P,fq(my+Math.sin(i/out*3.1416)*(k<2?1:4)*P,P),P,i%3?'#8a6a4a':'#dca064');spD(c,SP2.cork(),X,Y,g);}
   spD(c,SP2.gun(on&&k<3?[-.14,-.08,-.04][k]:0,!out),mx,my,g);if(on&&k===0)spD(c,SP2.pop(9,f),mx+6*P,my,g);})},
 /* three hot air balloons go up from a merge above the gold line (one more for each merge while they are up) */
 bfest:{hit(s,o,A,g){if(o.x==null||s.q1>A.t)return;const one=s.q>A.t;s.q1=A.t+.3;if(!one)s.q=A.t+1.8;s.n=(s.n||0)+1;const x0=spX(g,o.x,20);for(let n=0;n<(one?1:3);n++){const k=one?s.n%3:n;const w=34*g.P,e0=x0-w*.8<g.L+w*.5?1:x0+w*.8>g.R-w*.5?-1:0,dx=!n?0:e0?e0*k*w:(k===1?-1:1)*w,dl=n*.12;A.add({k:'fn',x:x0,y:o.y,T:1.7,dl,fa:.78,d:(c,q,g)=>{const P=g.P,f=SPX.stp(q.t-dl),t=f/12,e=spO(Math.min(1,t/.6)),X=x0+dx*e+(RMO?0:Math.round(Math.sin(t*3+k*2)*3)*P),Y=o.y+(k?16*P:4*P)-(RMO?30:78*t*(k===2?1.15:1))*g.K;spD(c,SP2.hab(k,RMO?0:f>>1&1),X,Y,g);}});}}},
 /* Day Off: at the start of the longer jar a deckchair is put up on the rim (the pile stays in the jar from one to the next, so the floor is taken) and a kite flies beside it, low enough to stay under the score. Then both are packed away */
 dayoff:{ev(s,n,o,A,g){if(n!=='dayoff'||!(s.p>0))return;const T=5;A.add({k:'fn',x:g.L,y:g.top,T,fa:1,d:(c,q,g)=>{const P=g.P,f=SPX.stp(q.t),n=Math.floor(T*12),yb=fxRim(g),x=g.L+(g.R-g.L)*.27,out=f>n-7?f-n+7:0,h=RMO?0:f<3?[-60,-30,-8][f]:f<4?2:0;
   const u=RMO?1:spO(Math.min(1,Math.max(0,f-4)/18)),kx=fq(x+(36+34*u)*P+(RMO?0:Math.sin(f*.22)*4*P),P),ky=fq(yb-(14+9*u)*P-(RMO?0:Math.cos(f*.3)*2*P)-out*9*P,P);if(f>4||RMO){const x0=x+14*P,y0=yb-22*P,N=70;let px=0,py=0;for(let k=0;k<=N;k++){const t=k/N,X=fq(x0+(kx-x0)*t,P),Y=fq(y0+(ky-y0)*t+Math.sin(t*3.1416)*7*P,P);if(X===px&&Y===py)continue;px=X;py=Y;fxR(c,X,Y,P,'#8a6a4a');}spD(c,SP2.kite(RMO?0:(f>>2)&1),kx,ky,g);}
   if(!RMO&&f===3)for(const d of[-1,1])spD(c,SP2.puff(0,'d'),x+d*23*P,yb-2*P,g);spD(c,SP2.chair(),x,yb+(h-out*out*3)*P,g);}});}},
 /* the gas bottle blows its red balloon up big, then the air goes out again */
 helium:{x:g=>fxRX('helium',.62,30*3,g),ev:spEv('helium',2.4),front(c,g,s,t,A){if(s.p<=0)return;const P=g.P,x=fq(FXS.helium.x(g),P),y=fq(fxRim(g),P),f=spR(s,A,2.4),on=f>=0&&f<28,op=on&&f<8,R=!on?6:f<8?[7,7,8,8,9,9,10,9][f]:f<18?9:Math.max(6,9-(f-17)*.4|0),bx=x+(6+(on&&f>=18&&f<26&&f&1?1:0))*P;c.save();c.globalAlpha=s.p;spD(c,SP2.gas(op?1:0),x-6*P+(op&&f&1?P:0),y,g);if(on&&f>=18&&f<26&&f&1)spD(c,SP2.puff(0,''),bx+7*P,y-26*P,g);const lean=RMO?0:Math.round(Math.sin(SPX.stp(t,4)*.8))*(on?1:0);spD(c,SP2.ball(R),bx+lean*P,y-30*P,g);c.restore();}},
 /* the fruit hops back into its punnet */
 punnet:{ev(s,n,o,A,g){if(n!=='punnet'||!(s.p>0))return;const x=spX(g,o.x,21),yb=Math.max(g.top+20*g.P,o.y+o.r+26*g.P)+34*g.P; /* under the news box */A.add({k:'fn',x,y:yb,T:1.15,fa:.86,d:(c,q,g)=>{const P=g.P,f=RMO?7:SPX.stp(q.t),r=Math.min(12,ARW[o.l]/2)*P,w=f===5?3:f===6?1:0,Y=yb-[34,38,38,33,23,13,16,15][Math.min(7,f)]*P;spD(c,SP2.pun(1,w),x,yb,g);spF(c,0,x-8*P,yb-(14-w)*P,6*P);spF(c,1,x+8*P,yb-(14-w)*P,7*P);spF(c,o.l,fq(x,P),fq(Y,P),r);spD(c,SP2.pun(0,w),x,yb,g);if(f===5||f===6)for(const d of[-1,1])spD(c,SP2.puff(0,'d'),x+d*(18+(f-5)*3)*P,yb-1*P,g);}});}}
});
spSee(['bfest','punnet']);
