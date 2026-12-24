/* life cycle at the new sizes, the three kinds of toad, and them beside the Cockatoo and a Cherry (every one at the game's own scale) */
const R=require('./rig2');R.ready((E,ev)=>{const P=3,z=3,W=520,H=380,cv=E.createCanvas(W*z,H*z),x=cv.getContext('2d');x.scale(z,z);x.imageSmoothingEnabled=false;E.W.__X=x;
x.fillStyle='#180d24';x.fillRect(0,0,W,H);const pan=(y,h,x0=10,w=W-20)=>{x.fillStyle='#f6eedb';x.fillRect(x0,y,w,h);};
const tx=(s,a,b,q=13,c='#f6eedb')=>ev(`T(__X,${JSON.stringify(s)},${a},${b},${q},'${c}','center',FD)`),sm=(k,a,b,f=0)=>ev(`CTD.small(__X,'${k}',${a},${b},${P},${f})`),eg=(p,st,a,b)=>{const q=ev(`CTD.eggs(${p},${st})`);x.drawImage(q.cv,a+q.ax*P,b+q.ay*P,q.w*P,q.h*P);};
tx('From egg to toad, and round again',W/2,20,18,'#e4fa58');pan(30,82);
x.save();x.beginPath();x.rect(10,30,372,82);x.clip();for(let i=0;i<124;i++){const t=48+Math.round(Math.sin(i*.31)*1.2)*3;['#a6d81c','#86bc14','#6fa812','#558a0e'].forEach((c,k)=>{x.fillStyle=c;x.fillRect(10+i*3,t+k*(k?16:0)-(k?0:0),3,90);});x.fillStyle='#e4fa58';x.fillRect(10+i*3,t,3,3);x.fillStyle='#38640e';x.fillRect(10+i*3,t-3,3,3);}x.restore();
eg('[[0,0],[7,3],[14,0],[21,3]]',0,26,80);eg('[[0,0],[7,3],[14,0]]',1,116,80);sm('hatch1',172,78);sm('hatch0',152,104);sm('tad0',214,92);sm('tad1',268,92);sm('tad2',300,92);x.fillStyle='#86bc14';sm('tad3',352,96);sm('sit',408,100);sm('side',480,100);eg('[[0,0],[4,2],[8,0]]',0,432,90);
[['Eggs',58],['Hatch',140],['Tadpole',214],['Legs',284],['Leaving',352],['Toad',408],['Lays eggs',466]].forEach(([s,a])=>tx(s,a,126));
tx('Three kinds of toad in the jar',150,160,17,'#e4fa58');pan(170,92,10,280);[['sit',46],['blink',46+0]].slice(0,1).forEach(([k,a])=>sm(k,a,226));sm('side',90,226);
sm('hot',142,226);sm('hot',142,226);sm('hotleap',192,222);sm('stun',258,234);for(const[a,b]of[[-7,-14],[0,-17],[7,-14]])sm('star',258+a*P,234+b*P);
tx('Just sitting',68,248,13,'#4a3a50');tx('About to shrink',164,248,13,'#4a3a50');tx('Stunned',258,248,13,'#4a3a50');
tx('True size in the jar',405,160,17,'#e4fa58');pan(170,92,300,210);ev(`fxS(__X,'ckFS',330,232,${P},{a:1})`);sm('sit',378,232);ev(`drawFruit(__X,430,213,19.4,0,'')`);sm('tad0',480,224);
[['Cockatoo',332],['Toad',380],['Cherry',430],['Tadpole',480]].forEach(([s,a])=>tx(s,a,250,12,'#4a3a50'));
/* the toxin on a fruit */
tx('The toxin on a fruit',W/2,282,17,'#e4fa58');pan(292,80);const fr=(l,r,a,b)=>ev(`drawFruit(__X,${a},${b},${r},${l},'')`),dr=(s,a,b,q=2)=>{const c=ev(s);x.drawImage(c.cv,a+c.ax*q,b+c.ay*q,c.w*q,c.h*q);};
fr(5,25,80,332);fr(5,25,180,332);dr('CTD.coat(5,12.5,.35,1)',180,332);fr(5,25,280,332);dr('CTD.coat(5,12.5,.95,1)',280,332);fr(4,20,380,331);dr(`CTD.pop(10,['#8a1020','#e63946'])`,380,331);fr(4,20,466,333);
x.fillStyle='#8a7a90';for(const a of[126,226,324,424])for(let k=0;k<4;k++)x.fillRect(a+k*2,332-(3-k)*2,2,(3-k)*4+2);
E.fs.writeFileSync('out/sheet.png',cv.toBuffer('image/png'));process.exit();});
