/* The Mark of Death (form 3): the marked fruit sickens a stage for each drop it has left. Loads after reaper-scene.js.
   State l.mk = null or {x,y,r,l,a,n,of,gold}: the fruit's place, size, turn, drops left and drops it began with.
   Events: 'mark' {x,y,r,l} he marks it; 'marksave' {x,y,r,l} it merged in time; 'marktake' {x,y,r,l} time ran out. */
(function(){
const F=FXS.B_reaper,K=NBK,{hs,by}=K,{C}=RPR,cl=(v,a,b)=>v<a?a:v>b?b:v,hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const ASH=['#1c1626','#3f384c','#6d667a','#9a94a4','#c6c2c8'].map(hx),VEIN=hx('#2a0a3a'),VE2=hx('#6a1fa8'),BAG=hx('#4a2a5c'),HOT=C.fire.map(hx);
const SKB=['.xxxxx.','xxxxxxx','x..x..x','x..x..x','xxx.xxx','.xxxxx.','.x.x.x.'],SKS=['.xxx.','xxxxx','x.x.x','xxxxx','.x.x.'];
const WM=new WeakMap();
/* a fruit at stage s (1 just marked .. 5 last drop), built from its own sprite on its own cells, so every size and every fruit skin works. Grey spreads out from the brand, black veins run ahead of it, its shine goes, its eyes and mouth sink. Its outline and shape stay */
F.sick=(l,s,gold)=>{const src=gold&&typeof goldSpr==='function'&&goldSpr(l)||(typeof FSK!=='undefined'&&FSK&&FSK[l])||SPR[l];if(!src)return null;let m=WM.get(src);if(!m)WM.set(src,m={});if(m[s])return m[s];const w=ARW[l],cv=document.createElement('canvas');cv.width=cv.height=w;const x=cv.getContext('2d',{willReadFrequently:true});x.imageSmoothingEnabled=false;x.drawImage(src,0,0,w,w);const im=x.getImageData(0,0,w,w),d=im.data,o=new Uint8ClampedArray(d),lum=(i,j)=>{if(i<0||j<0||i>=w||j>=w)return-1;const q=(j*w+i)*4;return o[q+3]<128?-1:(o[q]*.3+o[q+1]*.59+o[q+2]*.11);},R=w/2,big=w>=20,bx=R,byy=R-R*(big?.38:.2);
 let mx=0;for(let j=0;j<w;j++)for(let i=0;i<w;i++)mx=Math.max(mx,lum(i,j));const reach=[.5,.85,1.2,1.6,3][s-1]*R,set=(q,c,k=1)=>{for(let e=0;e<3;e++)d[q+e]=d[q+e]+(c[e]-d[q+e])*k;};
 const vein=(i,j)=>{const dx=i+.5-bx,dy=j+.5-byy,r=Math.hypot(dx,dy),a=Math.atan2(dy,dx);for(let k=0;k<7;k++){const a0=k*.898+.35+Math.sin(r*.45/(w/24)+k*2.1)*.24+(r>R*.75?(k%2?.16:-.16):0),e=Math.abs(Math.atan2(Math.sin(a-a0),Math.cos(a-a0)))*r;if(e<(big?.62:.5)&&r<reach*(.86+.34*hs(k,l))+R*.16)return 1;}return 0;};
 for(let j=0;j<w;j++)for(let i=0;i<w;i++){const v=lum(i,j);if(v<0)continue;const q=(j*w+i)*4,edge=lum(i-1,j)<0||lum(i+1,j)<0||lum(i,j-1)<0||lum(i,j+1)<0,r=Math.hypot(i+.5-bx,j+.5-byy),u=(reach-r)/(R*.3),dark=v<mx*.42;
  const inn=u>1||u>by(i,j);if(inn&&!edge){let n=cl(Math.floor(v/mx*5.2),0,4);if(s>=3&&n===4)n=3;if(s===5&&n>1&&!dark)n--;set(q,ASH[n],[.92,.9,.86,.8,.74][s-1]);}else if(!inn&&!edge)set(q,ASH[3],[.12,.24,.36,.44,.5][s-1]);
  if(!dark&&!edge&&s>=3){const up=lum(i,j-1),u2=lum(i,j-2);if(up>=0&&up<mx*.42||s>=4&&u2>=0&&u2<mx*.42&&big)set(q,BAG,.85);}
  if(!dark&&!edge&&vein(i,j))set(q,r>reach*.8?VE2:VEIN,.92);
  if(edge&&s>=4)set(q,VEIN,.6);}
 x.putImageData(im,0,0);
 /* the brand: a skull burnt into it, hotter each stage */
 const S=big?SKB:SKS,sw=S[0].length,X=Math.round(bx-sw/2),Y=Math.round(byy-S.length/2),col=s<3?C.fire[2]:s<5?'#e6a8ff':'#ffffff';x.fillStyle=C.ol;for(let j=-1;j<=S.length;j++)for(let i=-1;i<=sw;i++)if([[0,0],[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>S[j+b]&&S[j+b][i+a]&&S[j+b][i+a]!==undefined))if(!((i<0||i>=sw)&&(j<0||j>=S.length)))x.fillRect(X+i,Y+j,1,1);x.fillStyle=col;S.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='x')x.fillRect(X+i,Y+j,1,1);}));return m[s]=cv;};
