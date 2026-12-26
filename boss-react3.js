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
})();
