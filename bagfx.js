/* The scenes of the seven bag items that are used outside a jar (v1.229): Clearance Sticker, Superglue, Carbon Copy, Double Dip, Clean Slate, Eviction Notice and IOU. Pictures only: the rules are RG.us* in rogue.js and `rusg`/`rusp` in rogue-ui.js.
   USCN.go(k,o,end) plays one over the shop, the crate or the map on a canvas of its own (#bfx) and calls end() when it is over, at once with reduced motion (then it returns false and the old pop-up shows). A tap skips it. o: what it was used on (id and r of the item, was and now for prices, ids for the two halves, crate, pile, n coins).
   One cell is about a 112th of the short side, so an icon of 24 cells is about a fifth of the screen. Everything is in cells from the middle: x right, y down. Props come from NBK and CTR.kit, each pose whole, and are kept. Loads after counters.js. */
const USCN=(()=>{const{N,fra,pol,cyl,pose,rows,STL,GLS,SLT,GRN,YEL,RED,BLU,WOD,PAP}=CTR.kit,PI=Math.PI,M=new Map(),fl=Math.floor,mn=Math.min,mx=Math.max,rd=Math.round,rnd=(a,b)=>a+Math.random()*(b-a),cl=u=>mx(0,mn(1,u)),sg=(t,a,b)=>cl((t-a)/(b-a)),e3=u=>1-(1-u)**3,e2=u=>u*u,K='#1a1026',
 bnc=u=>u<.6?e2(u/.6):u<.82?1-.13*Math.sin((u-.6)/.22*PI):1-.05*Math.sin((u-.82)/.18*PI);
 /* letters, 5 wide and 7 high */
 const FT={A:'.###.#...##...#######...##...##...#',C:'.#####....#....#....#....#.....####',D:'####.#...##...##...##...##...#####.',E:'######....#....####.#....#....#####',F:'######....#....####.#....#....#....',I:'#####..#....#....#....#....#..#####',L:'#....#....#....#....#....#....#####',N:'#...###..##.#.##..###...##...##...#',O:'.###.#...##...##...##...##...#.###.',R:'####.#...##...#####.#.#..#..#.#...#',S:'.#####....#.....###.....#....#####.',T:'#####..#....#....#....#....#....#..',U:'#...##...##...##...##...##...#.###.',W:'#...##...##...##.#.##.#.###.###...#',0:'.###.#...##..###.#.###..##...#.###.',1:'..#...##....#....#....#....#...###.',2:'.###.#...#....#...#...#...#...#####',3:'####.....#....#.###.....#....#####.',4:'#..#.#..#.#..#.#####...#....#....#.',5:'######....####.....#....##...#.###.',6:'.###.#....#....####.#...##...#.###.',7:'#####....#...#...#...#....#....#...',8:'.###.#...##...#.###.#...##...#.###.',9:'.###.#...##...#.####....#....#.###.','%':'##..###..#...#...#...#...#..####..#','x':'.....#...##...#.#.#...#...#.#.#...#','?':'.###.#...#....#...#...#.........#..'},
  txt=(G,s,x,y,col,z=1)=>{for(const h of s){const g=FT[h];if(g)for(let k=0;k<35;k++)if(g[k]==='#')for(let a=0;a<z;a++)for(let b=0;b<z;b++)N.put(G,x+(k%5)*z+a,y+fl(k/5)*z+b,typeof col==='function'?col(fl(k/5)):col);x+=(h===' '?3:6)*z;}return x;},tw=s=>[...s].reduce((a,h)=>a+(h===' '?3:6),-1);
 const RC={0:['#c9c3d4','#fff2d8','#8f8a99'],1:['#35c2b4','#9cf0e4','#1d7d74'],2:['#ffd43b','#fff6c2','#c97a00'],3:['#ff4d8d','#ffb3cf','#a3202c'],4:['#ffd43b','#ffffff','#ff4d8d'],tl:['#4cc9f0','#c4f0ff','#1f7fb0'],sd:['#7bc950','#cdf49a','#38862a'],up:['#b388eb','#e6d2ff','#6b3fb0'],or:['#7bc950','#cdf49a','#38862a']};
 /* an item's icon as a card of 32 cells in the colour of its rarity; bl: the blue print of it, wh: white, for a flash */
 const cv=(w,h,fn)=>{const o=document.createElement('canvas');o.width=w;o.height=h;const c=o.getContext('2d');c.imageSmoothingEnabled=false;fn(c);return{cv:o,w,h,ax:-(w>>1),ay:-(h>>1)};},ico=id=>{const k=typeof icn==='function'?icn(id):id;return pxC(k)||pxC(id);},
  card=(id,r,md='')=>N.memo(M,'cd'+id+r+md,()=>cv(34,34,c=>{const q=RC[r]||RC[0],R=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h);};R(1,0,32,34,K);R(0,1,34,32,K);R(1,1,32,32,q[0]);R(1,1,32,1,q[1]);R(1,1,1,32,q[1]);R(1,32,32,1,q[2]);R(32,1,1,32,q[2]);R(3,3,28,28,K);R(4,4,26,26,r===5?'#3b2650':'#fff2d8');R(4,29,26,1,r===5?'#2a1a3a':'#ecd2a8');const m=ico(id);if(m)c.drawImage(m,5,5,24,24);
   if(md){const d=c.getImageData(0,0,34,34),p=d.data,B=['#101c4c','#1c3a8c','#2f6cc0','#5a9ae4','#a4d0fa','#e4f4ff'].map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)));for(let i=0;i<p.length;i+=4)if(p[i+3]){const l=(p[i]*.3+p[i+1]*.59+p[i+2]*.11)/256,x=i/4%34,y=fl(i/136),z=md==='bl'?B[mn(5,mx(0,fl(l*6+(N.by(x,y)-.5)*.7)))]:[255,255,255];p[i]=z[0];p[i+1]=z[1];p[i+2]=z[2];}c.putImageData(d,0,0);}}),200);
 /* ---- the props ---- */
 const TAG=['#8a5a10','#d99a1c','#f8c63c','#ffe884','#fff8cc'],
  star=(p,cu)=>pose('bst'+p+cu,56,56,G=>{const a=[-1.1,-.75,-.4,0][p],f=fra(a),P=[];for(let k=0;k<32;k++){const r=k%2?17.4:21.6,b=k*PI/16;P.push([Math.cos(b)*r,Math.sin(b)*r]);}
   pol(G,f,P,(x,y,i,j)=>{const d=Math.hypot(x,y);return d>15&&d<16.2?'#ffd0b0':N.shade(RED.slice(1,4),.62-(i+j)*.018,i,j,.3);});
   /* the text turns with the sticker */const L=N.grid(40,20,20,10);for(const[a,b,k]of[[1,1,1],[0,0,0]]){txt(L,'80%',-8+a,-9+b,k?'#7a1428':'#ffffff');txt(L,'OFF',-8+a,1+b,k?'#7a1428':'#ffe884');}for(let j=-24;j<25;j++)for(let i=-24;i<25;i++){const[x,y]=f.I(i,j),c=N.get(L,fl(x),fl(y));if(c)N.put(G,i,j,'#'+('000000'+(((c&255)<<16)|(c&65280)|((c>>16)&255)).toString(16)).slice(-6));}
   if(cu)pol(G,f,[[4,20],[20,4],[12,3],[5,7],[2,13]],(x,y,i,j)=>N.shade(SLT.slice(0,4),.95-(x+y-10)*.05,i,j,.3));}),
  hang=(s,col,cut)=>pose('bhg'+s+col+cut,34,30,G=>{pol(G,fra(0),[[0,-9],[-10,-4],[-10,9],[10,9],[10,-4]],(x,y,i,j)=>Math.hypot(x,y+5)<1.3?K:N.shade(col?TAG:PAP,.8-(x+y)*.018,i,j,.2));const w=tw(s);txt(G,s,-fl(w/2),0,col?RED[1]:'#5a4a78');if(cut)for(let k=-8;k<9;k++){const y=fl(3-k*.35);N.put(G,k,y,RED[2]);N.put(G,k,y+1,RED[2]);}N.part(G,g=>N.line(g,0,-13,0,-7,'#e8d8b0'),{ol:null});}),
  tube=sq=>pose('btb'+sq,60,64,G=>{const f=fra(.5,4,-4);pol(G,f,[[-9.5,-22],[9.5,-22],[9.5,-18.4],[-9.5,-18.4]],(x,y)=>(fl(x)&1)?STL[2]:STL[3]);
   pol(G,f,[[-9,-18.4],[9,-18.4],[8-sq*1.8,-5],[8,9],[5,12],[-5,12],[-8,9],[-8+sq*1.8,-5]],(x,y,i,j)=>{const n=x/9,v=N.lit(n*f.c,n*f.s,Math.sqrt(mx(0,1-n*n)));return N.shade(y<-14?STL:y<-11?RED:y>6?RED:YEL,v,i,j,.3);});
   pol(G,f,[[-5.4,-6],[5.4,-6],[5.4,2.4],[-5.4,2.4]],(x,y)=>Math.hypot(x+0,(y+2.8)*.86)<2.9&&(y<-2.8||Math.abs(x)<1.9)?BLU[2]:'#ffffff');
   cyl(G,f,12,4.6,15,4.6,STL);cyl(G,f,15,3,24,1.3,SLT.slice(0,4));}),
  glob=r=>pose('bgl'+r,24,24,G=>N.part(G,g=>N.ell(g,0,0,r*.72,r,(i,j,u,v,w)=>u<-.2&&v<-.3&&u>-.62?'#ffffff':N.shade(GLS,N.lit(u,v,w)*.8+.2,i,j,.3)),{ol:'#1f4a78'})),
  carb=(id,p,wr)=>N.memo(M,'bcb'+id+p+wr,()=>{const G=N.grid(76,76),hw=19,hh=21,s2=Math.SQRT1_2,D=(hw+hh)*s2+1-p*3.6,back=(x,y,i,j)=>N.shade(['#5a9ae4','#8cc0f4','#bfe0ff'],.78+((x+y)*s2-D)*.018+((x-y)*.01),i,j,.5),im=ico(id);let px=null;if(im){const c=cv(24,24,c=>c.drawImage(im,0,0,24,24)).cv.getContext('2d');px=c.getImageData(0,0,24,24).data;}
    const face=(x,y,i,j)=>{const u=fl(x)+12,v=fl(y)+12;/* what lies under shows through as a ridge */if(px&&u>=0&&v>=0&&u<24&&v<24){const a=px[(v*24+u)*4+3]>0,b=u<1||v<1||!px[((v-1)*24+u-1)*4+3],e=u>22||v>22||!px[((v+1)*24+u+1)*4+3];if(a&&b)return'#4a86dc';if(a&&e)return'#0c1a48';}const w=wr&&((y+12)/6);if(w){const k=fl(w),q=w-k;if(k>=0&&k<4&&(k*40+(k%2?20-x:x+20))<wr*40&&Math.abs(q*6-2.4-Math.sin(x*.9+k)*1.7)<.75)return'#bfe0ff';}return N.shade(['#16307c','#1e449c','#2a5cbc'],.62-(x+y)*.012,i,j,.5);};
    N.part(G,g=>{for(let j=-37;j<38;j++)for(let i=-37;i<38;i++){const x=i+.5,y=j+.5;if((x+y)*s2<=D&&Math.abs(x)<hw&&Math.abs(y)<hh)N.put(g,i,j,face(x,y,i,j));}});
    if(p)N.part(G,g=>{for(let j=-37;j<38;j++)for(let i=-37;i<38;i++){const x=i+.5,y=j+.5,d=D-(x+y)*s2;if(d<0)continue;const X=x+2*d*s2,Y=y+2*d*s2;if(Math.abs(X)<hw&&Math.abs(Y)<hh)N.put(g,i,j,d<1.2?'#e4f4ff':back(x,y,i,j));}});return N.bake(G);},60),
  pen=pose.bind(0,'bpn',40,44,G=>{const f=fra(.6,-10,14);pol(G,f,[[0,0],[-2.6,-6],[2.6,-6]],(x,y)=>y>-2?K:'#f0d8a8');cyl(G,f,-27,3,-6,3,YEL,(x,y,n)=>Math.abs(n)<.3?YEL[3]:0);cyl(G,f,-30,3.2,-27,3.2,STL);cyl(G,f,-34,3,-30,3,['#a3305c','#e85a8c','#ff9cc0','#ffd0e0']);}),
  stick=a=>pose('bsk'+a,60,60,G=>{const f=fra(a);N.part(G,g=>N.chain(g,[[...f.F(0,-15),3],[...f.F(0,15),3]],(i,j,t,n)=>{const[x,y]=f.I(i,j);return Math.abs(x-.6)<.5&&(fl(y/3)&1)?WOD[1]:N.shade(WOD.slice(1),.72-n*.3,i,j,.3);}));}),
  squee=pose.bind(0,'bsq',84,64,G=>{const f=fra(0,0,20);cyl(G,f,-46,3.4,-14,3.4,BLU,(x,y)=>y>-40&&y<-24&&fl(y/2)%2?BLU[1]:0);cyl(G,f,-14,2.4,-7,2.4,STL);pol(G,f,[[-6,-9],[6,-9],[9,-5],[-9,-5]],(x,y,i,j)=>N.shade(STL,.7-x*.03,i,j,.3));pol(G,f,[[-36,-5],[36,-5],[36,0],[-36,0]],(x,y,i,j)=>N.shade(STL,y<-4?.95:y>-1.4?.25:.6,i,j,.2));pol(G,f,[[-35,0],[35,0],[34,4],[-34,4]],(x,y)=>y<1?'#4a4458':'#2a2438');}),
  label=pose.bind(0,'blb',60,30,G=>{pol(G,fra(0),[[-25,-11],[25,-11],[25,11],[-25,11]],(x,y,i,j)=>Math.abs(x)>23.6||Math.abs(y)>9.6?RED[2]:N.shade(PAP,.86-y*.012,i,j,.2));txt(G,'NOT FOR',-19,-8,RED[2]);txt(G,'SALE',-12,1,RED[2]);for(const s of[-1,1])pol(G,fra(s*.5,s*25,-9),[[-6,-2.6],[6,-2.6],[6,2.6],[-6,2.6]],(x,y)=>y<-1?'#ffe884':'#e8b83c');}),
  /* the notice, whole (s 0) or one half of it with a torn edge and the strip still stuck behind (s -1 or 1), turned by a */
  jag=y=>[0,2,-1,3,1,-2,2,0,-3,1,3,-1][((fl(y/2.5)%12)+12)%12],
  notc=(s,a)=>pose('bnt'+s+a,96,96,G=>{const f=fra(a);if(s)pol(G,f,s<0?[[-29,2],[-20,2],[-20,24],[-29,24]]:[[20,2],[29,2],[29,24],[20,24]],(x,y)=>Math.abs(x)>27.6?RED[2]:PAP[2]);
    const L=N.grid(60,60);txt(L,'NOTICE',-17,-20,'#ffffff');N.part(G,g=>{for(let j=-46;j<47;j++)for(let i=-46;i<47;i++){const[x,y]=f.I(i,j);if(Math.abs(x)>24||y<-24||y>26)continue;const q=s?(x-jag(y))*s:9;if(q<0)continue;const X=fl(x),Y=fl(y);let c=q<1.6?'#ffffff':y<-10?(N.get(L,X,Y)?'#ffffff':N.shade(RED.slice(1,4),.7-(y+24)*.03,i,j,.2)):N.shade(PAP,.86-(y+10)*.006,i,j,.2);if(y>-10&&q>=1.6){for(const[l,w]of[[-5,17],[0,19],[5,14]])if(Y>=l&&Y<l+2&&Math.abs(X)<w)c='#9a8fb0';if(Y>11&&Y<22&&X>-20&&X<-6&&(Y<13||Y>19||X<-18||X>-9))c=RED[2];if(Y>11&&Y<22&&X>-1&&X<19&&Math.abs(Y-17-Math.sin(X*1.1)*(3-X*.14))<.9)c=BLU[2];}N.put(g,i,j,c);}});}),
  pin=pose.bind(0,'bpi',24,24,G=>{N.part(G,g=>N.ell(g,1,3,4,2.6,(i,j,u,v)=>N.shade(RED,.4-u*.2,i,j,.3)));N.part(G,g=>N.ell(g,0,-1.4,6,5.6,(i,j,u,v,w)=>u<-.2&&u>-.6&&v<-.2&&v>-.6?'#ffffff':N.shade(RED,N.lit(u,v,w),i,j,.3)));}),
  iou=(n,u)=>pose('bio'+n+fl(u*40),70,54,G=>{pol(G,fra(0),[[-27,-19],[24,-19],[27,-16],[27,19],[-27,19]],(x,y,i,j)=>x>23.4&&y<-15.4?PAP[0]:fl(y)===-9||fl(y)===3||fl(y)===15?'#c4d4ec':fl(x)===-23?'#f0a0a0':N.shade(PAP,.84-(x+y)*.004,i,j,.2));
    const L=N.grid(60,44);txt(L,'I OWE',-19,-17,1);const w=n>9?26:14,x0=-fl((w+13)/2);txt(L,String(n),x0,-3,1,2);const lim=u*66;for(let j=-20;j<20;j++)for(let i=-28;i<28;i++)if(N.get(L,i,j)){const q=j<-8?i+20:32+i+20-(j+3)*.2;if(q<lim)N.put(G,i+(j<-8?((i+20)%3===0&&j%2?0:0):0),j,BLU[1]);}
    if(u>=1)coinA(G,x0+w+5,4);}),
  coinA=(G,x,y)=>{N.part(G,g=>N.disc(g,x,y,5.4,(i,j,u,v,w)=>{const d=Math.hypot(u,v);return d>.72?N.shade(YEL,.75-(u+v)*.3,i,j,.2):Math.abs(u)<.2&&Math.abs(v)<.5?YEL[1]:N.shade(YEL,.62-(u+v)*.15,i,j,.2);}));},
  coin=pose.bind(0,'bco',20,20,G=>coinA(G,0,0)),
  desk=pose.bind(0,'bdk',150,34,G=>{N.part(G,g=>N.rect(g,-70,-15,140,22,(i,j)=>{const x=i-70,q=N.hs(fl(x/9)+fl(j/3)*3,fl(j/3));return j<2?WOD[4]||WOD[3]:j>17?WOD[1]:j===10?WOD[1]:q>.8&&j%3===1?WOD[1]:N.shade(WOD,.62-j*.008,x,j,.3);}));N.part(G,g=>N.rect(g,-66,7,132,7,(i,j)=>j<1?WOD[1]:WOD[1]));}),
  spike=pose.bind(0,'bsp',40,50,G=>{const f=fra(0,0,10);cyl(G,f,2,12,7,14,STL);pol(G,f,[[0,-32],[-1.3,-27],[-1.3,2],[1.3,2],[1.3,-27]],(x)=>x<-.2?STL[4]:STL[2]);}),
  jar=(w,h)=>pose('bjr'+w+'_'+h,w+20,h+24,G=>{const f=fra(0),a=w/2,b=h/2;pol(G,f,[[-a-3,-b],[a+3,-b],[a+3,b+3],[a,b+6],[-a,b+6],[-a-3,b+3]],(x,y,i,j)=>Math.abs(x)<a&&y<b+2?null:N.shade(GLS,x<0?.75:.4,i,j,.3));pol(G,f,[[-a-6,-b-5],[a+6,-b-5],[a+6,-b],[-a-6,-b]],(x,y,i,j)=>N.shade(YEL,.8-(y+b+5)*.12-x*.002,i,j,.3));}),
  suds=(r,s)=>pose('bsu'+r+s,20,20,G=>N.part(G,g=>N.disc(g,0,0,r,(i,j,u,v)=>u<-.15&&v<-.15&&Math.hypot(u,v)<.75&&Math.hypot(u,v)>.4?'#ffffff':N.shade(['#a4d0f4','#d4ecfc','#f4fbff'],.75-(u+v)*.3,i,j,.4)),{ol:'#6a9cd0'})),
  qcard=pose.bind(0,'bqc',34,38,G=>{pol(G,fra(0),[[-12,-15],[12,-15],[12,15],[-12,15]],(x,y,i,j)=>Math.abs(x)>10.6||Math.abs(y)>13.6?'#ffd43b':N.shade(['#4a2f78','#5c3c94','#7450b4'],.7-(x+y)*.016,i,j,.3));txt(G,'?',-5,-7,'#ffe884',2);}),
  two=pose.bind(0,'btw',40,24,G=>{N.part(G,g=>{g;txt(g,'x2',-11,-7,r=>['#fff8cc','#fff8cc','#ffe884','#ffd43b','#ffd43b','#f0a020','#f0a020'][r],2);});});
 /* a dark plate behind it all, dithered at its edge */
 const plate=(W,H,v)=>N.memo(M,'bpl'+W+'_'+H+'_'+v,()=>cv(W,H,c=>{const d=c.createImageData(W,H),p=new Uint32Array(d.data.buffer);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const u=(x-W/2)/mn(W*.62,84),w=(y-H/2)/70,q=(1.45-Math.hypot(u,w))*1.5;if(N.by(x,y)<mn(.94,q)*v/4)p[y*W+x]=0xf02a1016;}c.putImageData(d,0,0);}),12);
 const crt=(t,k)=>N.memo(M,'bcr'+t+k,()=>{const S=CRSP[t]||CRSP.wood;return cv(32,32,c=>S[k].replace(/^\n/,'').split('\n').forEach((r,y)=>{for(let x=0;x<r.length;x++)if(r[x]!=='.'){c.fillStyle=S.p[r[x]]||'#fff2d8';c.fillRect(x,y,1,1);}}));});
 /* ---- drawing ---- */
 let A=null,V=null;
 const put=(b,x,y,al)=>b&&N.draw(A.c,b,A.ox+rd(x),A.oy+rd(y),1,al),R=(x,y,w,h,f)=>{A.c.fillStyle=f;A.c.fillRect(A.ox+rd(x),A.oy+rd(y),rd(w),rd(h));},
  big=(b,x,y,z)=>{const w=rd(b.w*z),h=rd(b.h*z);A.c.drawImage(b.cv,A.ox+rd(x-w/2),A.oy+rd(y-h/2),w,h);},
  bit=(x,y,vx,vy,o)=>A.ps.push(Object.assign({x,y,vx,vy,g:160,t:0,T:.8,c:'#fff',s:1},o)),bits=()=>{for(const p of A.ps)if(p.b)put(p.b(p),p.x,p.y);else R(p.x,p.y,p.s,p.s,p.d&&p.t>p.T*.6?p.d:p.c);},
  at=t=>A.t>=t&&A.t-A.dt<t,evr=(n,a,b)=>A.t>=a&&A.t<b&&fl(A.t*n)!==fl((A.t-A.dt)*n),q12=()=>fl(A.t*12)/12,
  /* short lines out of a hit, for .25 s after t0 */
  hit=(t0,x,y,r,col='#fff6b0')=>{const u=(A.t-t0)/.25;if(u<0||u>1)return;const s=fl(u*4)/4;for(let k=0;k<12;k++){const a=k*PI/6+.2,c=Math.cos(a),n=Math.sin(a);for(let d=0;d<7*(1-s*.7);d++)R(x+c*(r+s*14+d),y+n*(r+s*14+d),k%2?1:2,k%2?1:2,d<2?col:'#ffffff');}},
  burst=(x,y,n,C,v=70)=>{for(let k=0;k<n;k++){const a=rnd(0,2*PI),s=rnd(.4,1)*v;bit(x,y,Math.cos(a)*s,Math.sin(a)*s-30,{c:C[fl(Math.random()*C.length)],s:Math.random()<.4?2:1,T:rnd(.5,1)});}},
  spk=(x,y,p,c='#ffffff')=>{const r=[1,3,4,2][p&3];for(let k=-r;k<=r;k++){R(x+k,y,1,1,c);R(x,y+k,1,1,c);}if(r>2)for(const[a,b]of[[1,1],[-1,1],[1,-1],[-1,-1]])R(x+a,y+b,1,1,'#ffe884');},
  rays=(x,y,v,C)=>{const c=A.c,q=fl(A.t*8)*.07;for(let j=-46;j<47;j++)for(let i=-54;i<55;i++){const d=Math.hypot(i,j);if(d<16||d>52)continue;const a=((Math.atan2(j,i)+q)/(PI/6)%2+2)%2;if(a<.9&&N.by(i,j)<(1.05-d/52)*v){c.fillStyle=C[d<30?0:1];c.fillRect(A.ox+rd(x)+i,A.oy+rd(y)+j,1,1);}}};
 const SC={
  clear:{T:2.15,f(t,o){const o1=e2(sg(t,1.8,2.1))*130,y=-6-(1-bnc(sg(t,0,.32)))*90+o1+(t>.62&&t<.76?2:0),x=-6,ht=y+31+(t>.62?Math.round(Math.sin((t-.62)*20)*3*cl(1.2-t)):0);
    if(at(.2)||at(1.02))snd('ctclick');put(hang(String(t>1.02?o.now:o.was),t>1.02,t>.84&&t<1.02),x,ht+(t>1.02&&t<1.12?2:0));put(card(o.id,o.r),x,y);
    if(t>.36){const u=sg(t,.36,.62),p=mn(3,fl(u*4)),s=1+(1-u)*.9,b=star(p,t<.86?1:0),X=x+21+(1-e2(u))*46,Y=y-18-(1-e2(u))*40;if(u<1)big(b,X,Y,s);else put(b,X,Y);}
    if(at(.62)){snd('ctstamp');A.sh=.22;burst(21,y-18,14,['#ff6a54','#ffb89a','#ffffff']);}hit(.62,x+21,y-18,24);if(at(.84))snd('ctwipe');if(at(1.02)){snd('coin');burst(x,ht,10,YEL.slice(2));}bits();if(t>1.1&&t<1.75)spk(x+[-14,20,4][fl((t-1.1)*5)%3],y+[12,8,-20][fl((t-1.1)*5)%3],fl(t*14));}},
  glue:{T:2.75,f(t,o){const i=e3(sg(t,0,.3)),y=0,ox=e2(sg(t,2.4,2.7))*130;let g=t<1.05?25:t<1.2?25-8*e2(sg(t,1.05,1.2)):t<1.5?17+17*e3(sg(t,1.2,1.45)):t<1.66?34-18*e2(sg(t,1.5,1.66)):0;const xa=-g-(1-i)*70,xb=g+(1-i)*70;
    if(at(.05))snd('ctwipe');if(t>=1.66){const u=t-1.66;rays(0,y+ox,cl(u*6)*cl((2.5-t)*5),['#fff6c2','#ffd43b']);const b=card(o.id,o.r);if(u<.1)big(card(o.id,o.r,'wh'),0,y,1.35);else if(u<.2)big(b,0,y,1.2);else put(b,0,y+ox);
      if(u>=.2){for(let k=0;k<6;k++){const X=[-13,-8,-3,4,9,13][k],h=fl(mn([5,9,4,11,6,3][k],(u-.15)*16));for(let j=0;j<h;j++){R(X-1,y+17+j+ox,1,1,'#1f4a78');R(X+2,y+17+j+ox,1,1,'#1f4a78');R(X,y+17+j+ox,1,1,GLS[4]);R(X+1,y+17+j+ox,1,1,GLS[2]);}if(h)R(X,y+17+h+ox,2,1,'#1f4a78');}if(t<2.4){spk(-20,y-14,fl(t*12));spk(21,y-6,fl(t*12)+2);}}
      if(at(1.66)){snd('ctstamp');snd('hi');A.sh=.3;burst(0,y,26,[GLS[2],GLS[3],'#ffffff','#ffd43b'],110);}hit(1.66,0,y,26);bits();return;}
    const n=sg(t,.5,1);if(t>=1.05){const s=xb-xa-34;/* strings */if(s>0)for(let k=0;k<4;k++){const Y=y-11+k*6.4,sag=s*s*[.003,.009,.006,.013][k],th=(s<12?3:0)+[2,1,3,1][k];for(let X=0;X<=s;X++){const u=X/s,yy=Y+sag*4*u*(1-u),H=th+(u<.12||u>.88?3:u<.24||u>.76?1:0);R(xa+17+X,yy-1,1,H+2,'#1f4a78');}for(let X=0;X<=s;X++){const u=X/s,yy=Y+sag*4*u*(1-u),H=th+(u<.12||u>.88?3:u<.24||u>.76?1:0);R(xa+17+X,yy,1,H,GLS[2]);R(xa+17+X,yy,1,1,GLS[4]);}}}
    put(card(o.ids[0],o.rs[0]),xa,y);put(card(o.ids[1],o.rs[1]),xb,y);
    for(let k=0;k<5;k++){const u=cl(n*5-k);if(!u)continue;const r=fl(2+u*[3,1,4,2,3][k]),v=fl(2+u*[1,4,2,3,1][k]);put(glob(r),xa+17,y-11+k*5.4);put(glob(v),xb-17,y-9+k*5.2);}
    if(t<1.1){const a=e3(sg(t,.25,.45)),b=e2(sg(t,1,1.1)),sq=t>.5&&t<1?(fl(t*8)&1)+1:0,X=1,Y=y-46-(1-a)*60-b*70;if(t>.5&&t<1){for(let j=0;j<24;j++){R(X-8+Math.sin(j*.5+t*20),Y+18+j,3,1,'#1f4a78');}for(let j=0;j<24;j++)R(X-7+Math.sin(j*.5+t*20),Y+18+j,2,1,j%5?GLS[3]:GLS[4]);}put(tube(sq),X,Y);if(at(.5)||at(.75))snd('bgsq');}
    if(at(1.2)){snd('bgst');burst(0,y,12,[GLS[2],GLS[3],'#ffffff'],60);}bits();}},
  copy:{T:2.6,f(t,o){const ot=e2(sg(t,2.25,2.55))*130,sp=e3(sg(t,1.5,1.78)),y=0,ya=y-(1-bnc(sg(t,0,.28)))*90+ot;
    if(sp>0)put(card(o.id,o.r,'bl'),20*sp,ya);put(card(o.id,o.r),-20*sp,ya);if(at(.18))snd('ctclick');
    if(t>.3&&t<1.75){const d=e3(sg(t,.3,.5)),w=sg(t,.58,1.02),p=sg(t,1.1,1.55),fy=e2(sg(t,1.5,1.75));put(carb(o.id,mn(12,fl(p*13)),t<.58?0:fl(w*8)*.5),-fy*90,y-(1-d)*80-fy*50);if(at(.5)){snd('ctthud');A.sh=.08;}
      if(t>.5&&t<1.1){const k=mn(3.99,w*4),r=fl(k),u=k-r,q=r%2?1-u:u,X=-19+q*38,Y=-10+r*6+Math.sin(X*.9+r)*1.7;put(pen(),X+10+(t>1.02?(t-1.02)*600:0)+(t<.58?(.58-t)*500:0),y+Y-14);if(evr(9,.58,1.02))snd('bgsc');}
      if(at(1.12))snd('bgpl');}
    if(at(1.62)){snd('ready');A.sh=.06;burst(20,y,12,['#5a9ae4','#a4d0fa','#ffffff']);}if(t>1.72){const u=sg(t,1.72,1.86);put(two(),0,ya-28-(u<1?Math.sin(u*PI)*5:0));if(t<2.25){spk(-34,y-15,fl(t*12));spk(37,y+13,fl(t*12)+2);}}bits();}},
  dip:{T:2.5,f(t,o){const i=e3(sg(t,0,.25)),ot=e2(sg(t,2.15,2.45))*130,y=14+(1-i)*80+ot,Z=2;let L=t<.3?18:t<.42?18-16*e2(sg(t,.3,.42)):t<.5?2+8*sg(t,.42,.5):t<.62?10-8*e2(sg(t,.5,.62)):t<.8?2+16*e3(sg(t,.62,.8)):18+(t<1.5?Math.sin((t-.8)*24)*2*cl(1.3-t):0);
    const T=crt(o.crate,'T'),B=crt(o.crate,'B'),c=A.c,yb=y,yt=y-L-1;/* the inside, lit */if(L>1){for(let j=0;j<L*1+22;j++)for(let k=-22;k<22;k++){const Y=yt+j-2,q=1-Math.abs(k)/26;if(Y<yb+8)R(k,Y,1,1,j<4||q<.2?'#3a1a10':N.by(k,j)<q*.9?'#ffe884':'#f0a020');}}
    if(t>.95){const u=e3(sg(t,.95,1.2)),v=e3(sg(t,1.1,1.35)),h=Math.round(Math.sin(t*7)*1.5);if(u>0)put(qcard(),-14-u*3,yb-2-u*(L+41)+h);if(v>0)put(qcard(),12+v*4,yb-2-v*(L+41)-h);}
    big(B,0,yb,Z);/* the two cards come out behind the lid */big(T,0,yt,Z);
    if(t>.5){const u=e2(sg(t,.52,.66)),a=.18;put(stick(u<1?+(1.5-u*1.3).toFixed(1):a),19+(1-u)*60,yb-L*.5+3-(1-u)*20);}
    if(at(.42)){snd('ctthud');A.sh=.12;for(let k=0;k<10;k++)bit(rnd(-24,24),yb,rnd(-40,40),rnd(-30,0),{c:'#d8b48a',s:2,T:.4});}if(at(.64)){snd('ctclank');A.sh=.25;}hit(.64,19,yb-6,8);if(at(.98)||at(1.13))snd('ctpop');if(at(1.3)){snd('ready');}if(evr(10,.8,2.1))bit(rnd(-18,18),yb-L*.5,rnd(-20,20),rnd(-60,-30),{g:20,c:'#ffe884',d:'#f0a020',T:.7});bits();}},
  slate:{T:2.7,f(t,o){const i=e3(sg(t,0,.28)),ot=e2(sg(t,2.35,2.65))*140,W=62,H=80,y=4+(1-i)*110+ot,b=y+H/2,c=A.c,u=sg(t,.75,1.5),q=fl(u*18)/18,cut=y-H/2+q*(H+4);
    R(-W/2,y-H/2,W,H,'#fdf6ea');/* the real pile, wiped as far as the blade */if(cut<b){c.save();c.beginPath();c.rect(A.ox-W/2,A.oy+rd(cut),W,mx(0,rd(b-cut)));c.clip();c.imageSmoothingEnabled=false;for(const f of o.pile){const r=mx(1.5,FRUIT[f[2]]?FRUIT[f[2]][1]*W:3);try{drawFruit(c,A.ox-W/2+f[0]*W,A.oy+b-f[1]*W,r,f[2]);}catch(e){}}
      if(t>.35)for(let k=0;k<64;k++){const a=.35+N.hs(k,1)*.35;if(t<a)continue;put(suds(2+fl(N.hs(k,2)*4),0),-W/2+3+N.hs(k,3)*(W-6),y-H/2+6+N.hs(k,4)*(H-10)+(t-a)*3);}c.restore();}
    if(u>0){/* clean glass shines behind the blade */const h=mn(H,rd(cut-(y-H/2)));for(let j=0;j<h;j++)for(const[a,w]of[[-18,7],[-6,3]]){const X=a+fl((H/2-j)*.45);if(X>-W/2&&X+w<W/2)R(X,y-H/2+j,w,1,'#ffffff');}}
    put(jar(W,H),0,y);if(u>0&&u<1){for(let k=0;k<17;k++)put(suds(3+fl(N.hs(k,fl(t*8))*3),1),-W/2+2+k*3.7,cut+5+N.hs(k,9)*3);}
    if(t>.5){const a=e3(sg(t,.5,.72)),z=e2(sg(t,1.52,1.8));put(squee(),Math.round(Math.sin(t*26)*(u>0&&u<1?1:0)),(u>0?cut:y-H/2-2)-22-(1-a)*80+(z?-z*150:0));}
    if(at(.36))snd('bgsd');if(at(.76)||at(1.13))snd('bgwi');if(evr(14,.76,1.5))bit(rnd(-28,28),cut+6,rnd(-30,30),rnd(-10,30),{c:['#d4ecfc','#ffffff','#a4d0f4'][fl(rnd(0,3))],s:2,T:.6});if(at(1.56)){snd('ready');}bits();
    if(t>1.55&&t<2.4){spk(-16,y-20,fl(t*12),GLS[2]);spk(14,y+8,fl(t*12)+2,GLS[2]);spk(20,y-28,fl(t*12)+1,GLS[2]);spk(-10,y+24,fl(t*12)+3,GLS[2]);}}},
  evict:{T:2.5,f(t,o){const ot=e2(sg(t,2.15,2.45))*130,y=-2-(1-bnc(sg(t,0,.3)))*90+ot+(t>.62&&t<.74?2:0),tr=sg(t,1.12,1.6);if(at(.2))snd('ctclick');
    if(t>1.3){const u=sg(t,1.3,1.5),s=Math.round(Math.sin((t-1.3)*13)*4*cl(2-t));put(hang(String(o.now),1,0),s,y+31-(1-u)*16);}
    put(card(o.id,o.r),0,y+(t>1.14&&t<1.26?-3:0));if(t<1.12)put(label(),0,y+13);
    if(t>.42){if(t<1.12){const u=e2(sg(t,.42,.62));put(notc(0,0),(t>1&&fl(t*24)&1)?1:0,y-(1-u)*100);if(t>.72)put(pin(),0,y-26-(1-e2(sg(t,.72,.84)))*50);}
      else{const p=mn(5,fl(tr*6)),a=[.1,.25,.45,.7,.95,1.2][p];for(const s of[-1,1])if(tr<1)put(notc(s,+(s*a).toFixed(2)),s*(4+tr*62),y-tr*26+tr*tr*96);const v=t-1.12;if(v<.7)put(pin(),v*40,y-26-v*110+v*v*330);}}
    if(at(.62)){snd('ctstamp');A.sh=.18;}hit(.62,0,y,32);if(at(.84)){snd('ctclank');A.sh=.12;}if(at(1.12)){snd('tear');A.sh=.15;for(let k=0;k<20;k++)bit(rnd(-4,4),y+rnd(-22,24),rnd(-70,70),rnd(-70,10),{c:[PAP[3]||'#fff2d8','#ffffff',RED[3]][fl(rnd(0,3))],s:Math.random()<.5?2:1});}if(at(1.5)){snd('coin');burst(0,y+30,10,YEL.slice(2));}bits();if(t>1.5&&t<2.1){spk(-19,y-13,fl(t*12));spk(20,y+6,fl(t*12)+2);}}},
  iou:{T:2.5,f(t,o){const i=e3(sg(t,0,.25)),ot=e2(sg(t,2.15,2.45))*140,dy=34+(1-i)*60+ot,sx=30,w=sg(t,.45,1.15),h=e3(sg(t,1.2,1.42)),s=e2(sg(t,1.48,1.6));put(desk(),0,dy);
    let nx=-10+h*(sx-9),ny=-2-(1-e3(sg(t,.12,.34)))*90-h*34+s*42+ot;const on=s>=1;if(t<1.48){put(spike(),sx,dy-24+4);}else{put(spike(),sx,dy-20);}
    if(t>.12)put(iou(o.n,fl(w*20)/20),nx,ny+(on&&t<1.68?1:0));
    if(s>0){/* the tip comes through the paper */const tp=rd(dy-42);for(let j=0;j<mx(0,rd(ny)-tp-0);j++){R(sx-2,tp+j,1,1,K);R(sx-1,tp+j,1,1,j<2?STL[4]:STL[4]);R(sx,tp+j,1,1,STL[2]);R(sx+1,tp+j,1,1,K);}R(sx-1,tp-1,2,1,K);R(sx-3,ny,6,1,'#b8946a');}
    if(t>.34&&t<1.3){const l=w<.5?[-29+w*2*34,-12]:[-26+(w-.5)*2*30,6],j=Math.sin(t*46)*3;put(pen(),nx+l[0]+20+(t<.45?(.45-t)*400:0)+(w>=1?(t-1.15)*500:0),ny+l[1]-14+(w<1&&w>0?j:0));if(evr(9,.45,1.15))snd('bgsc');}
    if(at(.3))snd('ctwipe');if(at(1.6)){snd('ctstamp');A.sh=.25;burst(sx,-2,12,['#fff2d8','#ffffff','#e8d8b0']);}hit(1.6,sx,ny,30);if(at(1.7))snd('coin');bits();}}
 };
 Object.assign(SFX,{
  bgsq(){noise(.22,{vol:.12,type:'lowpass',f:500});tone(180,.2,{vol:.14,slide:1.6});},
  bgst(){tone(240,.28,{type:'triangle',vol:.12,slide:.5});tone(300,.26,{type:'sawtooth',vol:.03,slide:.45,at:.03});},
  bgsc(){noise(.07,{vol:.07,type:'bandpass',f:2400+Math.random()*1200});},
  bgpl(){noise(.4,{vol:.12,type:'bandpass',f:3000});tone(500,.35,{vol:.05,slide:2.2});},
  bgsd(){for(let k=0;k<7;k++)tone(500+Math.random()*700,.06,{vol:.05,at:k*.05,slide:1.5});},
  bgwi(){tone(640,.3,{type:'triangle',vol:.09,slide:1.6});noise(.3,{vol:.08,type:'bandpass',f:1900});}});
 function stop(){if(!A)return;const a=A;A=null;cancelAnimationFrame(a.rq);a.el.remove();if(a.end)a.end();}
 return{on:()=>!!A,stop,
  go(k,o,end){stop();const p=$('#app'),z=SC[k];if(!z||RMO||!p){if(end)end();return false;}
   const el=document.createElement('canvas'),W=p.clientWidth,H=p.clientHeight,dp=window.devicePixelRatio||1,cs=mx(1,fl(mn(W,H)/112*dp))/dp,w=Math.ceil(W/cs)+1,h=Math.ceil(H/cs)+1;el.id='bfx';el.width=w;el.height=h;el.style.cssText=`width:${w*cs}px;height:${h*cs}px`;el.setAttribute('aria-hidden','true');p.appendChild(el);
   const a=A={k,o,end,el,c:el.getContext('2d'),t:0,dt:0,ps:[],sh:0,ox:w>>1,oy:fl(h*.47),w,h};a.c.imageSmoothingEnabled=false;el.addEventListener('click',e=>{e.stopPropagation();if(a.t>.25)stop();}); /* on the click, not the press: or the tap goes on to what lies under it */let l=performance.now();
   const fr=n=>{if(A!==a)return;const d=mn(.05,mx(0,(n-l)/1000));l=n;try{USCN.step(d);}catch(e){if(typeof errLog!=='undefined')console.error(e);stop();return;}if(A===a)a.rq=requestAnimationFrame(fr);};a.rq=requestAnimationFrame(fr);return true;},
  /* one frame of d seconds; the tests call it by hand */
  step(d){const a=A,c=a.c,z=SC[a.k];a.dt=d;a.t+=d;if(a.t>=z.T)return stop();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.clearRect(0,0,a.w,a.h);const v=mn(4,Math.ceil(mn(a.t/.05,(z.T-a.t)/.05)));if(v>0){const b=plate(a.w,a.h,v);c.drawImage(b.cv,0,a.oy-(a.h>>1));}
   for(let i=a.ps.length-1;i>=0;i--){const p=a.ps[i];p.t+=d;if(p.t>=p.T){a.ps.splice(i,1);continue;}p.vy+=p.g*d;p.x+=p.vx*d;p.y+=p.vy*d;}
   a.sh=mx(0,a.sh-d);if(a.sh>0)c.translate(fl(a.t*30)&1?1:-1,fl(a.t*22)&1?1:0);z.f(a.t,a.o);}};
})();
