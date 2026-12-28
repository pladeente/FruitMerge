/* ---- the player. Every part is a small canvas at its own size, moved in whole cells by step-end keyframes of transform and opacity only, so the phone's graphics process plays the film by itself while the game's scripts load (the same trick as the old logo.png splash) */
const LF=(()=>{
/* THE CAST ALONG THE BOTTOM. Who stands there is CAST.who, in this order (made by source/cast.js). The places are here: the first character takes the first place, and so on. [x, y] of an 18x17 frame's top left corner, in cells */
const SLOT={up:[[5,396],[183,384],[186,403],[2,376],[30,404],[158,404],[53,404],[135,404],[94,404]],
 side:[[176,187],[202,184],[226,186],[150,185],[124,188],[98,185],[72,188],[46,185],[20,188]]};
const FR=1000/30,TK=1000/12,mq=q=>matchMedia(q).matches;
return{SLOT,len:3400,make(root,im,cast,O={}){ /* root: the box to fill. im: {up,side} the two sheets, loaded or not. cast: cast.png, loaded */
 const F=LF.film,st=O.still!=null?O.still:mq('(prefers-reduced-motion:reduce)')||!root.animate,S={v:0,k:'',T:performance.now()};let world,fill,W0;
 const cv=(w,h,cls)=>{const c=document.createElement('canvas');c.width=w;c.height=h;c.style.cssText=`position:absolute;left:0;top:0;width:${w}px;height:${h}px;image-rendering:pixelated;`+(cls||'');return c;};
 const box=(x,y,w,h,clip)=>{const d=document.createElement('div');d.style.cssText=`position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;`+(clip?'overflow:hidden;':'');return d;};
 const run=(el,K,o)=>{if(st)return;const a=el.animate(K,Object.assign({fill:'both'},o));a.currentTime=performance.now()-S.T;return a;};
 /* steps: [[time in ms, x, y, opacity?]...], held until the next */
 const step=(el,P,o={})=>{const D=o.dur||P[P.length-1][0]+1,t0=P[0][0];return run(el,P.map(([t,x,y,a])=>({offset:Math.min(1,(t-t0)/(D-t0)),easing:'step-end',transform:`translate(${x}px,${y}px)`,...(a==null?{}:{opacity:a})})).concat({offset:1,transform:`translate(${P[P.length-1][1]}px,${P[P.length-1][2]}px)`,...(P[0][3]==null?{}:{opacity:P[P.length-1][3]})}),{duration:D-t0,delay:t0+(o.at||0),iterations:o.loop?Infinity:1,fill:o.loop?'none':'both'});};
 function build(k){const f=F[k],A=im[k];S.k=k;const L=LF.len=st?1000:Math.round(f.t1*1000+480),mel=f.melon*1000;root.textContent='';W0=box(0,0,f.W,f.H);W0.style.transformOrigin='0 0';world=box(0,0,f.W,f.H);W0.appendChild(world);root.appendChild(W0);
  const spr=(s,w)=>{const[x,y,sw,sh]=f.S[s],c=cv(sw,sh,st?'':'will-change:transform');c.getContext('2d').drawImage(A,x,y,sw,sh,0,0,sw,sh);return c;};
  const put=(s,x,y,css)=>{const c=spr(s);c.style.left=x+'px';c.style.top=y+'px';if(css)c.style.cssText+=css;world.appendChild(c);return c;};
  let li=0,dripped=0;
  const drips=()=>{if(st)return;f.tip.forEach(([s,x,y],i)=>{const c=put(s,x,y,'opacity:0'),P=[[0,0,0,0],[FR,0,-1,1],[FR*9,0,0,1],[FR*16,0,1,1]];let d=1,v=.6,t=FR*17;const to=f.floor-y-6;while(d<to){v=Math.min(9,v+.7);d=Math.min(to,d+v);P.push([t,0,Math.round(d),1]);t+=FR;}P.push([t,0,to,0]);step(c,P,{dur:4600,loop:1,at:1500+i*1130});});};
  for(const e of f.E){
   if(e.k==='letter'&&!dripped){dripped=1;drips();}
   if(e.k==='cast'){LF.SLOT[k].slice(0,CAST.who.length).forEach(([x,y],i)=>{const w=CAST.who[i],o=box(x+((18-CAST.w)>>1),y+17-CAST.h,CAST.w,CAST.h+2),sh=cv(18,4),g=sh.getContext('2d');g.fillStyle='#2f7a3c';g.fillRect(2,0,14,4);g.fillRect(0,1,18,2);sh.style.top=CAST.h-2+'px';sh.style.left=((CAST.w-18)>>1)+'px';o.appendChild(sh);
     const j=box(0,0,CAST.w,CAST.h,1),c=cv(CAST.W,CAST.h,st?'':'will-change:transform');c.getContext('2d').drawImage(cast,0,i*CAST.h,CAST.W,CAST.h,0,0,CAST.W,CAST.h);c.style.transform=`translate(${-w.still*CAST.w}px,0)`;j.appendChild(c);o.appendChild(j);world.appendChild(o);
     let t=0;const P=[[0,-w.still*CAST.w,0]];t=TK*(3+i*2);for(const[q,n]of w.seq){P.push([t,-q*CAST.w,0]);t+=n*TK;}step(c,P,{dur:t,loop:1});
     step(j,[[0,0,0],...[-2,-4,-5,-5,-4,-2,0].map((v,n)=>[mel+40+i*70+n*FR*1.5,0,v])]);});continue;}
   if(e.k==='fill'){const[, ,w,h]=f.S[e.s],b=box(e.x,e.y,w,h,1);fill=spr(e.s);fill.style.transition='transform .18s linear';b.appendChild(fill);world.appendChild(b);S.w=w;S.bar(S.v);continue;}
   if(e.k==='bird'){const[, ,w,h]=f.S.bird,o=box(e.x,e.y,e.w,h,1),c=spr('bird');o.appendChild(c);world.appendChild(o);const t0=e.t*1000,n=e.f.length,P=[],at=q=>t0+q*FR;for(let q=0;q<n-1;q+=3)P.push([at(q),-(2+(q/3&1))*e.w,0]);const la=at(n-1);P.push([la,0,0]);step(c,[[0,-2*e.w,0],...P.slice(1)]);step(o,[[0,e.f[0][1],e.f[0][2]],...e.f.map(([q,x,y])=>[at(q),x,y])]);
    if(!st){const Q=[[0,0,0],[1500,-e.w,0],[1660,0,0],[1800,-e.w,0],[1960,0,0]];step(c,Q,{dur:3600,loop:1,at:la+200});}continue;}
   const c=put(e.s,e.x,e.y);
   if(e.k==='pile'||e.k==='rim')step(c,[...(e.t?[[0,e.f[0][1],e.f[0][2]]]:[]),...e.f.map(([q,x,y])=>[e.t*1000+q*FR,x,y])]);
   else if(e.k==='cloud'){const P=[],s=li++%2?1:-1;[0,1,2,3,4,5,6,7,8,7,6,5,4,3,2,1].forEach((x,n)=>P.push([n*620,x*s,0]));step(c,P,{dur:16*620,loop:1});}
   else if(e.k==='letter'){const n=e.n,t0=40+n*85,H0=-(e.y+f.by+60),P=[[0,0,H0]];for(let q=0;q<=9;q++)P.push([t0+q*FR,0,Math.round(H0*(1-(q/9)**1.7))]);[-3,-6,-7,-7,-6,-3,0,-1,-2,-1,0].forEach((y,q)=>P.push([t0+(10+q)*FR,0,y]));step(c,P);
    if(!st)step(c,[[0,0,0],[FR,0,-1],[FR*3,0,-2],[FR*5,0,-3],[FR*9,0,-2],[FR*11,0,-1],[FR*13,0,0]],{dur:3000,loop:1,at:L-250+n*90});}
   else if(e.k==='credit')step(c,[[0,0,5,0],[1080,0,5,.35],[1140,0,3,.7],[1200,0,-1,1],[1270,0,0,1]]);
  }
  /* small lights on the jar and the letters */
  if(!st){const J=f.S.jf,jf=f.E.find(e=>e.id==='jf'),G=[[jf.x+J[2]-9,jf.y+6,2000],[jf.x+6,jf.y+42,3100],...f.E.filter(e=>e.id==='face1'||e.id==='face7').map((e,i)=>[e.x+f.S[e.s][2]-9,e.y+9,2500+i*1500])];for(const[x,y,t]of G){const b=box(x-4,y-4,9,9,1),c=spr('gl');b.appendChild(c);b.style.opacity=0;world.appendChild(b);step(b,[[0,0,0,1],[330,0,0,0]],{dur:3700,loop:1,at:t});step(c,[[0,0,0],[80,-9,0],[160,-18,0],[250,-27,0]],{dur:3700,loop:1,at:t});}
   step(world,[[0,0,0],...[2,1,-1,0].map((y,n)=>[mel+n*FR*1.5,0,y])]);}
  S.len=L;}
 S.bar=v=>{S.v=v=Math.max(0,Math.min(1,v));if(fill)fill.style.transform=`translate(${Math.round(v*S.w)-S.w}px,0)`;};
 S.fit=()=>{const w=root.clientWidth,h=root.clientHeight,want=w>h?'side':'up',k=im[want].complete&&im[want].naturalWidth?want:S.k||(want==='up'?'side':'up');if(!im[k].naturalWidth)return;if(k!==S.k)build(k);const f=F[k],d=devicePixelRatio||1,n=v=>Math.round(v*d)/d,z=Math.max(1,Math.floor(Math.min(w/f.W,h/f.H)*d*1.012))/d;W0.style.transform=`translate(${n((w-f.W*z)/2)}px,${n((h-f.H*z)/2)}px) scale(${z})`;};
 root.style.cssText+=';overflow:hidden;background:linear-gradient(#2f8fc8 50%,#2f7a3c 50%)';S.fit();return S;}};})();
