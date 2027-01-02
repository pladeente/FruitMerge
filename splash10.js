/* Overripe: the scenes of the new tools (v1.307). The pictures are Duet's, in new-art.js. NIA(id, part, frame, swap) gives one frame as a picture, NIT draws what is running in the jar (the state comes from nwV in engine.js): back behind the fruit, front over it, top over the whole jar (also while it turns).
   The rim pieces (Kitchen Scales, Bowling Ball, U-Bend) are charm scenes like any other, at the bottom. */
const NIA=(()=>{const M={};return(id,part,i,sw)=>{const k=id+part+i+(sw?sw[0]:'');if(k in M)return M[k];const A=NART[id],p=A[part];let f=p[4][i];if(typeof f==='number')return M[k]=NIA(id,part,f,sw);const C={};for(const q of A.P.split(' ')){const h='#'+q.slice(1);C[q[0]]=sw&&sw[1][h]||h;}
 const w=p[0],h=p[3],cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d');let o=0;for(const[,n,l]of f.matchAll(/(\d*)(\D)/g)){let m=+n||1;if(l!=='.'){x.fillStyle=C[l];let a=o,b=m;while(b>0){const X=a%w,q=Math.min(b,w-X);x.fillRect(X,Math.floor(a/w),q,1);a+=q;b-=q;}}o+=m;}return M[k]={cv,w,h,fx:p[1],fy:p[2]};};})();
const NIT=(()=>{
 /* g: 1 = the anchor's row stands on the floor line (its bottom edge), 0 = the anchor is the middle */
 const D=(c,id,part,i,x,y,P,g,sw)=>{const b=NIA(id,part,i,sw),s=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;c.drawImage(b.cv,Math.round(x/P)*P-b.fx*P,(g?Math.round(y)-(b.fy+1)*P:Math.round(y/P)*P-b.fy*P),b.w*P,b.h*P);c.imageSmoothingEnabled=s;},
 st=(t,f,n)=>RMO?0:Math.floor(t*f)%n,on=(t,f,n)=>Math.max(0,Math.min(n-1,Math.floor(t*f))),
 GR=['#404040','#707070','#a0a0a0','#d0d0d0','#ffffff'],rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mx=(a,b,k)=>{const A=rgb(a),B=rgb(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,'0')).join('');},
 JU={},jui=h=>JU[h]||(JU[h]=['j'+h,{[GR[0]]:mx(h,'#2a1a3a',.5),[GR[1]]:mx(h,'#2a1a3a',.25),[GR[2]]:h,[GR[3]]:mx(h,'#ffffff',.35),[GR[4]]:mx(h,'#ffffff',.7)}]),
 /* the hatch's edge takes the colour of the jar's frame */
 RC={},rim=()=>{const f=LK.jk&&/^#[0-9a-f]{6}$/i.test(LK.jk.f||'')?LK.jk.f.toLowerCase():'#f6dcc0';return f==='#f6dcc0'?null:RC[f]||(RC[f]=['r'+f,{'#8a5a4c':mx(f,'#2a1a3a',.55),'#bd8768':mx(f,'#2a1a3a',.35),'#e3b48e':mx(f,'#2a1a3a',.15),'#f6dcc0':f,'#fff3e6':mx(f,'#ffffff',.5)}]);},
 clip=(c,x,y,w,h,f)=>{c.save();c.beginPath();c.rect(x,y,w,h);c.clip();f();c.restore();},
 F35=['111101101101111','010110010010111','111001111100111','111001111001111','101101111001001','111100111001111','111100111101111','111001010010010','111101111101111','111101111001111'],
 num=(c,n,x,y,P)=>{const s=String(n),w=s.length*4-1;c.fillStyle='#2a1a3a';[...s].forEach((d,k)=>{const b=F35[+d];for(let i=0;i<15;i++)if(b[i]==='1')c.fillRect(x+(k*4+i%3+Math.floor((7-w)/2))*P,y+Math.floor(i/3)*P,P,P);});},
 FLK=Array.from({length:22},(_,i)=>{const h=q=>{const s=Math.sin(i*91.7+q*37.3)*43758.5;return s-Math.floor(s);};return[h(1),h(2),.5+h(3)*.7,1+Math.floor(h(4)*5),h(5)];});
 return{D,
 lift:q=>{const t=q.t;return t<.18?Math.round(t/.18*6):t>1?Math.round(Math.max(0,1.15-t)/.15*6):6;},
 /* a fruit falling through the hatch is cut off at its front edge; one just out of a pipe end is drawn smaller for a moment */
 odd(c,f,dr,v){if(f.nws>0){const s=f.shrink;f.shrink=f.nws>.1?.5:.75;dr(f);f.shrink=s;return;}const r=v.rad(f.l)+v.P*4;clip(c,f.x-r,f.y-r,r*2,Math.max(0,v.bot-3*v.P-(f.y-r)),()=>dr(f));},
 back(c,v){const m=v.m,P=v.P,t=v.t;
  if(m.td){const d=m.td,q=d.t,T=q-(d.c||0);d.c?D(c,'trapd','close',on(T,12,7),d.x,v.bot,P,1,rim()):q<.5?D(c,'trapd','open',on(q,12,6),d.x,v.bot,P,1,rim()):D(c,'trapd','hang',st(q,12,4),d.x,v.bot,P,1,rim());}
  if(m.gl&&(m.gl.u>=1||m.gl.t>.4))for(const[a,b,sp,k,ph]of FLK){const X=v.L+((a+Math.sin(t*.8+ph*6)*.05+1)%1)*(v.R-v.L-14*P)+7*P,Y=v.line+6*P+((b+t*.13*sp)%1)*(v.bot-v.line-12*P);D(c,'globe','flake'+k,st(t+ph,6,4),X,Y,P);}
  if(m.sk){const k=m.sk,G=22*P,a=k.s0-16*P,b=k.s1+18*P,X=s=>k.ax+k.dx*s,Y=s=>k.ay+k.dy*s,out=k.st===2&&k.t>.45?(k.t-.45)/.25:0,u=k.st===0?Math.min(1,k.t/.28):1,sh=-out*(b-a)*1.1,tp=a+(b-a)*u+sh,hd=a-G*(1-u)+sh;c.save();if(out)c.globalAlpha=Math.max(0,1-Math.floor(out*4)/4);c.translate(X(0),Y(0));c.rotate(Math.atan2(k.dy,k.dx));const s0=Math.round(hd/P)*P,s1=Math.round(tp/P)*P,ms=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;const mid=NIA('skewer','mid',0),e=s1-15*P;for(let s=s0;s<e;s+=16*P){const w=Math.min(16,Math.ceil((e-s)/P));if(w>0)c.drawImage(mid.cv,0,0,w,5,s,-2*P,w*P,5*P);}
   D(c,'skewer',k.st===0?'shoot':'tip',k.st===0?st(k.t,12,3):0,s1,0,P);if(out)D(c,'skewer','wet',on(out,4,4),s1,0,P,0,jui(k.c));D(c,'skewer',k.st===2&&k.t<.5?'quiver':'handle',k.st===2&&k.t<.5?on(k.t,12,6):0,s0,0,P);if(k.st===0||k.st===1&&k.n===0&&k.t<.2)D(c,'skewer','puff',on(k.st===0?k.t:k.t+.28,10,4),Math.round(k.s0/P)*P,0,P,0,jui(k.c));c.imageSmoothingEnabled=ms;c.restore();}
  if(m.sc){const q=m.sc;for(const f of[q.b,q.l]){const r=v.rad(f.l),w=r*2/P;D(c,'scales2',w<24?'pan16':w<40?'pan32':'pan48',0,f.x,f.y+r-NIT.lift(q)*P,P);}}},
 front(c,v){const m=v.m,P=v.P,t=v.t;
  if(m.ub){const u=m.ub;for(const k of[0,1]){const q=k?u.b:u.a,i=k?u.bi:u.ai,o=k?u.bo:u.ao;u.c?D(c,'ubend','open',5-on(u.c,12,6),q[0],q[1],P):u.t<.5?D(c,'ubend','open',on(u.t,12,6),q[0],q[1],P):u.t-i<.33?D(c,'ubend','swallow',on(u.t-i,12,4),q[0],q[1],P):u.t-(o==null?-9:o)<.33?D(c,'ubend','spit',on(u.t-o,12,4),q[0],q[1],P):D(c,'ubend','mouth',st(t,2,2),q[0],q[1],P);}}
  if(v.a&&v.a.id==='ubend')D(c,'ubend','open',1+st(t,4,2),v.a.x,v.a.y,P);
  if(v.a&&v.a.f){const f=v.a.f;c.strokeStyle='#ffd43b';c.lineWidth=4;c.beginPath();c.arc(f.x,f.y,v.rad(f.l)+4,0,7);c.stroke();}
  if(m.sc&&m.sc.t>.25&&m.sc.t<.8){const q=m.sc,u=(q.t-.25)/.55,x=q.b.x+(q.l.x-q.b.x)*u,y=q.b.y+(q.l.y-q.b.y)*u-Math.sin(u*Math.PI)*26*v.K;D(c,'scales2','glint',st(q.t,12,4),x,y,P);}
  if(m.bo){const b=m.bo,r=b.d>0,x=r?v.R:v.L,nr=Math.abs(x-b.x),pt=r?'gutter':'gutterleft';if(b.fl||b.gone)D(c,'bowl2',pt,b.gone?3:nr<20*P?2:nr<34*P?1:0,x,v.bot,P,1);if(!b.gone)clip(c,v.L-P,v.line-v.H,v.R-v.L+2*P,v.bot-v.line+v.H+P,()=>NIT.ball(c,b.x,b.y,P,b.rl*b.d));}
  for(const q of m.by||[])D(c,'capsule','bury',on(q.t,12,10),NIT.cx(v,q.c.x),v.bot,P,1);for(const q of m.by||[])if(q.t<.34){const f=q.f,u=q.t/.34,ox=f.x,oy=f.y,s=f.shrink,X=NIT.cx(v,q.c.x),Y=v.bot-40*P;f.x=q.x0+(X-q.x0)*u;f.y=q.y0+(Y-q.y0)*u-Math.sin(u*Math.PI)*30*v.K;f.shrink=u>.5?1-(u-.5)*1.2:1;v.F(f);f.x=ox;f.y=oy;f.shrink=s;}
  for(const q of v.cap){if(v.cap0.includes(q))continue;const X=NIT.cx(v,q.x);if(q.b!=null){D(c,'capsule','back',on(q.b,12,10),X,v.bot,P,1);continue;}D(c,'capsule','flag',st(t,6,3),X,v.bot,P,1);num(c,q.n,Math.round(X/P)*P+4*P,v.bot-11*P,P);}
  for(const q of m.bk||[])if(q.t<1)D(c,'capsule','back',on(q.t,12,10)>8?9:8,NIT.cx(v,null,q.x),v.bot,P,1);
  if(m.su&&!m.su.end){const q=m.su,f=q.f,r=v.rad(f.l),y=f.y-r*.5,k=q.t<.5?0:q.t<1?1:q.t<3?2:3;D(c,'sunglass','spot',k,f.x,y,P);if(k===2)D(c,'sunglass','smoke',st(q.t,8,4),f.x,y,P);if(k===3)D(c,'sunglass','flames',st(q.t,12,4),f.x,y,P);D(c,'sunglass','glass',st(q.t,6,4),f.x,f.y-r*.2,P);const w=Math.max(r,20*v.K),yb=Math.max(v.line+6*v.K,f.y-r-16*v.K);c.fillStyle='#2a1a3a';c.fillRect(f.x-w-2,yb-2,w*2+4,10);c.fillStyle=q.t<3?'#ffd43b':'#e63946';c.fillRect(f.x-w,yb,w*2*Math.min(1,q.t/4),6);c.fillStyle='#fff';for(const s of[1,3])c.fillRect(f.x-w+w*2*s/4-1,yb,2,6);}
  for(const q of m.as||[])D(c,'sunglass','ash',on(q.t,12,8),q.x,q.y,P,1);
  if(v.sw&&v.arm==='skewer'){const[a,b,x,y]=v.sw,d=Math.hypot(x-a,y-b);c.lineCap='round';for(const[col,w]of[['#2a1a3a',7],['#e8e4ee',3]]){c.strokeStyle=col;c.lineWidth=w*v.K;c.beginPath();c.moveTo(a,b);c.lineTo(x,y);c.stroke();}}
  if(m.fz){const z=m.fz;for(const f of v.fr)if(!f.landed&&f.age===0&&!f.dead){const w=v.rad(f.l)*2/P;D(c,'freeze2',w<22?'ring16':w<34?'ring28':'ring40',st(t,8,4),f.x,f.y,P);}
   if(v.sw&&z.n>0){const r=v.rad(v.held),x=Math.max(v.L+r,Math.min(v.R-r,v.sw[2])),y=Math.max(v.line+r,Math.min(v.bot-r,v.sw[3])),w=r*2/P;c.globalAlpha=.55;v.hsp==='stone'?drawStone(c,x,y,r):drawFruit(c,x,y,r,v.held,'');c.globalAlpha=1;D(c,'freeze2',w<22?'ring16':w<34?'ring28':'ring40',st(t,8,4),x,y,P);}
   const o=P;D(c,'freeze2','cornertl',0,v.L-o,v.line-o,P);D(c,'freeze2','cornertr',0,v.R,v.line-o,P);D(c,'freeze2','cornerbl',0,v.L-o,v.bot,P);D(c,'freeze2','cornerbr',0,v.R,v.bot,P);D(c,'freeze2','rec',st(t,2,2),v.R-26*P,v.line+9*P,P);
   const s=z.t<.4?on(z.t,20,8):z.e>0?on(z.e,26,8):-1;if(s>=0){const b=NIA('freeze2','shutter',s);clip(c,v.L-P,v.line-P,v.R-v.L+2*P,v.bot-v.line+2*P,()=>{const q=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;c.drawImage(b.cv,v.L-3*P,v.line-3*P,v.R-v.L+6*P,v.bot-v.line+6*P);c.imageSmoothingEnabled=q;});}}},
 /* over the whole jar: the claw, and the stand the jar turns on */
 top(c,v,g){const m=v.m,P=v.P;
  if(m.cl){const q=m.cl,f=q.f,hg={16:29,32:37,50:46}[q.z]*P,z=q.z,hy=q.st===4?q.y-hg-(q.t/.6)*40*v.K:q.y-hg,ry=Math.min(v.line-52*v.K,hy-10*P),sl=q.sl&&q.st===3,i=q.st===0?0:q.st===1?on(q.t,12,4):q.st===4?Math.max(0,1-Math.floor(q.t*8)):3,A=sl?'slip':'claw',B=sl?'frontslip':'front',n=sl?on(q.t-1.6,14,6):i,vx=q.st===3?q.vx||0:0;
   if(q.st>1){for(let x=Math.floor(v.L/P)*P;x<v.R;x+=16*P)clip(c,v.L,ry-20*P,v.R-v.L,60*P,()=>D(c,'claw','rail',0,x,ry,P));D(c,'claw','trolley',Math.abs(vx)>20?st(v.t,10,4):0,q.x,ry,P);}
   const cb=NIA('claw','cable',0);c.imageSmoothingEnabled=false;for(let y=q.st>1?ry+8*P:-v.H;y<hy;y+=8*P){const h=Math.min(8,Math.ceil((hy-y)/P));c.drawImage(cb.cv,0,0,6,h,Math.round(q.x/P)*P-3*P,y,6*P,h*P);}c.imageSmoothingEnabled=true;
   D(c,'claw',A+z,n,q.x,hy,P);if(q.h){const ox=f.x,oy=f.y;f.x=q.x;f.y=q.y+(sl?on(q.t-1.6,14,6)*P:0);v.F(f);f.x=ox;f.y=oy;}else if(q.st<2)v.F(f);D(c,'claw',B+z,n,q.x,hy,P);}
  if(g){const X=(v.L+v.R)/2,s=1-.28*g.e,Y=(v.line+v.bot)/2+(v.bot-v.line)/2*s;c.save();c.globalAlpha=g.e<.5?Math.ceil(g.e*4)/4:1;c.translate(X,Y);c.scale(s,s);D(c,'globe',g.p[0],g.p[1],0,0,P);c.restore();}},
 cx:(v,x,X)=>{const w=18*v.P;return Math.max(v.L+w,Math.min(v.R-w,x==null?X:v.L0+x*(v.R0-v.L0)));},
 ball(c,x,y,P,rl){D(c,'bowl2','ball',((Math.floor(rl/(11.8*P))%8)+8)%8,x,y,P);},
 hand(c,v,x,y){c.strokeStyle='#3b234622';c.lineWidth=2;NIT.ball(c,x,y,v.P,0);}};})();
/* the rim pieces: how often each moves and what sets it off */
if(typeof FXS!=='undefined'){const RP=(id,pref,w,rest,rf,acts,T)=>{FXS[id]={x:g=>fxBX(id,pref,w,g),ev(s,n,o,A){const k=acts[n];if(k&&s.p>0&&(o.go==null||k[2])&&!(s.nq>A.t-.4)){s.nq=A.t;s.na=k[0];}},back(c,g,s,t,A){if(!(s.p>0))return;const P=Math.max(2,Math.round(fxBP(g)*.75)),q=s.nq==null?9:A.t-s.nq;c.save();c.globalAlpha=s.p;let p='rest',i=RMO?0:Math.floor(t*rf)%rest;if(s.na)for(let k=0,o=0;k<s.na.length;k++){const n=NART[id][s.na[k]][4].length,d=n/12;if(q<o+d){p=s.na[k];i=Math.min(n-1,Math.floor((q-o)*12));break;}o+=d;}NIT.D(c,id,p,i,this.x(g),fxRim(g),P,1);c.restore();}};};
 RP('scales2',.34,34,4,3,{scales2:[['act']]});RP('bowl2',.66,40,1,1,{strike:[['act','set']]});RP('ubend',.5,38,4,3,{ubend:[['act'],0,1]});}
