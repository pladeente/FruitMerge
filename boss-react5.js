/* ---------- boss-react5.js (27 Dec 2026, v1.243): what feeds two of the final bosses, and their new phase 2 moves (The Reaper, Spawn). A final boss has no way out (the user).
 The rules are in engine.js (rp* after rpTick, spw* before spwTick; the toad that goes to a light is in Plague.drop, boss-spawn.js). This file draws them: the ghost hand on the fruit he wants, the fruit set in the five keys of his crown, broken Glass; Spawn's spit, melting sugar, moths round a light. ---------- */
(()=>{
const{K,by,cl,spr,im,cell,glint,wrap}=BRX,NB=NBK,st=(t,f)=>RMO?0:Math.floor(t*f),es=u=>u*u*(3-2*u),RP=FXS.B_reaper,SP=FXS.B_spawn;
const GB=['#0f4a46','#1f8a72','#5fe0ba','#c8fff0','#ffffff'],GO='#062024';
/* the ghost hand that closes over the fruit he wants: a wrist of two bones that fades upward, a palm, four fingers of three bones over the front of the fruit, a thumb round its right side. R the fruit in cells, op 0 shut, 1 easing, 2 open wide. Each is its own drawing */
const hand=(R,op)=>RP.p('gh'+R+','+op,G=>{const{part,poly,cap,put}=NB,o={ol:GO},W=R*.62+3,ky=-R-3-op*2,q=cl(R/11,.8,1.35),bone=(i,j,s,n)=>GB[s<.14||s>.88?3:n>.3?4:n>-.4?3:2],seg=(a,b,r0,r1)=>part(G,G=>cap(G,a[0],a[1],r0,b[0],b[1],r1,bone),o);
 for(const s of[-1,1])part(G,G=>cap(G,s*2.7,ky-9,2,s*4.2,ky-31,1.6,(i,j,s,n)=>GB[n>.2?3:n>-.5?2:1]),o);
 part(G,G=>poly(G,[[-W-1.5,ky+1.5],[-W*.85,ky-5],[-4.5,ky-10],[4.5,ky-10],[W*.85,ky-5],[W+1.5,ky+1.5]],(i,j)=>GB[j<ky-7?3:j<ky-1?2:1]),o);
 for(const a of[-.5,0,.5])for(let k=0;k<6;k++)put(G,Math.round(a*(W*.75+k*W*.05)*1.25),Math.round(ky-6+k),GB[0]);
 {const a=[W+.5,ky-3],b=[R+4+op*2.5,-R*.5-op],c=[R+2.5+op*4,R*.05-op*2],d=[R*.76+op*7.5,R*.34-op*1.2];seg(c,d,1.5*q,.4);seg(b,c,1.8*q,1.5*q);seg(a,b,2.1*q,1.8*q);}
 for(const k of[0,3,1,2]){const a=(k-1.5)/1.5,L=(1-Math.abs(a))*R*.2,p=[[a*W,ky],[a*(W+R*.26+op*2.5),-R*.82-op*1.5],[a*(W+R*.3+op*4),-R*.5+L*.2-op*2],[a*(W*.9+R*.2+op*5.5),-R*.2+L*.3-op*3]];seg(p[2],p[3],1.5*q,.4);seg(p[1],p[2],1.8*q,1.5*q);seg(p[0],p[1],2.1*q,1.8*q);}
 {put(G,1-G.ox,1-G.oy,GO);G.c0=G.c[G.w+1];G.c[G.w+1]=0;}
 /* the wrist thins out into mist, one row of checker after another */
 for(let j=ky-34;j<ky-12;j++){const u=(ky-12-j)/20;for(let i=-9;i<9;i++){const x=i+G.ox,y=Math.round(j)+G.oy;if(x>=0&&y>=0&&x<G.w&&y<G.h&&(by(i+64,j+128)<u||u>.45&&G.c[y*G.w+x]===G.c0))G.c[y*G.w+x]=0;}}},[R*2+44,R*2+66,R+22,R+48]);
const putB=(c,b,x,y,P,z=1)=>{if(b)c.drawImage(b.cv,fq(x,P)+b.ax*P*z,fq(y,P)+b.ay*P*z,b.w*P*z,b.h*P*z);};
/* a fruit gone to a soul: its own drawing, its lights turned to his pale green. n pixels across */
const SF={},soulF=(l,gold,n)=>{const k=[l,gold?1:0,n].join();if(SF[k])return SF[k];const v=document.createElement('canvas');v.width=v.height=n;const x=v.getContext('2d',{willReadFrequently:true});drawFruit(x,n/2,n/2,n/2-1.5,l,'');const d=x.getImageData(0,0,n,n),a=d.data,R=(gold?['#4a2a08','#a8741a','#f4bb4a','#fff0b0']:['#0a2a30','#1f7a6c','#6fe0bc','#eafff6']).map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)));
 for(let i=0;i<a.length;i+=4){if(a[i+3]<110){a[i+3]=0;continue;}a[i+3]=255;const y=(a[i]*.3+a[i+1]*.59+a[i+2]*.11)/255,c=R[y<.2?0:y<.42?1:y<.72?2:3];for(let e=0;e<3;e++)a[i+e]=Math.round(a[i+e]*.34+c[e]*.66);}x.putImageData(d,0,0);return SF[k]=v;};
