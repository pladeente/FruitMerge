/* Clockwork (Time Machine, Clockwork Jar, Metronome, Stopwatch, Hourglass): inside a clock tower. A dark panelled wall with copper steam pipes and a valve wheel,
   the back of a great clock face glowing with light from outside, a brass floor grate, a metronome on the left and an hourglass on the right.
   Live: five brass gears turn in whole steps and mesh (poses cached per gear), the clock hands move, the pendulum swings in nine cached poses, the metronome ticks,
   sand runs in the hourglass, and the valve lets out a puff of steam every 7 s */
const CKB=['#fff0b0','#e8c060','#c8963a','#8a5a20','#4a2a10'],CKC=['#ffc8a0','#e08a5a','#b05a34','#6a3018'];
const ckGear=(M,R,N,S,ang,P)=>{const RR=R+2;for(let j=-RR;j<=RR;j++)for(let i=-RR;i<=RR;i++){const d=Math.hypot(i,j);if(d>RR+.3)continue;const an=Math.atan2(j,i),ft=(((an-ang)/(2*Math.PI)*N)%1+1)%1,li=-(i+j)/(d||1);
  if(d>R+.4){if(ft<.45)M.set(i+','+j,li>.3?P[0]:li>-.3?P[1]:P[2]);continue;}
  const fs=(((an-ang)/(2*Math.PI)*S)%1+1)%1,sp=Math.min(fs,1-fs)*2*Math.PI*d/S<1.3;let col;
  if(d>R-2.2)col=d>R-.6?(li>0?P[0]:P[2]):li>.2?P[1]:P[2];else if(d<2.6)col=d<1.2?P[4]:li>0?P[0]:P[2];else if(sp)col=li>.2?P[1]:li>-.4?P[2]:P[3];else if(d<3.6)col=P[3];else continue;M.set(i+','+j,col);}};
