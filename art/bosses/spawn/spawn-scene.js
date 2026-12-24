/* Spawn's jar scene, animated. Loads after fx.js, rogue-ui.js, spawn.js and spawn-plague.js.
   Reads l: p, ph, done, hx, hy, hr, n = his bar 0..100, fr = the fruit in the jar [{x,y,r,l,ref}], st = he is stunned (drops left).
   Events: spdrop (one of the player's drops has landed), splay (he drops a string of eggs), spmerge {x,y,l} (a merge: toads touching the new fruit are stunned. The engine has to send this one, scenes do not hear of merges today), spgain (his bar went up).
   Hook: SPNH.shrink(ref,w) is called at the moment a fruit loses a size. In the game the engine should decide that and tell the scene, not the other way round. */
(function(){
const T=CTD,K=NBK,{C,cl,lp,goo,small}=T,{grid,part,put,ell,poly,cap,chain,line,by,hs,bake}=K,sm=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);},st=(v,f)=>Math.floor(v*f+.001)/f;
BSKYB.spawn=1.2;FXBD.spawn=6;
ARENA.B_spawn={sky:['#1c0f36','#e0703c'],gr:'#2a1626',wx:'embers',wn:.35,wc:['#ffb03a','#ff7a2a'],dk:0,jar:['#d8f060',.05],vg:.4};
const F=FXS.B_spawn={L:null,IN:3.6,NF:24,
 lay(g){const W=g.W,H=g.H,l0=g.l0!=null?g.l0:g.top,z=Math.min(g.z0||ZBS,H/(BSKYB.spawn*W+H-l0)),sl=W/2-(W/2)/z,sr=W/2+(W/2)/z,st=H-H/z,hb=H+(82-H)/z,/* under his bar */Q=Math.min(fxBP(g),Math.floor((fxRim(g)-hb)/80*20)/20),x0=Math.round((g.L+g.R)/2/Q)*Q,rim=Math.round(fxRim(g)/Q)*Q,Y={Q,sl,sr,st,x0,rim,k:[W,H,Q,Math.round(sl),Math.round(st)].join()};if(!F.L||F.L.k!==Y.k)F.L={k:Y.k,m:new Map(),pm:new Map()};return Y;},
 p(k,fn){let v=F.L.m.get(k);if(v===undefined){v=fn();F.L.m.set(k,v);if(F.L.m.size>420){const o=F.L.m.keys().next().value;F.L.m.delete(o);}}return v;},
 blit(c,b,Y,dx=0,dy=0){if(!b)return;c.imageSmoothingEnabled=false;c.drawImage(b.cv,Y.x0+(b.ax+dx)*Y.Q,Y.rim+(b.ay+dy)*Y.Q,b.w*Y.Q,b.h*Y.Q);},
 /* ---- the place: a Queensland cane field at dusk, burning off far away ---- */
 field(g){const Y=F.lay(g),{Q}=Y,i0=Math.floor((Y.sl-Y.x0)/Q)-2,i1=Math.ceil((Y.sr-Y.x0)/Q)+2,j0=Math.floor((Y.st-Y.rim)/Q)-2,j1=Math.ceil((g.H-Y.rim)/Q)+2,w=i1-i0,h=j1-j0,G=grid(w,h,-i0,-j0);G.ol=null;
  const S=['#1c1038','#2c1546','#441c52','#662858','#8e3856','#b84e4e','#de6e44','#f29a48','#fbc466'],H=-13;
  for(let j=j0;j<j1;j++)for(let i=i0;i<i1;i++){const u=cl((j-(-84))/(H+84),0,.999)*S.length,b=Math.floor(u),f=u-b;put(G,i,j,S[f>.8&&(i+j)&1?Math.min(8,b+1):b]);}
  /* the sun, low and swollen, behind him */
  ell(G,-34,-22,15,15,(i,j,u,v)=>{const d=Math.hypot(u,v);return((j-H)%4===0&&j>-26)?null:d>.86?'#fbc466':'#ffe8a0';});
  /* long flat clouds */
  for(const[x,y,l]of[[-46,-50,26],[34,-62,22],[-30,-74,20],[52,-42,24],[-58,-38,16]])for(let a=0;a<3;a++){const n=l-a*5;for(let i=-n;i<n;i++)if(i>-n+2&&i<n-2||(i+a)&1){put(G,x+i+a*3,y-a,a===2?'#b84e4e':'#662858');}}
  /* the ranges */
  for(let i=i0;i<i1;i++){const a=Math.round(-19-7*Math.sin(i*.055+1)-3*Math.sin(i*.15)),b=Math.round(-15-4*Math.sin(i*.08+3)-1.6*Math.sin(i*.23));for(let j=a;j<H+3;j++)put(G,i,j,j===a?'#74345c':'#572850');for(let j=b;j<H+3;j++)put(G,i,j,j===b?'#4e2348':'#3a1a3c');}
  /* the sugar mill far off, one chimney smoking */
  for(let j=-30;j<-14;j++)for(let i=43;i<46;i++)put(G,i,j,i===43?'#5a2a50':'#2c1430');for(let j=-22;j<-14;j++)for(let i=34;i<43;i++)put(G,i,j,j<-20+((i-34)%4)*.5?'#5a2a50':'#2c1430');for(const i of[36,39])for(let j=-18;j<-16;j++)put(G,i,j,'#fbc466');
  for(let k=0;k<7;k++)ell(G,45+k*2.6+Math.sin(k)*1.2,-32-k*3.4,1.6+k*.62,1.3+k*.5,(i,j,u,v)=>v<-.3?'#7a3a62':'#572850');
  /* the cane: two rows far off, dark ploughed ground, then tall stands down both sides, stalk by stalk with ringed joints and long arched leaves */
  const leaf=(x,y,d,L,dr,c1,c2,wd)=>{for(let k=0;k<=L;k++){const u=k/L,X=x+d*k,Z=y-Math.sin(u*2.4)*L*.34+u*u*dr;put(G,X,Z,u>.12?c2:c1);if(wd&&u<.86)put(G,X,Z+1,c1);if(wd&&u<.5)put(G,X,Z+2,c1);}};
  const far=(y,h0,sp,c1,c2,sd)=>{for(let x=i0;x<i1;x+=sp){const q=hs(x,sd),hh=Math.round(h0*(.8+q*.45));for(let j=-hh;j<8;j++)put(G,x,y+j,c1);for(let a=0;a<4;a++)leaf(x,y-hh+a*2,a%2?1:-1,3+(a>>1)+Math.round(q*2),3.4,c1,a<2?c2:c1);if(q>.6)for(let k=0;k<4;k++)put(G,x+(k&1),y-hh-k,'#b8705c');}};
  far(-11,6,2,'#4a2246','#6a3450',1);far(-4,9,3,'#2e1a34','#523048',2);
  for(let j=1;j<j1;j++)for(let i=i0;i<i1;i++){const r=(j+Math.round(Math.sin(i*.09)*1.4)+600)%9;put(G,i,j,r===0?'#432538':r===1&&by(i,j)<.5?'#432538':r>6?'#1c0f1c':'#2a1626');}
  const near=(x,top,sd)=>{const P=['#141a16','#2c3a20','#4c6428','#7c9438'],q=hs(x,sd),y0=Math.round(top-q*10);part(G,G=>{for(let j=y0;j<j1;j++){const sw=Math.round(Math.sin(j*.045+q*6)*1.3),jt=((j+Math.round(q*9))%11+11)%11;for(let a=0;a<4;a++)put(G,x+sw+a,j,jt===0?P[0]:jt===1?P[3]:P[a===0?2:a===3?0:1]);}},{ol:'#0c0a14'});
    for(let a=0;a<7;a++){const d=(a+(q>.5?1:0))%2?1:-1,yy=y0+2+a*8;part(G,G=>leaf(x+1+Math.sin(yy*.045+q*6)*1.3+(d>0?2:0),yy,d,9+Math.round(hs(x+a,sd+4)*6),7+a*.6,P[1],a<3?P[3]:P[2],1),{ol:'#0c0a14'});}
    part(G,G=>{for(let k=0;k<11;k++){const n=k<3?1:k<8?2:1;for(let a=-n;a<=n;a++)if((a+k)%2===0||a===0)put(G,x+1+a+Math.round(k*.2),y0-k,k%3?'#d89a78':'#f4c49c');}},{ol:'#3a1a30'});};
  for(const[x,t]of[[-69,-24],[-54,-30],[50,-27],[65,-22],[-62,-15],[-49,-12],[57,-10],[47,-4]])near(x,t,7);
  return bake(G);},
 /* ---- the fumes: every puff is a small round picture; the whole cloud is put together on a little canvas at one pixel a cell, eight times a second, then blown up in one go.
    His own plume climbs from the glands, curls over his head and thins out on the left. Behind it a second cloud grows outward puff by puff as his bar fills, until the sky is gone ---- */
 PAL:[['#4a4a22','#7c8026','#aeb42e','#d8dc4c','#f6f698'],['#33331c','#53561f','#767a26','#9aa02e','#c4c84a'],['#45481f','#5f6322','#7e8228','#9ea432','#c8ce50']],
 puff(r,pal,curl,soft){r=Math.max(1,Math.round(r*2)/2);const k=[r,pal,curl,soft].join();let v=F.L.pm.get(k);if(v)return v;const P=F.PAL[pal],rx=r*(soft?1.2:1.3),G=grid(Math.ceil(rx*2)+6,Math.ceil(r*2)+6);G.ol=null;
  if(soft===2)ell(G,0,0,rx,r,(i,j,u,v)=>{const q=Math.hypot(u,v);return q>.55&&by(i,j)<(q-.5)*2.1?null:F.PAL[1][1];});
  else{part(G,G=>ell(G,0,0,rx,r,(i,j,u,v)=>{const d=Math.hypot(u,v),l=-v*.8-u*.35,h=by(i,j);if(soft?d>.62&&h<(d-.6)*2.3:d>.8&&l<.35&&(i+j)&1)return null;return P[l>.62-(soft?.1*h:0)?3:l>.2-(soft?.12*h:0)?2:l>-.35?1:0];}),{ol:soft?null:'#5c5e22'});
   if(curl)for(let q=0;q<60;q++){const t=q/59,a=(curl>0?-.4:3.5)+curl*t*8.6,rr=1-t*.82;put(G,Math.cos(a)*rr*rx*.74,Math.sin(a)*rr*r*.74,t<.6?P[4]:P[3]);}}
  v=bake(G);F.L.pm.set(k,v);return v;},
 PATH:[[35,-30,1.6],[34,-37,3.6],[38,-45,5],[36,-54,5.4],[40,-63,6.2],[39,-72,6.8],[31,-79,7.2],[18,-81.5,6.6],[4,-83,6.8],[-11,-84,6.8],[-25,-82.5,6.2],[-37,-80,4.6],[-47,-76,2]],
 PAT2:[[41,-52,3],[47,-60,4.6],[50,-69,5],[48,-78,5.4],[40,-86,4],[33,-92,2]],
 along(P,s){const q=cl(s,0,1)*(P.length-1),k=Math.min(P.length-2,Math.floor(q)),f=q-k;return P[k].map((v,i)=>lp(v,P[k+1][i],f));},
 cloud(){if(F.CL)return F.CL;const L=[];for(let r=0;r<12;r++)for(let q=0;q<13;q++){const x=-84+q*14+(r%2?7:0)+(hs(q,r+40)-.5)*11,y=-114+r*8.6+(hs(r+3,q+60)-.5)*8,d=Math.min(Math.hypot((x-38)*.8,y+66),Math.hypot(x*.55,(y+86)*1.2)),z=hs(q+7,r+80);L.push([x,y,5.5+z*z*9,d+hs(q,r+90)*10,hs(q+1,r+21)]);}return F.CL=L.sort((a,b)=>a[3]-b[3]);},
 /* u his bar 0..1, on how much of his own plume there is (it starts with him, stops while he is stunned), ph how far it has climbed */
 fumes(s,u,on,ph,t){let q=F.L.fc;if(!q){const cv=document.createElement('canvas');cv.width=220;cv.height=130;q=F.L.fc={cv,x:cv.getContext('2d'),k:'',b:{cv,w:220,h:130,ax:-110,ay:-118}};}
  const key=[Math.round(u*200)*(u>0?1:0)>>1,Math.round(on*24),Math.floor(t*(RMO?0:8))].join();if(q.k===key)return q.b;q.k=key;const x=q.x;x.clearRect(0,0,220,130);const D=(b,a,c)=>x.drawImage(b.cv,Math.round(110+a+b.ax),Math.round(118+c+b.ay));
  const L=F.cloud(),nf=L.length*Math.pow(cl((u-.06)/.84,0,1),1.7),n=Math.ceil(nf),far=[];for(let k=0;k<n;k++){const e=L[k],w=RMO?0:t*.55+k*1.7;far.push([e[0]+Math.sin(w)*2.6,e[1]+Math.cos(w*.8)*1.4,e[2],e[4],nf-k,k]);}
  for(const[a,b,r,z,g]of far)D(F.puff(r*1.7*cl(.25+g/14,.25,1),1,0,2),a,b);far.sort((a,b)=>a[3]-b[3]);
  for(const[a,b,r,z,g,k]of far){const rr=r*cl(.3+g/12,.3,1);D(F.puff(rr,z<.45?1:2,z>.3&&rr>5.5&&k%2?(k%4===1?1:-1):0,1),a,b);}
  if(on>0){const A=[],N=26,n2=9;for(let k=0;k<N;k++){const s1=(k+ph%1)/N,id=k-Math.floor(ph);if(s1>on)continue;const[a,b,r]=F.along(F.PATH,s1),w=((id%7)+7)%7;A.push([a+Math.sin(id*2.4)*2.6,b+Math.cos(id*1.9)*2.2,r*(.82+w*.05),((id%3)+3)%3===0?(id%2?1:-1):0,s1]);}
   for(let k=0;k<n2;k++){const s1=(k+ph*.5%1)/n2,id=k-Math.floor(ph*.5);if(s1>on*1.6-.6)continue;const[a,b,r]=F.along(F.PAT2,s1);A.push([a+Math.sin(id*2.1)*2,b,r,((id%2)+2)%2?0:1,.3+s1*.3]);}
   A.sort((p,q)=>q[4]-p[4]);for(const[a,b,r,cu]of A)D(F.puff(r,0,r>3.4?cu:0,0),a,b);
   x.fillStyle='#aeb42e';for(let k=0;k<70;k++){const s1=(hs(k,31)+ph/26)%1;if(s1>on)continue;const[a,b,r]=F.along(k%3?F.PATH:F.PAT2,s1),q=hs(k,33)*6.28,l=r*1.35+1+hs(k,34)*5;x.fillStyle=F.PAL[0][1+k%3];x.fillRect(Math.round(110+a+Math.cos(q)*l*1.3),Math.round(118+b+Math.sin(q)*l),1,1);}}
  return q.b;},
 /* ---- on the jar: poison over the rim and down the inside in ropes of every length. u 0..1 how far they have run, f 0..11 a slow loop: each rope swells as the next bead comes down it ---- */
 DR:[[3,30,2.1],[8.6,9,1.5],[14,17,2.5],[17.4,8,1.3],[23.5,33,2.7],[29.4,12,1.9],[33.4,20,1.5],[40,8,2.2],[46.4,14,1.6],[51.6,25,2.4],[55.4,11,1.3],[61.6,40,3.1],[68,14,2],[73.4,7,1.6],[79,27,2.2],[84,12,1.6],[88.4,19,1.9]],
 drips(g,u,f){const Y=F.lay(g),{Q}=Y,a=Math.round((g.L-Y.x0)/Q),b=Math.round((g.R-Y.x0)/Q),G=grid(130,100,65,14),S=[],top=[],m=(a+b)/2;
  for(let x=a+2;x<=b-2;x+=3){if(Math.abs(x-m)>(b-a)*.52*Math.min(1,u*2.2))continue;top.push([x,2.6+Math.sin(x*.31)*.7,((x<a+4||x>b-6?1.9:2.6)+Math.sin(x*.47+1)*.7)*Math.min(1,.4+u*2)]);}if(top.length>1)S.push(top);
  const v=cl(u*1.5-.5,0,1);if(v>0){F.DR.forEach(([dx,l0,w],k)=>{const x=a+dx;if(x>b-2)return;const q=(f/12+k*.37)%1,l=l0*v+(v===1?Math.sin(q*6.283)*.9:0),s1=Math.sin(k*2.1)*.7,B=e=>w*.5*Math.exp(-Math.pow((q*1.3-.1-e)/.15,2)),P=[[x-w*.3,2.4,w*1.45],[x,2+l*.22,w*1.02+B(.22)],[x+s1*.6,2+l*.5,w*.7+B(.5)],[x+s1,2+l*.8,w*.62+B(.8)],[x+s1*.8,2+l,w*(.92+.2*q)]];S.push(P);});
   for(const[x,l0,w]of[[a+.4,58,2.2],[b-.4,46,2]]){const l=l0*v;S.push([[x,5,w*1.3],[x,l*.35,w],[x,l*.7,w*.62],[x,l,w*1.05]]);}}
  if(!S.length)return null;goo(G,S,{rough:.12});return bake(G);},
 /* ---- the pool: thick, slow, scummed over, with lumps rising in it ---- */
 pool(g){const Y=F.lay(g),{Q}=Y,a=Math.round((g.L-Y.x0)/Q),b=Math.round((g.R-Y.x0)/Q),fy=Math.round((g.bot-Y.rim)/Q),G=grid(130,46,65,0);G.oy=40-fy;G.ol=null;const top=i=>fy-15+Math.sin(i*.21)*1.3+Math.sin(i*.083+1)*1.4,P=['#3f6e0c','#558a0e','#6fa812','#86bc14','#9ed01a'];
  for(let i=a;i<b;i++)for(let j=Math.round(top(i));j<fy;j++){const v=(j-top(i))/15,q=v*4.4+Math.sin(i*.17+j*.9)*.38+Math.sin(i*.41-j*.5)*.22,k=cl(4-Math.floor(q),0,4);put(G,i,j,P[k]);}
  for(let q=0;q<26;q++){const x=a+4+hs(q,51)*(b-a-8),y=top(x)+4+hs(q,52)*8,l=2+hs(q,53)*5;for(let i=-l;i<l;i++)put(G,x+i,y+Math.round(Math.sin(i*.8+q)*.6),q%3?'#a6d81c':'#558a0e');}
  return bake(G);},
 /* its skin, drawn in front of whatever stands in it: a rolled wet lip and slow lumps. f 0..7 */
 lip(g,f){const Y=F.lay(g),{Q}=Y,a=Math.round((g.L-Y.x0)/Q),b=Math.round((g.R-Y.x0)/Q),fy=Math.round((g.bot-Y.rim)/Q),G=grid(130,46,65,0),h=f/8*6.283,top=i=>fy-15+Math.sin(i*.21)*1.3+Math.sin(i*.083+1)*1.4,S=[[]];G.oy=40-fy;G.ol=null;
  for(let i=a;i<=b+2;i+=3)S[0].push([i,top(i)+1+Math.sin(i*.35-h)*.5,1.6+Math.sin(i*.37-h)*.6+Math.sin(i*.9)*.25]);
  [[9,3.4],[31,2.6],[36,3.6],[57,3],[78,3.8],[84,2.4]].forEach(([x,r],k)=>{const q=r*(1+.16*Math.sin(h+k*1.9));S.push([[a+x-q*.7,top(a+x)+1.8-q*.12,q*.62],[a+x+q*.7,top(a+x)+1.4-q*.12,q*.62]]);});
  goo(G,S,{rough:.05,dull:1,nocr:1,M:2});return bake(G);},
 /* a bubble: 0..3 grows, 4 bursts */
 bubb(r,n){return F.p('bb'+r+n,()=>{const G=grid(20,20);G.ol=null;if(n===4){for(let q=0;q<7;q++){const a=-.2-q*.45;put(G,Math.cos(a)*(r+1.6),Math.sin(a)*(r+1.6),q%2?'#e4fa58':'#b2e01e');}}else{const R=r*[.45,.7,.9,1][n];ell(G,0,-R*.4,R,R,(i,j,u,v)=>{const d=Math.hypot(u,v);return d>.72?'#5f9410':u+v<-.5&&d>.3?'#fbffc8':'#c6ec4a';});}return bake(G);});},
 /* a loose drop, falling n 0, landing n 1..3 */
 drop(n){return F.p('dp'+n,()=>{const G=grid(20,16,10,10);if(!n)goo(G,[[[0,-3,.5],[0,-1,.8],[0,1,1.4]]],{rough:0});else goo(G,n===1?[[[-1,-.5,1.2],[1,-.5,1.2]],[[-3,-2.4,.8],[-3.1,-2.4,.8]],[[3,-2.8,.8],[3.1,-2.8,.8]]]:n===2?[[[-2.4,0,.9],[2.4,0,.9]],[[-4.6,-3.4,.6],[-4.7,-3.4,.6]],[[4.4,-4,.6],[4.5,-4,.6]]]:[[[-3.4,.3,.6],[3.4,.3,.6]]],{rough:0,dull:1});return bake(G);});},

 /* ---- him ---- */
 br(f){return[0,0,0,1,1,1,2,2,2,1,1,0][f%12];},
 B(o){const k='B'+[o.br||0,o.sac||0,o.mo||0].join();return F.p(k,()=>T.base(o));},
 /* f 0..23, a loop of two breaths and one bead down every run. sc 0..6 his throat, mo mouth, u 0..8 how far the poison has run, g 0..4 how grey */
 body(f,sc=0,mo=0,u=8,gr=0){const k='T'+[f,sc,mo,u,gr].join();return F.p(k,()=>{if(gr)return T.grey(F.body(f,sc,mo,u,0),gr/4);const br=sc?0:F.br(f),G=T.copy(F.B({br,sac:sc/6,mo}));if(u)T.wet(G,f/F.NF,u/8,br>1?1:0);return bake(G);});},
 face(o,gr=0){const k='E'+[o.sh,o.lk,o.ps,o.sp,o.bw,gr].join();return F.p(k,()=>{if(gr)return T.grey(F.face(o,0),gr/4*(o.sp!=null?.7:1));const G=T.G0();T.eyes(G,o);return bake(G);});},
 hand(n){return F.p('H'+n,()=>{const G=T.G0();T.grab(G,n);return bake(G);});},
 tong(n){return F.p('G'+n,()=>{const G=T.G0();T.tongue(G,n);return bake(G);});},
 star(n){return F.p('S'+n,()=>{const G=grid(20,20);part(G,G=>poly(G,n?[[-3,-1],[-1,-1],[0,-5],[1,-1],[3,-1],[3,1],[1,1],[0,5],[-1,1],[-3,1]]:[[-5,-1],[-1.2,-1.2],[0,-5],[1.2,-1.2],[5,0],[1.2,1.2],[0,5],[-1.2,1.2],[-5,1]],(i,j)=>Math.abs(i+.5)+Math.abs(j+.5)<2?'#fffbe0':'#ffd43b'),{ol:'#3a2a10'});return bake(G);});},
 /* ---- beaten: he runs like wax. n 0..20. All of him sinks in slow soft lumps (slide), and inside that thin tongues of him run ahead of the rest (tng), so his face comes down in drips. What is under him is toads ---- */
 vn(x,w,r){const a=Math.floor(x/w),f=x/w-a,e=f*f*(3-2*f);return lp(hs(a+90,r),hs(a+91,r),e);},
 slide(i,n){const v=n/20,q=F.vn(i+3,21,7),o=Math.abs(i)/60;return Math.pow(cl(v*1.4-q*.36+o*.14,0,1),1.6)*(88+q*20);},
 tng(i,n){const v=n/20,q=Math.pow(F.vn(i+1,4.6,12),2.2);return q*40*Math.pow(cl(v*1.7,0,1),1.2)+Math.sin(i*.22+1)*5*cl(v*2,0,1);},
 melt(n){return F.p('M'+n,()=>{const G=T.copy(F.B({br:0,mo:9}));T.eyes(G,{sh:.06,ps:.5,bw:3});T.wet(G,.3,1,0);const w=G.w,h=G.h,c=new Uint32Array(w*h),R=G.oy+1,o=K.ci('#1c0f14');if(!n)return bake(G);
   for(let x=0;x<w;x++){let y0=0;while(y0<h&&!G.c[y0*w+x])y0++;if(y0>R+4)continue;const s=Math.round(F.slide(x-G.ox,n)),t=F.tng(x-G.ox,n),a=y0+s;for(let y=a;y<=R;y++){const q=Math.round(y-s-Math.max(0,t)*cl((y-a)/14,0,1)+Math.min(0,t)*0),v=G.c[cl(q,Math.min(y0+3,h-1),h-1)*w+x]||G.c[cl(q,y0,h-1)*w+x];if(v)c[y*w+x]=n>5&&y===a+1&&K.ci?K.ci('#ecd094'):v;}}
   for(let y=1;y<=R;y++)for(let x=1;x<w-1;x++){const k=y*w+x;if(!c[k]&&((c[k+w]&&c[k+w]!==o)||(c[k-1]&&c[k-1]!==o)||(c[k+1]&&c[k+1]!==o)))c[k]=o;}
   G.c=c;return bake(G);});},
 /* the toads he is made of: rows of them filling his outline */
 crowd(g){const Y=F.lay(g),b=F.B({br:0}),H=[];for(let j=-2,r=0;j>-84;j-=7.6,r++)for(let q=0;q<11;q++){const i=-50+(r%2)*5+q*10+(hs(q,r+3)-.5)*4.4,y=j+(hs(q+4,r)-.5)*3;let n=0;for(const[a,c]of[[-4,-2],[4,-2],[-3,-7],[3,-7],[0,-4]])if(K.has(b,i+a,y+c))n++;if(n>=5||n>=4&&hs(q,r+50)<.6)H.push([i,y,r]);}return H;},

 /* ---- time ---- */
 mode(s,m){s.mo=m;s.mt=0;},
 ev(s,n,o={},A,g){if(!(s.l&&s.l.p)||!s.pg)return;if(n==='spdrop'){s.pg.drop();}else if(n==='splay'){if(s.dnt==null&&s.mo!=='stun'&&s.mo!=='in'){F.mode(s,'lay');}}else if(n==='spmerge'&&o.x!=null&&s.dnt==null)s.pg.stunAt(o.x,o.y,(FRUIT[Math.min(10,o.l||0)]||[0,.08])[1]*g.W);else if(n==='spgain')s.gn=.5;},
 tick(s,g,dt,A){bossT(s,dt);const l=s.l,Y=F.lay(g),{Q,x0,rim}=Y,P=g.P,dead=s.dnt!=null,shake=(a,d)=>{if(!RMO&&!l.map)A.shakeJar(a*(g.K||1),d);},R=(a,b)=>a+Math.random()*(b-a);s.p=Math.max(s.p,.01);
  if(s.age<=dt*1.01||!s.pg){Object.assign(s,{pg:new PLG(),mo:l.map?'idle':'in',mt:0,ph:0,on:l.map?1:0,ru:l.map?1:0,u:0,gn:0,bk:2,bl:0,lx:0,dp:[],bb:[],q:{},gr:0,cr:null,frt:0,ex:6});if(l.map)s.age=9;}
  if(!l.map&&s.mo==='idle'){if(!F.L.J)F.L.J=F.jobs(g);if(F.L.J.length&&(s.jt=(s.jt||0)+1)%3===0)F.L.J.shift()();}
  s.mt+=dt;s.frt+=dt;const m=s.mo,k=s.mt,at=(n,T,fn)=>{if(k>=T&&!s.q[n]){s.q[n]=1;if(k<T+.4)fn();}},stun=(l.st||0)>0&&!dead;
  s.u=s.u+((dead?0:cl((l.n||0)/100,0,1))-s.u)*Math.min(1,dt*(dead?1.1:1.4));if(dead&&s.u<.012)s.u=0;
  /* the plague */
  const fr=l.fr||[],ev=(n,o)=>{if(n==='plop'){s.dp.push({x:o.x,y:o.y,n:1,t:0,big:1});}};if(!l.map)s.pg.tick(dt,g,fr,{shrink:(ref,w,f)=>{A.burst(f.x,f.y,C.tox,12,{v:170,vy:-60,s:2});if(window.SPNH&&SPNH.shrink)SPNH.shrink(ref,w,f);},ev});
  /* loose drops off the ropes, and bubbles in the pool */
  const wet=s.ru>=1&&!dead&&!stun;if(wet&&Math.random()<dt*3.2){const a=Math.round((g.L-x0)/Q),d=F.DR[Math.random()*F.DR.length|0],x=a+d[0];if(x<(g.R-x0)/Q-3)s.dp.push({x:x0+x*Q,y:rim+(4+d[1]+d[2])*Q,v:20,n:0,t:0});}
  for(const d of s.dp){d.t+=dt;if(!d.n){d.v+=700*dt;d.y+=d.v*dt;let y=g.bot-14*Q;for(const f of fr){const e=Math.abs(d.x-f.x);if(e<f.r*.9)y=Math.min(y,f.y-Math.sqrt(f.r*f.r-e*e));}if(d.y>=y){d.y=y;d.n=1;d.t=0;}}else d.n=1+Math.min(3,Math.floor(d.t*11));}s.dp=s.dp.filter(d=>d.n<4);
  if(s.ru>.9&&s.bb.length<6&&Math.random()<dt*2.2)s.bb.push({x:R(g.L+14,g.R-14),r:[1.6,2.4,3][Math.random()*3|0],t:0,T:R(.9,2)});for(const b of s.bb)b.t+=dt;s.bb=s.bb.filter(b=>b.t<b.T+.16);
  if(s.gn>0)s.gn-=dt;
  /* the fumes climb; they stop dead while he is stunned */
  s.ph+=dt*(stun?0:dead?3.4:1.9+s.u*1.2);
  if(dead){if(m!=='dead'){F.mode(s,'dead');s.q={};s.pg.leave();}
   const d=s.dnt;s.on=1-sm(.6,2.6,d);s.ru=1-sm(1.4,3.4,d);
   if(d>.42&&!s.cr){const H=F.crowd(g);s.cr=H.reverse().map(([i,j,r],n)=>({x:x0+i*Q,y:rim+j*Q,r,ph:hs(n,3)*9,fl:hs(n,4)<.5,face:['sit','side','sit','croak','sit','sit2'][Math.floor(hs(n,5)*6)],st:'in',t:0,d:i<2?-1:1,go:2.75+(80+j)/80*1.7+hs(n,6)*.35}));let b=0;const sc=q=>Math.abs(q.x-x0)+(rim-q.y)*4;for(let n=1;n<s.cr.length;n++)if(sc(s.cr[n])<sc(s.cr[b]))b=n;s.cr[b].y=rim;s.cr[b].face='sit';s.cr[b].last=1;s.cr[b].go=5.1;}
   const D=(n,T,fn)=>{if(d>=T&&!s.q[n]){s.q[n]=1;if(d<T+.4)fn();}};D('hit',.02,()=>{shake(7,.5);});D('m',.6,()=>shake(3,1.4));D('all',2.35,()=>shake(4,.3));
   if(d>.7&&d<2.2&&!RMO&&Math.random()<dt*22)A.add({k:'sq',x:x0+R(-30,34)*Q,y:rim-R(0,8)*Q,vx:R(-60,60),vy:-R(30,90),g:420,T:R(.4,.7),col:['#9c7232','#c89c48','#b2e01e','#6fa812'][Math.random()*4|0],s:2});
   if(s.cr)for(const q of s.cr){q.t+=dt;if(q.st==='in'&&d>q.go){q.st='hop';q.t=0;q.n=0;Object.assign(q,F.leapTo(q,g,Y,0));}else if(q.st==='hop'){const u=Math.min(1,q.t/q.T);q.x=lp(q.x0,q.x1,u);q.y=lp(q.y0,q.y1,u)-Math.sin(u*Math.PI)*q.h;if(u>=1){q.n++;if(q.n>1&&(q.x<Y.sl-30||q.x>Y.sr+30||q.y>g.H))q.st='gone';else{q.t=-.07;q.st='wait';}}}else if(q.st==='wait'&&q.t>=0){q.st='hop';q.t=0;Object.assign(q,F.leapTo(q,g,Y,q.n));}}
   if(l.fr&&!s.q.dry){}return;}
  if(m==='in'){at('h1',.35,()=>{shake(3,.18);A.burst(x0-27*Q,rim,['#c89c48','#6b4a22'],5,{v:90,vy:-50,s:2});});at('h2',.72,()=>{shake(3,.18);A.burst(x0+21*Q,rim,['#c89c48','#6b4a22'],5,{v:90,vy:-50,s:2});});at('up',2.02,()=>{shake(8,.5);A.burst(x0-20*Q,rim,['#c89c48','#e8c878','#6b4a22'],12,{v:190,vy:-80,s:2});A.burst(x0+24*Q,rim,['#c89c48','#e8c878','#6b4a22'],12,{v:190,vy:-80,s:2});});
   s.ru=cl((k-2.15)/1.35,0,1);s.on=cl((k-2.1)/1.6,0,1);if(k>=F.IN){s.on=1;s.ru=1;F.mode(s,'idle');s.q={};}return;}
  s.on=1;s.ru=1;
  /* stunned: he goes grey, his eyes spin, everything of his stops */
  if(stun&&m!=='stun'){F.mode(s,'stun');s.gr=0;shake(6,.35);A.burst(x0-6*Q,rim-64*Q,['#ffd43b','#fff6c8','#ffffff'],18,{v:220,vy:-40,s:2});}
  if(m==='stun'){s.gr=cl(s.gr+dt*(stun?5:-3.2),0,1);if(!stun&&s.gr<=0){F.mode(s,'idle');s.gn=.5;}return;}s.gr=0;
  if(m==='lay'){at('e',.62,()=>{s.pg.eggsAt(x0+R(-12,6)*Q,rim+4*Q,PLG.R.from);shake(2,.15);});if(k>1.5){F.mode(s,'idle');s.q={};}}
  /* eyes: he follows the fruit in your hand, blinks slowly, and blows up his throat when his bar goes up */
  if(s.bl>0)s.bl-=dt;else if((s.bk-=dt)<=0){s.bl=.34;s.bk=R(2.2,5);}const hx=l.hx!=null?l.hx:x0;s.lx+=(cl((hx-x0)/(g.W*.38),-1,1)-s.lx)*Math.min(1,dt*5);},
 leapTo(q,g,Y,n){const d=q.d,far=n?70+hs(q.ph*9,n)*50:Math.max(24,(d<0?q.x-(g.L-8):g.R+8-q.x)*(.7+hs(q.ph,2)*.5)),x1=q.x+d*far,out=x1<g.L-4||x1>g.R+4,y1=out?Math.max(q.y,Y.rim)+(n?150+hs(q.ph,n)*90:70):Y.rim;return{x0:q.x,y0:q.y,x1,y1,h:out&&n?50:46+hs(q.ph,5)*34,T:n?.6:.5,fl:d<0};},

 /* ---- drawing ---- */
 bg0(c,g,s,t){const Y=F.lay(g),u=s.u||0;F.blit(c,F.p('fd',()=>F.field(g)),Y);if(u>0){const a=c.globalAlpha;c.globalAlpha=a*u*.42;c.fillStyle='#5c6418';c.fillRect(Y.sl-8,Y.st-8,Y.sr-Y.sl+16,g.H-Y.st+16);c.globalAlpha=a;}},
 bg(c,g,s,t){const Y=F.lay(g);if(s.pg)F.blit(c,F.fumes(s,s.u,s.on,s.ph,s.mo==='stun'?0:s.frt),Y);
  /* behind the rim while he climbs */
  if(s.mo==='in'&&s.mt<2.02){const k=s.mt,h=k<1.05?62:k<1.62?52:0,dy=k<1.0?70:k<1.16?lp(70,52,st((k-1)/.16,8)):k<1.66?52:Math.round(lp(52,-4,Math.pow(st((k-1.66)/.36,12),.8)));if(k<1)return;c.save();c.beginPath();c.rect(Y.sl-20,Y.st-20,Y.sr-Y.sl+40,Y.rim-Y.st+20);c.clip();const lx=k<1.28?0:k<1.44?-1:k<1.6?1:0,sh=k>1.2&&k<1.27?.96:.34;F.blit(c,F.body(0,0,0,0),Y,0,dy);F.blit(c,F.face({sh,lk:[lx,0]}),Y,0,dy);c.restore();}},
 clip(c,g,Y){c.beginPath();c.rect(g.L,Y.rim-6*Y.Q,g.R-g.L,g.bot-Y.rim+6*Y.Q);c.clip();},
 sink(s){return Math.round((1-cl(s.ru*1.15,0,1))*17);},
 back(c,g,s,t){const Y=F.lay(g);if(!s.pg)return;c.save();F.clip(c,g,Y);F.blit(c,F.p('pl',()=>F.pool(g)),Y,0,F.sink(s));c.restore();},
 front(c,g,s,t){const Y=F.lay(g),{Q}=Y,P=g.P;if(!s.pg)return;const tm=s.frt,sk=F.sink(s),pg=s.pg,put1=(b,x,y,q)=>{c.imageSmoothingEnabled=false;c.drawImage(b.cv,Math.round(x+b.ax*q),Math.round(y+b.ay*q),b.w*q,b.h*q);};
  c.save();F.clip(c,g,Y);
  for(const q of pg.toads)if(q.coat>0&&q.f){const f=q.f,n=Math.max(1,Math.round(q.coat*8));put1(F.p('ct'+[f.l,Math.round(f.r),n],()=>T.coat(f.l,f.r/P,.12+n/8*.88,1)),f.x,f.y,P);}
  if(sk<17){c.globalAlpha=.66;F.blit(c,F.p('pl',()=>F.pool(g)),Y,0,sk);c.globalAlpha=1;pg.back(c,P,tm);F.blit(c,F.p('lp'+(RMO?0:Math.floor(tm*6)%8),()=>F.lip(g,RMO?0:Math.floor(tm*6)%8)),Y,0,sk);
   for(const b of s.bb){const n=b.t>b.T?4:Math.min(3,Math.floor(b.t/b.T*5));put1(F.bubb(b.r,n),b.x,g.bot-13.5*Q+sk*Q,Q);}}
  for(const f of pg.fx)if(f.k==='pop')put1(F.p('po'+[f.l,Math.floor(f.t/.34*4)],()=>T.pop(f.r/P*.8,[lpc(FRUIT[f.l][0]),FRUIT[f.l][0]],Math.floor(f.t/.34*4)*.9)),f.x,f.y,P);
  pg.draw(c,P,tm);
  for(const d of s.dp)put1(F.drop(d.n),d.x,d.y,Q);
  if(s.ru>0){const u=Math.round(s.ru*12)/12,f=RMO||s.mo==='stun'?0:Math.floor(tm*6)%12;F.blit(c,F.p('dr'+u+(u<1?'':f),()=>F.drips(g,u,u<1?0:f)),Y);}
  c.restore();
  if(s.mo==='dead'){F.dying(c,g,s,Y);return;}
  if(s.mo==='in'){const k=s.mt;if(k<2.02){if(k>.35)F.blit(c,F.hand(-1),Y,0,k<.42?-2:0);if(k>.72)F.blit(c,F.hand(1),Y,0,k<.79?-2:0);return;}const dy=k<2.1?1:k<2.18?-1:0,u=Math.round(cl((k-2.15)/1.3,0,1)*8);F.blit(c,F.body(0,0,0,u),Y,0,dy);F.blit(c,F.face({sh:k<2.3?.7:.34,lk:[0,0]}),Y,0,dy);return;}
  const f=RMO?0:Math.floor(tm*8)%F.NF,k=s.mt;
  if(s.mo==='stun'){const gr=Math.round(s.gr*4),wob=k<.12?(Math.floor(k*30)%2?2:-2):!((s.l.st||0)>0)?(Math.floor(tm*16)%2?1:-1):0,dy=k<.1?2:Math.round(Math.sin(tm*1.7)*.8),ff=Math.floor(tm*3)%F.NF,sp=Math.floor(tm*9)%8;
   F.blit(c,F.body(ff-ff%3,0,6,8,gr),Y,wob,dy);F.blit(c,F.face(gr>1?{sh:0,sp,bw:3}:{sh:.06,ps:.5,bw:3},gr),Y,wob,dy);if(gr>1)F.blit(c,F.tong(Math.round(Math.sin(tm*2.6))),Y,wob,dy);
   if(gr>1)for(let q=0;q<5;q++){const a=tm*2.6+q*1.2566,z=Math.sin(a);if(z>-.86)F.blit(c,F.star((q+Math.floor(tm*5))%2),Y,-10+Math.round(Math.cos(a)*34)+wob,-80+Math.round(z*5)+dy);}return;}
  let sc=0,sh=.34;if(s.mo==='lay'){sc=k<.5?Math.round(sm(0,.42,k)*6):k<.74?Math.max(0,Math.round(6-(k-.5)*30)):0;sh=k<.62?.7:k<.9?.5:.34;}else if(s.gn>0)sc=Math.round(Math.sin((1-s.gn/.5)*Math.PI)*3);
  if(s.bl>0){const q=1-s.bl/.34;sh=q<.2?.62:q<.62?.97:.62;}
  const up=!sc&&F.br(f)>1?-1:0,dy=s.mo==='lay'&&k>.56&&k<.7?1:0;F.blit(c,F.body(f,sc),Y,0,dy);F.blit(c,F.face({sh,lk:[Math.round(s.lx*2)/2,0]}),Y,0,dy+up);},
 /* he freezes, runs like wax off a pile of toads that has his shape, they all look at you, and then they go */
 dying(c,g,s,Y){const d=s.dnt,P=g.P,{Q}=Y,x0=Y.x0,tm=s.frt;
 if(s.cr)for(const q of s.cr){if(q.st==='gone')continue;const i=Math.round((q.x-x0)/Q),j=(q.y-Y.rim)/Q;if(q.st==='in'&&d<2.3){const n=cl((d-.5)/1.75,0,1)*20;let e=-1e9;for(let a=-5;a<6;a+=2)e=Math.max(e,F.meltTop(i+a,n));if(e<j-7)continue;}
   const w=Math.floor(tm*5+q.ph*3),k=q.st==='hop'?(q.t<.05?'duck':'leap'):q.st==='wait'?'duck':d<2.35?(w%7===0?'blink':q.face):d>2.45&&d<2.62?'blink':w%6<2&&q.face==='sit'?'sit2':q.face;small(c,k,q.x,q.y,P,q.fl);}
  if(d<.5){const w=RMO?0:Math.floor(d*30)%2?1:-1;F.blit(c,F.melt(0),Y,w,0);if(d<.07){}}
  else if(d<2.3){const n=Math.min(20,Math.floor((d-.5)/1.75*20));if(n<20)F.blit(c,F.melt(n),Y);}},
 /* the top of what is left of him in column i, in cells above the rim */
 meltTop(i,n){let T0=F.L.mt;if(!T0){const b=F.B({br:0});T0=F.L.mt={};for(let x=-60;x<60;x++){let y=-96;while(y<8&&!K.has(b,x,y))y++;T0[x]=y;}}return(T0[i]==null?8:T0[i])+F.slide(i,Math.floor(n));},
 /* pictures he will need, one at a time while he is only sitting there, so nothing has to be made in the middle of a move */
 jobs(g){const J=[];for(let f=0;f<F.NF;f++)J.push(()=>F.body(f));for(let k=1;k<=6;k++)J.push(()=>F.B({sac:k/6,mo:0}));for(let f=0;f<12;f++)J.push(()=>F.p('dr1'+f,()=>F.drips(g,1,f)));for(let f=0;f<8;f++)J.push(()=>F.p('lp'+f,()=>F.lip(g,f)));for(let f=0;f<F.NF;f+=3)J.push(()=>F.body(f,0,6,8,4));for(let n=0;n<20;n++)J.push(()=>F.melt(n));for(let q=0;q<8;q++)J.push(()=>F.face({sh:0,sp:q,bw:3},4));return J;}
};
const lpc=h=>K.mix(h,'#2a0a14',.4);
})();
