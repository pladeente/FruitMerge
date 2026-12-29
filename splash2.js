/* splash2.js (v1.271): the splashes of the first eight fusions and two charms of the user's go of 29 Dec (tools/icons/ideas-go.json). Like splash.js they play where the merge, smash or drop happens and leave nothing on the jar. The one jar animation is Day Off's (nothing merges when a jar is skipped).
   SP2 = the poses, built from whole parts with NBK (boss-maestro.js), each kept by its key, one drawImage each. Scenes: recess (the school bell), belfry (the bell tower and its bats), china (the bull), ppear (the prickly pear and the fruit it throws back), bfest (hot air balloons), syrup (pancakes), trigger (the popgun), dayoff (deckchair and kite), helium (the gas bottle), punnet. Loads after splash.js and boss-maestro.js. */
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
 /* the school's hand bell, swung to a; its hand end is at 0,0 and the bell hangs below. cl = where the clapper is, -1 to 1 */
 bell:(a,cl)=>Z('be'+a+','+cl,90,90,G=>{const p=(P)=>T(P,a),K=N(),[c0,c1]=[Math.cos(a),Math.sin(a)],q=(x,y)=>[x*c0-y*c1,x*c1+y*c0];
  K.part(G,()=>{const[x,y]=q(cl*5,39);K.ell(G,x,y,3.2,3.2,S(C.wood));});
  K.part(G,()=>{const R=[[17,34],[15.4,30],[13,25],[11.8,19],[10.6,14],[7.6,10.6],[3,9]],LL=R.map(([x,y])=>[-x,y]).reverse();const O=p([...LL,[-17,37.6],[17,37.6],...R]);
   K.poly(G,O,(i,j)=>{const x=(i+.5)*c0+(j+.5)*c1,y=-(i+.5)*c1+(j+.5)*c0,w=y<10.6?5:y<14?9:y<30?11+(y-14)*.2:15.6+(y-30)*.4,u=x/w,g=.62-.42*(u*c0)-.12*Math.abs(u)+(u<-.3&&u>-.62?.24:0);return y>32.4&&y<34?C.brass[0]:y>34?K.shade(C.brass,g+.12,i,j,.2):y>15.4&&y<16.8?C.brass[1]:K.shade(C.brass,g,i,j,.3);});});
  K.part(G,()=>{const[x0,y0]=q(0,-1),[x1,y1]=q(0,8.6);L(G,x0,y0,3.4,x1,y1,2.3,C.wood);});
  K.part(G,()=>{const[x,y]=q(0,9);K.ell(G,x,y,4,1.9,S(C.brass));});}),
 /* sound: three arcs on one side, k of them */
 arc:(k,f)=>Z('ar'+k+','+(f?1:0),60,60,G=>{const K=N();for(let n=0;n<k;n++)K.part(G,()=>{const R=7+n*6;for(let j=-R;j<=R;j++)for(let i=0;i<=R+1;i++){const d=Math.hypot(i,j),t=Math.atan2(j,i);if(d>R-1.1&&d<=R+.9&&Math.abs(t)<.66)K.put(G,f?-i:i,j,d<R-.1?'#fff3a0':'#ffd43b');}});}),
 /* the belfry: a crooked timber tower with a witch's hat, violet light inside, its bell at swing b (-1, 0, 1) */
 tower:b=>Z('tw'+b,80,150,G=>{const K=N();
  K.part(G,()=>K.poly(G,[[-13,0],[-11.5,-24],[11.5,-24],[13,0]],(i,j,u)=>(j+60)%5===0||i===-5&&j%10<-4||i===4&&j%10>-6?C.stone[0]:K.shade(C.stone,.78-.62*u-(j>-3?.1:0),i,j,.3)));
  K.part(G,()=>{for(let j=-23;j<=-5;j++)for(let i=-8;i<=8;i++){const w=j<-15?Math.sqrt(Math.max(0,1-((-15-j)/8.6)**2))*8:8;if(Math.abs(i+.0)>w)continue;const d=Math.hypot(i,(j+13)*.8);K.put(G,i,j,d<4?'#f4e6ff':d<6.5?'#c9a8ff':d<8.6?'#9a6ede':'#6b3fb0');}});
  K.part(G,()=>{K.rect(G,-8,-23,17,2,(i,j)=>C.wood[j?1:2]);});
  K.part(G,()=>{const x=b*1.6;K.poly(G,[[x-1.4,-21],[x+1.4,-21],[x+2.8+b*.6,-16],[x+4.6+b*1.1,-11.6-b*.9],[x-4.6+b*1.1,-11.6+b*.9],[x-2.8+b*.6,-16]],(i,j,u,v)=>Math.abs(i)>7?null:K.shade(['#1c0f2c','#3a2a58','#5f4c88','#9080b8'],.86-.7*u,i,j,.2));});K.part(G,()=>K.ell(G,b*4,-10.4,1.6,1.4,'#1c0f2c'),{ol:null});
  K.part(G,()=>K.rect(G,-15,-4,31,4,(i,j,w)=>K.shade(C.wood,.85-.6*i/w-.12*j,i,j,.2)));
  K.part(G,()=>K.poly(G,[[-19,-22],[-11,-31],[-6,-42],[-1,-55],[7,-62],[4,-54],[6,-42],[11,-31],[19,-22]],(i,j,u,v)=>{const r=Math.floor((j+90)/4),o=(i+r*3+60)%6;return (j+90)%4===3?C.plum[0]:o===0?C.plum[1]:K.shade(C.plum,.95-.85*u-.08*v,i,j,.3);}));
  K.part(G,()=>K.poly(G,[[-20,-23],[20,-23],[18,-19.6],[-18,-19.6]],(i,j,u)=>K.shade(C.wood,.9-.7*u,i,j,.2)));
  K.part(G,()=>{K.ell(G,8,-63,2,2,S(C.brass));});}),
 /* a bat, wings up, level or down */
 bat:f=>Z('bt'+f,50,40,G=>{const K=N(),W=['#1c0f2c','#3a2458','#5c3f86','#8a68b8'],w=[[[2,-1],[8,-9],[15,-12],[14,-5],[11,-4],[9,0],[6,0],[4,3]],[[2,-1],[9,-5],[17,-3],[15,2],[12,1],[10,4],[7,2],[4,3]],[[2,-1],[8,0],[14,6],[14,11],[11,8],[9,9],[6,5],[4,4]]][f];
  for(const s of[-1,1])K.part(G,()=>{K.poly(G,w.map(([x,y])=>[s*x,y]),(i,j,u,v)=>K.shade(W,.8-.5*v-(s>0?.2:0),i,j,.2));const[a,b]=w[2],[c,d]=w[5];K.line(G,s*3,0,s*(a-2),b+2,W[0]);K.line(G,s*4,1,s*(c-1),d-1,W[0]);});
  K.part(G,()=>{K.ell(G,0,1.5,3.6,4.6,S(['#2c1c44','#4c3470','#7352a0','#a884d4']));K.poly(G,[[-3.4,-2],[-3.4,-6.5],[-.6,-3]],W[2]);K.poly(G,[[3.4,-2],[3.4,-6.5],[.6,-3]],W[1]);});I(G,-2,0,'#ffd43b');I(G,1,0,'#ffd43b');I(G,-1,3,'#ffffff');I(G,0,3,'#ffffff');}),
 mist:f=>Z('mi'+f,90,40,G=>{const K=N(),m=['#a99ad8','#d9d2ff','#f4f0ff','#ffffff'];K.part(G,()=>{for(const[x,y,r]of(f?[[-18,-6,5],[-7,-9,6],[6,-7,5],[17,-7,5.5],[-27,-3,3.4],[-13,-3,5],[0,-3.4,5.6],[12,-3,5],[24,-3,4]]:[[-20,-7,5.5],[-9,-7,5],[3,-9,6.4],[15,-6,5],[-28,-3,3],[-15,-3,5],[-3,-3.4,5],[9,-3,5.4],[22,-3,4.6]]))for(let j=-Math.ceil(r);j<=r;j++)for(let i=-Math.ceil(r)-1;i<=r+1;i++){const u=(i+.5)/(r*1.15),v=(j+.5)/r;if(u*u+v*v>1||y+j>1)continue;const l=-u*.45-v*.8;K.put(G,Math.round(x+i),Math.round(y+j),m[l>.45?3:l>.02?2:l>-.5?1:0]);}},{ol:'#6b5a9c'});}),
 /* the bull at full charge, facing right, f = 0 gathered, 1 stretched. The tip of its nose is at 0,0 */
 bull:f=>Z('bl'+f,150,80,G=>{const K=N(),B=C.bull,leg=(x,y,a,b,far)=>{const R=far?['#1c0e12','#321a1a','#4a2a22','#5e3828']:B.slice(0,4),kx=x+a*.55+(a>0?1.5:-1),ky=y+b*.55;K.part(G,()=>{L(G,x,y,4.2,kx,ky,2.8,R);L(G,kx,ky,2.7,x+a,y+b,2,R);});K.part(G,()=>K.ell(G,x+a+.8,y+b+1.6,2.8,2.2,S(['#120a10','#2a2230','#4c4456'])));};
  const o=-1+f*2;
  leg(-16,8,f?11:-1,f?8:13,1);leg(-43,7,f?-12:5,f?8:12,1);
  K.part(G,()=>{K.chain(G,f?[[-50,-7,1.4],[-57,-10,1.2],[-63,-7,1]]:[[-50,-7,1.4],[-56,-13,1.2],[-60,-18,1]],()=>B[1]);});K.part(G,()=>K.ell(G,f?-65:-61,f?-6:-20,3,2.2,S(['#1c0e12','#321a1a','#5e3828'])));
  K.part(G,()=>{K.ell(G,-40,-1,13,11.5,S(B));K.ell(G,-28,-1,14,11,S(B));K.ell(G,-17,-4,13.5,14,S(B));});
  for(const[x,y]of[[-34,5],[-31,6],[-28,6],[-25,6]])I(G,x,y,B[0]);K.line(G,-28,-9,-26,-1,B[1]);K.line(G,-26,-1,-28,5,B[1]);
  leg(-11,9,f?14:3,f?5:12,0);leg(-41,8,f?-9:9,f?10:11,0);
  K.part(G,()=>{K.poly(G,[[3,-14],[10,-17],[16,-25],[17,-17],[12,-9],[5,-8]].map(([x,y])=>[x-9,y]),(i,j,u,v)=>K.shade(C.horn,.9-.8*u*.4-.3*v,i,j,.2));});
  K.part(G,()=>{K.ell(G,-9,-6,9.6,8.6,S(B));L(G,-6,-4,7,-2,3,4.6,B);});
  K.part(G,()=>K.ell(G,-1.6,3.2,4.6,4,S(['#7a4a3c','#b0786a','#dca898','#f8d8c8'])));I(G,0,2,'#2a1418');I(G,1,2,'#2a1418');
  K.part(G,()=>{for(let k=0;k<10;k++){const a=k/9*3.1416;I(G,1.4-Math.cos(a)*2.6,5.6+Math.sin(a)*3,k<4?C.brass[4]:C.brass[2]);}});
  K.part(G,()=>K.poly(G,[[-18,-11],[-25,-13],[-25,-9],[-18,-7]],(i,j,u,v)=>K.shade(B,.7-.4*v,i,j,.2)));
  K.part(G,()=>{K.poly(G,[[-13,-13],[-10,-18],[-3,-24],[4,-26],[1,-19],[-4,-14],[-8,-10]],(i,j,u,v)=>K.shade(C.horn,1.1-.7*v-.1*u,i,j,.2));});
  K.ell(G,-7,-7,2.4,1.9,'#ffffff');I(G,-7,-7,'#2a1418');I(G,-6,-7,'#2a1418');I(G,-6,-8,'#2a1418');K.line(G,-11,-10,-5,-8,'#2a1418');K.line(G,-11,-11,-5,-9,B[0]);}),
 /* willow plates: whole (seen face on, tipped by k), half, and slivers */
 plate:k=>Z('pl'+k,40,40,G=>{const K=N(),rx=[10,10,6,3][k],ry=[10,6,10,10][k];K.part(G,()=>K.ell(G,0,0,rx,ry,(i,j,u,v,w)=>{const d=Math.hypot(u,v),n=Math.floor((Math.atan2(v,u)+4)*3);return d>.86?(n%2?'#1f7fb0':'#4cc9f0'):d>.72?K.shade(C.chn,.9-.3*(u+v),i,j,.2):d>.62?'#8fa3bd':d<.3&&(i+j)%2?'#1f7fb0':d<.2?'#234a86':K.shade(C.chn,.8-.4*(u+v),i,j,.2);}));}),
 stack:()=>Z('stk',50,50,G=>{const K=N();for(let k=0;k<6;k++){const x=[0,1,-1,1,0,-1][k],y=-2-k*4;K.part(G,()=>{K.ell(G,x,y,13,2.6,(i,j,u,v)=>k>4&&v<-.1&&Math.abs(u)<.62?((i+j)%3?'#c8d6e8':'#1f7fb0'):v>.35?K.shade(C.chn,.6-.5*u,i,j,.2):v>-.1?(u<.3?'#4cc9f0':'#1f7fb0'):'#ffffff');});}}),
 piece:(k,a)=>Z('pc'+k+','+a,30,30,G=>{const P=[[[-6,-4],[2,-7],[5,0],[0,3],[-3,1]],[[-5,-2],[0,-5],[4,2],[-1,4]],[[-3,-3],[3,-1],[0,3]]][k%3];N().part(G,()=>F(G,T(P,a*.52),C.chn,1.15));const[[x,y]]=T([[-1,-3]],a*.52);I(G,x,y,'#1f7fb0');I(G,x+1,y,'#4cc9f0');}),
 /* the prickly pear at growth u (1 = grown), flowers open at fl 0 to 2 */
 pear:(u,fl)=>Z('pp'+u+','+fl,80,130,G=>{const K=N(),Gn=C.grn,pad=(x,y,rx,ry,a)=>{const c=Math.cos(a),s=Math.sin(a);K.part(G,()=>{const R=Math.max(rx,ry)+1;for(let j=Math.floor(y-R);j<=y+R;j++)for(let i=Math.floor(x-R);i<=x+R;i++){const X=(i+.5-x)*c+(j+.5-y)*s,Y=-(i+.5-x)*s+(j+.5-y)*c,wd=rx*(1-.16*Y/ry),U=X/wd,V=Y/ry,d=U*U+V*V;if(d>1)continue;const uu=(i+.5-x)/rx,vv=(j+.5-y)/ry;K.put(G,i,j,K.shade(Gn,.62-.34*uu-.3*vv-(d>.8?.12:0),i,j,.3));}});
   for(let q=-3;q<=3;q++)for(let p=-2;p<=2;p++){const X=(p+(q&1?.5:0))*rx*.46,Y=q*ry*.27;if((X/rx)**2+(Y/ry)**2>.7)continue;const i=x+X*c-Y*s,j=y+X*s+Y*c;I(G,i,j,'#fff2d8');I(G,i,j+1,Gn[0]);}},
  bl=(x,y,k)=>{if(fl<1)return;if(fl<2)return K.part(G,()=>K.ell(G,x,y-1,2.4,3,S(C.pink)));const R=k?C.org:C.pink,pt=(a,l,w,q)=>K.part(G,()=>K.poly(G,T([[-1.2,0],[-w,-l*.55],[-w*.5,-l*.85],[0,-l],[w*.5,-l*.85],[w,-l*.55],[1.2,0]],a,x,y+.5),(i,j)=>R[Math.max(0,Math.min(4,q+((j-y)/l<-.62?1:0)))]));pt(-.42,9,2.4,1);pt(.42,9,2.4,1);K.part(G,()=>{for(const i of[-2,0,2])K.rect(G,x+i,y-8,1,4,C.brass[4]);K.rect(G,x-2,y-9,5,1,C.brass[3]);},{ol:null});pt(-1.05,8,2.4,3);pt(1.05,8,2.4,2);pt(0,6.4,3,3);};
  const m=u;pad(0,-12*m,10*m,12.5*m,0);if(u>.5){pad(-11*m,-29*m,8*m,10.5*m,-.42);pad(10.5*m,-31*m,8.6*m,11*m,.38);}if(u>.8)pad(-1,-44*m,6.4*m,8.4*m,.05);
  if(u>=1){bl(-17,-38,0);bl(16,-41,1);bl(-1,-52,0);bl(-6,-39.5,1);}}),
 /* hot air balloon k (its stripes), fr = the burner's flame */
 hab:(k,fr)=>Z('ha'+k+','+fr,60,80,G=>{const K=N(),A=[[C.red,C.cream],[C.teal,C.brass],[C.plum,C.org]][k];
  K.part(G,()=>{for(const s of[-1,1]){K.line(G,s*6,4,s*4,14,C.wood[1]);K.line(G,s*3,5,s*2,14,C.wood[1]);}},{ol:null});
  K.part(G,()=>{const R=16,cy=-15;for(let j=-31;j<=6;j++){const w=j<cy+3?Math.sqrt(Math.max(0,1-((j+.5-cy)/16.4)**2))*R:R*Math.pow(Math.max(0,1-(j-cy-3)/21),.62)*.985;const W=Math.max(w,j>2?6:0);for(let i=-R;i<=R;i++){if(Math.abs(i+.5)>W)continue;const u=(i+.5)/W,g=Math.asin(Math.max(-1,Math.min(1,u)))/1.5708,st=Math.floor((g+1)*3.5),v=(j-cy)/18;K.put(G,i,j,st%2?K.shade(A[1],.78-.5*u*.8-.3*v,i,j,.3):K.shade(A[0],.72-.45*u-.32*v,i,j,.3));}}
   });
  K.part(G,()=>{K.poly(G,[[-17,-16],[17,-16],[16.4,-12],[-16.4,-12]],(i,j,u)=>{const z=(i+60)%6;return Math.abs(z-3)<=((j+16)%4)?K.shade(C.brass,1-.7*u,i,j,.2):K.shade(A[0],.55-.4*u,i,j,.2);});});
  K.part(G,()=>K.rect(G,-6,3,12,2,(i)=>C.wood[i<4?3:i<9?2:1]));
  K.poly(G,fr?[[-2.6,12],[-1,7],[0,5.6],[1.4,7.4],[2.6,12]]:[[-2,12],[0,8],[2,12]],(i,j,u,v)=>v>.62?'#ffffff':v>.3?'#ffd43b':'#fb8500');
  K.part(G,()=>{K.poly(G,[[-5,13],[5,13],[4,20.4],[-4,20.4]],(i,j,u)=>(i+j)%2?K.shade(C.wood,.9-.7*u,i,j,0):K.shade(C.wood,.65-.6*u,i,j,0));});K.part(G,()=>K.rect(G,-6,12,12,2,i=>C.wood[i<5?4:i<9?3:2]));}),
 /* pancakes on a plate, the syrup over them at stage s (0 none to 4 on the plate) */
 cakes:s=>Z('ck'+s,70,60,G=>{const K=N();
  K.part(G,()=>K.ell(G,0,-1.6,23,3.4,(i,j,u,v)=>v>.2?K.shade(C.chn,.7-.6*u,i,j,.2):(Math.abs(u)>.86?'#35c2b4':'#f0f6ff')));
  for(let k=0;k<4;k++){const x=[0,1,-1,0][k],y=-5-k*5;K.part(G,()=>{K.ell(G,x,y,17.5-k*.5,3.9,(i,j,u,v)=>v>.25?K.shade(C.cake,.42-.3*u,i,j,.3):v<-.35?C.cake[k===3?3:1]:K.shade(C.cake,.95-.35*u,i,j,.2));});}
  if(s){const D=[.62,.3,1,.45,.8,.25,.92,.5],top=-20.6,mx=[0,3,7,14,19][s],W=[0,11,15,17,17][s];K.part(G,()=>{K.ell(G,0,top,W,[0,2.8,3.2,3.4,3.4][s],(i,j,u,v)=>v<-.35?C.syr[4]:v<0?C.syr[3]:C.syr[2]);
   for(let i=-W+1;i<W;i++){const q=(i+W)/(W*2)*D.length,k=Math.min(D.length-1,Math.floor(q)),e=(q-k)*2-1,l=2+mx*(.16+.84*D[k]*Math.sqrt(Math.max(0,1-e*e*.96))),y0=top+Math.sqrt(Math.max(0,1-(i/W)**2))*2;for(let j=0;j<l;j++)K.put(G,i,y0+j,j>l-1.6?C.syr[1]:e<-.45&&j>1?C.syr[4]:e<.1?C.syr[3]:e<.62?C.syr[2]:j>3?C.syr[0]:C.syr[1]);}});
   if(s>3)K.part(G,()=>{K.ell(G,-8,-2,6,1.7,(i,j,u,v)=>v<-.2?C.syr[3]:C.syr[2]);K.ell(G,9,-1.6,7,1.7,(i,j,u,v)=>v<-.2?C.syr[3]:C.syr[1]);});}
  K.part(G,()=>K.poly(G,[[-5,-24],[3,-25.6],[6,-23.4],[6,-20.4],[-2,-18.8],[-5,-21]],(i,j,u,v)=>K.shade(['#e0a020','#ffd43b','#fff3a0','#ffffff'],1.05-.5*u-.5*v,i,j,.1)));}),
 /* the syrup jug, tipped by a; its lip is at 0,0 */
 jug:a=>Z('jg'+a,90,90,G=>{const K=N(),q=P=>T(P,a),c=Math.cos(a),s=Math.sin(a);
  K.part(G,()=>{const O=[];for(let k=0;k<=12;k++){const t=-1.3+k/12*2.9;O.push([23+Math.cos(t)*8,12+Math.sin(t)*8]);}const Q=T(O,a);K.chain(G,Q.map(([x,y])=>[x,y,1.7]),(i,j,t,n)=>K.shade(C.wood,.6-.4*n,i,j,.2));});
  K.part(G,()=>K.poly(G,q([[0,0],[5,-1.6],[18,-1.6],[18.6,3],[23.5,11],[23,22],[19,26],[7,26],[3,22],[2.6,11],[5,4]]),(i,j)=>{const X=(i+.5)*c+(j+.5)*s,Y=-(i+.5)*s+(j+.5)*c,u=(X-13)/11;return Y>9&&Y<19?(Y<10.4||Y>17.6?C.org[1]:K.shade(C.cream,.85-.4*u,i,j,.2)):K.shade(C.cake,.66-.5*u-.012*Y,i,j,.3);}));
  const lf=[[0,-4],[1.2,-2],[3.4,-2.6],[2.8,-.4],[4,.6],[1.6,1.6],[.8,3.4],[-.8,3.4],[-1.6,1.6],[-4,.6],[-2.8,-.4],[-3.4,-2.6],[-1.2,-2]].map(([x,y])=>[x*1.25+12.6,y*1.2+14]);K.poly(G,q(lf),(i,j,u)=>u<.5?C.red[2]:C.red[1]);}),
 /* the popgun, muzzle at 0,0, pointing right, tipped by a; ck = the cork is in */
 gun:(a,ck)=>Z('gn'+a+','+(ck?1:0),130,80,G=>{const K=N(),q=P=>T(P,a),c=Math.cos(a),s=Math.sin(a),lc=(i,j)=>[(i+.5)*c+(j+.5)*s,-(i+.5)*s+(j+.5)*c];
  if(ck)K.part(G,()=>K.poly(G,q([[0,-4],[7,-3],[7,3],[0,4]]),(i,j,u,v)=>K.shade(C.wood,1.1-.6*v,i,j,.3)));
  K.part(G,()=>K.poly(G,q([[-38,-3],[-34,-3.6],[-32,3],[-38,6],[-46,13],[-54,15],[-56,3],[-48,0]]),(i,j)=>{const[X,Y]=lc(i,j);return(Math.round(Y*1.3+X*.3)+60)%6===0?C.wood[1]:K.shade(C.wood,.78-.045*(Y+2),i,j,.3);}));
  K.part(G,()=>{const O=[];for(let k=0;k<=8;k++){const t=k/8*3.1416;O.push([-32+Math.cos(t)*5,4+Math.sin(t)*5.6]);}K.chain(G,T(O,a).map(([x,y])=>[x,y,1]),()=>C.steel[2]);});K.part(G,()=>{const[[x,y],[u,v]]=T([[-32,4],[-31,8]],a);L(G,x,y,1.2,u,v,1,C.brass);});
  K.part(G,()=>K.poly(G,q([[-36,-4.6],[0,-4.6],[0,4.6],[-36,4.6]]),(i,j)=>{const[X,Y]=lc(i,j);return K.shade((Math.floor((X-Y*.9)/5)&1)?C.cream:C.red,.64-.1*Y+(Math.abs(Y+2.4)<.6?.2:0),i,j,.2);}));
  K.part(G,()=>K.poly(G,q([[-22,3],[-8,3],[-8,7.4],[-22,7.4]]),(i,j)=>{const[X,Y]=lc(i,j);return Math.round(X)%3===0?C.wood[1]:K.shade(C.wood,1.3-.13*Y,i,j,.2);}));
  for(const x of[-36])K.part(G,()=>K.poly(G,q([[x-1,-5.6],[x+3,-5.6],[x+3,5.6],[x-1,5.6]]),(i,j)=>{const[X,Y]=lc(i,j);return K.shade(C.brass,.62-.11*Y,i,j,.2);}));
  K.part(G,()=>K.poly(G,q([[-9,-5],[-4,-5.6],[0,-8.6],[2,-8.6],[2,8.6],[0,8.6],[-4,5.6],[-9,5]]),(i,j)=>{const[X,Y]=lc(i,j);return X>0?K.shade(C.brass,.9-.06*Y,i,j,.2):K.shade(C.brass,.6-.09*Y,i,j,.2);}));}),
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
 gas:op=>Z('gs'+op,60,110,G=>{const K=N();
  K.part(G,()=>{L(G,5,-38,1.3,12,-39,1.5,C.steel);});K.part(G,()=>K.rect(G,-1.5,-41,4,6,(i,j)=>K.shade(C.brass,.95-.22*i,i,j,.1)));
  K.part(G,()=>{const w=op?5:4;K.rect(G,-w+.5,-44-(op?1:0),w*2,3,(i,j,W)=>K.shade(C.red,1-.75*i/W-.1*j,i,j,.1));});
  K.part(G,()=>{for(let j=-35;j<=0;j++){const w=j<-28?8.4*Math.sqrt(Math.max(0,1-((-28-j)/7.6)**2)):8.4;for(let i=-9;i<=8;i++){const u=(i+.5)/Math.max(.1,w);if(Math.abs(u)>1)continue;const v=.66-.5*u+(u>-.62&&u<-.36?.26:0);K.put(G,i,j,j>-20&&j<-8?(j===-19||j===-9?C.cream[0]:K.shade(C.cream,.9-.5*u,i,j,.2)):K.shade(C.blue,v,i,j,.25));}}});
  K.ell(G,0,-15,3.4,4,(i,j,u,v)=>C.red[u+v<-.55?4:u+v<.35?3:2]);I(G,-1,-11,C.red[1]);I(G,0,-11,C.red[1]);I(G,0,-10,'#8a6a4a');
  K.part(G,()=>K.rect(G,-9,-2,18,3,(i,j,W)=>K.shade(C.steel,.75-.6*i/W,i,j,.2)));}),
 /* the balloon it fills, R big; its knot is at 0,0 */
 ball:R=>Z('ba'+R,60,110,G=>{const K=N();K.part(G,()=>{for(let j=-R*2.3;j<=0;j++)for(let i=-R;i<=R;i++){const y=(j+R*1.22)/(R*1.12),w=y>.1?R*Math.sqrt(Math.max(0,1-y*y))*(1-.12*y):R*Math.sqrt(Math.max(0,1-y*y)),u=(i+.5)/Math.max(.1,w);if(Math.abs(u)>1)continue;K.put(G,i,j,K.shade(C.red,N().lit(u*.9,y*.9,Math.sqrt(Math.max(0,1-Math.min(1,u*u*.8+y*y*.8))),.02),i,j,.3));}});if(R>5){I(G,-R*.45,-R*1.75,'#ffffff');I(G,-R*.45+1,-R*1.75,'#ffffff');I(G,-R*.45-1,-R*1.6,'#ffffff');I(G,-R*.45,-R*1.6,'#ffffff');}K.part(G,()=>K.poly(G,[[0,-1],[-2.4,2],[2.4,2]],C.red[1]));}),
 /* the punnet: b = its back and inside, else the front; w = pushed down by what fell in */
 pun:(b,w)=>Z('pn'+(b?1:0)+w,60,40,G=>{const K=N(),t=-14+w,W=17+w;if(b){K.part(G,()=>K.poly(G,[[-W+2,t-3],[W-2,t-3],[W,t+3],[-W,t+3]],(i,j,u,v)=>K.shade(C.card,.34-.2*u,i,j,.2)));return;}
  K.part(G,()=>K.poly(G,[[-W,t],[W,t],[13,0],[-13,0]],(i,j,u,v)=>{const r=(j+40)%5;return r===0?C.card[0]:(i+40)%7===0&&r>1?C.card[1]:K.shade(C.card,.86-.6*u-.12*v,i,j,.25);}));
  K.part(G,()=>K.rect(G,-W-1,t-2,W*2+2,3,(i,j,q)=>K.shade(C.card,1.05-.6*i/q-.16*j,i,j,.2)));
  K.part(G,()=>K.poly(G,[[-7,t+3],[7,t+3],[7,t+11.5],[-7,t+11.5]],(i,j,u,v)=>K.shade(C.cream,1-.4*u-.3*v,i,j,.1)));['.gGgg.','rGrrRR','rwrrwR','.rrwR.','..rR..'].forEach((q,j)=>[...q].forEach((z,i)=>z!=='.'&&I(G,i-3,t+5+j-(w>1?1:0),{g:C.grn[2],G:C.grn[1],r:C.red[2],R:C.red[1],w:'#fff3a0'}[z])));})
 };})();