const CKG=[[.08,-24,13,16,4,1],[0,0,7,8,4,-1,0,-58],[.9,-40,11,12,6,-1],[0,0,6,8,4,1,2,128],[0,0,8,8,4,1,2,-112]];
BGF.clock=(c,W,H,t,ly,u)=>{const T=RMO?0:t;
 const G=bgCel(c,'clock',W,H,ly,u,0,(g,o)=>{const{nx,A,B,ix}=o,cx=ix(.5),cy=-46,R=17;
  bgSky(g,nx,A,B,[[-170,'#1a100c'],[-60,'#2a1a12'],[0,'#2a1a12'],[1,'#0a0604'],[2,'#0a0604']],bxHal([[cx,cy,30,[255,220,150],.5]]));
  /* panelled wall */
  const Wl=new Map();for(let i=0;i<nx;i++)for(let j=-170;j<0;j++){const a=((i%20)+20)%20,b=((j%26)+26)%26;let col=null;if(a===0||b===0)col='#140a06';else if(a===1||b===1)col='#4a3020';else if(a===19||b===25)col='#1e120a';else if((a+Math.floor(hsh(Math.floor(i/20)*3.1)*5))%5===0&&hsh(i*1.3+Math.floor(j/7))<.6)col='#24160e';else if(a===2||a===18||b===2||b===24)col='#3a261a';if(col)Wl.set(i+','+j,col);}bgLay(g,A,Wl);
  /* steam pipes across the top with joints, and a valve wheel */
  const Pp=new Map();for(const y of[-72,-66])for(let i=0;i<nx;i++)for(let a=0;a<3;a++)Pp.set(i+','+(y+a),i%22===0?(a===1?CKC[1]:CKC[3]):a===0?CKC[0]:a===1?CKC[1]:CKC[2]);
  for(let j=-66;j<-40;j++)for(let a=0;a<3;a++)Pp.set((ix(.27)+a)+','+j,a===0?CKC[0]:a===1?CKC[1]:CKC[2]);
  bnDisc(Pp,ix(.27)+1,-52,3.5,(a,b,d)=>d>2.6?CKB[2]:d<1?CKB[3]:(Math.abs(a)<.6||Math.abs(b)<.6)?CKB[1]:null);bgLay(g,A,Pp,'#140806');
  /* the clock face from behind: lit glass, numeral marks reversed, a brass ring with rivets */
  const Fc=new Map();bnDisc(Fc,cx,cy,R+2.5,(i,j,d)=>{const an=Math.atan2(j,i),li=-(i+j)/(d||1);if(d>R+1.2)return li>0?CKB[1]:CKB[3];if(d>R)return CKB[4];
   const h=((an/(2*Math.PI)*12)%1+1)%1,mk=Math.min(h,1-h)*2*Math.PI*d/12;if(d>R-3&&mk<.7)return'#6a4a30';if(d>R-2&&Math.min(h,1-h)<.3&&(((an/(2*Math.PI)*60)%1+1)%1)<.3)return'#a88a60';
   return bnD(i,j,.2+d/R*.5)?'#ffe0a0':'#fff4d0';});
  for(let k=0;k<12;k++){const an=k*Math.PI/6;Fc.set(Math.round(cx+Math.cos(an)*(R+1.8))+','+Math.round(cy+Math.sin(an)*(R+1.8)),CKB[0]);}bgLay(g,A,Fc,'#140806');
  /* the floor grate */
  const Fl=new Map();for(let i=0;i<nx;i++)for(let j=-3;j<=34;j++){const f=Math.min(1,Math.max(0,(j-2)/24));Fl.set(i+','+j,j===-3?CKB[1]:j===-2?CKB[3]:bnD(i,j,f)?'#0a0604':(i%3===0||j%3===0)?'#4a3018':'#1a0e08');}bgLay(g,A,Fl);
  /* metronome body on the left, hourglass frame on the right */
  const Mt=new Map(),mx=ix(.2);for(let j=-20;j<-2;j++){const w=Math.round(2+(j+20)*.28);for(let a=-w;a<=w;a++)Mt.set((mx+a)+','+j,j===-20?'#c8864a':Math.abs(a)===w?'#5a2a14':a<0?'#a85a2a':'#8a4420');}
  for(let j=-14;j<-4;j++)Mt.set(mx+','+j,'#e8d8b0');for(let a=-3;a<=3;a++)Mt.set((mx+a)+',-5','#2a140a');bgLay(g,A,Mt,'#1a0a04');
  const Hg=new Map(),hx=ix(.8);for(let j=-22;j<-2;j++){const k=j+12,w=Math.max(1,Math.round(Math.abs(k)*.55));if(j<=-21||j>=-4){for(let a=-7;a<=7;a++)Hg.set((hx+a)+','+j,j===-22||j===-4?CKB[1]:CKB[3]);continue;}
   for(let a=-w-1;a<=w+1;a++)Hg.set((hx+a)+','+j,Math.abs(a)===w+1?'#c8e8f0':(k<0&&k>-7&&Math.abs(a)<w)||(k>5&&Math.abs(a)<w)?'#f0c870':'#e8f4f8');for(const s of[-6,6])Hg.set((hx+s)+','+j,CKB[2]);}
  bgLay(g,A,Hg,'#140806');
 });
 const{ix}=G,cx=ix(.5),cy=-46;
 /* gears */
 const pos=[];CKG.forEach((q,n)=>{let[f,y,R,N,S,dir,par,deg]=q,x;if(par!==undefined){const p=pos[par],an=deg*Math.PI/180,dd=p[2]+R+2;x=p[0]+Math.round(Math.cos(an)*dd);y=p[1]+Math.round(Math.sin(an)*dd);}else x=ix(f);pos.push([x,y,R]);
  const PP=4,U=N/S*PP,idx=(Math.floor(T*PP*.8)%U+U)%U,ang=dir*idx*(2*Math.PI/N)/PP+(n%2?Math.PI/N:0);bnPut(c,G,bnImg('ckg'+n+'_'+idx,G.Q,M=>ckGear(M,R,N,S,ang,CKB)),x,y);});
 /* the clock hands: a long minute hand, a short hour hand */
 const mi=Math.floor(T*1.5)%60,hr=Math.floor(T*1.5/12)%60;for(const[v,L,col,id]of[[hr,9,'#4a2a10','h'],[mi,14,'#2a1408','m']]){const an=v/60*2*Math.PI-Math.PI/2;
  bnPut(c,G,bnImg('ckh'+id+v,G.Q,M=>{for(let r=0;r<=L;r+=.5)M.set(Math.round(Math.cos(an)*r)+','+Math.round(Math.sin(an)*r),col);M.set('0,0',CKB[1]);}),cx,cy);}
 /* the pendulum: rod and bob, nine poses on a sine swing */
 const pi=RMO?4:Math.round(4+4*Math.sin(T*2.2));bnPut(c,G,bnImg('ckp'+pi,G.Q,M=>{const an=(pi-4)/4*.28,L=22;for(let r=0;r<L;r+=.5)M.set(Math.round(Math.sin(an)*r)+','+Math.round(Math.cos(an)*r),r<1?CKB[2]:CKB[3]);
  bnDisc(M,Math.round(Math.sin(an)*L),Math.round(Math.cos(an)*L),3.4,(a,b,d)=>d>2.6?CKB[3]:a+b<-1?CKB[0]:CKB[1]);}),cx,cy+20);
 /* the metronome arm */
 const mx=ix(.2),mp=RMO?2:[0,1,2,3,4,3,2,1][Math.floor(T*6)%8];bnPut(c,G,bnImg('ckm'+mp,G.Q,M=>{const an=(mp-2)*.22;for(let r=0;r<16;r++)M.set(Math.round(Math.sin(an)*r)+','+(-Math.round(Math.cos(an)*r)),r>14?CKB[0]:'#d8d8e0');
  const wy=-11;bnS(M,Math.round(Math.sin(an)*-wy)-1,wy-1,['kK','kk'],{k:CKB[1],K:CKB[0]});}),mx,-5);
 if(RMO)return;
 /* sand stream */
 const hx=ix(.8);for(let j=-12;j<-6;j++)if((j+Math.floor(T*10))%3)bgPx(c,G,hx,j,'#f0c870');
 /* steam from the valve */
 const sp=(T%7)/2.2;if(sp<1){const x=ix(.27)+4,y=-54-Math.floor(sp*10),r=1.5+sp*5;bnPut(c,G,bnImg('cks'+Math.round(r*2),G.Q,M=>bnDisc(M,0,0,r,(a,b,d)=>d>r-.8?'#c8c0c0':'#f4f0f0')),x+Math.round(sp*6),y);}};
