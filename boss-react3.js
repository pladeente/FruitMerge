/* ---------- boss-react3.js (27 Dec 2026, v1.239): how fruit variants set the third six bosses off, and their new phase 2 moves (The Hourglass, The Clock, The Tide, The Lid, The Vise, The Blackout).
 The rules are in engine.js (one block before mlTick: bsPop, hr*, ck*, td*, ld*, vi*, dk*). This file draws them with the kit of boss-react.js (BRX): in the jar on the charm grid (g.P), on a boss on its own grid. ---------- */
(()=>{
const{K,by,cl,spr,im,cell,jag,bolt,addBolt,addBoom,glint,wrap}=BRX,st=(t,f)=>RMO?0:Math.floor(t*f);
const flyTo=(A,x0,y0,x1,y1,T,up,d,end,dl=0)=>A.add({k:'fn',x:x0,y:y0,T:T+dl,dl,d:(c,q,g)=>{const u=cl((q.t-(q.dl||0))/T,0,1);d(c,x0+(x1-x0)*u,y0+(y1-y0)*u-Math.sin(Math.PI*u)*up,g,u,q.t);},end});
const ringC=(c,x,y,r,P,f)=>{const n=Math.max(8,Math.round(6.283*r/P));for(let i=0;i<n;i++){const col=f(i,n);if(col)cell(c,x+Math.cos(i/n*6.283)*r-P/2,y+Math.sin(i/n*6.283)*r-P/2,P,col);}};
/* one cell with a dark line round it */
const pip=(c,x,y,P,col,z=2)=>{cell(c,x-(z/2+1)*P,y-z/2*P,P,K,z+2,z);cell(c,x-z/2*P,y-(z/2+1)*P,P,K,z,z+2);cell(c,x-z/2*P,y-z/2*P,P,col,z,z);};

/* ---- The Hourglass: sand from a Brittle, glass for his cracks, gum in his neck, and the turn that undoes a merge ---- */
const SND=['#fff0c0','#f2cf86','#e6b267','#c98a48','#9a6230'],HGI=`
kkkkkkkkk
kyyyyyyYk
kkkkkkkkk
.kwsssik.
..kwssk..
...ksk...
..kwsik..
.kwisiik.
.kwsssik.
kkkkkkkkk
kyyyyyyYk
kkkkkkkkk`,HGP={k:K,y:'#ffd43b',Y:'#b87410',w:'#ffffff',s:'#e6b267',i:'#bfe6ff'};
/* the gum round his neck: a fat honey band with drips, cells of his own grid */
const GUM=`
.....kkkkkkk.....
...kkhhyyyyykk...
.kkhhyyyyyyyyykk.
khhyyyyyyyyyyYYYk
kyyyyyyyyyyyYYYYk
kYyyyyyyyyyYYYYYk
.kYYyykYYYkYYYkk.
..kYYk.kYYk.kYk..
..kYk...kk..kYk..
...k........kk...`,GMP={k:'#5a2f08',h:'#fff0a0',y:'#f4b400',Y:'#c77d00'};
const hgAt=(s,g)=>{const o=FXS.B_hour.geo(g);return{o,P:o.P,x:o.X,y:o.Y0+(o.ct+o.gh)*o.P,top:o.Y0+o.ct*o.P};};
/* a stream of sand: grains leave a fruit's round shape one after another, rise in a twisting rope and pour into the top of the glass */
const sandUp=(A,o,a,cols)=>{const N=RMO?24:150;for(let k=0;k<N;k++){const an=k*2.4,q=Math.sqrt((k+.5)/N)*o.r,x0=o.x+Math.cos(an)*q,y0=o.y+Math.sin(an)*q,dl=.12+(1-(y0-o.y+o.r)/(2*o.r))*.1+k/N*.62,sg=k%2?1:-1,w=(6+k%5*3)*a.P,c1=cols[k%cols.length],c2=SND[k%5],z=k%5===0?3:2;
  A.add({k:'fn',x:x0,y:y0,T:.95+dl,dl:0,d:(c,p,g)=>{const u=cl((p.t-dl)/.95,0,1),e=u*u*(3-2*u),X=x0+(a.x-x0)*e+Math.sin(u*9+k)*w*(1-u)*Math.min(1,u*4)*sg*.5,Y=y0+(a.top-y0)*Math.pow(u,1.5);if(z>2)cell(c,X-g.P,Y-g.P,g.P,'#5a3418',z,z);cell(c,X,Y,g.P,u<.12?c1:c2,z>2?2:z-(k&1),z>2?2:z-(k&1));}});}};
wrap('B_hour',{
 tick(s,g,dt,A){for(const k of['gum','mdT','fdT'])if(s[k]>0)s[k]-=dt;if(s.tn!=null){s.tn+=dt;if(s.tn>=.66){s.tn=null;s.tc=null;s.inv=s.inv?0:1;if(!RMO)A.shakeJar(3*(g.K||1),.25);}}if(s.nc0>FXS.B_hour.nc(s))s.nc0=FXS.B_hour.nc(s);if(s.l.mk&&!s.mk0)s.mkA=0;s.mk0=!!s.l.mk;s.mkA=(s.mkA||0)+dt;},
 front(c,g,s,t){if(s.dnt!=null)return;const P=g.P,a=hgAt(s,g);c.save();c.globalAlpha=s.p;
  /* the gum: it wells up, holds, then drips off */
  if(s.gum>0){const h=cl(Math.min((3.2-s.gum)*4,s.gum*3),0,1),v=spr('hrgum',GUM,GMP),Q=Math.max(a.P,Math.round(a.o.s*a.P*.8)),n=Math.max(1,Math.round(v.height*h));c.imageSmoothingEnabled=false;c.drawImage(v,0,0,v.width,n,fq(a.x-v.width/2*Q,a.P),fq(a.y-4*Q,a.P),v.width*Q,n*Q);for(let k=0;k<2;k++){const u=(s.gum*.7+k*.5)%1;if(h>=1)cell(c,a.x+(k?4:-5)*Q,a.y+(6+(1-u)*12)*Q,Q,'#f4b400',1,2);}}
  /* the fruit he will undo: a ring of sand running backwards, his own glass over it, a grain a drop left */
  const M=s.l.mk;if(M){const f=st(t,10),r=M.r+(2+Math.max(0,Math.round((.3-s.mkA)*30)))*P;for(const w of[2,1,0])ringC(c,M.x,M.y,r+(w-1)*P,P,i=>{const v=(i+f)%12;return v>8?0:w===2||w===0&&v<8?K:v<2?'#fff0c0':v<5?'#ffc23a':'#d8741c';});/* a band of sand with a dark line each side, running backwards */
   const y=M.y-M.r-10*P,Z=P,v=spr('hrgi',HGI,HGP),tip=M.n<=1&&st(t,6)%2;im(c,v,M.x+(tip?P:0),y,Z,0,.5,.5);for(let k=0;k<M.n;k++)pip(c,M.x+(k-(M.n-1)/2)*5*P,y-10*P,P,'#ffd43b');}
  /* the two halves of an undone fruit: sand lies on them and runs off, their next merge scores nothing */
  for(const q of s.l.ru||[]){const w=Math.max(3,Math.round(q.r/P*.72));for(let i=-w-1;i<=w+1;i++){const e=i/(q.r/P),top=-Math.sqrt(Math.max(0,1-e*e))*q.r/P,h=Math.max(1,Math.round((1-(i/(w+1))**2)*w*.42+fhs(i+40,2)*1.6)),b=Math.round(fhs(i+40,5)*2);cell(c,q.x+i*P,q.y+(top-2)*P,P,K,1,h+b+2);if(Math.abs(i)<=w)for(let j=0;j<h+b;j++)cell(c,q.x+i*P,q.y+(top-1+j)*P,P,j<1?'#fff0c0':j>=h+b-1?'#a9713a':(i+j)%5===0?'#c98a48':i>w*.35?'#d8a050':'#e6b267');}
   for(let k=0;k<3;k++){const u=(t*.9+k/3)%1,e=k===1?-1:1;cell(c,q.x+e*(w+1)*P,q.y+(-q.r*.6+u*q.r*1.5),P,u<.6?'#e6b267':'#a9713a',1,2);}}
  c.restore();},
 ev(s,n,o,A,g){const a=hgAt(s,g),P=g.P;
  if(n==='hrsand'){const F=FRUIT[o.l][0];s.fdT=1.6;sandUp(A,o,a,[F,F,'#a9713a','#e6b267']);
   /* the heap it leaves for a moment */A.add({k:'fn',x:o.x,y:o.y+o.r,T:.95,fa:.7,d:(c,q,g2)=>{const P=g2.P,h=q.t<.15?q.t/.15:Math.max(0,1-(q.t-.15)/.7),w=Math.round(o.r/P*1.25),H=Math.round(o.r/P*.75*h);for(let j=0;j<=H;j++){const ww=Math.round(w*(1-j/(H+1))*(.6+.4*h));if(ww<1)continue;cell(c,o.x-(ww+1)*P,o.y+o.r-(j+1)*P,P,'#5a3418',2*ww+2,1);for(let i=-ww;i<ww;i++)cell(c,o.x+i*P,o.y+o.r-(j+1)*P,P,i<-ww*.3?'#fff0c0':(i+j)%5===0?'#9a6230':i>ww*.45?'#c98a48':'#e6b267');}}});
   A.add({k:'fn',x:a.x,y:a.top,T:1.7,dl:.95,fa:.6,d:(c,q,g2)=>{const Q=a.P,u=q.t-.95,k=Math.min(3,Math.floor(u/.1));for(const e of[-1,1])for(let i=0;i<4+k;i++)cell(c,a.x+e*(3+i*1.6+k)*Q,a.top-(3+Math.sin(i+u*12)*2)*Q,Q,SND[i%3]);}});}
  if(n==='hrmend'){s.mdT=1.3;s.ck=.9;const H=FXS.B_hour,cr=H.CR[Math.max(0,H.nc(s)-1)],pt=cr[1][0][1]||cr[1][0][0],ox=a.x+pt[0]*a.o.s*a.P,oy=a.o.Y0+(s.inv?36-pt[1]:pt[1])*a.o.Hc/36*a.P;for(let k=0;k<9;k++){const an=k*.7;flyTo(A,o.x+Math.cos(an)*o.r,o.y+Math.sin(an)*o.r,ox+(k%3-1)*2*a.P,oy+(k%4-2)*2*a.P,.55,40*g.K,(c,X,Y,g2,u,t2)=>{const f=(st(t2,12)+k)%3,P=g2.P;cell(c,X-P,Y-P,P,K,4,4);cell(c,X,Y,P,'#7fc8f0',2,2);cell(c,X+(f===1?P:0),Y+(f===2?P:0),P,'#ffffff');},k===8?A2=>{A2.burst(ox,oy,['#ffffff','#bfe6ff','#ffd43b'],16,{v:140,T:.5});for(let q=0;q<3;q++)glint(A2,ox+(q-1)*5*a.P,oy+(q%2)*5*a.P,q*.08);}:null,k*.04);}}
  if(n==='hrgum'){flyTo(A,o.x,o.y,a.x,a.y,.45,60*g.K,(c,X,Y,g2,u,t2)=>{const P=g2.P,z=5+st(t2,10)%2;for(let j=-z;j<=z;j++)for(let i=-z;i<=z;i++){const d=i*i+j*j;if(d>z*z+1)continue;cell(c,X+i*P,Y+j*P,P,d>(z-1)*(z-1)?'#5a2f08':i+j<-z*.5?'#fff0a0':i+j>z*.6?'#c77d00':'#f4b400');}for(let q=1;q<4;q++)cell(c,X+(o.x-a.x)*.03*q,Y+q*4*P,P,'#f4b400',2,2);},A2=>{s.gum=3.2;A2.burst(a.x,a.y,['#fff0a0','#f4b400','#c77d00'],16,{v:150,vy:-20,g:260,T:.6});});}
  if(n==='hrturn'){s.tn=0;s.tc=null;s.ro=.9;if(!RMO)A.shakeJar(2*(g.K||1),.6);}
  if(n==='hrsave'){for(let k=0;k<6;k++)glint(A,o.x+Math.cos(k*1.05)*o.r*1.2,o.y+Math.sin(k*1.05)*o.r*1.2,k*.05,'#c8ffc0');}
  if(n==='hrundo'){/* time runs backwards: rings of sand close in on the fruit, and it is two again */
   A.add({k:'fn',x:o.x,y:o.y,T:.5,d:(c,q,g2)=>{const P=g2.P,u=q.t/.5;for(let k=0;k<3;k++){const r=o.r*(2.1-k*.4)*(1-u)+4*P;ringC(c,o.x,o.y,r,P,i=>(i+k*3)%5<3?SND[k+1]:0);}}});A.burst(o.x,o.y,SND,22,{v:190,vy:-60,g:300,T:.7});}}});
/* ---- The Clock: a magnet jams his works, a bolt winds him up, an iron weight hangs off him, and his jar's big hand strikes ---- */
const MAG=`
...kkkkk...
..krrrrRk..
.krhhrrrRk.
krhrkkkrRRk
krhk...kRRk
krhk...kRRk
krrk...kRRk
kkkk...kkkk
kwsk...kwsk
kssk...ksSk
kkkk...kkkk`,MGP={k:K,r:'#e8344a',h:'#ff8a90',R:'#9a1838',w:'#ffffff',s:'#c8d0dc',S:'#8a92a8'},WGT=`
.....kkkkk.....
....kssSSDk....
....ksk.kDk....
....ksk.kDk....
...kkkkkkkkk...
..kwssSSSDDDk..
..kwsSSSSSDDk..
.kwssSSSSSDDDk.
.kwsSSyyySDDDk.
kwssSSyYSSDDDDk
kwsSSSyyySSDDDk
kwsSSSYSySSDDDk
ksSSSSyyySDDDEk
kDDDDDDDDDDEEEk
kkkkkkkkkkkkkkk`,WGP={k:K,w:'#e4e8f0',s:'#a8b0c0',S:'#737c92',D:'#4c5268',E:'#34384c',y:'#ffd43b',Y:'#b87410'};
/* the big hand, at an angle in steps of 5 degrees, N cells long: a tail with a ring, a hub, a thin shaft, a spade and a point. hot = aimed: red */
const HND={},hand=(a,N,hot)=>HND[a+','+N+','+hot]||(HND[a+','+N+','+hot]=(()=>{const cs=Math.cos(a/57.2958),sn=Math.sin(a/57.2958),R=N+3,S=2*R+1,v=document.createElement('canvas');v.width=v.height=S;const q=v.getContext('2d'),C=hot?['#ffd0b8','#ff6a4a','#d8283a','#8a1030']:['#fff0a8','#f4bb3a','#c07c18','#7a480c'];
 const wd=u=>{if(u>N||u<-11)return-1;if(u<-5){const d=Math.abs(u+8);return d<3?Math.sqrt(9-d*d):-1;}let w=1.1;if(Math.abs(u)<4.6)w=Math.max(w,Math.sqrt(21-u*u));const m=.7*N,h=.1*N+3;if(Math.abs(u-m)<h)w=Math.max(w,4.6*Math.pow(1-Math.abs(u-m)/h,.7));if(u>.86*N)w=Math.max(0,2.4*(N-u)/(.14*N));else if(u>.8*N)w=Math.max(w,1.1+(u-.8*N)/(.06*N)*1.3);return w;};
 for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const u=i*cs+j*sn,p=-i*sn+j*cs,w=wd(u);let col=0;if(w>=0&&Math.abs(p)<=w){const L=p*(cs>=0?1:-1)/(w+.3),d=Math.hypot(u,p);col=d<1.6?K:Math.hypot(u+8,p)<1.3?0:Math.abs(u-.7*N)<1.8&&Math.abs(p)<1.6?C[3]:L<-.45?C[0]:L<.15?C[1]:L<.65?C[2]:C[3];if(!col)col=K;}
  else if([wd(u-1),wd(u+1),w].some(z=>z>=0&&Math.abs(p)<=z+1.1))col=K;if(col){q.fillStyle=col;q.fillRect(i+R,j+R,1,1);}}return v;})());
const ckAt=(s,g)=>{const Q=fxBP(g),x=FXS.B_clock.x(g),r=fxRim(g);return{Q,x,y:r-13*Q,kx:x-13*Q,ky:r-14*Q,r};};
wrap('B_clock',{
 tick(s,g,dt,A){for(const k of['mgT','hkT','kyT'])if(s[k]>0)s[k]-=dt;const h=s.l.hd;if(h){const to=h.a*57.2958;s.hA=s.hA==null?to:Math.abs(to-s.hA)<1?to:s.hA+Math.sign(to-s.hA)*Math.min(Math.abs(to-s.hA),dt*150);s.hU=Math.min(1,(s.hU||0)+dt*2);}else s.hU=0;
  s.wt=cl((s.wt||0)+(s.l.hv?dt*3:-dt*3),0,1);if(s.l.wu>0&&!RMO&&Math.random()<dt*5){const a=ckAt(s,g),q=Math.random()*6.283;addBolt(A,jag(a.kx,a.ky,a.x+Math.cos(q)*11*a.Q,a.y+Math.sin(q)*11*a.Q,g.P));}
  if(s.l.ff>0&&!RMO&&Math.random()<dt*4){const a=ckAt(s,g);A.burst(a.x+(Math.random()-.5)*8*a.Q,a.y+4*a.Q,['#ffd43b','#fff6c0'],2,{v:90,vy:-40,g:300,T:.4});}},
 front(c,g,s,t){if(s.dnt!=null)return;const P=g.P,a=ckAt(s,g),Q=a.Q;c.save();c.imageSmoothingEnabled=false;c.globalAlpha=s.p;
  /* the weight on its chain, off his perch into the jar */
  if(s.wt>0){const x=a.x+9*Q,n=Math.round(9*s.wt),sw=RMO?0:Math.round(Math.sin(t*5)*1.4);for(let k=0;k<n+2;k++)if(k%3<2)pip(c,x+sw*k/9*Q,a.r+k*2*Q,Q,k%3?'#8a92a8':'#c8d0dc',1);im(c,spr('ckwgt',WGT,WGP),x+sw*n/9*Q,a.r+(n*2+1)*Q,Q,0,.5,0);}
  /* the horseshoe magnet on his dial */
  if(s.l.ff>0&&!(s.mgT>0))im(c,spr('ckmag',MAG,MGP),a.x+(st(t,14)%3?0:Q),a.y-Q,Q);
  /* the big hand and what lies under it */
  const h=s.l.hd;if(h&&s.hU>0){const hit=s.hkT>0,N=Math.max(12,Math.round(h.n/P)),v=hand(Math.round(s.hA/5)*5,N,h.w||hit?1:0);c.globalAlpha=s.p*s.hU*(hit?1:h.w?(st(t,6)%2?.95:.75):.62);const R=(v.width-1)/2,z=hit&&s.hkT>.28?1:0;c.drawImage(v,fq(h.x,P)-R*P,fq(h.y,P)-(R-z*2)*P,v.width*P,v.width*P);c.globalAlpha=s.p*s.hU;
   if(h.w)for(const q of h.p){const f=st(t,8);ringC(c,q.x,q.y,q.r+P,P,i=>(i+f)%8<4?'#ff3a4a':(i+f)%8===4||(i+f)%8===7?K:0);}}
  c.globalAlpha=s.p;
  /* a struck fruit: a small stopped dial round it, a pip a drop left */
  for(const q of s.l.zz||[]){const r=q.r-P;ringC(c,q.x,q.y,r+P,P,()=>K);ringC(c,q.x,q.y,r,P,(i,n)=>i/n*6.283%.7854<.3?'#fff0a8':i/n>.05&&i/n<.45?'#8a5410':'#d8992a');for(let k=0;k<12;k++){const b=k*Math.PI/6;cell(c,q.x+Math.cos(b)*(r-3*P)-P/2,q.y+Math.sin(b)*(r-3*P)-P/2,P,K,k%3?1:2,k%3?1:2);}
   const L=r<9*P?-1:Math.max(2,Math.round(r/P*.55));for(let k=0;k<=L;k++){pip(c,q.x,q.y-k*P,P,'#fff0a8',1);if(k<L*.7)pip(c,q.x+k*P,q.y+k*.5*P,P,'#fff0a8',1);}if(L>0)pip(c,q.x,q.y,P,'#e8344a',2);for(let k=0;k<q.n;k++)pip(c,q.x+(k-(q.n-1)/2)*5*P,q.y+r-5*P,P,'#ff6a4a');}
  c.restore();},
 ev(s,n,o,A,g){const a=ckAt(s,g),P=g.P;
  if(n==='ckjam'){s.mgT=.5;flyTo(A,o.x,o.y,a.x,a.y,.5,70*g.K,(c,X,Y,g2,u,t2)=>im(c,spr('ckmag',MAG,MGP),X,Y,u<.5?g2.P:a.Q,st(t2,12)%2),A2=>{A2.burst(a.x,a.y,['#ffd43b','#ffffff','#e8344a'],16,{v:200,vy:-60,g:400,T:.6});if(!RMO)A2.shakeJar(2*g.K,.25);});}
  if(n==='ckwind'){addBolt(A,jag(o.x,o.y,a.kx,a.ky,g.P));addBolt(A,jag(o.x,o.y,a.kx,a.ky,g.P),.1);A.burst(a.kx,a.ky,['#4cc9f0','#ffffff','#ffd43b'],16,{v:190,T:.5});}
  if(n==='ckhit'){s.hkT=.4;if(!RMO)A.shakeJar(3*g.K,.35);const N=7;for(let k=0;k<N;k++){const u=(k+1)/N*o.n,x=o.x+o.cs*u,y=o.y+o.sn*u;A.burst(x,y,['#ffd43b','#ff6a4a','#fff6c0'],4,{v:130,vy:-50,g:420,T:.5});}
   A.add({k:'fn',x:o.x,y:o.y,T:.45,d:(c,q,g2)=>{const P=g2.P,u=q.t/.45;for(const e of[0,.22]){const r=(u-e)*o.n*1.05;if(r>4*P)ringC(c,o.x,o.y,r,P,i=>(i%7)<5-u*4?(e?'#ff6a4a':'#fff0a8'):0);}}});
   for(const q of o.p)for(let k=0;k<3;k++)glint(A,q.x+Math.cos(k*2.1)*q.r*.7,q.y+Math.sin(k*2.1)*q.r*.7,k*.06,'#ffd43b');}}});

/* ---- The Tide: a second moon, a buoy, bait for the serpent, and the current ---- */
const SHD=`
......kkk..kkk.....
.....kwsk.kwsk.....
.....ksk..ksk..kk..
....kkkkkkkkkkkPpk.
..kkTTTTTTTTTTkkpk.
.kTTTTTTTTTTTTTTkkk
kTTttttttyyottttTPpk
kttttttttykotttttkpk
kkwktkwktkktttGttkkk
.kRRRRRRRkttttttttk.
.kRRRRRRRktGtttttgk.
kkwkkwkkktttttttggk.
kttttttttttttGtgghk.
khhhhhhhhhhhhhhhhk..
.kkkkkkkkkkkkkkkk...`,SHP={k:'#10243a',T:'#7ff0cc',t:'#2fc4a4',G:'#1f8f6a',g:'#1b7f86',h:'#f6efb8',w:'#ffffff',s:'#c8d8e8',y:'#ffd43b',o:'#ff7a2a',R:'#b01c34',P:'#c98af0',p:'#7a3fb8'};
/* the serpent darts through the water: a fat scaled body along a curve, his own head in front, spines on the back, a cream belly */
const dart=(c,P,pts,u)=>{const N=26,O=[];for(let i=N;i>=0;i--){const v=u*1.7-i*.024;if(v<-.02||v>1.05)continue;O.push([pts(v),i,Math.max(1.6,5.6-i*.15)]);}
 for(const[p,i,r]of O){const R=Math.ceil(r)+1;for(let j=-R;j<=R;j++)for(let e=-R;e<=R;e++){const d=e*e+j*j;if(d<=(r+1.1)*(r+1.1))cell(c,p[0]+e*P,p[1]+j*P,P,SHP.k);}if(i%4===2)for(let q=0;q<4;q++)cell(c,p[0]-(1-(q>>1))*P,p[1]-(r+q)*P,P,SHP.k,q>2?1:3);}
 for(const[p,i,r]of O){const R=Math.ceil(r);for(let j=-R;j<=R;j++)for(let e=-R;e<=R;e++)if(e*e+j*j<=r*r)cell(c,p[0]+e*P,p[1]+j*P,P,j>r*.45?SHP.h:j<-r*.55?SHP.T:(e+j*2+i*3+90)%7===0?SHP.G:j>r*.15?SHP.g:SHP.t);if(i%4===2)for(let q=0;q<3;q++)cell(c,p[0],p[1]-(r+q)*P,P,q>1?SHP.p:SHP.P);}
 const h=O.length&&O[O.length-1][1]===0?O[O.length-1][0]:0;if(h)im(c,spr('tdhd',SHD,SHP),h[0]-4*P,h[1]-P,P);};
wrap('B_tide',{
 tick(s,g,dt,A){const l=s.l;s.m2=cl((s.m2||0)+(l.gl?dt*.9:-dt*1.2),0,1);s.cd=s.cd==null?l.cd||0:s.cd+((l.cd||0)-s.cd)*Math.min(1,dt*3);s.cs=((s.cs||0)+s.cd*dt*95)%1e5;s.cu=cl((s.cu||0)+(l.cd?dt*1.5:-dt*2),0,1);},
 back(c,g,s,t){if(s.dnt!=null||!(s.cu>0))return;const P=g.P,w=g.R-g.L,h=g.bot-g.top,d=(s.l.cd||0)<0?-1:1,cu=s.l.cn===1&&st(t,5)%2;c.save();c.beginPath();c.rect(g.L,g.top,w,h);c.clip();c.globalAlpha=s.p*s.cu*(cu?.55:.9);
  /* arrows of foam carried by the current, two cells thick with a dark side */
  for(let k=0;k<13;k++){const y=g.top+h*(.07+k*.073),n=12+Math.floor(fhs(k,3)*8),x=g.L-20*P+(((fhs(k,1)*(w+44*P)+s.cs*g.K*(.75+fhs(k,4)*.5))%(w+44*P))+w+44*P)%(w+44*P);
   for(let i=0;i<n;i++){const b=Math.round(Math.sin(i*.5+t*3+k))*(RMO?0:1),X=x-d*i*P;cell(c,X,y+(b+2)*P,P,'#123a66');cell(c,X,y+b*P,P,i<5?'#ffffff':i<n*.6?'#a8e4ff':'#5cb4e4',1,2);}
   for(let q=1;q<=4;q++)for(const e of[-1,1]){const X=x-d*(q-1)*P,Y=y+e*q*P;cell(c,X,Y+(e>0?2:0)*P,P,'#123a66');cell(c,X,Y,P,'#ffffff',1,2);}}
  c.restore();},
 front(c,g,s,t){if(s.dnt!=null)return;const P=g.P,Q=fxBP(g);c.save();c.globalAlpha=s.p;
  /* the second moon, small and gold, climbs beside the first */
  if(s.m2>0){const u=s.m2*s.m2*(3-2*s.m2),x=fq(g.L+(g.R-g.L)*.36,Q),y=fq(fxRim(g)-(14+100*u)*g.K,Q),r=5,C=['#fff8c8','#ffe070','#f0b030','#b87018','#7a4410'];
   for(let j=-r-4;j<=r+4;j++)for(let i=-r-4;i<=r+4;i++){const d=i*i+j*j,rr=r+4;if(d>rr*rr)continue;if(d<=(r+1)*(r+1)+.5){cell(c,x+i*Q,y+j*Q,Q,d>r*r+.5?K:(i+2)**2+(j-1)**2<2.4||(i-2)**2+(j+2)**2<1.4?C[3]:i+j<-r*.8?C[0]:i+j<r*.3?C[1]:i+j<r*.95?C[2]:C[3]);}else if(by(i+40,j+40)<(d<(r+3)*(r+3)?.42:.2))cell(c,x+i*Q,y+j*Q,Q,'#ffe070');}
   if(u>=1)for(let k=0;k<4;k++){const f=(t*.9+k*.25)%1;cell(c,x+(k%2?1:-1)*(1+k)*Q,y+(r+3+f*14)*Q,Q,f<.5?'#ffe070':'#b87018',1,2);}}
  /* a floating Balloon wears a life ring, ripples round it */
  for(const b of s.l.bu||[]){const y=b.y+b.r*.45,w=Math.round((b.r+3*P)/P);for(let i=-w;i<=w;i++){const e=Math.sqrt(Math.max(0,1-(i/w)**2)),y0=y+e*4*P,c1=((i+w)>>2)%3===0?'#e8344a':'#ffffff';cell(c,b.x+i*P,y0-2*P,P,K,1,7);if(Math.abs(i)<w){cell(c,b.x+i*P,y0-P,P,c1,1,5);cell(c,b.x+i*P,y0+3*P,P,c1==='#ffffff'?'#b8c4dc':'#9a1838');}}
   for(let k=0;k<2;k++){const f=(t*.8+k*.5)%1,rw=w+2+Math.round(f*7);for(const e of[-1,1])cell(c,b.x+e*rw*P-(e<0?4*P:0),y+4*P,P,f<.5?'#ffffff':'#a8e4ff',4,1);}}
  c.restore();},
 ev(s,n,o,A,g){const P=g.P;
  if(n==='tdbait'){const x0=g.R+8*P,y0=g.top+(g.bot-g.top)*.25,xm=o.x,ym=o.y-o.r*.4,x1=g.L-10*P,y1=g.bot-(g.bot-g.top)*.12,pts=v=>{const w=1-v;return[w*w*x0+2*v*w*(2*xm-(x0+x1)/2)+v*v*x1,w*w*y0+2*v*w*(2*ym-(y0+y1)/2)+v*v*y1+Math.sin(v*16)*3*P];};
   A.add({k:'fn',x:0,y:0,T:1.15,fa:1,d:(c,q,g2)=>{c.save();c.beginPath();c.rect(g2.L,g2.top,g2.R-g2.L,g2.bot-g2.top);c.clip();dart(c,g2.P,pts,q.t/1.15);c.restore();}});
   for(let k=0;k<3;k++)A.add({k:'fn',x:o.x,y:o.y,T:.7+k*.14,dl:k*.14,d:(c,q,g2)=>{const P=g2.P,u=(q.t-(q.dl||0))/.7;ringC(c,o.x,o.y,o.r+u*16*P,P,i=>i%5<4-u*3?'#ffffff':0);}});A.burst(o.x,o.y,['#ffffff','#a8e4ff','#8a5a2b'],18,{v:190,vy:-120,g:420,T:.7});if(!RMO)A.shakeJar(2.5*g.K,.4);}
  if(n==='tdmoon')for(let k=0;k<5;k++)glint(A,g.L+(g.R-g.L)*(.3+k*.03),fxRim(g)-(24+k*9)*g.K,.2+k*.12,'#ffe070');
  if(n==='tdturn')for(let k=0;k<9;k++){const y=g.top+(g.bot-g.top)*(.1+k*.1),x=o.d>0?g.L:g.R;A.burst(x,y,['#ffffff','#a8e4ff','#5cb4e4'],4,{v:70,vx:o.d*150,T:.6});}}});

/* ---- The Lid: his hand snatched away, runes on the rocks, a finger that pops a Balloon, and fingers over a third of the mouth ---- */
const L3=['#25272f','#474b5a','#6c7186','#959cb1','#c3c8d7','#e2e5ec'];
/* the four fingers that curl over the rim, w cells wide: each a stone finger with two joints, a nail and moss, drawn whole */
const FNG={},fingers=(w,red)=>FNG[w+','+red]||(FNG[w+','+red]=(()=>{const LN=[17,20,21,16],H=32,v=document.createElement('canvas');v.width=w+2;v.height=H;const q=v.getContext('2d'),R=(i,j,col)=>{q.fillStyle=col;q.fillRect(i,j,1,1);};
 for(let n=0;n<4;n++){const x0=1+Math.round(n*w/4),x1=1+Math.round((n+1)*w/4)-1,fw=x1-x0,top=n===0||n===3?3:1,bt=top+LN[n]+8,m=fw/2-.5,ins=(i,j)=>{if(j<top||j>bt||i<0||i>=fw)return false;const r=fw/2,dx=i-m;if(j<top+4){const dy=(top+4-j)/4.4;return(dx/r)**2+dy*dy<=1.02;}if(j>bt-5){const dy=(j-bt+5)/5.4;return(dx/r)**2+dy*dy<=1.02;}const jt=j===top+12||j===top+20;return!(jt&&(i===0||i===fw-1));};
  for(let j=top-1;j<=bt+1;j++)for(let i=-1;i<=fw;i++){if(!ins(i,j)){if(ins(i-1,j)||ins(i+1,j)||ins(i,j-1)||ins(i,j+1))R(x0+i,j,L3[0]);continue;}const u=i/(fw-1),kn=(j-top===11||j-top===19)?1:0,cr=(j-top===12||j-top===20);let lv=u<.14?3:u<.42?4:u<.62?3:u<.84?2:1;if(j<top+3)lv=Math.min(5,lv+1);if(kn&&lv<5)lv++;if(cr&&i>0&&i<fw-1)lv=1;if(j>bt-3)lv=Math.max(1,lv-1);let col=L3[lv];
   if(j>=bt-7&&j<=bt-1&&u>.2&&u<.75)col=j===bt-7?L3[1]:u<.38?'#ece6d2':u<.6?'#d2c8ac':'#a89c80';if((j-top)<9&&fhs(n*9+(i>>1),(j>>1)+3)>.8)col=j%2?'#557f37':'#8fbf55';if(cr&&red&&i>0&&i<fw-1)col=i%3?'#e63946':'#ff8a7a';R(x0+i,j,col);}}return v;})());
const ldWd=g=>(g.R-g.L)/3,ldY=g=>g.top-9*g.P;
wrap('B_lid',{
 tick(s,g,dt,A){const l=s.l;s.uu=cl((s.uu||0)+(l.up?dt*4.5:-dt*1.4),0,1);
  if(l.h!==s.fh&&(s.fh==null||s.fh<0||s.fy<=.02)){s.fh=l.h;if(l.h>=0)s.fy=.01;}const to=l.h>=0&&l.h===s.fh?1:0;s.fy=cl((s.fy||0)+(to?dt*4:-dt*5),0,1);if(s.fy>=1&&!s.fd){s.fd=1;const w=ldWd(g),x=g.L+(s.fh+.5)*w;if(!RMO)A.shakeJar(3*g.K,.3);for(let k=-2;k<=2;k++)A.burst(x+k*w*.2,g.top,[L3[3],L3[2],'#d8cbb0'],3,{v:110,vy:-60,g:240,T:.6});}if(s.fy<.9)s.fd=0;},
 front(c,g,s,t){if(s.dnt!=null)return;const P=g.P,w=ldWd(g),gc=s.p2t!=null?['#e63946','#ff8a7a']:['#fb8500','#ffd43b'];c.save();c.imageSmoothingEnabled=false;c.globalAlpha=s.p;
  /* runes burn on the rocks that press him down */
  for(const q of s.l.rs||[]){const u=.55+.45*Math.sin(t*4+q.x);for(const[z,col]of[[1,K],[0,gc[u>.5?1:0]]])for(const[i,j]of[[0,-3],[0,-2],[0,-1],[0,0],[0,1],[0,2],[-1,-2],[-2,-1],[1,-2],[2,-1],[-2,2],[-1,2],[1,2],[2,2]])cell(c,q.x+(i-(z?1:0))*P,q.y+(j-(z?1:0))*P,P,col,z?3:1,z?3:1);
   for(let k=0;k<3;k++){const f=(t*.7+k/3)%1,x=q.x+(k-1)*q.r*.5;cell(c,x,q.y-q.r-f*16*P,P,f<.6?gc[1]:gc[0],1,2);}}
  /* where the fingers go next: their shadow, with red edges */
  if(s.l.hn>=0){const x=g.L+s.l.hn*w,n=Math.floor(w/P),f=st(t,6);for(let j=0;j<20;j++)for(let i=1;i<n-1;i++)if((i+j)%2===0&&(i%Math.round(n/4))>1)cell(c,x+i*P,g.top+(j-8)*P,P,'#2a1a3a88');for(let i=0;i<n;i++)if((i+f)%6<4)for(const j of[-9,12]){cell(c,x+i*P,g.top+(j+1)*P,P,K);cell(c,x+i*P,g.top+j*P,P,'#ff4d5e');}for(let j=-9;j<12;j++)if((j+f+30)%6<4)for(const i of[0,n-1])cell(c,x+i*P,g.top+j*P,P,'#ff4d5e');}
  /* the fingers */
  if(s.fy>0&&s.fh>=0){const v=fingers(Math.floor(w/P)-1,s.p2t!=null?1:0),y=ldY(g)-(1-s.fy)*24*P;c.drawImage(v,fq(g.L+s.fh*w,P),fq(y,P),v.width*P,v.height*P);}
  c.restore();},
 ev(s,n,o,A,g){const P=g.P;
  if(n==='ldboom'){const w=g.R-g.L;for(let k=0;k<8;k++)flyTo(A,o.x,o.y,g.L+w*(.2+k*.085),g.top-10*P,.3+k*.02,0,(c,X,Y,g2)=>pip(c,X,Y,g2.P,k%2?'#ffd43b':'#ff7a2a'),k===7?A2=>{for(let q=0;q<6;q++)A2.burst(g.L+w*(.15+q*.14),fxRim(g),[L3[3],L3[4],'#ffb060'],5,{v:170,vy:-90,g:400,T:.7});}:null);}
  if(n==='ldrock'){const tx=(g.L+g.R)/2;for(let k=0;k<7;k++)flyTo(A,o.x+(k%3-1)*o.r*.5,o.y-o.r*.5,tx+(k-3)*8*P,fxRim(g)-4*P,.5,24*g.K,(c,X,Y,g2)=>pip(c,X,Y,g2.P,L3[2+k%3],k%2?3:2),k===6?A2=>{if(!RMO)A2.shakeJar(2*g.K,.25);}:null,k*.05);}
  if(n==='ldpop'){/* a stone fingertip jabs down through the rim */const x=o.x;A.add({k:'fn',x,y:o.y,T:.6,fa:1,d:(c,q,g2)=>{const P=g2.P,v=fingers(40,0),u=q.t<.08?q.t/.08:q.t>.4?Math.max(0,1-(q.t-.4)/.2):1,H=v.height*P,yb=g2.top-6*P+(o.y-o.r*.4-g2.top+6*P)*u;c.save();c.imageSmoothingEnabled=false;c.beginPath();c.rect(x-9*P,g2.top-14*P,18*P,yb-g2.top+16*P);c.clip();for(let y=yb-H;y>g2.top-14*P-H;y-=12*P)c.drawImage(v,10,4,12,12,fq(x-6*P,P),fq(y,P),12*P,12*P);c.drawImage(v,10,0,12,v.height,fq(x-6*P,P),fq(yb-H+4*P,P),12*P,H);c.restore();}});
   A.burst(o.x,o.y,['#e8344a','#ff8a90','#ffffff'],20,{v:230,g:300,T:.6});}}});
{const F=FXS.B_lid,l0=F.lay;F.lay=function(g,s){const o=l0.call(F,g,s);if(s.uu>0){const P=fxBP(g),e=s.uu*s.uu*(3-2*s.uu),D=e*46*P,[dx,dy]=F.D;for(const h of o){h.x=fq(h.x+D*dx*(h.m?-1:1),P);h.y=fq(h.y+D*dy,P);}}return o;};}

/* ---- The Vise: a rock wedged against a wall, honey across the gap, and two halves ---- */
wrap('B_vise',{
 tick(s,g,dt,A){for(const q of s.gu||[])q.t+=dt;s.gu=(s.gu||[]).filter(q=>q.t<2.6);if(!RMO&&s.gr>.2)for(const q of s.l.jm||[])if(Math.random()<dt*30)A.burst(q.s<0?g.L:g.R,q.y+(Math.random()-.5)*q.r,['#ffd43b','#fff6c0','#ff7a2a'],2,{v:150,vx:-q.s*90,vy:-40,g:300,T:.4});},
 back(c,g,s,t){if(s.p2t==null||s.dnt!=null)return;/* phase 2: a chiselled seam down the middle, each wall answers for its own half */const P=g.P,x=(g.L+g.R)/2,u=cl(s.p2t*2,0,1);c.save();c.globalAlpha=s.p*u*.85;for(let y=g.top+4*P,k=0;y<g.bot-3*P;y+=P,k++){const m=k%9;if(m>5)continue;cell(c,x-P,y,P,'#5e2e18',3,1);cell(c,x,y,P,m<1?'#ffe0b4':'#e8853a');}
  for(const y of[.2,.5,.8])for(const e of[-1,1])for(let q=0;q<4;q++)for(const v of[-1,1]){const X=x+e*(5+q)*P,Y=g.top+(g.bot-g.top)*y+v*(3-q)*P;cell(c,X-P,Y-P,P,'#5e2e18',3,3);}for(const y of[.2,.5,.8])for(const e of[-1,1])for(let q=0;q<4;q++)for(const v of[-1,1])cell(c,x+e*(5+q)*P,g.top+(g.bot-g.top)*y+v*(3-q)*P,P,'#e8853a');c.restore();},
 front(c,g,s,t){if(s.dnt!=null)return;const P=g.P;c.save();c.globalAlpha=s.p;
  /* a wedged rock: the wall bends round it, cracks run in, a pip a drop it still holds */
  for(const q of s.l.jm||[]){const x=q.s<0?g.L:g.R,d=-q.s;for(const e of[-1,0,1]){let X=x+d*2*P,Y=q.y+e*q.r*.45;for(let k=0;k<5-q.n+2;k++){cell(c,X-P,Y-P,P,K,3,3);X+=d*P;Y+=e*(k%2)*P;}X=x+d*2*P;Y=q.y+e*q.r*.45;for(let k=0;k<5-q.n+2;k++){cell(c,X,Y,P,k?'#ffd43b':'#ffffff');X+=d*P;Y+=e*(k%2)*P;}}
   for(let j=-3;j<=3;j++)cell(c,x-(q.s<0?0:P),q.y+j*q.r*.28,P,j%2?'#ffe0b4':'#e8853a',1,2);for(let k=0;k<q.n;k++)pip(c,q.x+(k-(q.n-1)/2)*5*P,q.y-q.r-6*P,P,'#35c2b4');}
  /* honey pulled between a fruit and the wall that will not open */
  for(const q of s.gu||[]){const x=q.s<0?g.L:g.R,u=Math.min(1,q.t/.15),f=q.t>2?1-(q.t-2)/.6:1;for(let n=0;n<5;n++){const e=(n-2)/2,y0=q.y+e*q.r*1.5,y1=q.y+e*q.r*.7,x1=q.x+q.s*q.r*.5,N=Math.max(3,Math.round(Math.abs(x1-x)/P));for(const z of[1,0])for(let k=0;k<=N*u;k++){const v=k/N,X=x1+(x-x1)*v,Y=y1+(y0-y1)*v+Math.sin(v*Math.PI)*(3+n%2*2)*P,w=(v<.2||v>.8?4:v<.35||v>.65?3:2)*f;if(w<1)continue;z?cell(c,X-P,Y-P,P,'#5a2f08',3,Math.round(w)+2):(cell(c,X,Y,P,'#f4b400',1,Math.round(w)),cell(c,X,Y,P,'#fff0a0'));}}
   for(let k=0;k<3;k++){const dd=(q.t*.8+k*.33)%1;cell(c,x-q.s*(3+k*3)*P,q.y+q.r*(.5+dd)+dd*8*P,P,'#f4b400',1,3);}}
  c.restore();},
 ev(s,n,o,A,g){const P=g.P,x=o&&o.s<0?g.L:g.R;
  if(n==='vijam'){for(let k=0;k<4;k++)glint(A,x-o.s*(2+k*2)*P,o.y+(k-1.5)*o.r*.5,k*.05);A.burst(x,o.y,['#ffd43b','#fff6c0','#c0703e'],16,{v:200,vx:-o.s*90,vy:-40,g:400,T:.6});if(!RMO)A.shakeJar(2.5*g.K,.3);}
  if(n==='vicrush'){for(let k=0;k<9;k++)A.add({k:'fn',x:o.x,y:o.y,vx:-o.s*(40+Math.random()*170),vy:-120-Math.random()*130,g:800,T:1.1,fa:.7,d:(c,q,g2)=>{const P=g2.P,z=2+k%3;cell(c,q.x-P,q.y-P,P,K,z+2,z+2);cell(c,q.x,q.y,P,k%2?'#8f8a99':'#6c6878',z,z);cell(c,q.x,q.y,P,'#c9c3d4');}});if(!RMO)A.shakeJar(3.5*g.K,.4);}
  if(n==='viglass'){A.burst(x-o.s*4*P,o.y,['#ffffff','#bfe6ff','#7fc8f0'],16,{v:220,vx:-o.s*140,vy:-50,g:420,T:.6});for(let k=0;k<3;k++)glint(A,x-o.s*(4+k*4)*P,o.y+(k-1)*o.r*.6,k*.06,'#bfe6ff');}
  if(n==='viglue')(s.gu=s.gu||[]).push({...o,t:0});}});

/* ---- The Blackout: a blown bulb, a Chameleon's eyes, and the eyes of the one who swaps your fruit ---- */
const RED=`
kk...........kk
krkk.......kkrk
krqrkk...kkrqrk
.krqqrk.krqqrk.
.kkrqwk.kwqrkk.
...kkrk.krkk...
.....k...k.....`,RDP={k:'#14040c',r:'#e01830',q:'#ff5a4a',w:'#fff0c0'},CHE=`
..kkk...kkk..
.kllgk.kllgk.
klggGgkklggGgk
klgggGkklgggGk
kggggGkkggggGk
.kGGGk.kGGGk.
..kkk...kkk..`,CHP={k:K,l:'#c8f0a0',g:'#7bc950',G:'#3f8a3a'};
/* v1.285.1 (the user: fruit pictures were disappearing): a hidden Chameleon is its own shape in the dark's colours, a violet edge round it, lit from above. You see where it is and how big, never which fruit by its colours */
const CAM={},camo=l=>{if(CAM[l])return CAM[l];const S=SPR[l];if(!S)return null;const w=S.width,h=S.height,v=document.createElement('canvas');v.width=w;v.height=h;const x=v.getContext('2d');x.drawImage(S,0,0);const n=ARW[l],q=w/n,I=x.getImageData(0,0,w,h),d=I.data,on=(i,j)=>i>=0&&j>=0&&i<n&&j<n&&d[(Math.floor((j+.5)*q)*w+Math.floor((i+.5)*q))*4+3]>127,M=[];
 for(let j=0;j<n;j++)for(let i=0;i<n;i++)if(on(i,j))M.push([i,j,!on(i,j-1)?'#a58fe6':!on(i-1,j)||!on(i+1,j)?'#6d58ad':!on(i,j+1)?'#4a3a80':!on(i,j-2)||!on(i-1,j-1)||!on(i+1,j-1)?'#43366e':(i+j)%2&&on(i,j-3)&&!on(i,j-4)?'#362b5a':'#261d42']);
 x.clearRect(0,0,w,h);for(const[i,j,c]of M){x.fillStyle=c;x.fillRect(Math.round(i*q),Math.round(j*q),Math.round((i+1)*q)-Math.round(i*q),Math.round((j+1)*q)-Math.round(j*q));}return CAM[l]=v;};
if(FXS.B_dark)FXS.B_dark.camo=(c,f,r)=>{const v=camo(f.l),q=r*(ARS[f.l]||1);if(!v)return dot(c,f.x,f.y,r,'#261d42');c.save();c.translate(f.x,f.y);c.rotate(f.a||0);c.imageSmoothingEnabled=false;c.drawImage(v,-q,-q,q*2,q*2);c.restore();};
wrap('B_dark',{
 tick(s,g,dt){if(s.blT>0)s.blT-=dt;for(const q of s.rd||[])q.t+=dt;s.rd=(s.rd||[]).filter(q=>q.t<2.3);},
 front(c,g,s,t){if(s.dnt!=null||!s.l.bb)return;/* the bulb is blown: a dark hollow with teeth of glass, a wire still glowing, smoke */const Q=fxBP(g),x=fq(g.L+(g.R-g.L)*.62,Q),y=fq(fxRim(g)-62*g.K,Q);c.save();c.globalAlpha=s.p;for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++)if(i*i+j*j<=10)cell(c,x+i*Q,y+j*Q,Q,'#160c22');
  for(const[i,j]of[[-3,-1],[-3,0],[-2,1],[-2,2],[-1,1],[0,2],[1,1],[1,0],[2,1],[3,0],[3,-1],[2,-2],[-2,-2]])cell(c,x+i*Q,y+j*Q,Q,(i+j)&1?'#e4f4ff':'#8fb8d8');cell(c,x-Q,y-2*Q,Q,'#8a92a8');cell(c,x+Q,y-2*Q,Q,'#8a92a8');if(st(t,9)%4)cell(c,x,y-Q,Q,st(t,9)%2?'#ff7a2a':'#c4203a');
  for(let k=0;k<4;k++){const f=(t*.4+k/4)%1;if(by(k*3,Math.floor(f*9))>f)cell(c,x+Math.sin(f*7+k)*2*Q,y-(3+f*16)*Q,Q,f<.4?'#8f8a99':'#5f5a6b',f>.5?2:1,1);}c.restore();},
 top(c,g,s,t){if(s.dnt!=null)return;const P=g.P;c.save();c.imageSmoothingEnabled=false;
  /* a Chameleon you can not see: its two eyes, open but for a blink */
  for(const q of s.l.ch||[]){const f=(t*.37+q.i*.29)%1;c.globalAlpha=s.p*.9;const P=clampN(Math.round(q.r/7),2,g.P);if(f>.94&&!RMO){for(const e of[-1,1])cell(c,q.x+e*3.5*P-2*P,q.y,P,'#7bc950',4,1);continue;}const v=spr('dkche',CHE,CHP);im(c,v,q.x,q.y,P);const lk=f<.47?-1:1;for(const e of[-1,1])cell(c,q.x+(e*3.5+lk)*P-P,q.y-P,P,K,2,2);}
  /* red eyes blink where he has been */
  for(const q of s.rd||[])for(const o of q.p){const u=q.t,sh=u<.1||u>.8&&u<.9||u>2.15,cv=spr('dkred',RED,RDP);c.globalAlpha=s.p;if(sh){for(const e of[-1,1])cell(c,o.x+(e<0?-7:2)*P,o.y,P,'#ff5a4a',5,1);continue;}for(let k=0;k<40;k++){const a=k*.157,r=(8+k%3)*P;if(by(k,k*3)<.5)cell(c,o.x+Math.cos(a)*r*1.15,o.y+Math.sin(a)*r*.7,P,'#e0183066');}im(c,cv,o.x,o.y,P);}
  c.restore();},
 ev(s,n,o,A,g){const Q=fxBP(g),x=g.L+(g.R-g.L)*.62,y=fxRim(g)-62*g.K;
  if(n==='dkblow'){addBolt(A,jag(o.x,o.y,x,y,g.P));addBolt(A,jag(o.x,o.y,x,y,g.P),.1);A.burst(x,y,['#ffffff','#fff6c0','#bfe6ff','#ffd43b'],26,{v:260,g:500,T:.8});addBoom(A,x,y,7*Q,.08);}
  if(n==='dkfizz')A.burst(x,y,['#ff7a2a','#ffd43b'],10,{v:110,g:300,T:.5});
  if(n==='dkswap')(s.rd=s.rd||[]).push({p:o.p,t:0});}});
})();
