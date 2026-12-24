/* Spawn's jar scene, stills only: the look, before any animation. Loads after fx.js and spawn.js. Reads l: p, ph, done, hx, hy, hr, fr = the fruit in the jar [{x,y,r,l}],
   and from window.SPJ what the rule would say: sky 0..1 = his bar, toads [[x, y of its feet, pose, flip]], tads [[x,y,pose,flip]] and eggs [[x,y,[path in cells],stage]] in world px, melt [[fruit index, 0..1, seed]] */
(function(){
const T=CTD,K=NBK,{C,cl,lp,goo}=T,{grid,part,put,ell,poly,cap,chain,line,by,hs,bake}=K,rgbm=K.mix;
BSKYB.spawn=1.2;FXBD.spawn=4;
ARENA.B_spawn={sky:['#1c0f36','#e0703c'],gr:'#2a1626',wx:'embers',wn:.35,wc:['#ffb03a','#ff7a2a'],dk:0,jar:['#d8f060',.05],vg:.4};
const F=FXS.B_spawn={L:null,
 lay(g){const W=g.W,H=g.H,l0=g.l0!=null?g.l0:g.top,z=Math.min(g.z0||ZBS,H/(BSKYB.spawn*W+H-l0)),sl=W/2-(W/2)/z,sr=W/2+(W/2)/z,st=H-H/z,hb=H+(82-H)/z,/* under his bar */Q=Math.min(fxBP(g),Math.floor((fxRim(g)-hb)/80*20)/20),x0=Math.round((g.L+g.R)/2/Q)*Q,rim=Math.round(fxRim(g)/Q)*Q,Y={Q,sl,sr,st,x0,rim,k:[W,H,Q,Math.round(sl),Math.round(st)].join()};if(!F.L||F.L.k!==Y.k)F.L={k:Y.k,m:new Map()};return Y;},
 p(k,fn){let v=F.L.m.get(k);if(v===undefined){v=fn();F.L.m.set(k,v);}return v;},
 blit(c,b,Y,dx=0,dy=0){if(!b)return;const sm=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;c.drawImage(b.cv,Y.x0+(b.ax+dx)*Y.Q,Y.rim+(b.ay+dy)*Y.Q,b.w*Y.Q,b.h*Y.Q);c.imageSmoothingEnabled=sm;},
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
 /* ---- the fumes off his back: stippled and curling, as Dee drew them. They climb from each gland and spread out over his head, and as his bar fills they take the whole sky (Dee, 25 Dec).
    u = his bar 0..1. The first puffs are his own; the rest are ordered by how far they are from him, so the cloud grows outward, the back ones darker ---- */
 PF:[[36,-31,3],[33,-37,3.6],[38,-41,4.4],[31,-47,4],[37,-51,5.4],[44,-53,3.8],[29,-56,4.4],[39,-60,6.2],[31,-64,5],[46,-66,5],[38,-70,6.6],[27,-71,5],[49,-75,5.4],[-42,-78,4],[-36,-81,5.4],[17,-79,6],[-26,-82,6.4],[41,-79,7],[5,-82,6.4],[-15,-83,6.6],[29,-80,7.4],[-5,-84,6.6]],
 CU:{4:1,7:-1,10:1,14:-1,15:1,17:-1,18:-1,19:1,20:1},
 cloud(g){if(F.CL)return F.CL;const L=[];for(let r=0;r<12;r++)for(let q=0;q<13;q++){const x=-84+q*14+(r%2?7:0)+(hs(q,r+40)-.5)*11,y=-114+r*8.6+(hs(r+3,q+60)-.5)*8,d=Math.min(Math.hypot((x-38)*.8,y+66),Math.hypot(x*.55,(y+86)*1.2)),z=hs(q+7,r+80);L.push([x,y,5.5+z*z*9,d+hs(q,r+90)*10,hs(q+1,r+21)]);}return F.CL=L.sort((a,b)=>a[3]-b[3]);},
 fume(g,u){const Y=F.lay(g),G=grid(220,130,110,118),R=['#4a4a22','#7c8026','#aeb42e','#d8dc4c','#f6f698'],D=['#33331c','#53561f','#767a26','#9aa02e','#c4c84a'];G.ol=null;
  const puff=(x,y,r,P,curl,ol,sf)=>{const rx=r*(sf?1.2:1.3);part(G,G=>ell(G,x,y,rx,r,(i,j,u,v)=>{const d=Math.hypot(u,v),l=-v*.8-u*.35,h=by(i,j);if(sf?d>.62&&h<(d-.6)*2.3:d>.8&&l<.35&&(i+j)&1)return null;return P[l>.62-(sf?.1*h:0)?3:l>.2-(sf?.12*h:0)?2:l>-.35?1:0];}),{ol});
   if(curl)for(let q=0;q<60;q++){const t=q/59,a=(curl>0?-.4:3.5)+curl*t*8.6,rr=1-t*.82;put(G,x+Math.cos(a)*rr*rx*.74,y+Math.sin(a)*rr*r*.74,t<.6?P[4]:P[3]);}},
   L=F.cloud(g),n=Math.round(L.length*Math.pow(cl((u-.06)/.84,0,1),1.7)),far=L.slice(0,n).map((e,k)=>[...e,k]).sort((a,b)=>a[4]-b[4]);
  /* a flat haze behind, broken into dots at its edge, so no clear sky shows between the puffs */
  for(const[x,y,r,d,z,k]of far){const rr=r*1.7*cl(.3+(n-k)/16,.3,1);ell(G,x,y,rr*1.3,rr,(i,j,u,v)=>{const q=Math.hypot(u,v);return q>.55&&by(i,j)<(q-.5)*2.1?null:D[1];});}
  const E1=['#45481f','#5f6322','#7e8228','#9ea432','#c8ce50'];
  for(const[x,y,r,d,z,k]of far){const rr=r*cl(.35+(n-k)/14,.35,1);puff(x,y,rr,z<.45?D:E1,z>.3&&rr>5.5&&k%2?(k%4===1?1:-1):0,null,1);}
  for(let q=0;q<Math.round(230+u*300);q++){const e=n&&q%2?far[(q*7)%n]:F.PF[q%F.PF.length],a=hs(q,31)*6.283,l=e[2]*(1.05+hs(q,32)*.75);if(n&&G.c[(Math.floor(e[1]+Math.sin(a)*l)+G.oy)*G.w+Math.floor(e[0]+Math.cos(a)*l*1.35)+G.ox])continue;put(G,e[0]+Math.cos(a)*l*1.35,e[1]+Math.sin(a)*l,R[1+(q%3)]);}
  F.PF.forEach(([x,y,r],k)=>puff(x,y,r*(1+u*.12),R,F.CU[k],'#5c5e22'));
  return bake(G);},
 /* ---- on the jar: poison over the rim and down the inside in ropes of every length, thin webs where two part, and two long runs down the walls ---- */
 drips(g){const Y=F.lay(g),{Q}=Y,a=Math.round((g.L-Y.x0)/Q),b=Math.round((g.R-Y.x0)/Q),G=grid(130,130,65,14),S=[],top=[];
  for(let x=a+2;x<=b-2;x+=3)top.push([x,2.6+Math.sin(x*.31)*.7,(x<a+4||x>b-6?1.9:2.6)+Math.sin(x*.47+1)*.7]);S.push(top);
  const D=[[3,30,2.1],[8.6,9,1.5],[14,17,2.5],[17.4,8,1.3],[23.5,33,2.7],[29.4,12,1.9],[33.4,20,1.5],[40,8,2.2],[46.4,14,1.6],[51.6,25,2.4],[55.4,11,1.3],[61.6,40,3.1],[68,14,2],[73.4,7,1.6],[79,27,2.2],[84,12,1.6],[88.4,19,1.9]];
  D.forEach(([dx,l,w],k)=>{const x=a+dx;if(x>b-2)return;const s1=Math.sin(k*2.1)*.7,P=[[x-w*.3,2.4,w*1.45],[x,2+l*.22,w*1.02],[x+s1*.6,2+l*.5,w*.7],[x+s1,2+l*.8,w*.62],[x+s1*.8,2+l,w*1.05]];S.push(P);
   if(k%4===2)S.push([[x+s1*.8,2+l+w*2.4+3,w*.5],[x+s1*.8,2+l+w*2.4+4.4,w*.72]]);});
  for(const[x,l,w]of[[a+.4,58,2.2],[b-.4,46,2]])S.push([[x,5,w*1.3],[x,l*.35,w],[x,l*.7,w*.62],[x,l,w*1.05]]);
  goo(G,S,{rough:.12});return bake(G);},
 /* ---- the pool: thick, slow, scummed over, with lumps rising in it ---- */
 pool(g){const Y=F.lay(g),{Q}=Y,a=Math.round((g.L-Y.x0)/Q),b=Math.round((g.R-Y.x0)/Q),fy=Math.round((g.bot-Y.rim)/Q),G=grid(130,46,65,0);G.oy=40-fy;G.ol=null;const top=i=>fy-15+Math.sin(i*.21)*1.3+Math.sin(i*.083+1)*1.4,P=['#3f6e0c','#558a0e','#6fa812','#86bc14','#9ed01a'];
  for(let i=a;i<b;i++)for(let j=Math.round(top(i));j<fy;j++){const v=(j-top(i))/15,q=v*4.4+Math.sin(i*.17+j*.9)*.38+Math.sin(i*.41-j*.5)*.22,k=cl(4-Math.floor(q),0,4);put(G,i,j,P[k]);}
  for(let q=0;q<26;q++){const x=a+4+hs(q,51)*(b-a-8),y=top(x)+4+hs(q,52)*8,l=2+hs(q,53)*5;for(let i=-l;i<l;i++)put(G,x+i,y+Math.round(Math.sin(i*.8+q)*.6),q%3?'#a6d81c':'#558a0e');}
  return bake(G);},
 tick(s,g,dt,A){bossT(s,dt);F.lay(g);s.p=Math.max(s.p,.01);},
 /* its skin, drawn in front of whatever stands in it: a rolled wet lip, lumps, bubbles you can see through */
 lip(g){const Y=F.lay(g),{Q}=Y,a=Math.round((g.L-Y.x0)/Q),b=Math.round((g.R-Y.x0)/Q),fy=Math.round((g.bot-Y.rim)/Q),G=grid(130,46,65,0),top=i=>fy-15+Math.sin(i*.21)*1.3+Math.sin(i*.083+1)*1.4,S=[[]];G.oy=40-fy;G.ol=null;
  for(let i=a;i<=b+2;i+=3)S[0].push([i,top(i)+1,1.6+Math.sin(i*.37)*.6+Math.sin(i*.9)*.25]);
  for(const[x,r]of[[9,3.4],[31,2.6],[36,3.6],[57,3],[78,3.8],[84,2.4]])S.push([[a+x-r*.7,top(a+x)+1.6,r*.62],[a+x+r*.7,top(a+x)+1.2,r*.62]]);
  goo(G,S,{rough:.05,dull:1,nocr:1,M:2});
  for(const[x,r]of[[13,2.6],[16.6,1.5],[44,2.2],[66,3],[70.6,1.7],[90,2]]){const cx=a+x,cy=top(cx)-r*.5;ell(G,cx,cy,r,r,(i,j,u,v)=>{const d=Math.hypot(u,v);return d>.72?'#5f9410':u+v<-.5&&d>.3?'#fbffc8':'#c6ec4a';});}
  return bake(G);},
 J(){return window.SPJ||{};},
 bg0(c,g,s,t){const Y=F.lay(g),u=F.J().sky||0;F.blit(c,F.p('fd',()=>F.field(g)),Y);if(u>0){c.save();c.globalAlpha*=Math.ceil(u*6)/6*.42;c.fillStyle='#5c6418';c.fillRect(Y.sl-8,Y.st-8,Y.sr-Y.sl+16,g.H-Y.st+16);c.restore();}},
 bg(c,g,s,t){const Y=F.lay(g),u=Math.round((F.J().sky||0)*20)/20;F.blit(c,F.p('fu'+u,()=>F.fume(g,u)),Y);},
 clip(c,g,Y){c.beginPath();c.rect(g.L,Y.rim-6*Y.Q,g.R-g.L,g.bot-Y.rim+6*Y.Q);c.clip();},
 back(c,g,s,t){const Y=F.lay(g);c.save();F.clip(c,g,Y);F.blit(c,F.p('pl',()=>F.pool(g)),Y);c.restore();},
 front(c,g,s,t){const Y=F.lay(g),{Q}=Y,P=g.P,J=F.J(),fr=s.l.fr||[],im=(b,x,y,q)=>{c.imageSmoothingEnabled=false;c.drawImage(b.cv,Math.round(x+b.ax*q),Math.round(y+b.ay*q),b.w*q,b.h*q);};c.save();F.clip(c,g,Y);
  for(const[i,u,sd]of J.melt||[]){const f=fr[i];if(f)im(F.p('ct'+[f.l,Math.round(f.r),u,sd],()=>T.coat(f.l,f.r/P,u,sd||1)),f.x,f.y,P);}
  /* the pool again over the feet of the fruit, so they stand in it */
  c.globalAlpha=.66;F.blit(c,F.p('pl',()=>F.pool(g)),Y);c.globalAlpha=1;F.blit(c,F.p('lp',()=>F.lip(g)),Y);
  for(const[x,y,pts,st]of J.eggs||[])im(F.p('eg'+JSON.stringify([pts,st]),()=>T.eggs(pts,st)),x,y,P);
  for(const[x,y,k,fl]of J.tads||[])T.small(c,k,x,y,P,fl);
  for(const[x,y,k,fl]of J.toads||[]){T.small(c,k,x,y,P,fl);if(k==='stun')for(const[a,b]of[[-7,-14],[0,-17],[7,-14]])T.small(c,'star',x+a*P,y+b*P,P);}
  F.blit(c,F.p('dr',()=>F.drips(g)),Y);c.restore();
  F.blit(c,F.p('td',()=>bake(T.toad())),Y);}
};
})();
