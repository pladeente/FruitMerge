/* the hidden-face fix, in memory only: file -> [[find, replace]...] (each must be there once) */
module.exports={
 'fx.js':[["function fxNew(){const S={},pp=[];let t=0;","const fxQn=()=>!!(FXC&&FXC.S.B_queen&&FXC.S.B_queen.p>0);\nfunction fxNew(){const S={},pp=[];let t=0;"],
  ["for(const h of['bg0','bg'])for(const k of(h==='bg0'?b0:b1)){","if(fxQn()){const m=b1.indexOf('B_mirror'),q=b0.indexOf('B_queen');if(q>=0)b0.push(b0.splice(q,1)[0]);if(m>=0){b1.splice(m,1);FXS.B_mirror.bg(x,g,S.B_mirror,t,A);}}for(const h of['bg0','bg'])for(const k of(h==='bg0'?b0:b1)){"]],
 'boss-negative.js':[["c.imageSmoothingEnabled=false;c.drawImage(T.B,Y.ox,Y.oy);","c.imageSmoothingEnabled=false;if(!fxQn())c.drawImage(T.B,Y.ox,Y.oy);"]],
 'boss-rival.js':[["  K.draw(c,S,Y.ox*Q,Y.oy*Q,Q);","  const qn=fxQn();if(!qn)K.draw(c,S,Y.ox*Q,Y.oy*Q,Q);"],["  if(s.lit<1){","  if(s.lit<1&&!qn){"],["for(const sd of[-1,1])for(const k of[-1,0,1]){const lit=s.age>","if(!qn)for(const sd of[-1,1])for(const k of[-1,0,1]){const lit=s.age>"]],
 'boss-weaver.js':[["  const G0=F.garden(g);c.drawImage(","  const G0=F.garden(g);if(!fxQn())c.drawImage("]]};