/* the clocks: q(t) = the frame, 12 a second. A set piece stays inside the walls (spX) and under the top of the screen */
const spX=(g,x,w)=>Math.max(g.L+w*g.P,Math.min(g.R-w*g.P,x)),spD=(c,b,x,y,g,fl)=>{if(!b)return;if(!fl)return NBK.draw(c,b,x,y,g.P);c.save();c.translate(2*fq(x,g.P),0);c.scale(-1,1);NBK.draw(c,b,x,y,g.P);c.restore();},spO=t=>1-(1-t)*(1-t),spF=(c,l,x,y,r)=>drawFruit(c,x,y,r,l);
/* a pose rising out of the ground line y: only what is above it shows, u = 0 to 1 how far it is up */
const spUp=(c,b,x,y,h,u,g)=>{if(u>=1)return spD(c,b,x,y,g);c.save();c.beginPath();c.rect(x-70*g.P,y-(h+6)*g.P,140*g.P,(h+6)*g.P+g.P);c.clip();spD(c,b,x,y+Math.round((1-u)*h)*g.P,g);c.restore();};
const spRise=[.18,.5,.84,1.06,1],spRA=(f,n)=>RMO?1:f<5?spRise[f]:f>=n?[.7,.3,.05][Math.min(2,f-n)]:1;
Object.assign(FXS,{
 /* the bell swings over the merge, Cherries and Strawberries come running in */
 recess:{ev(s,n,o,A,g){if(n!=='recess'||!(s.p>0)||s.q>A.t)return;s.q=A.t+.45;const P0=g.P,x=spX(g,o.x,24),y0=Math.max(g.top-20*P0,o.y-o.r-50*P0),SW=[0,.5,.35,-.35,-.5,-.35,.35,.5,.35,-.35,-.5,-.25,0];
  A.add({k:'fn',x,y:y0,T:1.2,fa:.86,d:(c,q,g)=>{const P=g.P,f=RMO?1:Math.min(12,SPX.stp(q.t)),a=SW[f],yy=y0-(f<1?4:f<2?-1:0)*P;if(f>0&&f<12&&f%3!==0){const k=1+(f%3);for(const l of[0,1])spD(c,SP2.arc(k,l),x+(l?-1:1)*22*P,yy+24*P,g);}spD(c,SP2.bell(a,a>0?-1:a<0?1:0),x,yy,g);}});
  if(!RMO)for(let k=0;k<6;k++){const sd=k%2?1:-1,l=k%3?0:1,d0=(46+k*11)*P0,yb=o.y+o.r*.7;A.add({k:'fn',x:o.x,y:o.y,T:1.05,dl:k*.05,fa:.8,d:(c,q,g)=>{const P=g.P,t=Math.min(1,SPX.stp(q.t-k*.05,16)/16/.8),X=o.x+sd*(o.r+(d0)*(1-t)+5*P),h=Math.abs(Math.sin(t*3.1416*3))*9*P;if(X<g.L+5*P||X>g.R-5*P)return;if(h<3*P&&t<1)spD(c,SP2.puff(0,'d'),X+sd*7*P,yb+3*P,g);spF(c,l,fq(X,P),fq(yb-h,P),(l?8:6)*P);}});}}},
 /* the belfry comes up behind the new Ghost, its bell swings and the bats pour out */
 belfry:{ev(s,n,o,A,g){if(n!=='belfry'||!(s.p>0))return;const x=spX(g,o.x,22),yb=Math.min(g.bot,Math.max(g.top+50*g.P,o.y+o.r*.6));
  A.add({k:'fn',x,y:yb,T:1.62,fa:1,d:(c,q,g)=>{const P=g.P,f=SPX.stp(q.t);spUp(c,SP2.tower(RMO?0:[0,1,1,0,-1,-1][f%6]),x,yb,64,spRA(f,16),g);spD(c,SP2.mist(f>>1&1),x,yb+4*P,g);}});
  for(let k=0;k<5;k++){const a=[-2.7,-.45,-2.15,-1,-1.55][k],dl=.3+k*.12;A.add({k:'fn',x,y:yb,T:1.15,dl,fa:.82,d:(c,q,g)=>{const P=g.P,t=SPX.stp(q.t-dl,14)/14,e=spO(Math.min(1,t/1.1)),d=(8+78*e)*P,X=x+Math.cos(a)*d,Y=yb-14*P+Math.sin(a)*d+(RMO?0:Math.sin(t*11+k*2)*3*P);spD(c,SP2.bat(RMO?1:[0,1,2,1][(SPX.stp(t,14)+k)%4]),X,Y,g);}});}}},
 /* the first Glass of a smash brings the bull through a stack of plates, the ones it sets off throw plates of their own */
 china:{ev(s,n,o,A,g){if(n!=='china'||!(s.p>0))return;const P0=g.P,big=!(s.bt>A.t-.5),dir=o.x>(g.L+g.R)/2?-1:1,yb=Math.min(g.bot-10*P0,o.y+o.r*.4);s.bt=A.t;
  if(big&&!RMO){A.add({k:'fn',x:o.x,y:yb,T:.25,fa:1,d:(c,q,g)=>spD(c,SP2.stack(),o.x,yb+10*g.P,g)});A.add({k:'fn',x:o.x,y:yb,T:1.05,fa:1,d:(c,q,g)=>{const P=g.P,f=SPX.stp(q.t,14),X=o.x+dir*(-58+f*15)*P,Y=yb-(f%2?2:0)*P;if(X-dir*76*P>g.R+4*P||X-dir*76*P<g.L-4*P&&dir<0)return;c.save();c.beginPath();c.rect(g.L-2*P,0,g.R-g.L+4*P,g.H||9999);c.clip();for(let k=1;k<4;k++)spD(c,SP2.puff(k,'d'),X-dir*(58+k*13)*P,yb+(9-k*2)*P,g);spD(c,SP2.bull(f%2),X,Y,g,dir<0);c.restore();}});}
  else A.add({k:'fn',x:o.x,y:o.y,T:.3,fa:1,d:(c,q,g)=>spD(c,SP2.pop(9+SPX.stp(q.t)*2,1),o.x,o.y,g)});
  const m=big?6:2,w=big&&!RMO?.24:0;for(let k=0;k<m;k++){const vx=big?[-150,-85,-25,55,120,185][k]*dir:(k?-1:1)*(70+(o.x*7|0)%50),vy=-(big?[250,340,410,380,300,220][k]:260);A.add({k:'fn',x:o.x,y:o.y,T:1.15,dl:w,fa:.8,d:(c,q,g)=>{const t=SPX.stp(q.t-w,20)/20,P=g.P;spD(c,SP2.plate(RMO?0:(SPX.stp(t,12)+k)%4),o.x+vx*t*g.K*1.3,o.y+(vy*t+520*t*t)*g.K,g);}});}
  for(let k=0;k<(big?10:5);k++){const[a,b]=SPD[k%9],v=(50+k*41%50)*g.K;A.add({k:'fn',x:o.x,y:o.y,T:.85,dl:w,fa:.7,d:(c,q,g)=>{const t=SPX.stp(q.t-w,20)/20,e=spO(Math.min(1,t/.5));spD(c,SP2.piece(k,RMO?k%12:(SPX.stp(t,12)*(k%2?1:11)+k)%12),o.x+a*(o.r*.5+v*e),o.y+b*(o.r*.5+v*e)+240*t*t*g.K,g);}});}}},
 /* a prickly pear grows where the fruit was, flowers, and throws it back up a size bigger */
 ppear:{ev(s,n,o,A,g){if(n!=='ppear'||!(s.p>0))return;const x=spX(g,o.x,24),yb=Math.min(g.bot-g.P,Math.max(g.top+54*g.P,o.y+o.r+2*g.P));
  A.add({k:'fn',x,y:yb,T:1.45,fa:1,d:(c,q,g)=>{const f=SPX.stp(q.t),u=RMO?1:[.35,.6,.85,1][Math.min(3,f)];spD(c,SP2.pear(f>=16?.6:f>=15?.85:u,RMO?2:f<5||f>=15?0:f<7?1:2),x,yb,g);}});
  A.add({k:'fn',x,y:yb,T:1.5,dl:.55,fa:.85,d:(c,q,g)=>{const P=g.P,t=SPX.stp(q.t-.55,16)/16,r=ARW[o.l]*P/2;spF(c,o.l,fq(x+(g.R-10*P-x)*Math.min(1,t/.9)*.6,P),fq(yb-52*P-r-(330*t-230*t*t)*g.K,P),r);}});}},
 /* three hot air balloons go up from a merge above the gold line (one more for each merge while they are up) */
 bfest:{hit(s,o,A,g){if(o.x==null||s.q1>A.t)return;const one=s.q>A.t;s.q1=A.t+.3;if(!one)s.q=A.t+1.8;s.n=(s.n||0)+1;const x0=spX(g,o.x,20);for(let n=0;n<(one?1:3);n++){const k=one?s.n%3:n;const w=34*g.P,e0=x0-w*.8<g.L+w*.5?1:x0+w*.8>g.R-w*.5?-1:0,dx=!n?0:e0?e0*k*w:(k===1?-1:1)*w,dl=n*.12;A.add({k:'fn',x:x0,y:o.y,T:1.7,dl,fa:.78,d:(c,q,g)=>{const P=g.P,f=SPX.stp(q.t-dl),t=f/12,e=spO(Math.min(1,t/.6)),X=x0+dx*e+(RMO?0:Math.round(Math.sin(t*3+k*2)*3)*P),Y=o.y+(k?16*P:4*P)-(RMO?30:78*t*(k===2?1.15:1))*g.K;spD(c,SP2.hab(k,RMO?0:f>>1&1),X,Y,g);}});}}},
 /* the jug pours over a stack of pancakes, the fruit that were stuck drop off with a splash of syrup */
 syrup:{ev(s,n,o,A,g){if(n!=='syrup'||!(s.p>0))return;const x=spX(g,o.x,28),yb=Math.min(g.bot-g.P,Math.max(g.top+40*g.P,o.y+o.r*.5+8*g.P)),dir=x+30*g.P>g.R-8*g.P?-1:1;
  A.add({k:'fn',x,y:yb,T:1.5,fa:.9,d:(c,q,g)=>{const P=g.P,f=RMO?11:SPX.stp(q.t),st=f<4?0:Math.min(4,1+((f-4)>>1)),jx=x+dir*(f<13?3:3+(f-12)*3)*P,jy=yb-(f<1?50:46)*P-(f>12?(f-12)*3*P:0),a=f<1?0:f<2?-.5:f<13?-.9:-.5;spD(c,SP2.cakes(st),x,yb,g);
   if(f>1&&f<13){const l=f<4?(f-1)*9:22;for(let j=2;j<l;j++){const w=j<4?2:1,z=(j+f)%7<3?1:0;for(let i=-w;i<=w;i++)fxR(c,fq(jx,P)+(i-dir*1)*P,fq(jy,P)+j*P,P,i===-w?'#5e2a0c':i===w?'#5e2a0c':i<1&&z?'#ffd98a':'#f0a030');}}
   if(f<16)spD(c,SP2.jug(a),jx,jy,g,dir<0);}});
  if(!RMO)for(let k=0;k<Math.min(8,3+(o.n||0)*2);k++){const[a,b]=SPD[(k*4+3)%9],v=(40+k*31%40)*g.K;A.add({k:'fn',x:o.x,y:o.y,T:.7,fa:.7,d:(c,q,g)=>{const P=g.P,t=SPX.stp(q.t,18)/18,e=spO(Math.min(1,t/.5));fxBlobR(c,fq(o.x+a*(o.r+v*e),P),fq(o.y+b*(o.r+v*e)+260*t*t*g.K,P),P,SPX.grid('sy'+(k%2),k%2?['.ab.','abcd','abcd','.cd.']:['.a.','abd','.d.'],1,1,{a:'#ffd98a',b:'#f0a030',c:'#c96f12',d:'#8a4310'}));}});}}},
 /* the popgun: three Cherries, a pop and a kick each */
 trigger:{ev(s,n,o,A,g){if(n!=='trigger'||!(s.p>0))return;const dir=o.x>(g.L+g.R)/2?-1:1,mx=dir>0?g.L+64*g.P:g.R-64*g.P,my=g.top+36*g.P; /* under the news box (Rapid fire!) */
  A.add({k:'fn',x:mx,y:my,T:1.35,fa:.85,d:(c,q,g)=>{const P=g.P,f=RMO?0:SPX.stp(q.t),k=f>1&&f<11?(f-2)%3:2,a=f>1&&f<11?[-.24,-.14,-.06][k]:0,X=mx-dir*(f<1?30:f<2?10:f>13?(f-13)*12:k===0?5:k===1?3:0)*P;for(let n=0;n<4;n++){const b=f-3-n*3;if(b>=0&&b<6&&n<3)spD(c,SP2.puff(Math.min(3,b>>1),''),X+dir*(8+b*2+n)*P,my-(5+b*3)*P,g);}spD(c,SP2.gun(a,f<2),X,my,g,dir<0);if(f>1&&f<11&&k===0)spD(c,SP2.pop(12,f),X+dir*9*P,my-2*P,g);}});
  if(!RMO)for(let k=0;k<3;k++)A.add({k:'fn',x:mx,y:my,T:.95,dl:.17+k*.25,fa:.85,d:(c,q,g)=>{const P=g.P,t=SPX.stp(q.t-.17-k*.25,20)/20,X=mx+dir*(10*P+(250-k*30)*t*g.K),Y=my+(-(120+k*35)*t+330*t*t)*g.K;if(X>g.R-6*P||X<g.L+6*P)return;spF(c,0,fq(X,P),fq(Y,P),6*P);}});}},
 /* Day Off: at the start of the longer jar a deckchair is put up on the rim (the pile stays in the jar from one to the next, so the floor is taken) and a kite flies beside it, low enough to stay under the score. Then both are packed away */
 dayoff:{ev(s,n,o,A,g){if(n!=='dayoff'||!(s.p>0))return;const T=5;A.add({k:'fn',x:g.L,y:g.top,T,fa:1,d:(c,q,g)=>{const P=g.P,f=SPX.stp(q.t),n=Math.floor(T*12),yb=fxRim(g),x=g.L+(g.R-g.L)*.27,out=f>n-7?f-n+7:0,h=RMO?0:f<3?[-60,-30,-8][f]:f<4?2:0;
   const u=RMO?1:spO(Math.min(1,Math.max(0,f-4)/18)),kx=fq(x+(36+34*u)*P+(RMO?0:Math.sin(f*.22)*4*P),P),ky=fq(yb-(14+9*u)*P-(RMO?0:Math.cos(f*.3)*2*P)-out*9*P,P);if(f>4||RMO){const x0=x+14*P,y0=yb-22*P,N=70;let px=0,py=0;for(let k=0;k<=N;k++){const t=k/N,X=fq(x0+(kx-x0)*t,P),Y=fq(y0+(ky-y0)*t+Math.sin(t*3.1416)*7*P,P);if(X===px&&Y===py)continue;px=X;py=Y;fxR(c,X,Y,P,'#8a6a4a');}spD(c,SP2.kite(RMO?0:(f>>2)&1),kx,ky,g);}
   if(!RMO&&f===3)for(const d of[-1,1])spD(c,SP2.puff(0,'d'),x+d*23*P,yb-2*P,g);spD(c,SP2.chair(),x,yb+(h-out*out*3)*P,g);}});}},
 /* the gas bottle fills a red balloon at the merge and lets it go */
 helium:{ev(s,n,o,A,g){if(n!=='helium'||!(s.p>0))return;const x=spX(g,o.x,20),yb=Math.min(g.bot-g.P,Math.max(g.top+48*g.P,o.y+o.r*.6+14*g.P)),dir=x+30*g.P>g.R?-1:1,R=[0,4,6,8,11,13,15,14,15];
  A.add({k:'fn',x,y:yb,T:1.5,fa:.85,d:(c,q,g)=>{const P=g.P,f=RMO?8:SPX.stp(q.t),op=f>0&&f<9,nx=x+dir*14*P,ny=yb-39*P;spD(c,SP2.gas(op?1:0),x+(op&&f%2?P:0),yb,g,dir<0);const r=R[Math.min(8,f)],t=Math.max(0,f-9)/12;if(op&&f%2)spD(c,SP2.puff(0,''),nx+dir*5*P,ny+3*P,g);if(r)spD(c,SP2.ball(r),nx+(t?Math.sin(t*8)*3*P:0),ny-t*(60+90*t)*g.K,g);}});}},
 /* the fruit hops back into its punnet */
 punnet:{ev(s,n,o,A,g){if(n!=='punnet'||!(s.p>0))return;const x=spX(g,o.x,21),yb=Math.max(g.top+20*g.P,o.y+o.r+26*g.P)+34*g.P; /* under the news box */A.add({k:'fn',x,y:yb,T:1.15,fa:.86,d:(c,q,g)=>{const P=g.P,f=RMO?7:SPX.stp(q.t),r=Math.min(12,ARW[o.l]/2)*P,w=f===5?3:f===6?1:0,Y=yb-[34,38,38,33,23,13,16,15][Math.min(7,f)]*P;spD(c,SP2.pun(1,w),x,yb,g);spF(c,0,x-8*P,yb-(14-w)*P,6*P);spF(c,1,x+8*P,yb-(14-w)*P,7*P);spF(c,o.l,fq(x,P),fq(Y,P),r);spD(c,SP2.pun(0,w),x,yb,g);if(f===5||f===6)for(const d of[-1,1])spD(c,SP2.puff(0,'d'),x+d*(18+(f-5)*3)*P,yb-1*P,g);}});}}
});
spSee(['recess','belfry','ppear','bfest','syrup','helium','punnet']);spSee(['china'],{gap:0});spSee(['trigger'],{own:1}); /* see-through (splash.js). Day Off is not: it stands on the rim, off the fruit */
