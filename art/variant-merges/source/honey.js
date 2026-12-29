// the real honey merge, by age, on 4 sizes
const R=require('./rig');R.ready((E,ev)=>{const s=2.625,ts=[.15,.35,.6,.9,1.3],ls=[1,3,5,7];const cv=E.createCanvas(ts.length*Math.round(200*s*.75),ls.length*Math.round(190*s*.75)),x=cv.getContext('2d');
 ls.forEach((l,j)=>{ev(`jar({ch:['honey'],W:411,H:760,seed:5});step(250);G.g.load([[.5,.12,${l},0,0,0,0,0,0]]);step(60);FLOAT.length=0;{const f=G.g.__fr()[0];window.__f=f;G.g.__fx().hit('honey',{x:f.x,y:f.y,r:G.g.__rad(${l}),l:${l},f});}`);let t=0;
  ts.forEach((tt,i)=>{ev(`step(${Math.round((tt-t)*60)})`);t=tt;const c=R.shot(ev,s),fx=ev('__f.x'),fy=ev('__f.y');const w=Math.round(200*s*.75),h=Math.round(190*s*.75);x.drawImage(c,(fx-75)*s,(fy-80)*s,150*s,142*s,i*w,j*h,w,h);});});
 E.fs.writeFileSync('out/honey.png',cv.toBuffer('image/png'));process.exit(0);});
