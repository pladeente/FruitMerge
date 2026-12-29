// old beside new for the 20 looks: node lsheet.js out.png | node lsheet.js v out.mp4 (new ones moving)
const R=require('./rig');const{L}=require('./meta');const fs=require('fs');const{spawn}=require('child_process');
R.ready(async(E,ev)=>{E.W.console=console;ev('jar({ch:[],W:411,H:760});step(60)');const s=2.625,ls=[1,3,6],rs=ls.map(l=>ev(`G.g.__rad(${l})`));
 const one=(k,nw,i,X,Y,t)=>ev(`{const l=${ls[i]},r=G.g.__rad(l),x=${X},y=${Y},t=${t}+l*.13,c=__X;const f={x,y,l,sp:'${k}',seed:.13*l,bl:5,ov:[2,1,0][${i}],gs:0};const O=${nw}?__N:__O;
  if('${k}'.startsWith('m_')){const q='${k}'.slice(2);drawFruit(c,x,y,r,l);const sv={...CUX};if(!${nw})Object.assign(CUX,__CUO);{const P=3,R=Math.max(3,Math.round(r/P)),m=CUX[q](R,q==='q'?[4,2,1][${i}]:0);for(const[k,z]of m){const[a,b]=k.split(',').map(Number);c.fillStyle=z;c.fillRect(Math.round(x/P)*P+a*P,Math.round(y/P)*P+b*P,P+.05,P+.05);}}Object.assign(CUX,sv);}
  else if('${k}'==='mold'){f.sp='';f.mold=[.4,.8,1][${i}];f.rot=${i}>1?1:0;c.save();c.translate(x,y);drawFruit(c,0,0,r,l,f.rot?'x':'');O.drawMold(c,r,f);c.restore();O.spores(c,f,r,t);}
  else if('${k}'==='ice'){f.sp='';f.frz=[3,2,1][${i}];drawFruit(c,x,y,r,l);O.drawIce(c,x,y,r,f);}
  else{if('${k}'==='bomb'&&${i}===1)f.fuse=1;c.save();if('${k}'==='ghost')c.globalAlpha=.42;drawFruit(c,x,y,r,l);c.restore();(${nw}?drawSp:__O.drawSp)(c,f,x,y,r,t);}}`);
 const gap=[0,1,2].map(i=>{let x=26;for(let q=0;q<i;q++)x+=rs[q]*2+30;return x+rs[i];}),pw=gap[2]+rs[2]+26,ph=rs[2]*2+94,yb=i=>ph-30-rs[i];
 if(process.argv[2]!=='v'){const n=L.filter(a=>a[1]).length,W=Math.round(pw*2*s)+20,rh=Math.round(ph*s)+62,H=100+n*rh+2*70,cv=E.createCanvas(W,H),x=cv.getContext('2d');x.fillStyle='#fff3e2';x.fillRect(0,0,W,H);E.W.__X=x;x.fillStyle='#3b2346';x.font='bold 40px sans-serif';x.fillText('Redrawn looks: old on the left, new on the right',24,62);let y=96;
  for(const[k,n,d]of L){if(!n){x.fillStyle='#3b2346';x.fillRect(0,y,W,52);x.fillStyle='#ffd43b';x.font='bold 32px sans-serif';x.fillText(k,24,y+38);y+=70;continue;}
   x.fillStyle='#fffaf2';x.fillRect(10,y+48,W/2-14,rh-60);x.fillRect(W/2+4,y+48,W/2-14,rh-60);x.fillStyle='#3b2346';x.font='bold 32px sans-serif';x.fillText(n,24,y+34);const w=x.measureText(n).width;x.fillStyle='#7a5a48';x.font='24px sans-serif';x.fillText(d,40+w,y+33);
   for(const nw of[0,1]){x.save();x.beginPath();x.rect(nw?W/2+4:10,y+48,W/2-14,rh-60);x.clip();x.translate(nw*W/2+10,y+48);x.scale(s,s);for(let i=0;i<3;i++)one(k,nw,i,gap[i]-4,yb(i),1.02);x.restore();}y+=rh;}
  fs.writeFileSync(process.argv[2],cv.toBuffer('image/png'));console.log(W,H);process.exit(0);}
 // moving: 4 across, 5 down, the middle size
 const K=L.filter(a=>a[1]&&!a[0].startsWith('m_')),cw=270,ch=290,W=1080,H=ch*4,ff=spawn('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s',W+'x'+H,'-r','30','-i','-','-c:v','libx264','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart',process.argv[3]]);const cv=E.createCanvas(W,H),x=cv.getContext('2d');E.W.__X=x;
 for(let f=0;f<240;f++){x.setTransform(1,0,0,1,0,0);x.fillStyle='#fffaf2';x.fillRect(0,0,W,H);K.forEach(([k,n],q)=>{const X=(q%4)*cw,Y=Math.floor(q/4)*ch;x.save();x.beginPath();x.rect(X,Y,cw,ch);x.clip();x.translate(X,Y);x.fillStyle='#3b2346';x.font='bold 24px sans-serif';x.textAlign='center';x.fillText(n,cw/2,30);x.textAlign='left';const z=1.7;x.scale(z,z);one(k,1,k==='bomb'?(f%120<60?0:1):1,cw/2/z,(ch/2+22)/z,f/30);x.restore();});if(!ff.stdin.write(Buffer.from(x.getImageData(0,0,W,H).data.buffer)))await new Promise(r=>ff.stdin.once('drain',r));}
 ff.stdin.end();ff.on('close',()=>process.exit(0));});