/* the bows of the crown's five keys, in his own cells: two inner, two outer, the tall one */
const SL=[[-12.9,-74.4],[12.9,-74.4],[-23.2,-64.7],[23.2,-64.7],[0,-78.5]],slot=(g,s,k)=>{const Y=RP.lay2(g);return[Y.x0+(SL[k][0]+Math.round((s.hlx||0)*.7))*Y.Q,Y.rim+(SL[k][1]+(s.hd||0))*Y.Q,Y.Q];};
/* a soul set in a key: a cold flame behind it, the fruit, four gold claws that hold it */
const flame=(f,gold)=>RP.p('sf'+[f,gold?1:0],G=>{for(let j=-13;j<8;j++)for(let i=-9;i<9;i++){const u=i+.5,v=j+.5,w=v<0?7.4*Math.sqrt(Math.max(0,1-Math.pow(v/(11.2+[0,1.1,.4,-.7][f]),2)))+Math.sin(v*.9+f*1.57)*.8:7.4*Math.sqrt(Math.max(0,1-v*v/54)),e=w-Math.abs(u);if(e>0&&w>1)NB.put(G,i,j,gold?(e<1.5?'#7a4410':e<2.6?'#c77d00':'#ffe99a'):e<1.5?GB[0]:e<2.6?GB[1]:GB[2]);}},[24,28,12,16]);
const claws=()=>RP.p('sclw',G=>{for(const[a,b]of[[-7,-6],[5,-6],[-7,4],[5,4]])for(let j=0;j<3;j++)for(let i=0;i<3;i++){const x=a<0?i:2-i,y=b<0?j:2-j;NB.put(G,a+i,b+j,x===2||y===2?(x===2&&y===2?0:'#170b26'):x+y===0?(b<0?'#ffe99a':'#c77d00'):b<0?'#f4bb4a':'#8a4f0c');}},[20,20,10,10]);
const setIn=(c,x,y,Q,l,gold,t,k)=>{putB(c,flame((st(t,8)+k*3)%4,gold),x,y,Q);const v=soulF(l,gold,24);c.imageSmoothingEnabled=false;c.drawImage(v,fq(x,Q)-6*Q,fq(y,Q)-6*Q,12*Q,12*Q);putB(c,claws(),x,y,Q);};
const SHD=[`
..kk.
.kwbk
kwbbk
kbbk.
.kk..`,`
kkkk.
kwbbk
.kbk.
.kk..
.....`,`
.kk..
kwbk.
kbbk.
.kbbk
..kk.`],SHP={k:'#1c4a70',w:'#ffffff',b:'#9fdcf5'};
wrap('B_reaper',{
 tick(s,g,dt,A){if(s.rcT!=null&&(s.rcT+=dt)>9)s.rcT=9;if(s.hid)for(const k in s.hid)if((s.hid[k]-=dt)<=0)delete s.hid[k];
  if(s.l.so&&!RMO&&!s.l.map&&Math.random()<dt*7){const o=s.l.so;A.add({k:'sq',x:o.x+(Math.random()-.5)*o.r*1.6,y:o.y-o.r*.6,vx:(Math.random()-.5)*14,vy:-40-Math.random()*50,T:.7,col:GB[2+(Math.random()*3|0)],s:2,fa:.4});}
  /* beaten: his crown comes apart and every soul in it falls out and goes free */
  if(s.dnt!=null&&s.dnt>.7&&!s.shF&&s.l.sh){s.shF=1;for(const h of s.l.sh){if(h.k==null)continue;const[x,y,Q]=slot(g,s,h.k),vx=SL[h.k][0]*5;A.burst(x,y,['#c8fff0','#5fe0ba','#ffffff'],12,{v:150,vy:-40,g:60,s:2,T:.7});A.add({k:'fn',x,y,T:1.5,fa:.6,d:(c,q)=>{const v=soulF(h.l,h.gold,24),X=x+vx*q.t,Y=y-90*q.t+230*q.t*q.t*(q.t<.5?1:0)-(q.t>=.5?(q.t-.5)*120-57:0);c.imageSmoothingEnabled=false;c.drawImage(v,fq(X,Q)-6*Q,fq(Y,Q)-6*Q,12*Q,12*Q);}});}}},
 bg(c,g,s,t){const L=s.l.sh;if(!L||!L.length||s.l.map||s.fm<2||s.dnt!=null&&s.dnt>.7||s.fm===2&&s.ct!=null)return;c.save();c.globalAlpha=s.p;c.imageSmoothingEnabled=false;for(const h of L){if(h.k==null||s.hid&&s.hid[h.k]>0)continue;const[x,y,Q]=slot(g,s,h.k);setIn(c,x+(s.dnt!=null?RP.dsh(s,t)*Q:0),y,Q,h.l,h.gold,t,h.k);}c.restore();},
 front(c,g,s,t){const o=s.l.so;if(!o||s.dnt!=null||s.l.map)return;const P=Math.max(2,g.P),R=Math.round(o.r/P),k=s.rcT==null?9:s.rcT,d=k<.45?Math.round((1-es(k/.45))*46):0,op=k<.42?2:k<.52?1:st(t,2.6)%4===1?1:0;c.save();c.globalAlpha=s.p*(k<.12?.5:1);c.imageSmoothingEnabled=false;
  /* a cold ring round the fruit, two cells turning */
  if(k>.45){const n=Math.round(6.283*(o.r+2*P)/P);for(let i=0;i<n;i++)if((i+st(t,9))%8<4)cell(c,o.x+Math.cos(i/n*6.283)*(o.r+2*P)-P/2,o.y+Math.sin(i/n*6.283)*(o.r+2*P)-P/2,P,(i+st(t,9))%8<2?GB[3]:GB[2]);}
  putB(c,hand(R,op),o.x,o.y-d*P,P);c.restore();},
 ev(s,n,o,A,g){const P=Math.max(2,g.P),R=Math.round((o.r||20)/P);
  if(n==='rpreach'){s.rcT=0;s.fl=.8;A.add({k:'fn',x:o.x,y:o.y,T:.85,dl:.45,fa:1,d:(c,q,g2)=>{const u=cl((q.t-.45)/.35,0,1),r=o.r*(1.1+u*.8),m=Math.round(6.283*r/P);for(let i=0;i<m;i++)if((i+Math.round(u*4))%4<(u<.5?3:1))cell(c,o.x+Math.cos(i/m*6.283)*r,o.y+Math.sin(i/m*6.283)*r,P,u<.4?GB[4]:GB[2]);}});}
  if(n==='rpmiss'){s.rcT=null;A.burst(o.x,o.y-o.r,['#c8fff0','#5fe0ba','#ffffff','#1f8a72'],18,{v:210,vy:-70,g:160,s:2,T:.7});A.add({k:'fn',x:o.x,y:o.y,T:.55,fa:.35,d:(c,q)=>putB(c,hand(R,2),o.x+(st(q.t,26)%2?P:-P)*(q.t<.2?1:0),o.y-Math.round(q.t*q.t*150)*P/2,P)});}
  if(n==='rptake'){s.rcT=null;s.hid=s.hid||{};s.hid[o.k]=.95;s.fl=1.1;const v=soulF(o.l,o.gold,Math.max(24,R*2+3)),W0=o.r*1.06;
   A.add({k:'fn',x:o.x,y:o.y,T:.95,fa:1,ly:1,d:(c,q,g2)=>{const[x1,y1,Q]=slot(g2,s,o.k),t=q.t,u=es(cl((t-.22)/.68,0,1)),jx=t<.22?(st(t,30)%2?P:-P):0,x=o.x+(x1-o.x)*u+jx,y=o.y+(y1-o.y)*u-Math.sin(u*Math.PI)*18*g2.K,w=W0+(6*Q-W0)*u;c.imageSmoothingEnabled=false;for(let k=3;k>0;k--){const e=Math.max(0,u-k*.06);if(e>0)cell(c,o.x+(x1-o.x)*e-P,o.y+(y1-o.y)*e-Math.sin(e*Math.PI)*18*g2.K,P,GB[k>2?1:2],3,3);}
    c.drawImage(v,fq(x-w,P),fq(y-w,P),w*2,w*2);if(u<.8)putB(c,hand(R,0),x,y,P,w/W0);},end:A2=>{const[x1,y1]=slot(g,s,o.k);A2.burst(x1,y1,['#ffffff','#c8fff0','#5fe0ba'],14,{v:150,g:60,s:2,T:.5});glint(A2,x1,y1,0,'#c8fff0');}});}
  if(n==='rpback'){const[x0,y0,Q]=slot(g,s,o.k||0);A.burst(x0,y0,['#ffe99a','#f4bb4a','#c8fff0','#ffffff'],16,{v:170,vy:-40,g:200,s:2,T:.6});for(let k=0;k<6;k++)A.add({k:'fn',x:x0,y:y0,T:.18+k*.02,dl:k*.02,fa:1,d:(c,q)=>{const u=cl((q.t-(q.dl||0))/.18,0,1),b=RP.soul(0,(st(q.t,14)+k)%4,1);putB(c,b,x0+(o.x-x0)*u+Math.sin(u*5+k)*6*(1-u),y0+(o.y-y0)*u,P);}});A.add({k:'fn',x:o.x,y:o.y,T:.45,dl:.1,fa:1,d:(c,q)=>{const u=cl((q.t-.1)/.35,0,1),r=o.r*(.7+u);const m=Math.round(6.283*r/P);for(let i=0;i<m;i++)if((i+Math.round(u*5))%3<(u<.5?2:1))cell(c,o.x+Math.cos(i/m*6.283)*r,o.y+Math.sin(i/m*6.283)*r,P,u<.4?'#ffffff':GB[2]);}});}
  if(n==='rpglass'){const Y=RP.lay2(g),x1=Y.x0+(s.fm===1?RP.X1*Y.Q:0),y1=Y.rim-15*Y.Q;if(s.ct==null&&!(s.rp>0)){s.ag=0;s.rp=s.fm===1?RP.RS:RP.RT;s.hit=0;}s.fl=1;
   for(let k=0;k<11;k++){const a=k/11*6.283+.3,sp=70+fhs(k,3)*110;A.add({k:'fn',x:o.x+Math.cos(a)*o.r*.5,y:o.y+Math.sin(a)*o.r*.5,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-70,g:430,T:.9,fa:.7,d:(c,q)=>im(c,spr('rgs'+(k+st(q.t,9))%3,SHD[(k+st(q.t,9))%3],SHP),q.x,q.y,P,k&1)});}
   A.add({k:'fn',x:o.x,y:o.y,T:1.35,dl:.15,fa:.95,d:(c,q)=>{const u=es(cl((q.t-.15)/1.15,0,1));putB(c,RP.soul(s.fm===3?1:0,st(q.t,9)%4,0),o.x+(x1-o.x)*u+Math.sin(q.t*6)*8*(1-u),o.y+(y1-o.y)*u,P);}});}}});