/* one flame of the count, 5 wide: four frames lit, 'o' a dead wick */
const FL=[['..2..','.12..','.121.','12321','.131.'],['..2..','..21.','.121.','12321','.131.'],['.2...','.12..','.1221','12321','.131.'],['...2.','..21.','1221.','12321','.131.']],WK=['.....','.....','.....','..k..','.kkk.'];
F.flame=(c,x,y,P,f)=>{const G=f<0?WK:FL[f],R={1:C.fire[1],2:C.fire[2],3:'#ffffff',k:'#3f384c'};for(const o of[1,0])G.forEach((r,j)=>[...r].forEach((q,i)=>{if(q==='.')return;if(o)fxR(c,x+(i-3)*P,y+(j-3)*P,P,C.ol,3,3);else fxR(c,x+(i-2)*P,y+(j-2)*P,P,R[q]);}));};
/* the count sits on an arc over the fruit, one flame for each drop left; it stays upright and on the screen */
F.count=(c,x,y,r,n,of,t,P,K1)=>{if(r>44)P*=1.5;const R=r+4.5*P,st=Math.min(.62,7.2*P/R),a0=-Math.PI/2-(of-1)/2*st;for(let k=0;k<of;k++){const a=a0+k*st;F.flame(c,fq(x+Math.cos(a)*R,P/2),fq(y+Math.sin(a)*R,P/2),P,k<n?(RMO?0:(Math.floor(t*9)+k*2)%4):-1);}};
F.mark=(c,g,s,t)=>{const m=s.l.mk,P=Math.max(2,g.P/2);if(!m||s.dnt!=null)return;if(s.mkT!=null&&s.mkT<.62)return;const st=cl(5-Math.ceil(m.n/m.of*5)+1,1,5),im=F.sick(m.l,st,m.gold),q=m.r*(ARS[m.l]||1),hb=RMO?0:Math.pow(Math.max(0,Math.sin(t*(3+st*1.4))),6),jx=st===5&&!RMO&&fst(t,16)%2?P/2:0;c.save();c.imageSmoothingEnabled=false;
 /* a pulse round it, quicker as its time runs out */
 c.globalAlpha=.35+.5*hb;c.strokeStyle=st>=4?C.fire[2]:C.fire[1];c.lineWidth=P*(1+Math.round(hb*1.4));c.beginPath();c.arc(m.x,m.y,m.r+P,0,7);c.stroke();c.globalAlpha=1;
 c.save();c.translate(m.x+jx,m.y);c.rotate(m.a||0);if(im)c.drawImage(im,-q,-q,q*2,q*2);c.restore();F.count(c,m.x,m.y,m.r,m.n,m.of,t,P);c.restore();};
