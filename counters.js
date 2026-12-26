/* The counters' scenes (v1.228): what Salt, Rust, Bug Spray, Secateurs, Torch, Turpentine, Bath Plug, Earplugs and Receipt do in the jar when they are used from the bag. Pictures only: the rule is stun() in engine.js, and fx.js draws the boss grey (fxStD).
   CTR.go(k,boss) starts one, the engine calls CTR.draw(c,g,dt) over everything but the pop-ups, CTR.skin(id,h) gives fxStD the crust of salt or rust that stays on the boss while he is stunned.
   Everything is in boss cells (Q = fxBP) from the middle of the jar's rim: x right, y down, so the sky is y<0 and the jar y>0. Props are drawn from their parameters with NBK, each pose whole, and kept. Loads after boss-maestro.js (NBK) and before boot.js. */
const CTR=(()=>{const N=NBK,PI=Math.PI,M=new Map(),fl=Math.floor,mn=Math.min,mx=Math.max,rnd=(a,b)=>a+Math.random()*(b-a),e3=u=>1-(1-u)**3,cl=u=>mx(0,mn(1,u)),sg=(t,a,b)=>cl((t-a)/(b-a));
 const STL=['#2c3350','#4f5f7d','#8296b0','#b9c8d8','#f2f7fb'],GLS=['#1f6fa0','#3f9fd0','#7cc8ec','#b8ecfb','#f4ffff'],SLT=['#a99ec0','#cbc3dc','#e8e4f2','#ffffff','#ffffff'],RST=['#4a1a14','#8a3414','#c8561a','#f08a2a','#ffc060'],GRN=['#14402a','#2a7a34','#58b040','#a0dc58','#e4fa9c'],YEL=['#8a4a14','#c87f10','#f4b820','#ffdc50','#fff6b0'],RED=['#5a0f24','#9c1c2c','#dc3440','#ff6a54','#ffb89a'],BLU=['#141a48','#203c80','#2f6cc0','#5aa8ec','#b0e4ff'],RUB=['#1c1626','#3a3348','#5e566c','#8c8498','#c4bccc'],PAP=['#a8845a','#d8b888','#f0dcb4','#fff4dc','#ffffff'],ORG=['#6a240c','#b04a10','#f07a18','#ffa63c','#ffe08a'],WOD=['#3a1c12','#6b3c1c','#a06a30','#cf9a54','#f0cc8c'],K=N.OUT;
 /* a turned frame: F puts a point of the prop on the grid, I brings a cell back into the prop */
 const fra=(a,ox=0,oy=0)=>{const c=Math.cos(a),s=Math.sin(a);return{c,s,F:(x,y)=>[ox+x*c-y*s,oy+x*s+y*c],I:(i,j)=>{const x=i+.5-ox,y=j+.5-oy;return[x*c+y*s,-x*s+y*c];}};};
 const pol=(G,f,P,fn)=>N.part(G,g=>N.poly(g,P.map(p=>f.F(p[0],p[1])),(i,j)=>{const[x,y]=f.I(i,j);return fn(x,y,i,j);}));
 /* a round body along the prop's y, w0 wide (half) at y0 and w1 at y1; m may give a cell its own ramp or colour */
 const cyl=(G,f,y0,w0,y1,w1,R,m)=>pol(G,f,[[-w0,y0],[w0,y0],[w1,y1],[-w1,y1]],(x,y,i,j)=>{const w=w0+(w1-w0)*cl((y-y0)/(y1-y0)),n=mx(-1,mn(1,x/w)),v=N.lit(n*f.c,n*f.s,Math.sqrt(1-n*n)),q=m&&m(x,y,n,i,j);return typeof q==='string'?q:N.shade(q||R,v,i,j,.3);});
 const pose=(k,w,h,fn)=>N.memo(M,k,()=>{const G=N.grid(w,h);fn(G);return N.bake(G);},400);
 const rows=(k,s,P)=>N.memo(M,'r'+k,()=>{const L=s.split('/'),w=mx(...L.map(r=>r.length)),G=N.grid(w,L.length,w>>1,L.length-1);L.forEach((r,y)=>{for(let x=0;x<r.length;x++)if(P[r[x]])N.put(G,x-(w>>1),y-L.length+1,P[r[x]]);});return N.bake(G);},400);
 /* ---- the props ---- */
 const shaker=a=>pose('sh'+a,72,72,G=>{const f=fra(a);
  cyl(G,f,-5,8.6,17,11,GLS,(x,y,n,i,j)=>Math.abs(n)>.84||y>15?BLU.slice(1):j>(f.c<0?-3:3)-(fl(i/4)%2)?SLT:n<-.5&&n>-.72?'#ffffff':GLS);
  cyl(G,f,-10,9.4,-4,9.4,STL,(x,y)=>y>-7.4&&y<-6.4?STL[1]:0);
  pol(G,f,[[-9,-10],[-8,-14],[-5,-17],[0,-18],[5,-17],[8,-14],[9,-10]],(x,y,i,j)=>{for(const[p,q]of[[-5,-12.5],[0,-12.5],[5,-12.5],[-2.6,-15.4],[2.6,-15.4]])if(Math.abs(x-p)<.8&&Math.abs(y-q)<.8)return K;const u=x/9,v=(y+10)/9;return N.shade(STL,N.lit(u*f.c-v*f.s,u*f.s+v*f.c,Math.sqrt(mx(0,1-u*u-v*v))),i,j,.3);});});
 const bolt=ph=>pose('bo'+ph,30,60,G=>{const f=fra(0,0,-26),rs=(x,y)=>N.hs(fl(x/2)+40,fl(y/2)+90)<(y-4)/30;
  pol(G,f,[[-4.6,11],[4.6,11],[4.6,46],[0,51],[-4.6,46]],(x,y,i,j)=>{const d=(((y+x*.45-ph*1.25)%5)+5)%5,n=x/4.6,v=N.lit(n,0,Math.sqrt(mx(0,1-n*n)));return d<1.1?RST[0]:N.shade(rs(x,y)?RST.slice(0,4):STL,v+(d<2.2?.18:-.05),i,j,.3);});
  pol(G,f,[[-11,8],[11,8],[12,10],[11,12.4],[-11,12.4],[-12,10]],(x,y,i,j)=>N.shade(rs(x,y+6)?RST.slice(0,4):STL,.75-(x+11)/34-(y>10.6?.25:0),i,j,.3));
  pol(G,f,[[-8.6,0],[8.6,0],[9.4,1.4],[9.4,8],[-9.4,8],[-9.4,1.4]],(x,y,i,j)=>{const p=ph*1.6,E=[-9.4,-9.4+p*2.3/1.6*1.2,-2.4+p*1.4,6+p*.8];let z=0;for(let k=1;k<4;k++)if(x>=E[k])z=k;return Math.abs(x-E[z])<.6&&z?STL[0]:y<1.6?STL[4]:N.shade(rs(x,y+9)?RST.slice(0,4):STL,[.55,.88,.6,.3][z],i,j,.2);});});
 const can=(a,pr)=>pose('ca'+a+pr,72,76,G=>{const f=fra(a,-2,4);
  cyl(G,f,-24-(pr?0:2),2.6,-18,2.6,SLT,(x,y,n)=>x>.8&&y>-23&&y<-21-(pr?0:1)?K:0);
  cyl(G,f,-19,4.4,-15,5,STL);cyl(G,f,-15,6,-10,10.4,STL);
  cyl(G,f,-10,10.8,20,10.8,YEL,(x,y,n,i,j)=>{if(y<-6.4||y>16)return GRN;if(y<-5.4||y>15)return GRN[0];const X=x,Y=y-4.4;if(Math.abs(X)<1&&Y>-3&&Y<6)return K;if(X*X/16+(Y-1.5)*(Y-1.5)/27<1)return X<0?RED[3]:RED[2];if(X*X/7+(Y+4.6)*(Y+4.6)/5<1)return K;const q=Math.abs(X);if(q>3&&q<7.4&&[-1.6,1.6,4.8].some(k=>Math.abs(Y-k-(q-4)*(k-1)*.18)<.55))return K;if(Y<-5.6&&Y>-8.4&&Math.abs(q-1.2-(-5.6-Y)*.6)<.6)return K;return 0;});});
 const puff=(r,p,fd)=>pose('pu'+r+'_'+p+'_'+fd,44,44,G=>{const q=[r+1.5,r,r*.62][p],ox=p>1?-r*.24:0,oy=p>1?-r*.3:0;for(let j=-21;j<22;j++)for(let i=-21;i<22;i++){const d=1-Math.hypot(i+.5-ox,j+.5-oy)/q;if(d<=0||N.by(i,j)<fd||p>1&&d<.22&&N.by(i,j)>d*4.5)continue;N.put(G,i,j,p>1?(d>.55?'#e4fa9c':'#b8e868'):p?(i*.4+j>r*.5?'#58b040':'#86cc4c'):'#2a7a34');}});
 const secs=(a,o)=>pose('se'+a+'_'+o,116,116,G=>{const Z=1.3,hf=s=>{const f0=fra(a+s*o,0,0),f={c:f0.c,s:f0.s,F:(x,y)=>f0.F(x*Z,y*Z),I:(i,j)=>f0.I(i,j).map(v=>v/Z)},hd=[[s*1,2],[s*-5,10],[s*-7.4,18],[s*-6.4,29]].map(p=>[...f.F(p[0],p[1]),3.4]);
    N.part(G,g=>N.chain(g,hd,(i,j,t,n)=>t>.94?GRN[1]:t<.1?STL[1]:N.shade(GRN,.62+n*(f.s>0?-.4:.4)*(1),i,j,.3)));
    pol(G,f,s>0?[[-3,3],[-5.4,-6],[-5.6,-15],[-3.4,-23],[1.6,-31],[2.4,-18],[2.6,2]]:[[3,3],[6.4,-5],[7.6,-13],[6.4,-20],[3,-26],[1.4,-24],[3,-17],[2.4,-9],[-1.6,-2]],(x,y,i,j)=>{if(s>0&&x>1)return STL[4];if(s<0&&x<2.8&&y<-7)return STL[1];const r=N.hs(fl(x/2)+9,fl(y/2)+s*7)>.9&&y>-16;return r?RST[2]:N.shade(STL,s>0?.68-(x+5)*.05:.5-(x-3)*.06,i,j,.4);});};hf(-1);hf(1);
   N.part(G,g=>N.disc(g,0,0,4.4,(i,j,u,v,w)=>Math.hypot(u,v)<.3?YEL[0]:N.shade(YEL,N.lit(u,v,w),i,j,.3)));});
 const lamp=(a,on)=>pose('la'+a+on,92,92,G=>{const f=fra(a);
  cyl(G,f,-6,6,18,5.4,BLU,(x,y)=>y>13?STL:y>-1&&y<1?BLU[0]:y>5&&y<12&&fl(y)%2?BLU[1]:0);
  cyl(G,f,-15,11.4,-6,6.4,STL);cyl(G,f,-19,12,-15,12,STL,(x,y)=>y<-18?STL[4]:0);
  pol(G,f,[[-11,-19],[-9,-21.6],[-4,-23],[4,-23],[9,-21.6],[11,-19]],(x,y,i,j)=>on?(Math.abs(x)<5?'#ffffff':x<0?'#fff6b0':'#ffdc50'):N.shade(GLS,.5-x*.04,i,j,.3));
  pol(G,f,[[-2,2],[2,2],[2,6],[-2,6]],(x,y)=>on?(y<4?RED[4]:RED[3]):RED[1]);});
 const tin=a=>pose('ti'+a,76,76,G=>{const f=fra(a);
  N.part(G,g=>{N.poly(g,[[-3,-17],[8,-17],[8,-22],[-3,-22]].map(p=>f.F(...p)),STL[2]);});pol(G,f,[[-.5,-17],[5.6,-17],[5.6,-19.6],[-.5,-19.6]],()=>K);
  cyl(G,f,-20,2.8,-15,2.8,STL);
  pol(G,f,[[-12,-15],[12,-15],[12,17],[-12,17]],(x,y,i,j)=>{const e=x<-10?.92:x>9?.14:x>5?.38:.62;if(y<-12||y>13.6)return N.shade(STL,e,i,j,.2);const Y=y+8;if(Y>0&&Y<16&&Math.abs(x)<[2,3.4,2.8,4.6,3.8,6,5,7][mn(7,fl(Y/2))]*.95)return x<0?GRN[2]:GRN[1];if(Y>=16&&Y<19&&Math.abs(x)<1.4)return WOD[1];return N.shade(YEL,e,i,j,.2);});});
 const RAG=[[[-13,-3],[-8,-8],[-2,-6],[5,-9],[12,-6],[14,1],[10,4],[12,8],[4,7],[-1,10],[-7,7],[-14,8],[-12,2]],[[-14,-5],[-7,-7],[0,-9],[7,-7],[13,-8],[12,-1],[14,5],[7,6],[3,10],[-3,7],[-9,9],[-13,4],[-11,-1]],[[-12,-7],[-5,-6],[2,-9],[8,-6],[14,-3],[11,3],[13,9],[6,8],[0,6],[-5,10],[-12,7],[-14,1]]];
 const rag=(p,d,c)=>pose('ra'+p+d+c,40,30,G=>{pol(G,fra(0),RAG[p],(x,y,i,j)=>{const w=Math.sin(x*.5+y*.25+p*2.1);for(let k=0;k<d*2;k++)if(Math.hypot(x-(N.hs(k,p)*18-9),(y-(N.hs(k,p+7)*10-5))*1.2)<2.2+N.hs(k,3)*1.4)return FILM[c][1+k%(FILM[c].length-1)];const q=(((i+40)%7)<2)+(((j+40)%7)<2);return N.shade(q===2?BLU.slice(1,4):q?['#5a7ab8','#8fb4e4','#c4def8']:SLT.slice(0,4),.62+w*.34-y*.02,i,j,.3);});});
 const stopper=pose.bind(0,'plug',44,40,G=>{const f=fra(0,0,2);N.part(G,g=>N.ell(g,0,-9,5.6,6,(i,j,u,v,w)=>{const d=Math.hypot(u,v);return d<.52?null:N.shade(YEL,.6-u*.35-v*.35,i,j,.3);}));cyl(G,f,-7,3.4,-2,3.8,YEL);cyl(G,f,6,10,14,8.4,RUB);cyl(G,f,-2,14,1,17,RUB);cyl(G,f,1,17,6,16,RUB,(x,y,n)=>y>4.4?RUB[0]:0);});
 const link=p=>rows('lk'+p,p?'.kkk./kwsgk/kskgk/kskgk/ksggk/.kkk.':'.kk./ksgk/ksgk/ksgk/.kk.',{k:K,w:STL[4],s:STL[3],g:STL[1]});
 const ear=s=>pose('ea'+s,84,44,G=>{const f=fra(s*PI/2,s*-4,0);cyl(G,f,16,3.4,34,3,BLU);cyl(G,f,-14,3.6,17,3.6,ORG.slice(0,4));for(const[y,w]of[[14,14],[4,12],[-6,9.6]])pol(G,f,[[-3.6,y-8],[-w*.62,y-6],[-w*.9,y-2.6],[-w,y],[-w+1.4,y+1.6],[w-1.4,y+1.6],[w,y],[w*.9,y-2.6],[w*.62,y-6],[3.6,y-8]],(x,q,i,j)=>{const n=x/w,m=(q-y)/9;return q>y+.2?ORG[0]:N.shade(ORG,N.lit(n*f.c-m*f.s*.5,n*f.s+m*f.c*.5,Math.sqrt(mx(0,1-n*n))),i,j,.3);});N.part(G,g=>{const[a,b]=f.F(0,-17);N.disc(g,a,b,5.4,(i,j,u,v,w)=>N.shade(ORG,N.lit(u,v,w),i,j,.3));});});
 const till=ph=>pose('tl'+ph,76,24,G=>{const f=fra(0);N.part(G,g=>N.rect(g,-31,-2,62,4,(i,j)=>j<1?STL[3]:STL[1]));N.part(G,g=>N.rect(g,-26,-7,52,14,(i,j,w,h)=>{const v=j/h,s=((i*0+j+ph*2)%7)===0&&v>.2;return i>=w-2?PAP[1]:s?PAP[1]:N.shade(PAP.slice(1),1-v*.95,i-26,j-7,.4);}));for(const s of[-1,1])N.part(G,g=>N.ell(g,s*28,0,3,8.4,(i,j,u,v)=>N.shade(WOD,.6-u*.2-v*.4,i,j,.3)));});
 const stamp=pose.bind(0,'stamp',44,50,G=>{const f=fra(0,0,-2);cyl(G,f,-4,3,8,4.6,WOD);N.part(G,g=>N.ell(g,0,-11,7,7,(i,j,u,v,w)=>N.shade(WOD,N.lit(u,v,w),i,j,.4)));pol(G,f,[[-14,8],[14,8],[17,12],[17,17],[-17,17],[-17,12]],(x,y,i,j)=>N.shade(WOD,y<11?.9:.55-x*.014,i,j,.3));pol(G,f,[[-17,17],[17,17],[17,20.6],[-17,20.6]],(x,y)=>y<18.4?RED[2]:RED[1]);});
 const BUG=[rows.bind(0,'b0','...x..x...x...../..x...x....x..../...x..x...x...../...kkkkkkkk.xx./.kkwlkwlkwlkkx.x/kwllGkllGklGkRk./kGllGkllGkGGkRk./kGGGgkGGgkGgkrk./.kkggkggkggkkk../...kkkkkkk.....',{k:K,x:'#e8d0ff',g:'#4c2a86',G:'#7a48c0',l:'#b98cf0',w:'#eadcff',R:RED[3],r:RED[1]}),rows.bind(0,'b1','....x..x..x...../.....x..x..x..../....x..x..x...../...kkkkkkkk.xx./.kkwlkwlkwlkkx.x/kwllGkllGklGkRk./kGllGkllGkGGkRk./kGGGgkGGgkGgkrk./.kkggkggkggkkk../...kkkkkkk.....',{k:K,x:'#e8d0ff',g:'#4c2a86',G:'#7a48c0',l:'#b98cf0',w:'#eadcff',R:RED[3],r:RED[1]})];
 const NOTE=[rows.bind(0,'n0','...kkkk../...kyyyk./...kykyyk/...kykkyk/...kyk.kk/.kkkyk.../kYyyyk.../kyyyyk.../.kyyk..../..kk.....',{k:K,y:YEL[2],Y:YEL[4]}),rows.bind(0,'n1','...kkkkkkkk/...kyyyyyyk/...kykkkkyk/...kyk..kyk/...kyk..kyk/.kkkykkkkyk/kYyyykYyyyk/kyyyykyyyyk/.kkkk.kkkk.',{k:K,y:YEL[2],Y:YEL[4]})];
 const FILM={paint:['#5a0f24','#e23b4e','#2f6cc0','#f4b820','#58b040','#b9508c'],slick:['#07040c','#120c1c','#221a34','#3a3058','#120c1c'],sticky:['#6a3006','#b8640c','#e8940f','#f8bc38','#d27c0c']};
 /* ---- drawing ---- */
 let A=null,S=null,V=null;
 const put=(b,x,y,al)=>N.draw(A.c,b,A.ox+Math.round(x),A.oy+Math.round(y),1,al),R=(x,y,w,h,col)=>{A.c.fillStyle=col;A.c.fillRect(A.ox+Math.round(x),A.oy+Math.round(y),Math.round(w),Math.round(h));};
 const bit=(x,y,vx,vy,o)=>A.ps.push(Object.assign({x,y,vx,vy,g:150,t:0,T:1,c:'#fff',s:1},o)),bits=n=>{for(const p of A.ps)if((p.z||0)===n&&p.t>=0){const c=p.t>p.T*.75&&p.d?p.d:p.c;if(p.b)put(p.b(p),p.x,p.y,p.t>p.T-.25?.5:1);else R(p.x,p.y,p.s,p.s,c);}};
 const at=(t)=>A.t>=t&&A.t-A.dt<t,every=(n,a,b)=>A.t>=a&&A.t<b&&fl(A.t*n)!==fl((A.t-A.dt)*n),boom=(x,y,n=3,c='#fff6b0')=>{for(let k=1;k<=n;k++)for(const[a,b]of k<n-1?[[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]]:[[1,0],[-1,0],[0,1],[0,-1]])R(x+a*k*2.4,y+b*k*2.4,k<n?2:1,k<n?2:1,k<2?'#ffffff':c);};
 const tq=()=>fl(A.t*12)/12;
 const SC={
  salt:{T:2.5,f(t){const u=sg(t,0,.35),v=sg(t,2,2.4),q=tq(),sk=t>.5&&t<1.8,k=Math.sin(q*2*PI*3),a=-(.5+1.75*e3(u)).toFixed(1)+0,x=Math.round((A.jw-14)*(1-2*sg(t,.5,1.8)))+(sk?k*2:0),y=A.st+16-(1-e3(u))*40-v*v*60+(sk?Math.abs(k)*-4:0);
    if(sk&&every(30,.5,1.8)){const f=fra(+a),[p,r]=f.F(0,-18);for(let i=0;i<9;i++)bit(x+p+rnd(-5,3),y+r+rnd(-3,3),rnd(-60,14),rnd(0,50),{g:170,T:2,s:Math.random()<.3?2:1,c:Math.random()<.25?SLT[1]:'#ffffff',fy:-1-rnd(0,3),h:1});}
    if(at(.52))snd('ctsalt');bits(0);
    if(t>.8){const n=e3(sg(t,.8,1.8)),o=sg(t,2.05,2.5);for(let i=-A.jw;i<A.jw;i++){const h=fl(n*(3.2+2.6*Math.sin(i*.13+1)*Math.sin(i*.05)+N.hs(i,3)*1.6)*(1-Math.abs(i-2)/A.jw*.4));for(let j=0;j<h;j++)if(N.by(i,j)>=o)R(i,-1-j,1,1,j===h-1?'#ffffff':j?SLT[2]:SLT[0]);}}
    put(shaker(+a),x,y);}},
  rust:{T:2.5,f(t){const D=-10,end=t>1.35,o=sg(t,2.05,2.5);
    const w=e3(sg(t,.35,1.5))*A.jw;for(const s of[-1,1])for(let i=0;i<w*.95;i++){const x=s*(A.jw*.68)+i*(i%2?1:-1)*.5;if(Math.abs(x)>A.jw+1)continue;const h=1+fl(N.hs(fl(x),s)*3.4*(1-i/w));for(let j=0;j<h;j++)if(N.by(fl(x),j)>=o)R(x,-1+j,1,1,RST[1+fl(N.hs(fl(x)*3,j)*3.4)]);}
    bits(0);const c=A.c;c.save();c.beginPath();c.rect(0,0,V.width,A.oy);c.clip();
    [-1,1].forEach((s,n)=>{const l=n*.12,u=sg(t,l,.3+l),d=sg(t,.3+l,1.35),x=s*fl(A.jw*.68),y=t<.3+l?A.st-50+(u*u)*(50-A.st+D-24):D-24+fl(d*24),ph=t>.3+l&&!end?fl(t*12)%4:0;put(bolt(ph),x+(end&&t<1.5?fl(t*24)%2:0),y,t>2.2?.5:1);});c.restore();
    if(at(.3)||at(.42))snd('ctclank');if(every(8,.45,1.3))snd('ctscrew');if(at(1.36)){snd('ctseize');A.shake=1;}
    if(every(24,.45,1.9))for(const s of[-1,1])bit(s*A.jw*.68+rnd(-9,9),rnd(-14,-2),rnd(-26,26),rnd(-40,-6),{T:.8,c:RST[2+fl(rnd(0,3))],d:RST[1],s:Math.random()<.4?2:1});
    if(end&&t<1.55)for(const s of[-1,1])boom(s*A.jw*.68,-26,4,RST[4]);}},
  spray:{T:2.8,f(t){const u=e3(sg(t,0,.25)),v=sg(t,2.2,2.6),pr=t>.7&&t<1.75?1:0,rt=t>.25&&t<.65?(fl(t*14)%2?2:-2):0,x=-A.jw+10-(1-u)*46-v*v*60,y=-22+rt*1.4,f=fra(.3,-2,4),[p,q]=f.F(3,-22);
    if(at(.27)||at(.45))snd('ctrattle');if(at(.7))snd('ctspray');
    if(every(15,.7,1.75))A.pf.push({x:x+p+4,y:y+q,vx:rnd(58,120),vy:rnd(-26,16),t:0,r:rnd(9,14)});
    for(const b of A.pf){b.t+=A.dt;b.d=0;const d=Math.exp(-b.t*1.5);b.x+=b.vx*d*A.dt;b.y+=b.vy*d*A.dt;const r=mx(3,Math.round(b.r*mn(1,.25+b.t*1.9))),fd=b.t<1?0:fl(sg(b.t,1,1.6)*6)/6;if(fd<1)b.d=[r,fd];}for(const p of[0,1,2])for(const b of A.pf)if(b.d)put(puff(b.d[0],p,b.d[1]),b.x,b.y);
    if(pr)for(let i=0;i<10;i++)R(x+p+2+i*2,y+q-(i>>2)+(fl(t*24)+i)%2,2,1+(i>>1),i%2?'#e4fa9c':'#b4e468');
    if(every(8,1,1.9)){const X=rnd(-A.jw+18,A.jw-8);bit(X,rnd(A.st+16,-26),rnd(-8,8),rnd(-14,6),{T:mx(.4,2.75-t),fy:-1,h:.25,z:1,g:190,b:q=>BUG[q.y>-2&&q.t>1.1?0:fl(q.t*9)%2]()});}
    bits(1);put(can(.3,pr),x,y);}},
  snip:{T:2.4,f(t){const wb=A.boss==='web',H=-A.st+6;if(!A.sr){A.sr=[];for(let i=0;i<11;i++)A.sr.push({x:-A.jw+8+i*(A.jw*2-16)/10,w:2,c:-20-fl(rnd(0,14)),ph:rnd(0,6)});}
    const C=[[.62,-A.jw*.45],[1.22,A.jw*.4]];
    for(const s of A.sr){const ct=C[s.x<-2?0:1][0]+Math.abs(s.x-C[s.x<-2?0:1][1])*.004,d=t-ct,gr=e3(sg(t,0,.3)),top=A.st-6,col=wb?['#b9a4e8','#ffffff']:['#5c3a1c','#a8743a'];
     const ln=(y0,y1,dx,dy,cu)=>{for(let y=fl(y0);y<y1;y++){const x=s.x+Math.sin(y*.17+s.ph)*(wb?1.4:3)+dx+(cu?Math.sin(y*.5+t*9)*cu:0);R(x,y+dy,s.w+2,1,K);R(x+1,y+dy,s.w,1,col[(y+fl(s.ph))%4?1:0]);if(!wb&&fl(y+s.ph)%13===6)R(x+s.w,y+dy-1,2,2,GRN[3]);}};
     if(d<0)ln(top,top+(0-top)*gr,0,0,0);else{const up=top-s.c;ln(top,s.c-e3(cl(d*2))*(s.c-top),0,0,1.4);const fy=d*d*130;if(fy<150)ln(s.c+fy*.25,0,d*(s.x<0?-6:6),fy,mn(3,d*8));}}
    const k=t<.92?0:1,[c0,cx]=C[k],b=t-c0,p0=k?C[0]:[0,A.hw+50],u=e3(sg(t,k?.92:0,c0-.08)),x=p0[1]+(cx-p0[1])*u+(t>1.6?sg(t,1.7,2.2)**2*110:0),y=mx(-38,A.st+20)+(k?4:0)-(k?Math.sin(u*PI)*8:0),o=b<-.08?.55:b<0?.3:b<.22?.04:k?.3:.42;
    put(secs(-1.15,o),x+14,y+6);if(b>=0&&b<.16){for(let i=0;i<34;i++)R(cx-20+i-4,y+2-fl(i*.42)+6,2,1,i%5?'#ffffff':'#b0e4ff');}
    if(at(C[0][0])||at(C[1][0])){snd('ctsnip');for(let i=0;i<12;i++)bit(cx+rnd(-12,12),y+rnd(-4,4),rnd(-50,50),rnd(-50,0),{T:.6,c:wb?'#e4ecfa':'#a8743a',d:'#8f98b8'});}bits(0);}},
  torch:{T:2.7,f(t){const u=e3(sg(t,0,.3)),v=sg(t,2.3,2.7),on=t>.42&&t<2.25&&!(t>.5&&t<.56),q=tq(),sw=sg(q,.6,1.35),s2=sg(q,1.5,2.05),es=x=>x*x*(3-2*x),a=+(.12+es(sw)*1.24-es(s2)*.8).toFixed(2),x=-A.jw+4,y=8+(1-u)*60+v*v*70,f=fra(a,x,y),[lx,ly]=f.F(0,-22);
    if(at(.42)||at(2.25))snd('ctclick');
    const y0=-A.oy,y1=V.height-A.oy,X0=-A.ox,X1=V.width-A.ox,dm=t<.42?sg(t,.1,.4)*.5:on?.5:t<2.25?.5:.5*(1-v);
    const wdg=h=>{const w=11*h/.26,e=w+500*Math.tan(h),P=[f.F(-w,-21),f.F(w,-21),f.F(e,-521),f.F(-e,-521)];return y=>{let p=1e9,q=-1e9;for(let n=0;n<4;n++){const[a,b]=P[n],[c,d]=P[(n+1)%4];if((b<=y+.5)!==(d<=y+.5)){const x=a+(y+.5-b)/(d-b)*(c-a);if(x<p)p=x;if(x>q)q=x;}}p=mx(X0,Math.round(p));q=mn(X1,Math.round(q));return q>p?[p,q]:null;};},B3=[wdg(.26),wdg(.17),wdg(.07)];
    const c=A.c;c.save();c.beginPath();c.rect(0,0,V.width,V.height);for(const q of A.hud)c.rect(A.ox+q[0],A.oy+q[1],q[2],q[3]);c.clip('evenodd');const dim=`rgba(10,6,28,${(fl(dm*8)/8).toFixed(3)})`;
    for(let y=y0;y<y1;y++){const s=on?B3[0](y):null;if(dm>0){if(s){R(X0,y,s[0]-X0,1,dim);R(s[1],y,X1-s[1],1,dim);}else R(X0,y,X1-X0,1,dim);}if(s){R(s[0],y,s[1]-s[0],1,'rgba(255,214,90,.26)');const m=B3[1](y);if(m)R(m[0],y,m[1]-m[0],1,'rgba(255,240,150,.24)');const n=B3[2](y);if(n)R(n[0],y,n[1]-n[0],1,'rgba(255,255,220,.26)');}}
    c.restore();if(on)for(let i=0;i<16;i++){const d=24+N.hs(i,1)*78,b=a+(N.hs(i,2)-.5)*.4,px=lx+Math.sin(b)*d,py=ly-Math.cos(b)*d+Math.sin(q*3+i)*2;if(fl(q*6+i)%3)R(px,py,1,1,'#fffbe0');}
    put(lamp(a,on?1:0),x,y);if(t>.42&&t<.5)boom(lx,ly,5);}},
  turp:{T:2.8,f(t){const W=A.hw,H=-A.st-1,bs=A.boss;if(!A.fm){const cv=document.createElement('canvas');cv.width=W*2;cv.height=H;const x=cv.getContext('2d'),P=FILM[bs]||FILM.slick,n=bs==='paint'?5:3;
      for(let k=0;k<n;k++){const col=bs==='paint'?P[k+1]:P[k===0?1:k===1?2:4],base=H*(.72-k*(.56/n)),lt=N.mix(col,'#ffffff',bs==='slick'?.35:.5),dk=N.mix(col,'#140a20',.4);let i=-fl(rnd(0,6));while(i<W*2){const w=fl(rnd(4,10)),l=mn(H-2,base+rnd(-H*.1,H*.26)),gp=fl(rnd(2,6));
        for(let a=0;a<w+gp;a++){const X=i+a,e=a<w?l-(((a+.5)/w*2-1)**2)*w*.55:base-H*.12-Math.sin((a-w+.5)/gp*PI)*3,Y=fl(e);if(X<0||X>=W*2)continue;x.fillStyle=col;x.fillRect(X,0,1,Y);x.fillStyle=dk;x.fillRect(X,Y-1,1,1);if(a<w){if(a===w-1)x.fillRect(X,fl(base-H*.1),1,mx(0,Y-fl(base-H*.1)));if(a===1&&w>4){x.fillStyle=lt;x.fillRect(X,fl(base-H*.12),1,mx(0,Y-fl(base-H*.12)-3));x.fillRect(X+1,Y-6,1,3);}}}i+=w+gp;}}
      A.fm={cv,x};}
    const a=+(-(2.05*e3(sg(t,.05,.32))-1.4*sg(t,.75,.95))).toFixed(1),tx=-W*.5+10,ty=A.st+15-(1-e3(sg(t,0,.3)))*44-sg(t,.75,1.05)**2*60;
    const u=sg(t,.75,2.15),rw=4,k=mn(rw-.001,u*rw),r=fl(k),fu=k-r,es=fu*fu*(3-2*fu),X=(r%2?1-es*2:-1+es*2)*(W-10),ry=-H+5+(r+es*.35)*(H-6)/(rw-.6),gx=t<.75?tx-6:X,gy=t<.75?-H+16+(1-e3(sg(t,.2,.45)))*-50:ry+sg(t,2.15,2.6)**2*140;
    const c=A.c,sm=c.imageSmoothingEnabled;if(t>.75&&t<2.2){const x=A.fm.x,ax=gx+W,ay=gy+H;for(let j=-14;j<15;j++){const w=fl(16*Math.sqrt(1-(j/15)**2));x.clearRect(Math.round(ax)-w,Math.round(ay)+j,w*2,1);if(A.lx!=null){x.clearRect(mn(ax,A.lx)|0,Math.round(ay)+j,Math.abs(ax-A.lx)|0,1);}}A.lx=ax;}
    if(t<2.3){c.imageSmoothingEnabled=false;c.globalAlpha=fl(sg(t,0,.25)*4)/4*(t>2.15?.5:1);c.drawImage(A.fm.cv,A.ox-W,A.oy-H-1);c.globalAlpha=1;c.imageSmoothingEnabled=sm;}
    if(t>.3&&t<.76){const f=fra(a,tx,ty),[p,q]=f.F(0,-20);for(let y=fl(q);y<gy-4;y++){const w=1+(fl(y-A.t*60)%7<3?1:0);R(p-w,y,w*2+1,1,'#7cc8ec');R(p-w,y,1,1,'#f4ffff');}if(every(20,.3,.76))bit(p+rnd(-3,3),gy-5,rnd(-40,40),rnd(-50,-10),{T:.4,c:'#b8ecfb'});}
    if(at(.3))snd('ctglug');if(at(.78)||at(1.12)||at(1.48)||at(1.82))snd('ctwipe');
    if(t>.75){for(let i=0;i<7;i++){const T0=1+i*.2;if(t>T0&&t<T0+.5){const X=-W+14+N.hs(i,8)*(W*2-28),Y=-H+8+(i%4)*(H-14)/3.4;boom(X,Y,[2,3,4,3,2][mn(4,fl((t-T0)*10))],'#b8ecfb');}}}
    bits(0);if(t<1.1)put(tin(a),tx,ty);if(t>.2)put(rag(fl(t*9)%3,mn(4,1+fl(u*4))*(t>.75?1:0),bs in FILM?bs:'slick'),gx,gy);}},
  plug:{T:2.9,f(t){const B=A.bt,jw=A.jw,fy=fl(B*.34),u=sg(t,.75,2.45),lv=fy+(B-fy)*(u*u*.5+u*.5),up=e3(sg(t,0,.25)),dp=mn(B-lv,sg(t,.7,1.2)*26*(1-u*.4)),c=A.c,q=fl(t*12),al=fl(up*4)/4;
    const sf=x=>lv+dp*Math.exp(-Math.abs(x)/(jw*.2))+Math.sin(x*.22+t*8)*(1-u)*.9;
    if(u<1){c.save();c.beginPath();c.rect(A.ox-jw,A.oy,jw*2,B);c.clip();c.globalAlpha=al;for(let x=-jw-1;x<=jw;x++){const y=Math.round(sf(x));if(y>=B)continue;R(x,y,1,B-y+1,'rgba(40,120,200,.42)');R(x,y+5+(x&1),1,B-y,'rgba(24,70,160,.22)');R(x,y,1,1,'#f4ffff');R(x,y+1,1,1,'#8fdcf8');if(N.hs(x,q>>1)>.86)R(x,y-1,1,1,'#ffffff');}
     if(t>.7)for(let y=fl(lv+2);y<B;y+=1){const d=(y-lv)/(B-lv+.01),w=2+(1-d)**2*jw*.5*mn(1,sg(t,.7,1.2)*1.4);for(const o of[0,2.1,4.2]){const an=y*.32-t*15+o,x=Math.sin(an)*w;if(Math.cos(an)>-.25)R(x-1,y,3,1,Math.cos(an)>.45?'#f4ffff':'#7cc8ec');}}c.globalAlpha=1;c.restore();}
    if(every(26,.8,2.4))for(let i=0;i<2;i++){const x=rnd(-jw*.7,jw*.7);bit(x,sf(x),-x*1.4,rnd(-34,-10),{T:.5,g:120,c:'#f4ffff',d:'#7cc8ec'});}
    const tug=t<.3?0:t<.42?-2:t<.52?0:t<.62?-3:0,yk=sg(t,.62,1.15),py=B-14+tug-yk*yk*(B-A.st+70);
    if(t<1.2){for(let y=py-14,i=0;y>A.st-30&&i<80;y-=4,i++)put(link(i%2),(yk>0?Math.sin(y*.09+t*22)*2.2*(1-yk):0),y);put(stopper(),0,py,al);if(every(30,.66,1.1))for(let i=0;i<3;i++)bit(rnd(-14,14),py+12,rnd(-34,34),rnd(-10,40),{T:.8,g:180,c:'#8fdcf8',d:'#3f9fd0',s:Math.random()<.4?2:1});}
    if(at(.3)||at(.52))snd('ctclank');if(at(.64))snd('ctpop');if(at(.85))snd('ctdrain');if(at(2.42))snd('ctglug');
    if(t>2.4&&t<2.75){const k=fl((t-2.4)*12);for(const s of[-1,1]){R(s*(3+k*3),B-3-k,2,2,'#8fdcf8');R(s*(1+k*2),B-6-k*2,1,1,'#f4ffff');}}bits(0);}},
  ears:{T:2.6,f(t){const X=mn(31,A.jw-16),Y=mx(A.st+22,-34),u=sg(t,.45,.68),v=sg(t,2.15,2.55),x=X+(1-u*u)*(A.hw+20)+v*v*(A.hw+30)-(t>.68&&t<.78?2:0),c=A.c,q=fl(t*12);
    const lim=t<.68?999:X-20;for(let i=0;i<5;i++){const r0=((t*46+i*15)%75);if(t>.68&&r0<(t-.68)*46-4&&t>1.1)continue;const r=fl(r0);if(t>1.25||r<5)continue;const L=t<.68?1:0;for(let a=-52;a<=52;a+=2)for(const s of[-1,1]){const an=a*PI/180,px=s*Math.cos(an)*r,py=Y+Math.sin(an)*r*.8;if(Math.abs(px)>lim||py>-2||py<A.st-4)continue;if(!L&&N.hs(a+r,s+q)<sg(t,.68,1.25))continue;R(px,py,2,2,i%2?'#ffdc50':'#fff6b0');}}
    if(t>.68&&every(20,.68,1.2))for(const s of[-1,1])bit(s*(X-22),Y+rnd(-14,14),-s*rnd(6,40),rnd(-24,10),{T:.7,c:'#ffdc50',d:'#8a4a14'});
    if(at(.66)){snd('ctpop');A.shake=1;for(let i=0;i<7;i++)bit(rnd(-18,18),Y+rnd(-14,6),rnd(-26,26),rnd(-60,-20),{T:1.75,g:170,fy:0,h:.35,z:1,b:((n)=>()=>NOTE[n]())(i%2)});}if(every(6,.05,.6))snd('ctnote');if(at(1.35))snd('ctthud');
    const sag=16+(t>.68?Math.max(0,1-(t-.68)*3)*Math.sin(t*40)*4:4);let ly=null;const x1=x+29;for(let i=-fl(x1);i<=x1;i++){const y=Y+sag*(1-(i/x1)**2)*1.6+(Math.abs(i)>x+20?0:0),y0=ly==null?y:ly;R(i,mn(y,y0)-1,1,Math.abs(y-y0)+4,K);ly=y;}ly=null;for(let i=-fl(x1);i<=x1;i++){const y=Y+sag*(1-(i/x1)**2)*1.6,y0=ly==null?y:ly;R(i,mn(y,y0),1,Math.abs(y-y0)+2,BLU[2]);R(i,mn(y,y0),1,1,BLU[4]);ly=y;}
    bits(0);bits(1);put(ear(1),-x,Y);put(ear(-1),x,Y);if(t>.66&&t<.84)for(const s of[-1,1])boom(s*(X-24),Y,fl((t-.66)*24)+2);}},
  rcpt:{T:2.8,f(t){const y0=A.st+4,B=A.bt+4,u=e3(sg(t,0,.22)),v=sg(t,2,2.4),W=25,L=B-y0,pl=fl(sg(t,.25,1.15)*L/6)*6,ry=y0-(1-u)*30-v*v*40,fa=t>1.95?(t-1.95)**2*620:0,q=fl(t*24);
    if(every(11,.27,1.12))snd('ctprint');
    if(pl>0){const c=A.c;for(let y=0;y<pl;y+=1){const Y=y0+y+fa;if(Y>B+6||Y<A.st-60)continue;const e=y===pl-1?2:y===pl-2?1:0,cu=fa>0?Math.round(Math.sin(y*.12+t*10)*2):0;
       R(-W-1+cu,Y,W*2+2,1,K);if(!e){R(-W+cu,Y,W*2,1,PAP[3]);R(-W+cu,Y,1,1,PAP[4]);R(W-3+cu,Y,3,1,PAP[2]);R(W-1+cu,Y,1,1,PAP[1]);}else for(let i=-W;i<W;i++){const z=(i+W)%4;if(e===1?z!==3:z===1)R(i,Y,1,1,PAP[2]);}
       if(e)continue;const l=fl(y/6),r=y%6;if(y<8)continue;if(l%9===8){if(r===2)for(let i=-W+3;i<W-4;i+=3)R(i+cu,Y,2,1,PAP[1]);}else if(r>1&&r<4){const w=10+fl(N.hs(l,4)*15);R(-W+4+cu,Y,w,1,'#6a6078');R(W-12+cu,Y,r===2?6:6,1,l%9===7?RED[2]:'#6a6078');R(W-9+cu,Y,1,1,PAP[3]);}}
      if(t>1.38){const X=-23,Y=13+fa,ink=RED[2],PX=['1111/1001/1111/1000/1000','0110/1001/1111/1001/1001','111/010/010/010/111','1110/1001/1001/1001/1110'];let x=X+6;const dot=(i,j,w,h)=>{for(let b=0;b<h;b++)for(let a=0;a<w;a++)if(N.hs(i+a+50,j+b+70)>=(w>30||h>10?.1:0))R(i+a,Y+j+b,1,1,ink);};dot(X,0,46,2);dot(X,20,46,2);dot(X,2,2,18);dot(X+44,2,2,18);for(const L of PX){const R0=L.split('/');R0.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]==='1')dot(x+i*2,5+j*2+(j>2?1:0),2,j===2?3:2);});x+=R0[0].length*2+2;}}}
    if(t>1.12&&t<1.95){const d=sg(t,1.12,1.36),w=sg(t,1.5,1.85),sy=5-(1-d*d)*90-w*w*120,sx=(1-d)*24+w*30;put(stamp(),sx,sy+(d>=1&&w<=0?2:0));}
    if(at(1.36)){snd('ctstamp');A.shake=1;for(let i=0;i<14;i++)bit(rnd(-22,22),26,rnd(-60,60),rnd(-50,10),{T:.5,c:RED[3],d:RED[1]});}if(at(1.95))snd('tear');
    if(t<2.45)put(till(t<1.15?q%4:0),0,ry);bits(0);}}
 };
 /* ---- sounds ---- */
 Object.assign(SFX,{
  ctsalt(){for(let i=0;i<8;i++)noise(.09,{vol:.09,type:'highpass',f:5200,at:i*.165});},
  ctclank(){tone(620,.12,{type:'square',vol:.05});tone(930,.2,{type:'triangle',vol:.1,slide:.9});},
  ctscrew(){tone(210+Math.random()*90,.11,{type:'sawtooth',vol:.05,slide:1.35});},
  ctseize(){tone(420,.4,{type:'sawtooth',vol:.09,slide:.4});tone(70,.35,{vol:.3,slide:.6,at:.03});noise(.2,{vol:.12,type:'lowpass',f:600});},
  ctrattle(){for(let i=0;i<3;i++)tone(1500+i*140,.04,{type:'square',vol:.035,at:i*.06});},
  ctspray(){noise(1,{vol:.13,type:'highpass',f:3600});},
  ctsnip(){noise(.05,{vol:.18,type:'highpass',f:4200});tone(1900,.07,{type:'square',vol:.05,slide:.6});tone(700,.09,{type:'triangle',vol:.14,at:.05,slide:.7});},
  ctclick(){tone(1100,.03,{type:'square',vol:.08});tone(500,.05,{type:'triangle',vol:.12,at:.03});},
  ctglug(){[190,240,170].forEach((f,i)=>tone(f,.12,{vol:.2,at:i*.13,slide:1.7}));},
  ctwipe(){noise(.26,{vol:.09,type:'bandpass',f:1500});tone(780,.16,{vol:.04,at:.06,slide:1.5});},
  ctpop(){tone(160,.16,{vol:.34,slide:3.2});noise(.05,{vol:.14,type:'lowpass',f:1400});},
  ctdrain(){noise(1.5,{vol:.12,type:'lowpass',f:700});for(let i=0;i<9;i++)tone(300-i*16,.13,{vol:.08,at:i*.17,slide:.6});},
  ctnote(){tone([523,659,784,988][fl(Math.random()*4)],.12,{type:'triangle',vol:.1});},
  ctthud(){[150,130,170].forEach((f,i)=>tone(f,.08,{type:'triangle',vol:.16,at:i*.07,slide:.7}));},
  ctprint(){noise(.045,{vol:.09,type:'bandpass',f:2600});},
  ctstamp(){tone(95,.25,{vol:.42,slide:.5});noise(.1,{vol:.2,type:'lowpass',f:900});}});
 /* ---- the crust that stays on the boss: Salt whitens him from the top, Rust spreads in patches ---- */
 const TEX={salt:u=>{const G=N.grid(200,150,100,110),D=[];for(let k=0;k<110;k++)D.push([N.hs(k,1)*200-100,N.hs(k,2)*130-90,4+N.hs(k,3)*8]);for(let j=-110;j<40;j++)for(let i=-100;i<100;i++){let b=0;for(const[x,y,r]of D){const d=1-Math.hypot(i-x,(j-y)*1.5)/(r*cl(u*2-(y+90)/130)+.01);if(d>b)b=d;}b+=(N.hs(i,j)-.5)*.16;if(b<.08)continue;N.put(G,i,j,b<.18?'#a99ec0':b<.34?'#e8e4f2':'#ffffff');}return G;},
  rust:u=>{const G=N.grid(200,250,100,110),vn=(x,y,z)=>{const a=fl(x),b=fl(y),p=x-a,q=y-b,e=v=>v*v*(3-2*v),l=(m,n,t)=>m+(n-m)*t;return l(l(N.hs(a+z,b),N.hs(a+1+z,b),e(p)),l(N.hs(a+z,b+1),N.hs(a+1+z,b+1),e(p)),e(q));};for(let j=-110;j<140;j++)for(let i=-100;i<100;i++){const n=vn(i/13+20,j/11+20,0)*.62+vn(i/5+20,j/4+20,50)*.28+N.hs(i,j)*.1,b=n-(.98-u*.52);if(b<0)continue;const m=vn(i/4+9,j/6+9,90)*.7+N.hs(i+7,j)*.3;N.put(G,i,j,b<.035?RST[1]:m>.74?RST[3]:m>.42?RST[2]:RST[1]);}return G;}};
 return{
  kit:{N,fra,pol,cyl,pose,rows,stamp,note:NOTE,STL,GLS,SLT,GRN,YEL,RED,BLU,WOD,PAP}, /* bagfx.js draws with these too */
  on:()=>!!A,off(){A=null;S=null;},
  go(k,boss){S={k,id:'B_'+boss};A=SC[k]&&!RMO?{k,boss,t:0,ps:[],pf:[]}:null;return!!A;},
  /* fxStD asks for the crust of boss id at u (0..1): a canvas and its place, or null */
  skin(id,u){if(!S||S.id!==id||!TEX[S.k])return null;const v=mx(1,Math.ceil(cl(RMO?1:u)*8)),k=S.k;return N.memo(M,'tx'+k+v,()=>N.bake(TEX[k](v/8)),400);},
  skinDraw(x,b,g){const Q=fxBP(g),s=x.imageSmoothingEnabled;x.imageSmoothingEnabled=false;x.drawImage(b.cv,Math.round((g.L+g.R)/2/Q)*Q+b.ax*Q,Math.round(g.top/Q)*Q+b.ay*Q,b.w*Q,b.h*Q);x.imageSmoothingEnabled=s;},
  draw(cx,g,dt){if(!A)return 0;const Q=fxBP(g),z=SC[A.k];A.dt=mn(.05,dt||.016);A.t+=A.dt;if(A.t>=z.T){A=null;return 0;}
   const X=Math.round((g.L+g.R)/2/Q)*Q,Y=Math.round(g.top/Q)*Q,wd=typeof G!=='undefined'&&G.wd,a=g.sw(wd?-g.W:0,0),b=g.sw(wd?2*g.W:g.W,g.H);A.jw=fl((g.R-g.L)/2/Q);A.bt=fl((g.bot-Y)/Q);A.st=Math.ceil((g.sw(0,wd?6:84)[1]-Y)/Q);A.hw=mn(A.jw+40,Math.ceil(mx(X-a[0],b[0]-X)/Q));
   const ox=mn(A.jw+70,Math.ceil((X-a[0])/Q))+1,oy=Math.ceil((Y-a[1])/Q)+1,w=ox+mn(A.jw+70,Math.ceil((b[0]-X)/Q))+1,h=oy+Math.ceil((b[1]-Y)/Q)+1;if(!V){V=document.createElement('canvas');V.c=V.getContext('2d');}if(V.width!==w||V.height!==h){V.width=w;V.height=h;}const c=V.c;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.clearRect(0,0,w,h);
   Object.assign(A,{c,g,ox,oy,shake:0,hud:wd?[]:[[4,4,g.W-98,52],[g.W-92,4,88,g.nh||52]].map(q=>{const p=g.sw(q[0],q[1]),e=g.sw(q[0]+q[2],q[1]+q[3]);return[fl((p[0]-X)/Q),fl((p[1]-Y)/Q),Math.ceil((e[0]-p[0])/Q)+1,Math.ceil((e[1]-p[1])/Q)+1];})});
   for(let i=A.ps.length-1;i>=0;i--){const p=A.ps[i];p.t+=A.dt;if(p.t>=p.T){A.ps.splice(i,1);continue;}p.vy+=p.g*A.dt;p.x+=p.vx*A.dt;p.y+=p.vy*A.dt;if(p.fy!=null&&p.y>p.fy&&p.vy>0){p.y=p.fy;if(p.h>=1){p.t=p.T;}else{p.vy*=-p.h;p.vx*=.5;if(p.vy>-14)p.vy=0,p.g=0,p.vx=0;}}}
   c.save();try{z.f(A.t);}finally{c.restore();}const sm=cx.imageSmoothingEnabled;cx.imageSmoothingEnabled=false;cx.drawImage(V,X-ox*Q,Y-oy*Q,w*Q,h*Q);cx.imageSmoothingEnabled=sm;return A.shake;}};
})();
