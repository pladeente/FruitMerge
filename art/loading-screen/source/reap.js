const R=require('./rig');const fs=require('fs');
R.ready((E,ev)=>{const c=E.createCanvas(200,260),x=c.getContext('2d');x.imageSmoothingEnabled=false;E.W.__X=x;
 const sv=(n)=>{fs.writeFileSync('out/'+n+'.png',c.toBuffer('image/png'));x.clearRect(0,0,200,260);};
 ev(`window.__F=FXS.B_reaper;__F.L={k:'z',m:new Map()};window.__Y={Q:1,x0:100,rim:110,k:'z'};window.__B=(b,dx,dy)=>__F.blit(__X,b,__Y,dx||0,dy||0);`);
 ev(`__B(__F.sun(8,0))`);sv('r_sun');
 ev(`(()=>{const F=__F;__B(F.robe(0));__B(F.scy(F.IDLE,0));__B(F.p('cape',G=>RPR.cape(G),null));__B(F.head(0,0,0,1));__B(F.eye(0,0,0));__B(F.lock(0));__B(F.larm());__B(F.arm(F.IDLE));})()`);sv('r_body');
 ev(`__B(__F.rh(-1,0))`);sv('r_hand');process.exit();});