/* the sigil he throws: the brand in the air, then burnt on */
F.sigil=(k)=>F.p('sig'+k,G=>{NBK.part(G,G=>SKB.forEach((r,j)=>[...r].forEach((q,i)=>{if(q==='x')for(const[a,b]of[[0,0]])NBK.put(G,i-3+a,j-3+b,k?'#ffffff':C.fire[2]);})),{ol:C.fire[0]});},[20,20,10,10]);
F.half=(k)=>F.p('shf'+k,G=>{NBK.part(G,G=>SKB.forEach((r,j)=>[...r].forEach((q,i)=>{const cut=3+(j%2);if(q==='x'&&(k?i>cut:i<cut))NBK.put(G,i-3,j-3,'#e6a8ff');})),{ol:C.fire[0]});},[20,20,10,10]);
const T0=FXS.B_reaper.tick;F.tick=(s,g,dt,A)=>{T0(s,g,dt,A);if(s.mkT!=null)s.mkT=s.l.mk?s.mkT+dt:null;if(s.wn>0)s.wn-=dt;};
F.markEv=(s,n,o,A,g)=>{if(n!=='mark'&&n!=='marksave'&&n!=='marktake')return 0;const Y=F.lay2(g),Q=g.P,x=o.x,y=o.y,r=o.r||24,x1=Y.x0,y1=Y.rim-15*Y.Q,im=(c,b,X,Z,P)=>{if(b)c.drawImage(b.cv,fq(X,P)+b.ax*P,fq(Z,P)+b.ay*P,b.w*P,b.h*P);};
 if(n==='mark'){s.mkT=0;s.fl=1.1;const l=s.l;A.add({k:'fn',x:x1,y:y1,T:.62,fa:1,d:(c,q,g)=>{const m=l.mk||o,u=q.t/.62,e=u*u,X=x1+(m.x-x1)*e,Z=y1+(m.y-y1)*e-Math.sin(u*Math.PI)*26;for(let k=3;k>0;k--){const v=Math.max(0,u-k*.05),f=v*v;c.globalAlpha=.25*(4-k)*.9;fxR(c,x1+(m.x-x1)*f-Q,y1+(m.y-y1)*f-Math.sin(v*Math.PI)*26-Q,Q,C.fire[1],3,3);}c.globalAlpha=1;im(c,F.sigil(fst(q.t,14)%2),X,Z,Q);}});
  A.add({k:'fn',x,y,T:.42+.6,dl:.6,fa:1,d:(c,q,g)=>{const m=l.mk||o,u=(q.t-.6)/.42,R=m.r*(1+.9*u);c.save();c.globalAlpha=1-u;c.strokeStyle=u<.3?'#ffffff':C.fire[2];c.lineWidth=Q*(u<.3?2:1);c.beginPath();c.arc(m.x,m.y,R,0,7);c.stroke();c.restore();}});s.bz=.6;return 1;}
 if(n==='marksave'){s.wn=.7;for(const k of[0,1])A.add({k:'fn',x,y,T:.8,fa:.3,d:(c,q,g)=>im(c,F.half(k),x+(k?1:-1)*(3+q.t*70),y-70*q.t+190*q.t*q.t,Q)});A.burst(x,y,['#c8fff0','#5fe0ba','#ffffff','#c060ff'],20,{v:210,vy:-60,g:120,s:2,T:.8});A.add({k:'fn',x,y,T:1.7,fa:.8,d:(c,q,g)=>im(c,F.soul(0,fst(q.t,9)%4,0),x+Math.sin(q.t*5)*7,y-10-q.t*q.t*90-q.t*30,Q)});return 1;}
 /* taken: a full swing, the cut, and two souls go up into his ribs: the two drops */
 s.ag=0;s.rp=F.RT;s.hit=0;s.fl=1.2;s.mkT=null;F.cut(A,x,y,r*1.25,.5,1,g);A.burst(x,y,ASH0,4,{v:10,T:.1});for(const k of[0,1])A.add({k:'fn',x,y,T:1.9+k*.22,dl:.55+k*.22,fa:.95,d:(c,q,g)=>{const D=.55+k*.22,u=(q.t-D)/(1.35),e=u*u*(3-2*u),X=x+(x1-x)*e+Math.sin(q.t*6+k*3)*9*(1-u),Z=y+(y1-y)*e;im(c,F.soul(1,fst(q.t,9)%4,0),X,Z,Q);}});
 A.add({k:'fn',x,y,T:.8,d:(c,q,g)=>{const l0=o.l;if(l0==null)return;const u=cl((q.t-.5)/.3,0,1),m=F.sick(l0,5,0),w=r*(ARS[l0]||1);if(!m)return;c.save();c.globalAlpha=1-u;c.imageSmoothingEnabled=false;c.translate(x,y);c.rotate(o.a||0);c.drawImage(m,-w,-w,w*2,w*2);c.restore();}});return 1;};
const ASH0=['#6d667a','#c6c2c8'];
})();