/* ---- Spawn: the spit he throws and how it hangs on a fruit, sugar melting in the toxin, moths round a light ---- */
const TXP={k:'#1e3a08',w:'#f4ffb0',l:'#c6ec4a',g:'#8cc814',d:'#4e8a0c'},DRP=`
...k...
..klk..
..klk..
.kwlgk.
kwllggk
klllggk
.kggdk.
..kkk..`,BLB=[`
.....kkkkkkk......
...kkwwwlllllkk...
..kwwwwllllllllk..
.kwwwlllllllllggk.
.kwwllllllllllggk.
kwwllllllglllllggk
kwllllllgwllllgggk
kllllllllllllggggk
kllllllllllllgggdk
kgllglllllllggggdk
.kgllllllllggggdk.
.kkgglllgggggddkk.
...kkgggggdddkk...
.....kkkkkkkk.....`,`
......kkkkkkkk....
...kkkwwllllllkk..
.kkwwwwlllllllllk.
kwwwwllllllllllggk
kwwlllllllgllllggk
kwlllllllgwllllggk
klllllllllllllgggk
kgllgllllllllgggdk
.kgllllllllggggdk.
..kkggllggggddkk..
....kkgggdddkk....
......kkkkkk......`],MTH=[`
....k...k....
.....k.k.....
.kkkk.b.kkkk.
kwwwbkbkbwwwk
kwoowbbbwoowk
kbwwwbobwwwbk
.kbbbkbkbbbk.
..kwwkokwwk..
..kwbkbkbwk..
...kk.o.kk...
......k......`,`
...k...k...
....k.k....
..kk.b.kk..
..kwkbkwk..
..kwbbbwk..
..kowbowk..
..kbwbwbk..
..kwkokwk..
...kkbkk...
....kok....
.....k.....`],MTP={k:'#3a2214',w:'#fff0c8',b:'#c08a4c',o:'#7a4a22'},GLB=`
.kkk.
kwlgk
kllgk
kggdk
.kkk.`,GL2=`
.kk.
kwgk
kldk
.kk.`,SGR=[`
.kkk.
kwprk
kpwpk
krpwk
.kkk.`,`
.kk..
kwpk.
krpk.
.kk..
.....`],SGP={k:'#7a1440',w:'#ffffff',p:'#ff9ac4',r:'#e0407c'};
/* melted sugar: the toxin's own coat on a fruit, in pink, so it runs the same way */
const syrup=(R,n)=>{const b=CTD.coat(4,R,.15+n*.13,3),x=b.cv.getContext('2d'),d=x.getImageData(0,0,b.cv.width,b.cv.height),a=d.data;for(let i=0;i<a.length;i+=4)if(a[i+3]){const y=(a[i]*.3+a[i+1]*.59+a[i+2]*.11)/255,h=y<.3?'#7a1440':y<.5?'#c8306a':y<.68?'#f0609c':y<.86?'#ff9ac4':'#fff0f6';for(let e=0;e<3;e++)a[i+e]=parseInt(h.slice(1+e*2,3+e*2),16);}x.putImageData(d,0,0);return b;};
const mouth=g=>{const Y=SP.lay(g);return[Y.x0-9*Y.Q,Y.rim-51*Y.Q,Y.Q];};
wrap('B_spawn',{
 tick(s,g,dt){if(s.spD>0)s.spD-=dt;},
 front(c,g,s,t){if(s.dnt!=null||s.l.map||!s.l.fr)return;const P=g.P;c.save();c.globalAlpha=s.p;c.imageSmoothingEnabled=false;
  for(const f of s.l.fr){
   if(f.sp>0&&!(s.spD>0&&f.sp===3)){const R=Math.round(f.r/P),n=cl(8-f.sp,5,7),b=SP.p('cs'+[f.l,R,n],()=>CTD.coat(f.l,f.r/P,.12+n/8*.88,f.l+2));putB(c,b,f.x,f.y,P);
    /* it runs off him in slow drops, and a drop over the fruit for each size it still costs */
    for(const[a,v]of[[-.45,.1],[.2,.55],[.6,.8]]){const u=RMO?.3:(t*.8+v+f.l*.13)%1,x=f.x+a*f.r,y=f.y+Math.sqrt(1-a*a)*f.r;if(u<.45){cell(c,x-P,y-P,P,TXP.k,3,2+Math.round(u*7));cell(c,x,y-P,P,TXP.l,1,1+Math.round(u*7));}else{const z=(u-.45)*(u-.45)*110*P/3;cell(c,x-P,y+z+P,P,TXP.k,3,4);cell(c,x,y+z,P,TXP.k,1,1);cell(c,x,y+z+P,P,TXP.l,1,2);cell(c,x,y+z+3*P,P,TXP.g);}}
    for(let k=0;k<f.sp;k++)im(c,spr('spd',DRP,TXP),f.x+(k-(f.sp-1)/2)*8*P,f.y-f.r-(8+(st(t,5)+k)%4%2)*P,P);}
   if(f.gl&&!f.air){/* rays that turn, and three moths that can't leave it alone */
    for(let k=0;k<10;k++){const a=k/10*6.283+st(t,6)*.105,r0=f.r+3*P,m=k%2?5:3;for(let q=0;q<m;q++)cell(c,f.x+Math.cos(a)*(r0+q*P*1.2)-P/2,f.y+Math.sin(a)*(r0+q*P*1.2)-P/2,P,q<2?'#fff6b0':'#ffd43b');}
    for(let k=0;k<3;k++){const w=(RMO?0:t)*(1.7+k*.35)+k*2.1,x=f.x+Math.cos(w)*(f.r+(11+k*2)*P),y=f.y-f.r*.25+Math.sin(w*1.3+k)*(f.r*.8+5*P);im(c,spr('mth'+(st(t,8)+k)%2,MTH[(st(t,8)+k)%2],MTP),x,y,P);}}}
  c.restore();},
 ev(s,n,o,A,g){const P=g.P;
  if(n==='spspit'){s.spD=.95;if(s.mo==='idle'){SP.mode(s,'lay');s.q={};}const[mx,my,Q]=mouth(g);for(let k=0;k<7;k++)A.add({k:'fn',x:mx,y:my,vx:(k-3)*26,vy:-60-k%3*30,g:420,T:.45+.5,dl:.45,fa:.8,d:(c,q,g2)=>{const u=q.t-.45,P=g2.P;im(c,spr('gl2',GL2,TXP),mx+(k-3)*30*u,my+(-50-k%3*34)*u+230*u*u,P);}});A.add({k:'fn',x:mx,y:my,T:.95,dl:.45,fa:1,ly:1,d:(c,q,g2)=>{const u=cl((q.t-.45)/.5,0,1),X=v=>mx+(o.x-mx)*v,Z=v=>my+(o.y-o.r*.6-my)*v*v-Math.sin(v*Math.PI)*22*g2.K;for(const[e,w]of[[.09,5],[.16,3],[.22,2]]){const v=u-e;if(v>0)im(c,w>2?spr('glb',GLB,TXP):spr('gl2',GL2,TXP),X(v),Z(v),P);}im(c,spr('spb'+st(q.t,10)%2,BLB[st(q.t,10)%2],TXP),X(u),Z(u),P);},end:A2=>{A2.burst(o.x,o.y-o.r*.6,[TXP.l,TXP.g,TXP.w,TXP.d],22,{v:210,vy:-70,g:420,s:2,T:.7});if(!RMO)A2.shakeJar(2*g.K,.2);for(let k=0;k<7;k++){const a=-2.9+k*.45;A2.add({k:'fn',x:o.x+Math.cos(a)*o.r*.8,y:o.y+Math.sin(a)*o.r*.8,vx:Math.cos(a)*(80+k*9),vy:Math.sin(a)*120-30,g:520,T:.65,fa:.7,d:(c,q,g2)=>im(c,spr('spd',DRP,TXP),q.x,q.y,g2.P)});}}});}
  if(n==='spcandy'){A.add({k:'fn',x:o.x,y:o.y,T:1.15,fa:.75,d:(c,q,g2)=>{const P=g2.P,R=Math.round(o.r/P),n=Math.min(6,1+Math.floor(q.t*9)),b=SP.p('sy'+[R,n],()=>syrup(R,n));putB(c,b,o.x,o.y+Math.max(0,q.t-.7)*46,P);}});for(let k=0;k<6;k++){const a=k/6*6.283+.4;A.add({k:'fn',x:o.x+Math.cos(a)*o.r*.7,y:o.y+Math.sin(a)*o.r*.7,vx:Math.cos(a)*90,vy:-70-k*8,g:260,T:.8,fa:.6,d:(c,q,g2)=>im(c,spr('sgr'+(q.t<.4?0:1),SGR[q.t<.4?0:1],SGP),q.x,q.y,g2.P)});}A.burst(o.x,o.y,['#ffffff','#ffd0e4','#c6ec4a'],12,{v:120,vy:-70,g:80,s:2,T:.7});}
  if(n==='spglow')for(let k=0;k<3;k++)A.add({k:'fn',x:o.x,y:o.y,T:.6+k*.18,dl:k*.18,fa:1,d:(c,q,g2)=>{const P=g2.P,u=cl((q.t-(q.dl||0))/.6,0,1),r=o.r*(1.1+u*2.2),m=Math.round(6.283*r/P);for(let i=0;i<m;i++)if((i+k)%4<(u<.4?3:u<.7?2:1))cell(c,o.x+Math.cos(i/m*6.283)*r,o.y+Math.sin(i/m*6.283)*r,P,u<.35?'#ffffff':u<.7?'#fff6b0':'#ffd43b');}});}});
})();
