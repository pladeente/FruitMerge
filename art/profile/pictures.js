/* Overripe profile pictures, batch 3 (22 Dec 2026). AVD2 entries in the AVD format of icons.js for a picture drawn in code: {bg, N:32, F frames, t ms a frame, d(px,f)},
   shown at half size inside the 18x18 tile like Masked and Ultra Instinct Cherry. n is the display name for COS.pf. Needs PFA (kit.js). NOTES.md says how to wire them in.
   Three groups: charms, Orchard and play styles; one for beating Ripeness 8 on each starting jar (r8_<jar>); the Hardcore set's picture (hard8). */
const AVP=(bg,F,t,n,fn)=>({bg,N:32,F,t,n,d(px,f){const s=PFA.S(32);fn(s,f,f/F);s.out(px);}});
/* the Ripeness 8 pictures all share two gold twinkles, top left and bottom right, half a loop apart */
const AVR8=(s,f,F,P=[[2,2],[29,29]])=>{const a=Math.floor(f/F*8)%8,b=(a+4)%8,v=k=>k===0?2:k===1?3:k===2?1:0;s.twk(P[0][0],P[0][1],v(a),'#ffffff','#ffc61a');s.twk(P[1][0],P[1][1],v(b),'#ffffff','#ffc61a');}; /* P: the two corners, where the art needs the usual ones */
const AVD2={
 /* ---------- charms, Orchard items and play styles ---------- */

 /* Piggy Bank: a pink ceramic pig side on; a gold coin drops into the slot on its back, the pig dips under it and blinks, a twinkle where it went in */
 piggy:AVP('#174a4a',10,120,'Piggy Bank',(s,f)=>{const{ell,box,poly,circ,seg,R}=PFA,K=PFA.K,dip=f===5||f===6?1:0,cy=[-2,2,5.5,8.5,10.5][f];
  s.fill(ell(16,29.6,11,1.6),['#0f3636'],{ol:0,flat:0});
  for(const lx of[11,23])s.fill(box(lx,26.5+dip*.4,2,2.6,1),R.pink.slice(2),{r:2});
  if(f<5)s.fill(ell(19,cy,1.2,2.6),R.gold,{r:1.5});
  s.fill(ell(17,18.5+dip,11.2,8.3-dip*.3),R.pink,{r:4});
  s.fill(poly([[13,12.5+dip],[17,12+dip],[15.5,7+dip]]),R.pink.slice(1),{r:1.5});s.fill(poly([[8.5,12.8+dip],[13.5,12+dip],[9.5,6.5+dip]]),R.pink,{r:1.5});s.p(10,10+dip,'#e0607f');s.p(11,11+dip,'#e0607f');s.p(10,11+dip,'#e0607f');s.p(9,7+dip,'#e0607f');
  s.fill(ell(5.6,19.5+dip,2.3,3.1),['#ffe0ea','#ffb3c8','#ff8fab','#e0607f'],{r:2});s.p(5,18.5+dip,'#9a3050');s.p(5,20.5+dip,'#9a3050');
  for(const lx of[8,20])s.fill(box(lx,26.8+dip*.4,2,2.4,1),R.pink,{r:2});
  if(f===8){s.p(9,16+dip,K);s.p(10,16+dip,K);}else{s.p(10,15+dip,K);s.p(10,16+dip,K);s.p(9,15+dip,'#ffffff');}
  s.p(8,19+dip,'#ff8fab');s.p(9,19+dip,'#ff8fab');
  s.line(17,10.6+dip,21,10.6+dip,K);s.p(17,11+dip,'#9a3050');s.p(21,11+dip,'#9a3050');
  for(const[a,b]of[[28,17],[29,16],[30,17],[30,18],[29,19]])s.p(a,b+dip,'#e0607f');s.p(28,18+dip,K);
  if(f===5)s.twk(19,7,3);if(f===6)s.twk(19,7,2);if(f===7)s.twk(19,7,1);
  s.p(13,13+dip,'#ffffff');s.p(14,13+dip,'#ffffff');s.p(13,14+dip,'#ffe0ea');}),

 /* Lucky Clover: a four-leaf clover with a gold edge sways; a dewdrop glints on one leaf, gold sparkles come and go round it */
 clover:AVP('#ffe9a8',12,140,'Lucky Clover',(s,f,t)=>{const{circ,poly,U,rot,seg,R}=PFA,K=PFA.K,sw=Math.sin(t*PFA.TAU)*.07,cx=16,cy=14.5;
  for(let i=0;i<9;i++){const a=i/9;s.p(17+Math.round(Math.sin(a*2.4)*1.6+a*3),18+Math.round(a*12),'#38862a');s.p(18+Math.round(Math.sin(a*2.4)*1.6+a*3),18+Math.round(a*12),'#1d4d1a');}
  s.fill(seg(17,18,18.5,23,.9),R.green.slice(1),{r:1});s.fill(seg(18.5,23,21.5,30,.9),R.green.slice(1),{r:1});
  const leaf=(a)=>{const h=U(circ(-2.4,-8.6,3.5),circ(2.4,-8.6,3.5),poly([[-5.6,-7.6],[5.6,-7.6],[0,-1.2]]));return rot((x,y)=>h(x-cx,y-cy),cx,cy,a);};
  for(const k of[0,1,2,3]){const a=PFA.TAU/8+k*PFA.TAU/4+sw;s.fill(leaf(a),['#e8ffb0','#b6e36a','#7bc950','#4fa63a','#2f7a2a'],{r:3});
   for(let r=2;r<8;r++){const x=cx+Math.sin(a)*r,y=cy-Math.cos(a)*r;s.p(x,y,'#b6e36a');}
   for(const r of[5.5])for(const sd of[-1,1]){const ax=a+sd*.32;s.p(cx+Math.sin(ax)*r,cy-Math.cos(ax)*r,'#e8ffb0');}}
  s.fill(circ(cx,cy,1.6),['#e8ffb0','#7bc950','#38862a'],{r:1});
  const da=PFA.TAU/8+PFA.TAU/4+sw,dx=cx+Math.sin(da)*7.5,dy=cy-Math.cos(da)*7.5;s.fill(circ(dx,dy,1.5),['#ffffff','#d8f4ff','#9fe0ff'],{r:1});if(f%6<2)s.p(dx-.7,dy-.7,'#ffffff');
  for(const[x,y,ph]of[[4,5,0],[27,6,4],[26,24,8],[5,22,2],[10,29,6],[29,14,10]]){const v=(f+ph)%12;s.twk(x,y,v===0?2:v===1?3:v===2?1:0,'#ffffff','#e09600');}}),

 /* Short Fuse: an iron bomb with a hard shine; its fuse spits a spark that flares and throws embers, the bomb shivers when it flares */
 fuse:AVP('#4a1f2e',8,110,'Short Fuse',(s,f,t)=>{const{circ,box,rot,seg,R}=PFA,K=PFA.K,jx=f===3?1:f===7?-1:0;
  s.fill(PFA.ell(15+jx,29.8,9,1.8),['#3a1622'],{ol:0,flat:0});
  s.fill(circ(14.5+jx,19.5,9.6),['#c9c3d4','#8f8a99','#5f5a6b','#3d3850','#262233'],{sph:[14.5+jx,19.5,9.6]});
  for(const[x,y,c]of[[10,14,'#ffffff'],[11,14,'#ffffff'],[10,15,'#ffffff'],[9,16,'#c9c3d4'],[12,13,'#c9c3d4']])s.p(x+jx,y,c);
  s.fill(rot(box(21.6+jx,11.6,2.4,1.9,.5),21.6+jx,11.6,.75),['#e4e8f0','#b8bfcc','#7d8696','#4a5060'],{r:1.5});
  const fp=[[22.5,10],[23.5,8],[24,6],[25.5,5],[27,4.5]];for(let i=0;i<fp.length-1;i++)s.line(fp[i][0]+jx,fp[i][1],fp[i+1][0]+jx,fp[i+1][1],'#c48a52');
  s.p(23+jx,9,'#8a5a2e');s.p(25+jx,5,'#e8c49a');
  const ex=27.5+jx,ey=4,big=f%4===3,mid=f%2===1;
  if(big){s.twk(ex,ey,3,'#ffffff','#ffd43b');for(const[a,b]of[[3,-3],[-3,-3],[3,3],[-3,3]])s.p(ex+a,ey+b,'#fb8500');}
  else if(mid){s.twk(ex,ey,2,'#ffffff','#ffd43b');s.p(ex+2,ey-2,'#fb8500');s.p(ex-2,ey+2,'#fb8500');}
  else{s.p(ex,ey,'#ffffff');s.p(ex+1,ey,'#ffd43b');s.p(ex,ey-1,'#fb8500');}
  for(let k=0;k<5;k++){const u=(t+k/5)%1,a=-1.9+k*.75;const x=ex+Math.cos(a)*(2+u*5),y=ey+Math.sin(a)*(2+u*5)+u*u*4;if(u<.8)s.p(x,y,u<.3?'#ffd43b':u<.55?'#fb8500':'#a3202c');}}),

 /* Hot Streak: a cherry on fire streaks up and to the right with a set jaw, flames licking off it and speed lines behind */
 streak:AVP('#1b1029',8,100,'Hot Streak',(s,f,t)=>{const{circ,U,seg,R}=PFA,K=PFA.K,cx=20,cy=16,dx=-.8,dy=.6;
  for(const[ox,oy,ph]of[[3,4,0],[6,1,3],[0,9,5]]){const u=(t+ph/8)%1,x=6+ox-u*4,y=26+oy-u*3;s.line(x,y,x+3,y-2,'#4a3366');}
  const tongue=(k,len,w,ph)=>{const C=[];for(let i=0;i<=10;i++){const u=i/10,wv=Math.sin(u*5+t*PFA.TAU*2+ph)*1.4*u,px=-dy,py=dx;C.push(circ(cx+dx*(5+len*u)+px*(k+wv),cy+dy*(5+len*u)+py*(k+wv),w*(1-u*.85)));}return U(...C);};
  const L=[13,16,12,15,13,17,12,14][f];
  const T=[tongue(-4,L-3,3.2,0),tongue(0,L+2,4.6,1.7),tongue(3.8,L-4,3,3.1)];
  for(const tg of T)s.fill(tg,['#ffe066','#fb8500','#fb8500','#e63946','#a3202c'],{r:3,lift:-.15});
  for(const tg of T)s.fill(PFA.I(tg,circ(cx+dx*5,cy+dy*5,6.2)),['#fff8d0','#ffe066','#ffd43b'],{ol:0,r:2});
  s.fill(seg(cx+1,cy-6,cx+4,cy-11,.7),R.green.slice(1),{r:1});s.fill(PFA.ell(cx+6,cy-11,2.6,1.3),R.green,{r:1});
  s.fill(circ(cx,cy,7),R.red,{sph:[cx,cy,7]});s.p(cx-3,cy-4,'#ffffff');s.p(cx-4,cy-3,'#ffffff');s.p(cx-3,cy-3,'#ffb3b8');
  for(const ex of[cx-1,cx+3]){s.p(ex,cy-1,'#ffffff');s.p(ex+1,cy-1,'#ffffff');s.p(ex,cy,'#ffffff');s.p(ex+1,cy,K);s.line(ex-1,cy-3+(ex>cx?0:1),ex+1,cy-2-(ex>cx?1:0)+(ex>cx?0:0),K);}
  s.line(cx,cy+3,cx+3,cy+3,K);s.p(cx+3,cy+2,K);}),

 /* Money Tree: a round little tree hung with gold coins that glint in turn; one drops, bounces on the grass and lands on the pile */
 mtree:AVP('#9fdcff',10,120,'Money Tree',(s,f,t)=>{const{circ,U,box,seg,ell,R}=PFA,K=PFA.K;
  s.fill(box(16,30,17,3),['#7bc950','#4fa63a','#38862a'],{ol:K,flat:1});for(const x of[2,6,11,21,26,30])s.p(x,27,'#4fa63a');
  s.fill(U(seg(16,29,16,18,2.2),seg(16,21,11,16,1.2),seg(16,20,21,15,1.2)),R.wood,{r:2});
  s.fill(U(circ(10,13,6),circ(22,13,6),circ(16,9,7.2),circ(16,15,6),circ(8,8,4),circ(24,8,4)),['#e8ffb0','#b6e36a','#7bc950','#38862a','#1d4d1a'],{r:4});
  const CO=[[9,10],[15,6],[22,9],[12,15],[19,14],[25,13],[6,14]];
  CO.forEach(([x,y],i)=>{if(i===4&&f>=1)return;s.fill(circ(x+.5,y+.5,1.6),R.gold,{r:1});if((f+i*3)%7===0)s.p(x,y,'#ffffff');});
  for(const[x,y]of[[22,29],[25,29],[23.5,27.6]])s.fill(circ(x,y,1.6),R.gold,{r:1});
  if(f>=1){const P=[[19,14],[19.5,18],[20,23],[21,27],[22,25],[22.5,26.5],[23.5,26.5],[23.5,26.5],[23.5,26.5]][f-1];if(f<8)s.fill(PFA.ell(P[0]+.5,P[1]+.5,f%2?1:1.6,1.6),R.gold,{r:1});if(f===8||f===9)s.twk(23,24,f===8?2:1);}}),

 /* Firefly Glade: a firefly with an orange cap and lacy wings hovers over the grass, its tail glowing brighter and dimmer; three more blink in the dark behind */
 glade:AVP('#2f4f7a',12,120,'Firefly Glade',(s,f,t)=>{const{circ,ell,rot,seg,U,R}=PFA,K=PFA.K,hv=Math.round(Math.sin(t*PFA.TAU)*1),gl=[0,1,2,3,3,2,1,0,0,1,2,1][f],up=f%2===0;
  for(const[x,y,ph]of[[4,6,0],[27,4,5],[28,22,9],[3,20,3]]){const v=(f+ph)%12;if(v<4){s.p(x,y,v===1||v===2?'#fff7a8':'#b8d040');if(v===1||v===2)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])s.p(x+a,y+b,'#3f6a3a');}}
  for(let x=0;x<32;x++){const h=3+Math.round(Math.abs(Math.sin(x*1.7))*3+Math.sin(x*.6)*1.5);for(let y=32-h;y<32;y++)s.p(x,y,y===32-h?'#2a6a4a':'#1d4d3a');}
  const Y=y=>y+hv+3,ax=22.5,ay=Y(17.5);
  if(gl>0)for(let y=0;y<32;y++)for(let x=0;x<32;x++){const d=Math.hypot(x+.5-ax,(y+.5-ay)*1.15);if(d<5+gl*1.3&&d>4&&(x+y)%2===0)s.p(x,y,gl>2?'#a8c868':gl>1?'#7a9a6a':'#4f7070');}
  s.fill(rot(ell(17,Y(7.5),2.6,6),17,Y(12),up?.55:.15),['#ffffff','#e4f4ff','#bfe2ff','#8fb8e0'],{r:2,ol:'#3a5a7a'});
  for(const lx of[11,14,17])s.line(lx,Y(17),lx-1+(lx>13?2:0),Y(20),K);
  s.fill(rot(ell(ax,ay,4.8,3.6),ax,ay,.45),gl>=2?['#ffffff','#fffbc0','#f4ff80','#d8f060','#a8c838']:['#fffbc0','#f4ff80','#d8f060','#a8c838','#6a8a20'],{r:3});
  s.fill(rot(ell(14.5,Y(14),7.2,3.7),14.5,Y(14),.22),['#7a6a5a','#4e4034','#33291f','#231c14','#17120c'],{r:2.5});
  s.line(9,Y(12),20,Y(14.5),'#d8a040');
  s.fill(rot(ell(19,Y(9.5),2.4,5.6),19,Y(13),up?.75:.35),['#ffffff','#eef8ff','#cfe8ff'],{r:2,ol:'#3a5a7a'});s.p(19,Y(6),'#ffffff');
  s.fill(ell(8,Y(12.2),3.4,2.8),['#ffd8a0','#ffb347','#fb8500','#c25400','#7a3000'],{r:2});s.p(8,Y(11),'#3a1f10');s.p(9,Y(11),'#3a1f10');
  s.fill(circ(5.5,Y(15),2.5),['#5a4a40','#3a2e26','#241c16'],{r:2});
  s.p(4,Y(14),'#ffffff');s.p(5,Y(14),'#ffffff');s.p(4,Y(15),'#ffffff');s.p(5,Y(15),K);
  s.line(5,Y(12),3,Y(7),K);s.line(3,Y(7),1,Y(5),K);s.line(7,Y(11),7,Y(5),K);s.line(7,Y(5),8,Y(3),K);
  for(let i=0;i<3;i++)s.p(20+i*1.6,ay-2.4+i*1.2,'#a8c838');}),
 /* Mushroom Ring: a red toadstool in a ring of little ones; its cap bobs, glowing spores drift up and fade */
 mring:AVP('#2b1a40',12,130,'Mushroom Ring',(s,f,t)=>{const{circ,ell,box,I,U,R}=PFA,K=PFA.K,bob=f%6<3?0:1;
  s.fill(ell(16,29.5,15,3),['#3f7a3a','#2f5a2e'],{ol:0,flat:0});
  for(let x=1;x<31;x+=2)s.p(x,27+((x*7)%3===0?0:1),'#5fa84a');
  const small=(x,y,r,cap)=>{s.fill(box(x,y+r*.6,r*.45,r*.7,.6),R.cream.slice(1),{r:1});s.fill(I(ell(x,y,r,r*.75),box(x,y-r*.5,r+1,r*.62)),cap,{r:2});s.p(x-r*.4,y-r*.45,'#ffffff');};
  small(5,25,3.2,R.purple);small(27,25.5,3,R.purple);small(10,27.5,2.2,R.orange);small(23,27.8,2.3,R.orange);
  s.fill(box(16,23.5,3.4,5.2,1.6),R.cream,{r:2});s.fill(ell(16,20.2,5,1.4),['#e9d6b4','#b8a07c'],{ol:0,r:1});
  const cy=17+bob;s.fill(I(ell(16,cy,10.5,7.4),box(16,cy-3.2,12,6.2)),R.red,{r:4});
  for(const[x,y,r]of[[11,cy-3,1.5],[17,cy-5,1.9],[21.5,cy-1.6,1.4],[14,cy-.6,1],[7.5,cy-.5,.9],[24.5,cy-4,.9]])s.fill(circ(x,y,r),['#ffffff','#fff2d8','#e9d6b4'],{ol:0,r:1});
  s.p(14,25,K);s.p(18,25,K);s.p(15,27,K);s.p(16,27,K);s.p(17,27,K);
  for(let k=0;k<7;k++){const u=(t+k/7)%1,x=16+Math.sin(k*2.1+u*4)*(4+k%3*3),y=19-u*19;if(u<.85)s.p(x,y,u<.3?'#fff7a8':u<.6?'#b6e36a':'#5f8a4a');}}),

 /* Battery: a battery cell whose four charge bars fill from the bottom; when full a bolt lights up on it and sparks jump at the terminal */
 battery:AVP('#24305a',10,130,'Battery',(s,f,t)=>{const{box,poly,R}=PFA,K=PFA.K,lv=[1,2,3,4,4,4,4,0,0,1][f],full=f>=3&&f<=6;
  s.fill(box(16,5.5,3.2,1.8,.6),R.gold,{r:1});
  s.fill(box(16,18.5,8,11.5,2.2),['#8a8fa8','#5a5f7a','#3a3e58','#262a40','#181a2c'],{r:3});
  s.fill(box(16,9.6,8,2.6,1.5),R.gold,{r:2});
  s.fill(box(16,20.5,5,8.2,1),['#173a3a'],{ol:K,flat:0});for(let y=13;y<29;y++)s.p(20,y,'#25504e');
  const BC=[R.red,R.orange,R.yellow,R.green];for(let i=0;i<lv;i++){const y=26.6-i*4.1,C=full?R.green:BC[i];s.fill(box(16,y,4,1.4,.4),C,{ol:0,r:1});}
  if(full){const B=poly([[17.5,12.5],[12.5,21],[16,21],[14.5,28],[19.5,19],[16,19]]);s.fill(B,f%2?['#ffffff','#fff8d0','#ffe066']:['#fff8d0','#ffe066','#ffc61a'],{r:1});
   const sp=[[[10,4],[22,3]],[[9,2],[23,5],[21,1]],[[11,2],[24,3]],[[10,5],[22,1],[23,6]]][f-3];for(const[x,y]of sp)s.twk(x,y,2,'#ffffff','#9fe0ff');}
  s.p(9,9,'#ffffff');s.p(9,10,'#fff8d0');for(let y=13;y<27;y++)s.p(9,y,y<16?'#c9cce0':'#8a8fa8');}),

 /* Metronome: a wooden metronome; its arm swings side to side with the gold weight on it, and ticks at each end */
 metro:AVP('#3a2350',12,90,'Metronome',(s,f,t)=>{const{poly,box,seg,rot,circ,R}=PFA,K=PFA.K,th=Math.sin(t*PFA.TAU)*.5,side=f===3?1:f===9?-1:0;
  s.fill(box(16,29.4,10,1.8,.6),R.wood.slice(1),{r:1});
  s.fill(poly([[7,28.5],[25,28.5],[19.6,9],[12.4,9]]),['#d8a068','#a9713a','#7a4a22','#5a3216','#341c0a'],{r:3});
  s.fill(poly([[11.5,26],[20.5,26],[17.5,12],[14.5,12]]),['#fff2d8','#e9d6b4','#d4bc90'],{r:2,ol:'#341c0a',flat:1});
  for(let i=-3;i<=3;i++){const a=i*.1,x=16+Math.sin(a)*11,y=24.5-Math.cos(a)*11;s.p(x,y,i%3===0?'#5a3216':'#b8a07c');}
  const px=16,py=24.5,tx=px+Math.sin(th)*21.5,ty=py-Math.cos(th)*21.5;
  s.fill(seg(px,py,tx,ty,.55),['#7d8696','#4a5060','#2c2838'],{r:1});
  const wx=px+Math.sin(th)*15,wy=py-Math.cos(th)*15;s.fill(rot(box(wx,wy,2.8,2,.6),wx,wy,th),R.gold,{r:1.5});
  s.fill(circ(px,py,1.5),R.gold,{r:1});s.fill(circ(tx,ty,.9),R.silver,{r:1});
  if(side){const x=side>0?28:4;s.twk(x,8,2,'#ffffff','#ffd43b');s.p(x+side*2,6,'#ffd43b');}}),

 /* Knockout: a red boxing glove winds back and punches; a white and gold burst flashes where it lands */
 knock:AVP('#4a7fd0',8,95,'Knockout',(s,f,t)=>{const{ell,box,circ,poly,U,rot,R}=PFA,K=PFA.K,ox=[-3,-4,-2,2,4,4,2,0][f];
  if(f>=3&&f<=5)for(const[y,l]of[[10,6],[16,8],[22,6]])s.line(1,y,1+l-(f===5?3:0),y,'#9fc4ff');
  const X=x=>x+ox;
  s.fill(box(X(6.5),17,3.6,6.8,1.2),R.cream,{r:2});s.line(X(4),11,X(4),23,'#b8a07c');
  for(const y of[13,17,21]){s.p(X(6),y,'#e63946');s.p(X(7),y+1,'#e63946');s.p(X(7),y,'#e63946');s.p(X(6),y+1,'#e63946');}
  s.fill(U(ell(X(17.5),17.5,8.4,7.6),ell(X(12),17.5,3,6.6)),R.red,{r:4});
  for(let y=11;y<=23;y++){const x=X(21)+Math.round(Math.sin((y-11)/12*Math.PI)*2.5);s.p(x,y,'#a3202c');}
  s.fill(rot(ell(X(16.5),10.6,6.2,2.6),X(16.5),10.6,-.08),R.red,{r:2});
  s.p(X(13),9,'#ffffff');s.p(X(14),9,'#ffffff');s.p(X(15),9,'#ffb3b8');s.p(X(11),14,'#ffb3b8');s.p(X(11),15,'#ffb3b8');
  if(f===4||f===5){const B=f===4?1:.75,pts=[];for(let i=0;i<16;i++){const a=i/16*PFA.TAU,r=(i%2?3.2:7)*B;pts.push([27.5+Math.cos(a)*r,16.5+Math.sin(a)*r]);}s.fill(poly(pts),['#ffffff','#fff8d0','#ffe066','#ffc61a'],{r:2});}
  if(f===6)for(const[x,y]of[[28,9],[30,22],[26,25]])s.twk(x,y,1);}),
 /* Trick Shot: a wooden slingshot pulls a cherry back, lets it fly off the top with a whoosh, and loads another */
 sling:AVP('#9fdcff',10,110,'Trick Shot',(s,f,t)=>{const{seg,circ,U,R}=PFA,K=PFA.K,py=[13,16,19,22,24,24,13,13,13,13][f],shake=f===5?1:0,loaded=f<6||f===9;
  s.fill(U(seg(16,30,16,20,2),seg(16,20,8.5,8,1.6),seg(16,20,23.5,8,1.6)),R.wood,{r:2});
  s.line(15,23,17,23,'#6e4420');s.line(15,25,17,25,'#6e4420');
  const band='#a3202c';
  if(loaded){const py2=f===9?12:py;s.line(8.5,8,16+shake-2,py2,band);s.line(23.5,8,16+shake+2,py2,band);}else{s.line(8.5,8,16,11,band);s.line(23.5,8,16,11,band);}
  s.fill(circ(8.5,7.5,1.7),R.wood,{r:1});s.fill(circ(23.5,7.5,1.7),R.wood,{r:1});
  const cherry=(x,y)=>{s.line(x+1,y-3,x+3,y-6,'#38862a');s.p(x+4,y-6,'#7bc950');s.fill(circ(x,y,3),R.red,{sph:[x,y,3]});s.p(x-1,y-1,'#ffffff');};
  if(f===9)cherry(16,9);else if(loaded)cherry(16+shake,py);
  if(f===6){cherry(16,3);for(const x of[13,16,19])s.line(x,9,x,14,'#ffffff');}
  if(f===7)for(const x of[14,18])s.line(x,1,x,6,'#ffffff');}),

 /* Phoenix: a fire bird beats its burning wings (raised, level, down and back), its crest and three tail plumes flicker and embers rise round it.
    Each feather runs dark red at the root to yellow at the tip */
 phoenix:AVP('#3a0d1a',8,110,'Phoenix',(s,f,t)=>{const{circ,ell,seg,U,rot,poly,R}=PFA,K=PFA.K,FG=['#fff8d0','#ffe066','#fb8500','#e63946','#a3202c'],
   W=[-1.0,-.68,-.25,.18,.4,.18,-.25,-.68][f],by=17+[1,1,0,0,-1,0,0,1][f];
  for(let k=0;k<7;k++){const u=(t+k/7)%1,x=3+k*4.3+Math.sin(u*6+k)*1.5,y=31-u*29;if(u<.8)s.p(x,y,u<.35?'#ffe066':'#fb8500');}
  const gr=(ax,ay,L)=>(x,y)=>{const d=Math.hypot(x-ax,y-ay)/L;return d<.3?4:d<.55?3:d<.75?2:d<.9?1:0;};
  for(let i=0;i<3;i++){const sw=Math.sin(t*PFA.TAU+i*2)*1.4,x0=16+(i-1)*1.6,x1=16+(i-1)*4.5+sw,y1=by+12,x2=x1-sw*1.4+(i-1)*1.5,y2=by+15.5;
   s.fill(U(seg(x0,by+4,x1,y1,1.9-Math.abs(i-1)*.4),seg(x1,y1,x2,y2,1.3),circ(x2,y2,1.2)),FG,{ix:gr(16,by+3,13.5)});}
  for(const sd of[-1,1]){const sx=16+sd*3.4,sy=by-2.5;
   for(let i=4;i>=0;i--){const a=W+(i-2)*.27,dx=sd*Math.cos(a),dy=Math.sin(a),L=[10,12.5,14,13,10.5][i],cx=sx+dx*L/2,cy=sy+dy*L/2;
    s.fill(rot(ell(cx,cy,L/2,2),cx,cy,Math.atan2(dy,dx)),FG,{ix:gr(sx,sy,L)});}
   const dx=sd*Math.cos(W),dy=Math.sin(W);s.fill(rot(ell(sx+dx*2.6,sy+dy*2.6,3.4,2.4),sx+dx*2.6,sy+dy*2.6,Math.atan2(dy,dx)),['#ffb347','#fb8500','#e63946','#a3202c','#5e0f1a'],{r:2});}
  s.fill(ell(16,by,4.6,6.4),['#ffb347','#fb8500','#e63946','#a3202c','#5e0f1a'],{r:3});s.fill(ell(16,by+1.2,2.5,4.4),['#fff8d0','#ffe066','#ffc61a'],{ol:0,r:2});
  const hy=by-8.5;for(let i=0;i<3;i++){const fl=[2,1,3,1,2,3,1,2][(f+i*3)%8],tx=12.5+i*3.5,ty=hy-6-fl+Math.abs(i-1);s.fill(U(seg(15+i,hy-2.5,tx,ty,1.1),circ(tx,ty,.9)),FG,{ix:gr(16,hy,8)});}
  s.fill(circ(16,hy,4.2),['#fff8d0','#ffe066','#ffb347','#fb8500','#c25400'],{r:2.5});
  s.fill(poly([[14.8,hy+1.4],[17.4,hy+1.4],[16.1,hy+4.2]]),R.gold,{r:1});
  const Hy=Math.round(hy);for(const ex of[13,18]){s.p(ex,Hy,K);s.p(ex+1,Hy,K);s.p(ex,Hy-1,K);s.p(ex+1,Hy-1,K);s.p(ex+(ex<16?0:1),Hy-1,'#ffffff');}
  s.line(12,Hy-3,14,Hy-2,K);s.line(20,Hy-3,18,Hy-2,K);}),

 /* ---------- Ripeness 8, one for each starting jar (r8_<jar id>) ---------- */

 /* Classic Jar: the cherry pair in a little gold crown, bobbing in turn, the crown's gem glinting */
 r8_classic:AVP('#ffc2d1',8,140,'Cherry Royalty',(s,f,t)=>{const{circ,seg,ell,poly,U,R}=PFA,K=PFA.K,bl=[0,1,1,0,0,0,0,0][f],br=[0,0,0,0,0,1,1,0][f];
  s.fill(seg(10.5,15+bl,15.4,7,.75),R.green.slice(1),{r:1});s.fill(seg(21.5,15+br,16.6,7,.75),R.green.slice(1),{r:1});
  s.fill(PFA.rot(ell(21,6.6,4.4,1.8),21,6.6,-.35),R.green,{r:1.5});s.line(18,7.5,23,5.5,'#38862a');
  for(const[x,y]of[[10.5,21.5+bl],[21.5,21.5+br]]){s.fill(circ(x,y,6.2),R.red,{sph:[x,y,6.2]});s.p(x-3,y-3,'#ffffff');s.p(x-2,y-3,'#ffffff');s.p(x-3,y-2,'#ffb3b8');}
  s.fill(poly([[12,7],[20,7],[21,1.5],[18.5,4],[16,0.5],[13.5,4],[11,1.5]]),R.gold,{r:1.5});s.line(12,6,20,6,'#e09600');
  s.p(16,4,f%4===1?'#ffffff':'#e63946');s.p(16,3,'#ff5a64');if(f%4===1)s.twk(16,3,2,'#ffffff','#ffe066');
  AVR8(s,f,8);}),

 /* Tool Kit: a wrench crossed over a hammer in front of a turning gear, a glint running down the tools */
 r8_kit:AVP('#3d4a66',8,120,'Master Mechanic',(s,f,t)=>{const{circ,box,seg,rot,U,D,R}=PFA,K=PFA.K,ga=t*PFA.TAU/8;
  const teeth=[];for(let i=0;i<8;i++){const a=ga+i*PFA.TAU/8;teeth.push(rot(box(16+Math.cos(a)*10.2,16+Math.sin(a)*10.2,2,1.8,.4),16+Math.cos(a)*10.2,16+Math.sin(a)*10.2,a));}
  s.fill(D(U(circ(16,16,9.4),...teeth),circ(16,16,3)),['#8f96a8','#6b7286','#535a6e','#3a4052','#262a38'],{r:3});
  for(let i=0;i<4;i++){const a=ga+i*PFA.TAU/4+.4;s.fill(circ(16+Math.cos(a)*6.4,16+Math.sin(a)*6.4,1.4),['#2c3040'],{ol:0,flat:0});}
  const H=U(seg(26,27,8.5,9.5,1.3)),HH=rot(box(8,9,5.2,2.4,.6),8,9,-PFA.TAU/8);
  const C1=s.fill(H,R.wood,{r:2}),C2=s.fill(HH,R.stone,{r:2});
  const Wr=D(U(seg(7,25,21.5,10.5,1.5),circ(23.5,8.5,3.8),circ(7,25,2.4)),U(rot(box(25.5,6.5,1.4,2.6),25.5,6.5,PFA.TAU/8),circ(7,25,1)));
  const C3=s.fill(Wr,R.silver,{r:2});
  const g=Math.round(t*48)-8;for(const[x,y]of[...C1,...C2,...C3])if(x+y===g+24||x+y===g+25)s.p(x,y,'#ffffff');
  AVR8(s,f,8);}),

 /* Crate Jar: a wooden crate rattles, its lid pops up on a glow and two eyes peek out, then it slams shut */
 r8_bare:AVP('#2f6b4a',10,120,'Crate Diver',(s,f,t)=>{const{box,seg,circ,poly,U,I,R}=PFA,K=PFA.K,lift=[0,0,-1,-3,-4,-4,-3,-1,0,0][f],jx=f===1?1:f===8?-1:0;
  s.fill(PFA.ell(16,30,12,1.6),['#225238'],{ol:0,flat:0});
  if(lift<=-2){for(let k=0;k<5;k++){const x0=9+k*3.5;for(let y=1;y<12+lift;y++)if((y+k+f)%3!==0)s.p(x0+(y*(k-2))/7,y,'#9fe0b0');}}
  s.fill(box(16+jx,21,10.5,8.2,.6),R.wood,{r:2});
  for(const y of[17,21,25])s.line(6+jx,y,26+jx,y,'#6e4420');
  s.fill(I(seg(7+jx,28,25+jx,14,1.4),box(16+jx,21,10,7.6)),['#f6d7a6','#e0a868','#c48a52'],{ol:'#6e4420',r:1});
  if(lift<0){s.fill(box(16+jx,13.5+lift/2,10.5,-lift/2+.5),['#1a1008'],{ol:0,flat:0});if(lift<=-3){s.p(13,12,'#ffe066');s.p(14,12,'#ffe066');s.p(18,12,'#ffe066');s.p(19,12,'#ffe066');s.p(13,11,'#fff8d0');s.p(18,11,'#fff8d0');}}
  s.fill(box(16+jx,11.5+lift,11.5,2.2,.6),R.wood,{r:2});s.line(5+jx,11+lift,27+jx,11+lift,'#e0a868');
  for(const[x,y]of[[7,15],[25,15],[7,27],[25,27]])s.p(x+jx,y,'#c9c3d4');for(const x of[7,25])s.p(x+jx,11+lift,'#c9c3d4');
  if(f===9){for(const[x,y]of[[4,10],[28,12]])s.twk(x,y,2,'#ffffff','#e0a868');}
  AVR8(s,f,10);}),

 /* Seesaw Jar: an Orange rides a tipping plank, rolling down to the low end and back */
 r8_see:AVP('#9fdcff',12,110,'Balancing Act',(s,f,t)=>{const{box,poly,circ,rot,seg,R}=PFA,K=PFA.K,th=Math.sin(t*PFA.TAU)*.26,sp=Math.sin(t*PFA.TAU-.7)*8.5;
  s.fill(box(16,30.5,17,1.6),['#7bc950','#38862a'],{ol:K,flat:0});
  s.fill(poly([[16,19.5],[10.5,29],[21.5,29]]),['#b6e36a','#7bc950','#38862a','#1d4d1a'],{r:3});
  s.fill(rot(box(16,19.2,14.5,1.6,.5),16,19.2,th),R.wood,{r:1});
  const ox=16+Math.cos(th)*sp+Math.sin(th)*5.9,oy=19.2+Math.sin(th)*sp-Math.cos(th)*5.9,ra=sp/4.3;
  s.fill(circ(ox,oy,4.3),R.orange,{sph:[ox,oy,4.3]});const lx=ox+Math.sin(ra)*3.2,ly=oy-Math.cos(ra)*3.2;s.p(lx,ly,'#38862a');s.p(lx+Math.cos(ra),ly+Math.sin(ra),'#7bc950');
  s.p(ox-1.5,oy-1.5,'#ffe0a8');
  if(Math.abs(th)<.06)s.twk(16,10,2,'#ffffff','#ffd43b');
  AVR8(s,f,12);}),

 /* Clockwork Jar: a gold pocket watch on its chain, the second hand sweeping once round, a glint passing over the case */
 r8_clock:AVP('#1d4d5a',12,110,'Right on Time',(s,f,t)=>{const{circ,box,seg,D,R}=PFA,K=PFA.K;
  for(let i=0;i<7;i++){const u=i/6,x=3+u*7,y=2+Math.sin(u*Math.PI)*3+u*0;s.fill(circ(x,y,1),R.gold,{r:1});}
  s.fill(D(circ(16,4.2,2.4),circ(16,4.2,1.1)),R.gold,{r:1});s.fill(box(16,7.2,2,1.4,.4),R.gold,{r:1});
  s.fill(circ(16,18,10.6),R.gold,{sph:[16,18,10.6]});
  s.fill(circ(16,18,8.4),['#ffffff','#fff8ea','#fff2d8','#e9d6b4'],{ol:'#9a5c00',r:2});
  for(let i=0;i<12;i++){const a=i/12*PFA.TAU,r=i%3===0?6.6:7.2;s.p(16+Math.sin(a)*r,18-Math.cos(a)*r,i%3===0?K:'#b8a07c');if(i%3===0)s.p(16+Math.sin(a)*(r+.9),18-Math.cos(a)*(r+.9),K);}
  s.line(16,18,13,15,K);s.line(16,18,20,15.5,K);
  const a=t*PFA.TAU;s.line(16,18,16+Math.sin(a)*7,18-Math.cos(a)*7,'#e63946');s.p(16,18,'#e63946');
  const g=f%12;if(g<4){const ga=-2.4+g*.5;for(let r=9;r<=10.6;r+=.8)s.p(16+Math.cos(ga)*r,18+Math.sin(ga)*r,'#ffffff');}
  AVR8(s,f,12,[[29,2],[2,29]]);}),

 /* Giant Jar: a giant grinning Orange fills the tile, breathing in and out, with a tiny Cherry wobbling on its head */
 r8_giant:AVP('#6b3fb0',10,130,'Big Fruit Energy',(s,f,t)=>{const{circ,ell,seg,R}=PFA,K=PFA.K,b=Math.sin(t*PFA.TAU),rx=12.6+b*.4,ry=12.2-b*.4,cy=19.5+b*.3,w=Math.round(Math.sin(t*PFA.TAU*2)*1);
  s.fill(ell(16,cy,rx,ry),R.orange,{sph:[16,cy,12.4]});
  for(const[x,y]of[[9,14],[12,25],[22,24],[24,15],[19,27],[7,21],[25,20]])s.p(x,y+b*.3,'#c25400');
  s.fill(seg(18,cy-ry+.5,19,cy-ry-1.5,.7),R.green.slice(1),{r:1});
  s.fill(circ(11+w*.5,cy-ry-1.4,2.6),R.red,{sph:[11+w*.5,cy-ry-1.4,2.6]});s.line(11+w*.5,cy-ry-3.6,13+w,cy-ry-6,'#38862a');s.p(10+w*.5,cy-ry-2.5,'#ffffff');
  for(const ex of[11,19]){s.fill(ell(ex+.5,cy-3,1.6,2.4),['#2a1a3a'],{ol:0,flat:0});s.p(ex,cy-4,'#ffffff');}
  for(let x=9;x<=23;x++){const y=cy+3+Math.round(Math.sin((x-9)/14*Math.PI)*3.2);s.p(x,y,K);if(x>10&&x<22)s.p(x,y-1,x%3===0?'#ffffff':'#ffe0a8');}
  s.p(8,cy+2,K);s.p(24,cy+2,K);s.p(7,cy-1,'#ff8f6b');s.p(8,cy-1,'#ff8f6b');s.p(24,cy-1,'#ff8f6b');s.p(25,cy-1,'#ff8f6b');
  s.p(9,cy-8,'#ffe0a8');s.p(10,cy-9,'#ffe0a8');s.p(9,cy-9,'#ffffff');
  AVR8(s,f,10);}),

 /* Moon Jar: a sleepy crescent moon in a nightcap; a Grape drifts slowly up and down in half gravity, stars twinkle and a Z floats off */
 r8_moon:AVP('#1b1029',12,140,'Moonwalker',(s,f,t)=>{const{circ,D,ell,poly,U,seg,R}=PFA,K=PFA.K,gy=16+Math.sin(t*PFA.TAU)*5;
  for(const[x,y,ph]of[[24,4,0],[28,11,4],[5,27,8],[20,29,2],[3,8,6]]){const v=(f+ph)%12;if(v<3)s.twk(x,y,v===1?2:1,'#ffffff','#b388eb');else s.p(x,y,'#4a3366');}
  s.fill(D(circ(14,17.5,11),circ(20,13,9.6)),['#fffbe0','#fff07a','#ffd43b','#e0a800','#8a6200'],{r:3});
  s.fill(poly([[2.5,12],[9.5,5],[6,3],[2,5]]),['#ffffff','#e0f6ff','#9fe0ff','#4cc9f0'],{r:2});s.line(3,9,8,4,'#4cc9f0');
  s.fill(circ(2.6,2.6,1.6),['#ffffff','#e4ebff','#bccbf2'],{r:1});
  s.line(6,18,8,19,K);s.line(8,19,10,18,K);s.p(5,17,K);s.p(10,23,K);s.p(11,24,K);s.p(12,24,K);s.p(7,21,'#ff8fab');
  s.fill(circ(25,gy,2.7),R.purple,{sph:[25,gy,2.7]});s.line(25,gy-2.6,26,gy-4.5,'#38862a');s.p(24,gy-1,'#efe0ff');
  const zu=t*2%1,zx=13+zu*5,zy=9-zu*7;if(zu<.75)s.grid(['###','..#','.#.','###'],Math.round(zx),Math.round(zy),{'#':zu<.4?'#d2b4ff':'#6b3fb0'});
  AVR8(s,f,12,[[29,2],[2,30]]);}),

 /* Hourglass Jar: a gold-framed hourglass; fruit-coloured sand trickles through the neck and heaps up below */
 r8_hour:AVP('#5a2e6b',12,100,'Sands of Time',(s,f,t)=>{const{box,ell,seg,U,I,poly,R}=PFA,K=PFA.K,cx=16;
  const glass=U(ell(cx,10.6,7.4,6.3),ell(cx,21.4,7.4,6.3),box(cx,16,1.3,2));
  s.fill(glass,['#f4fbff','#d8f0ff','#b8e2f6','#9ccbe6'],{ol:K,r:3,lift:.1});
  const SA=['#fff0b0','#ffd98a','#f4c066','#d8a040','#a87a2a'];
  s.fill(I(ell(cx,10.6,6.6,5.6),poly([[cx-7,11.5],[cx+7,11.5],[cx,17]])),SA,{ol:0,r:2});
  s.fill(I(ell(cx,21.4,6.6,5.6),poly([[cx-8,27],[cx+8,27],[cx+5,22.5],[cx,20.6],[cx-5,22.5]])),SA,{ol:0,r:2});
  const GC=['#e63946','#ffd43b','#7bc950','#b388eb','#fb8500'];
  for(let k=0;k<6;k++){const y=15+((f+k*2)%12)/12*7;s.p(cx,y,GC[k%5]);}
  for(const[x,y,i]of[[12,24,0],[19,25,1],[15,22,2],[21,23,3],[10,25,4],[14,26,1],[13,13,2],[18,12,0],[16,14,3]])if((f+i)%3!==0||y<17)s.p(x,y,GC[i]);
  s.p(11,8,'#ffffff');s.p(11,9,'#ffffff');s.p(11,20,'#ffffff');
  s.fill(box(cx,3,10.5,1.6,.5),R.gold,{r:1});s.fill(box(cx,29,10.5,1.6,.5),R.gold,{r:1});
  for(const x of[6,26])s.fill(seg(x,4,x,28,.9),R.gold,{r:1});
  AVR8(s,f,12);}),

 /* Greenhouse Jar: a sprout in a clay pot under the greenhouse glass; its flower opens with the sun and closes again, the leaves sway */
 r8_green:AVP('#cdeedd',12,140,'Green Thumb',(s,f,t)=>{const{box,poly,circ,ell,seg,rot,U,R}=PFA,K=PFA.K,op=(1-Math.cos(t*PFA.TAU))/2,sw=Math.sin(t*PFA.TAU*2)*.12;
  for(let y=0;y<32;y++){s.p(10,y,'#b0dcc4');s.p(22,y,'#b0dcc4');}for(let x=0;x<32;x++){s.p(x,9,'#b0dcc4');}
  for(let k=0;k<4;k++)s.p(3+k,12+k,'#ffffff');
  s.fill(poly([[8.5,22],[23.5,22],[21.5,30.5],[10.5,30.5]]),['#ffc2a0','#f09070','#d0603a','#9a3a1a','#5a1a0a'],{r:3});s.fill(box(16,22.3,8.4,1.6,.5),['#ffc2a0','#f09070','#d0603a','#9a3a1a'],{r:1});
  s.fill(box(16,21,6.8,.7),['#5a3618'],{ol:0,flat:0});
  s.fill(seg(16,21,16,11,.8),R.green.slice(1),{r:1});
  for(const sd of[-1,1]){const a=sd*(.9+sw*sd);s.fill(rot(ell(16+sd*4,17,4,1.9),16+sd*4,17,sd*-.45+sw),R.green,{r:2});s.line(16,18,16+sd*6,16+(sw*sd*4),'#38862a');}
  const fy=9.5,n=5;for(let i=0;i<n;i++){const a=i/n*PFA.TAU-Math.PI/2,r=1.8+op*2.6;s.fill(circ(16+Math.cos(a)*r,fy+Math.sin(a)*r*.9,1.6+op*1.2),R.pink,{r:1.5});}
  s.fill(circ(16,fy,1.6+op*.6),R.yellow,{r:1});
  if(op>.8){s.twk(25,6,2,'#ffffff','#ffd43b');}
  AVR8(s,f,12);}),

 /* Kennel Jar: a dachshund pup with a gold tag on its collar; its ears flap, it pants and blinks */
 r8_kennel:AVP('#7fc4e0',10,130,'Top Dog',(s,f,t)=>{const{circ,ell,box,rot,seg,U,R}=PFA,K=PFA.K,ea=Math.sin(t*PFA.TAU*2)*.14,pant=f%2,bl=f===7;
  s.fill(ell(16,32,11,6),R.brown,{r:3});
  for(const sd of[-1,1])s.fill(rot(ell(16+sd*9,17,3.2,6.8),16+sd*8.5,12,sd*(.28+ea)),['#a06a3a','#7a4a22','#5a3216','#3e2010','#2a140a'],{r:2});
  s.fill(ell(16,14.5,8.6,7.6),R.brown,{r:4});
  s.fill(ell(16,19.3,4.8,3.4),['#fff1e0','#f4d6a8','#e0b07a','#b07a4a'],{r:2});
  s.fill(box(16,24.3,7,1.4,.6),R.red,{r:1});s.fill(circ(16,27,2),R.gold,{r:1});s.p(15,26,f%5===0?'#ffffff':'#fff8d0');
  s.fill(ell(16,17.4,1.8,1.1),['#4a3a3a','#2a1a1a'],{ol:K,r:1});s.p(15,17,'#8a7a7a');
  s.line(16,18.8,16,19.6,K);if(pant){s.line(14,20.6,18,20.6,K);s.fill(ell(16,22,1.6,1.5),R.pink,{r:1});s.p(16,22,'#e0607f');}else{s.p(14,20,K);s.p(15,20.6,K);s.p(17,20.6,K);s.p(18,20,K);}
  for(const ex of[12,20]){if(bl){s.line(ex-1,13.5,ex+1,13.5,K);}else{s.fill(ell(ex,13,1.5,1.9),['#2a1a3a'],{ol:0,flat:0});s.p(ex-1,12,'#ffffff');}}
  s.line(10,10,13,9.5,'#5a3618');s.line(22,10,19,9.5,'#5a3618');
  AVR8(s,f,10);}),

 /* Quarry Jar: a pickaxe swings down and strikes a rock; it cracks, chips fly and gold shows in the crack */
 r8_quarry:AVP('#e8b860',10,100,'Rock Breaker',(s,f,t)=>{const{poly,seg,rot,box,U,R}=PFA,K=PFA.K,TH=[-1.64,-1.58,-1.62,-1.95,-2.38,-2.38,-2.32,-2.15,-1.9,-1.72][f],hit=f>=4&&f<=8;
  s.fill(PFA.ell(16,29.5,12,1.8),['#c8964a'],{ol:0,flat:0});
  s.fill(poly([[6,29],[5,23],[8,18.5],[14,16.5],[20,17],[25.5,20],[27,26],[25,29.5]]),R.stone,{r:3});
  s.line(14,17,12,24,'#8f8a99');s.line(20,17.5,22,25,'#8f8a99');s.line(8,19,6,24,'#e8e4ee');
  if(hit){s.line(17,17,16,21,K);s.line(16,21,18,24,K);s.line(16,21,13,23,K);s.p(17,20,f>=6?'#ffe066':'#5f5a6b');s.p(16,22,f>=6?'#ffc61a':'#5f5a6b');if(f>=6&&f<=8)s.twk(17,21,f===7?2:1,'#ffffff','#ffd43b');}
  if(f===4||f===5){for(const[x,y,c]of[[12,13,'#c9c3d4'],[22,12,'#8f8a99'],[10,15,'#8f8a99'],[24,15,'#c9c3d4'],[17,11,'#ffffff']])s.p(x+(f-4)*(x<17?-1:1),y-(f-4),c);}
  if(f===3)for(let k=0;k<5;k++){const a=-1.62-k*.17;s.p(28+Math.cos(a)*19,31+Math.sin(a)*19,'#fff8e0');}
  const px=28,py=31,L=19,ex=px+Math.cos(TH)*L,ey=py+Math.sin(TH)*L,pr=[-Math.sin(TH),Math.cos(TH)];
  s.fill(seg(px,py,ex,ey,1.1),R.wood,{r:1});
  const a1=[ex+pr[0]*6.8-Math.cos(TH)*2,ey+pr[1]*6.8-Math.sin(TH)*2],a2=[ex-pr[0]*6.8-Math.cos(TH)*2,ey-pr[1]*6.8-Math.sin(TH)*2];
  s.fill(U(seg(ex,ey,a1[0],a1[1],1.5),seg(ex,ey,a2[0],a2[1],1.5),seg(a1[0],a1[1],a1[0]-Math.cos(TH)*1.4,a1[1]-Math.sin(TH)*1.4,.6),seg(a2[0],a2[1],a2[0]-Math.cos(TH)*1.4,a2[1]-Math.sin(TH)*1.4,.6)),R.silver,{r:1.5});
  s.fill(PFA.circ(ex,ey,1.2),R.wood,{r:1});
  AVR8(s,f,10);}),

 /* Jester Jar: a grinning jester whose three-pointed hat swings its gold bells; he winks */
 r8_jester:AVP('#ffd43b',8,130,'Court Jester',(s,f,t)=>{const{circ,ell,seg,poly,U,box,R}=PFA,K=PFA.K,sw=Math.sin(t*PFA.TAU)*1.3,wk=f===5;
  const tip=(x0,y0,cx,cy,x1,y1,C)=>{const P=[];for(let i=0;i<=8;i++){const u=i/8,x=(1-u)*(1-u)*x0+2*(1-u)*u*cx+u*u*x1,y=(1-u)*(1-u)*y0+2*(1-u)*u*cy+u*u*y1;P.push(circ(x,y,3.2*(1-u)+.9));}s.fill(U(...P),C,{r:2});};
  tip(11,10,6,6,4+sw,13.5,R.red);tip(21,10,26,6,28+sw,13.5,R.teal);tip(16,9,15,3,17+sw*.6,1.6,R.purple);
  for(const[x,y]of[[4+sw,15],[28+sw,15],[17+sw*.6,2.5]]){s.fill(circ(x,y+.6,1.7),R.gold,{r:1});s.p(x-.5,y,'#ffffff');}
  for(let i=0;i<8;i++){const x=6+i*2.9;s.fill(poly([[x-1.6,26],[x+1.6,26],[x,31]]),i%2?R.gold:R.red,{r:1});}
  s.fill(circ(16,18.5,7.6),['#ffffff','#fff8ea','#fff2d8','#e9d6b4','#b8a07c'],{r:3});
  s.fill(box(16,11.4,8.4,1.4,.6),R.gold,{r:1});
  for(const[ex,c]of[[12.5,'#6b3fb0'],[19.5,'#35c2b4']]){s.p(ex,20,c);s.p(ex,21,c);s.p(ex-.8,20.6,c);s.p(ex+.8,20.6,c);}
  if(wk)s.line(11,17,14,17,K);else{s.p(12,16,K);s.p(13,16,K);s.p(12,17,K);s.p(13,17,K);s.p(12,16,'#ffffff');}
  s.p(19,16,K);s.p(20,16,K);s.p(19,17,K);s.p(20,17,K);s.p(20,16,'#ffffff');
  for(let x=12;x<=20;x++)s.p(x,21+Math.round(Math.sin((x-12)/8*Math.PI)*2),K);s.p(15,23,'#e63946');s.p(16,23,'#e63946');s.p(17,23,'#e63946');
  s.p(10,19,'#ff8fab');s.p(22,19,'#ff8fab');
  AVR8(s,f,8);}),

 /* Relay Jar: a chequered flag ripples on its pole, speed streaks flying past */
 r8_relay:AVP('#d63447',12,90,'Combo Keeper',(s,f,t)=>{const{seg,circ,R}=PFA,K=PFA.K;
  for(const[y,ph]of[[24,0],[27,.4],[21,.7]]){const u=(t*2+ph)%1,x=34-u*44;s.line(x,y,x+5,y,'#ff8a96');}
  const X0=9,X1=28,Y0=5,Hh=13,off=(x)=>Math.sin(x*.42-t*PFA.TAU)*1.7*(x-X0)/(X1-X0);
  for(let x=X0;x<=X1;x++){const o=off(x),sl=Math.cos(x*.42-t*PFA.TAU);for(let y=0;y<Hh;y++){const cx=Math.floor((x-X0)/3),cy=Math.floor(y/3),wh=(cx+cy)%2===0,yy=Y0+y+o;
    s.p(x,yy,wh?(sl>.5?'#ffffff':sl<-.5?'#c9c3d4':'#eeeaf4'):(sl>.5?'#5f5a6b':sl<-.5?'#1c1826':'#3a3644'));}
   s.p(x,Y0-1+o,K);s.p(x,Y0+Hh+o,K);}
  for(let y=0;y<Hh;y++)s.p(X1+1,Y0+y+off(X1),K);
  s.fill(seg(8,4,8,30,.8),R.silver,{r:1});s.fill(circ(8,3,1.6),R.gold,{r:1});
  AVR8(s,f,12);}),

 /* Market Jar: a fat money sack under a striped awning; coins hop out of its neck and drop back in */
 r8_market:AVP('#ffe9a8',10,110,'Market Mogul',(s,f,t)=>{const{ell,box,circ,poly,U,R}=PFA,K=PFA.K;
  for(let x=0;x<32;x++){const st=Math.floor(x/4)%2;for(let y=0;y<5;y++)s.p(x,y,st?'#ffffff':'#e63946');const sy=5+Math.round(Math.sin((x%4+.5)/4*Math.PI)*1.5);for(let y=5;y<sy;y++)s.p(x,y,st?'#ffffff':'#e63946');s.p(x,sy,K);}
  s.fill(ell(16,30,10,1.5),['#e8c878'],{ol:0,flat:0});
  const SK=['#fff1d0','#f0d098','#d8b070','#a8804a','#6a4a22'];
  s.fill(U(ell(16,22.5,9.6,7.4),poly([[11,15],[21,15],[19,18],[13,18]])),SK,{r:4});
  s.fill(U(poly([[10.5,10.5],[13.5,14.5],[16,11],[18.5,14.5],[21.5,10.5],[21,15.5],[11,15.5]])),SK,{r:2});
  s.fill(box(16,15.6,5.4,1.2,.5),R.gold,{r:1});
  s.fill(circ(16,23,3.6),R.gold,{r:2});s.line(16,21,16,25,'#9a5c00');s.line(15,22,17,22,'#9a5c00');s.line(15,24,17,24,'#9a5c00');
  const C=[[13,[12,8,6,8,12]],[19,[13,9,7,9,13]]];const ph=[0,5];
  C.forEach(([x,Y],i)=>{const k=(f+ph[i])%10;if(k<5){const y=Y[k];s.fill(ell(x+(i?1:-1)*k*.3,y,k%2?.9:1.7,1.7),R.gold,{r:1});}});
  AVR8(s,f,10,[[3,10],[29,29]]);}),

 /* Graft Jar: one fruit, half Cherry and half Lemon, hangs from a branch with twine round the graft; a glint runs down the seam */
 r8_graft:AVP('#3a2350',10,130,'Grafted',(s,f,t)=>{const{circ,seg,ell,rot,I,box,U,R}=PFA,K=PFA.K,sw=Math.sin(t*PFA.TAU)*.5;
  s.fill(U(seg(-1,6,33,4,1.4),seg(22,4.5,27,1,.8)),R.wood,{r:1.5});
  s.fill(seg(16,5,16+sw,11,.8),R.wood.slice(1),{r:1});
  s.fill(rot(ell(21,9,3.6,1.6),21,9,.4),R.green,{r:1.5});
  const cx=16+sw,cy=19.5,r=8.4;
  s.fill(I(circ(cx,cy,r),box(cx-5,cy,5,10)),R.red,{sph:[cx,cy,r]});
  s.fill(I(circ(cx,cy,r),box(cx+5,cy,5,10)),R.yellow,{sph:[cx,cy,r],ol:0});
  for(let y=Math.round(cy-r)+1;y<cy+r;y++)s.p(cx+((y%2)?0:-1)+.5,y,'#6e4420');
  for(let y=Math.round(cy-r)+1;y<cy+r;y++){const g=Math.round(t*20)%20;if(Math.abs(y-(cy-r+g))<1)s.p(cx+.5,y,'#ffffff');}
  for(const y of[10,11.5,13])s.line(cx-1.5,y,cx+1.5,y+1,'#c48a52');s.p(cx+2,12,'#c48a52');
  s.p(cx-5,cy-4,'#ffffff');s.p(cx-4,cy-5,'#ffffff');s.p(cx+3,cy-5,'#fffbe0');
  AVR8(s,f,10);}),

 /* Terrarium Jar: a glass dome on a wooden base over moss and a toadstool; the fruit inside flicks through its variants, a glint slides over the glass */
 r8_terra:AVP('#1f3d4a',12,130,'Bottled Garden',(s,f,t)=>{const{circ,ell,box,U,I,D,seg,R}=PFA,K=PFA.K,v=Math.floor(f/3)%4;
  const dome=U(I(circ(16,15,11),box(16,10,12,11)),box(16,21,11,4));
  s.fill(dome,['#e8f6ff','#c8e8f4','#a8d4e4','#88bcd0'],{r:3,lift:.05});
  s.fill(I(ell(16,26,10.5,5.5),box(16,24,11,2.6)),['#b6e36a','#7bc950','#4fa63a','#38862a','#1d4d1a'],{r:2});
  s.fill(seg(9,24,8,19,.6),R.green,{r:1});s.fill(seg(8,19,6,17,.5),R.green,{r:1});s.fill(seg(8,21,10,18,.5),R.green,{r:1});
  s.fill(box(23,21.5,.9,2),R.cream.slice(1),{r:1});s.fill(I(ell(23,20,3,2.4),box(23,19,3.5,1.6)),R.red,{r:1.5});s.p(22,19,'#ffffff');
  const FC=[R.red,R.gold,['#ffffff','#e8f8ff','#bfe8ff','#88c8f0','#5a90c0'],['#d8c8a0','#a89868','#7a6a40','#4e4428','#2e2814']][v];
  s.fill(circ(16,18,3.2),FC,{sph:[16,18,3.2]});s.line(16,15,17,13,'#38862a');if(v===3){s.p(14,17,'#5a7a3a');s.p(17,19,'#5a7a3a');}if(v===1)s.p(15,17,'#ffffff');
  s.fill(box(16,28.5,13,2,.6),R.wood,{r:1});
  const g=f%12;if(g<8){const x=8+g*2;for(let k=0;k<3;k++)s.p(x+k,10-k+Math.abs(x-16)*.25,'#ffffff');}
  s.p(8,9,'#ffffff');s.p(8,10,'#ffffff');s.p(9,8,'#ffffff');
  AVR8(s,f,12);}),

 /* Random Jar: a die tumbles in, spinning through its faces, lands on six and shines */
 r8_rand:AVP('#b388eb',12,100,'Roll the Dice',(s,f0,t)=>{const{box,rot,circ,ell,R}=PFA,K=PFA.K,f=(f0+8)%12,land=f>=8,
   A=[0,.5,1.1,1.6,2.2,2.7,3.2,3.6,PFA.TAU/4*4,0,0,0][f],y=[8,12,17,20,18,20.5,19,20.5,20.5,20.5,20.5,20.5][f],x=[7,10,13,15,17,18,18.5,19,19,19,19,19][f]-3,face=land?6:[1,3,5,2,4,6,1,3][f];
  s.fill(ell(x,27.5,7-(20.5-y)*.25,1.4),['#8a5ec8'],{ol:0,flat:0});
  const sh=rot(box(x,y,7,7,2),x,y,A);s.fill(sh,['#ffffff','#fff8ea','#f2ece0','#d6ccc0','#a89c8c'],{r:3});
  const P={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]}[face];
  const c=Math.cos(A),sn=Math.sin(A);for(const[a,b]of P){const dx=a*4,dy=b*4,px=Math.round(x+dx*c-dy*sn),py=Math.round(y+dx*sn+dy*c);s.fill(rot(box(px,py,face===1?1.6:1,face===1?1.6:1),px,py,A),face===1?['#e63946']:[K],{ol:0,flat:0});}
  if(!land)for(let k=1;k<3;k++)s.p(x-4-k*2,y-6+k,'#efe0ff');
  if(f===9||f===10)s.twk(x+7,y-7,f===9?3:2);
  AVR8(s,f0,12);}),

 /* Blender Jar: a blender whirls a pink smoothie with fruit bits going round; its blade spins and the buttons blink */
 r8_blend:AVP('#9fe0ff',8,90,'Smoothie Master',(s,f,t)=>{const{poly,box,circ,ell,seg,I,U,D,R}=PFA,K=PFA.K,a=t*PFA.TAU;
  const jug=poly([[8.5,4.5],[23.5,4.5],[21.5,23],[10.5,23]]);
  s.fill(D(U(seg(22.5,8,26.5,9,1.2),seg(26.5,9,26,18,1.2),seg(26,18,21.5,19,1.2)),jug),R.silver.slice(1),{r:1});
  s.fill(jug,['#f4fbff','#e0f2fa','#c8e4f0','#a8cfe0'],{r:2});
  const lq=I(jug,box(16,16,9,7.4));
  s.fill(lq,['#ffe0ea','#ffb3c8','#ff8fab','#e0607f','#9a3050'],{ol:0,r:2,ix:(x,y)=>{const ang=Math.atan2(y-16,(x-16)*1.6)-a*2+Math.hypot(x-16,y-16)*.5;return Math.sin(ang*2)>.6?1:Math.sin(ang*2)<-.6?3:null;}});
  for(let k=0;k<4;k++){const b=a*2+k*PFA.TAU/4,x=16+Math.cos(b)*4.6,y=16.5+Math.sin(b)*2.4;s.fill(circ(x,y,1),[[R.red,R.yellow,R.green,R.purple][k][2]],{ol:0,flat:0});s.p(x,y,[R.red,R.yellow,R.green,R.purple][k][1]);}
  const bl=f%2;s.line(13+bl,22,19-bl,21,'#c9c3d4');s.line(13+bl*0,21+bl,19,22-bl,'#8f8a99');
  s.p(11,6,'#ffffff');for(let y=6;y<20;y++)s.p(11+(y-6)*.13,y,y<9?'#ffffff':'#f4fbff');
  s.fill(box(16,3.6,8.4,1.6,.6),['#5f5a6b','#46415a','#2c2838'],{r:1});
  s.fill(poly([[8,23],[24,23],[25.5,30.5],[6.5,30.5]]),R.silver,{r:2});
  for(let i=0;i<3;i++)s.p(12+i*4,27,(f+i)%3===0?'#7bc950':(f+i)%3===1?'#ffd43b':'#5f5a6b');
  AVR8(s,f,8);}),

 /* ---------- the Hardcore set: win on Ripeness 8 with the Hardcore Jar (title Bare Bones, frame bones, picture hard8) ---------- */

 /* Bare Bones: a cracked skull over crossed bones; its eyes burn red and brighten, its jaw chatters, one gold tooth glints and embers drift up */
 hard8:AVP('#241422',12,110,'Bare Bones',(s,f,t)=>{const{circ,ell,box,seg,U,D,I,poly,R}=PFA,K=PFA.K,BN=['#ffffff','#f4ecd8','#e0d2b0','#b8a47c','#7a6a4a'],gl=[0,1,2,3,3,2,1,0,1,2,3,2][f],jaw=f===6||f===8?1:0;
  for(let k=0;k<5;k++){const u=(t+k/5)%1,x=5+k*5.5+Math.sin(u*5+k*2)*1.6,y=31-u*30;if(u<.8)s.p(x,y,u<.3?'#ff5a3a':u<.55?'#c0302a':'#6a1a22');}
  for(const sd of[-1,1]){const ax=16-sd*11,bx=16+sd*11;s.fill(U(seg(ax,29,bx,19,1.4),circ(ax-sd*.8,29.8,1.5),circ(ax+sd*.6,30.8,1.4),circ(bx+sd*.8,18.2,1.5),circ(bx-sd*.6,17.2,1.4)),BN,{r:1.5});}
  s.fill(U(circ(16,12.5,9.2),box(16,18.5,6.4,4.2,2.2)),BN,{r:4});
  s.fill(box(16,24.6+jaw,5.4,2.1,1),BN,{r:2,lift:.25});
  for(const ex of[12,20]){s.fill(ell(ex,14.6,2.9,3.3),['#140a10'],{ol:K,flat:0});
   if(gl>0)for(let y=12;y<18;y++)for(let x=ex-3;x<ex+3;x++)if((x+y)%2===0&&Math.hypot(x+.5-ex,(y+.5-14.6)*.9)<1.6+gl*.45&&s.g(x,y)==='#140a10')s.p(x,y,gl>2?'#8a1a1a':'#5a1014');
   const C=['#a3202c','#e63946','#ff5a64','#ffb3b8'][gl];s.p(ex,15,C);s.p(ex-1,15,C);s.p(ex,14,gl>1?'#ffb3b8':C);s.p(ex-1,14,C);}
  s.fill(poly([[16,18.6],[14.6,21],[17.4,21]]),['#140a10'],{ol:0,flat:0});
  for(let x=12;x<=20;x+=2){s.line(x,23.4+jaw,x,26+jaw,'#7a6a4a');}s.line(11,24.4+jaw,21,24.4+jaw,'#7a6a4a');
  s.p(17,25+jaw,'#ffc61a');s.p(17,26+jaw,'#e09600');if(f%6===2)s.twk(18,25+jaw,2,'#ffffff','#ffe066');
  s.line(12,4,11,7,K);s.line(11,7,13,9,K);s.line(13,9,12,11,K);s.p(10,6,'#ffffff');s.p(11,5,'#ffffff');
  AVR8(s,f,12);}),
};
