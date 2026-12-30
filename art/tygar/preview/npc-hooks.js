/* npc-hooks.js: the six small changes to npc.js that the preview needed, as [find, put in its place]. Each "find" stands once in npc.js of v1.285.
   They only act on a character with far() (the street) or with near_ pictures (the wall), so Spanna and Dodgy stay as they are. Not applied anywhere */
module.exports=[
["const sh=ph==='shop',id=","if(ph==='far'){x.setTransform(1,0,0,1,0,0);x.imageSmoothingEnabled=false;const z=C.far(x,{D,u,n,ox,oy,W,at,CW,CH:CH_,edge},(now()-ft)/1000*12);if(z)hi();return;}\n  const sh=ph==='shop',id="],
["x.fillStyle='rgba(18,12,34,.8)';x.fillRect(0,0,CW,CH_);if(!A)return;","if(D.F['near_'+u]){P('near_'+u,0,0);edge(x,npIm(D,'near_'+u));}else{x.fillStyle='rgba(18,12,34,.8)';x.fillRect(0,0,CW,CH_);}if(!A)return;"],
["x.fillStyle=`rgba(18,12,34,${.8+.2*t})`;","if(D.F['near_'+u]){const m=npIm(D,'near_'+u);x.drawImage(m,ox-12*n,oy-12*n,m.width*n,m.height*n);edge(x,m);}x.fillStyle=`rgba(18,12,34,${D.F['near_'+u]?t:.8+.2*t})`;"],
["tap=()=>{","tap=()=>{if(ph==='far')return hi();"],
["lay();say(first?LNS[w].hello[0]","const ft=now(),hi=()=>{ph='talk';lf='';say(first?LNS[w].hello[0]"],
["'talk','wait',coat);fr();}","'talk','wait',coat);};lay();if(C.far&&!RMO)ph='far';else hi();fr();}"]];
