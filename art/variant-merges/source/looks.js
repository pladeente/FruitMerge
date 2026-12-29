// old beside new: node looks.js out kind,kind (needs X=var-looks.js); env N=1 new only / 0 both
const R=require('./rig');const [,,out,ks]=process.argv;
R.ready((E,ev)=>{const s=+(process.env.S||2.625);ev('jar({ch:[],W:411,H:760});step(60)');E.W.console=console;const K=ks.split(',');
 const L=(process.env.L||'0,2,4,6').split(',').map(Number),rs=L.map(l=>ev('G.g.__rad('+l+')')),wd=rs.map(r=>2*r+r*.5+16),H=Math.max(...rs)*2.75+34,W=wd.reduce((a,b)=>a+b,8),cv=E.createCanvas(Math.round(W*s)*2,Math.round(H*s)*K.length),x=cv.getContext('2d');x.fillStyle='#fffaf2';x.fillRect(0,0,cv.width,cv.height);E.W.__X=x;
 const F=JSON.parse(process.env.F||'{}'),T=+(process.env.T||1.3);
 K.forEach((k,n)=>{for(const nw of[0,1]){x.save();x.translate(nw*Math.round(W*s),n*Math.round(H*s));x.scale(s,s);x.beginPath();x.rect(0,0,W,H);x.clip();let X=4;L.forEach((l,i)=>{X+=wd[i]/2;try{ev(`{const l=${l},r=G.g.__rad(l),x=${X},y=${H-rs[i]*1.42-6},t=${T}+l*.21,c=__X;const f=Object.assign({x,y,l,sp:'${k}',seed:.13*l,bl:[5,3,2,1][${i}],ov:4-[0,1,3,4][${i}],gs:0},${JSON.stringify(F)});const O=${nw}?window.__N:window.__O;
   if('${k}'.startsWith('m_')){drawFruit(c,x,y,r,l);const q='${k}'.slice(2);const sv={...CUX};if(!${nw})Object.assign(CUX,__CUO);if(typeof CMC!=='undefined')0;cuMarkRaw(c,q,x,y,r,l);Object.assign(CUX,sv);}
   else if('${k}'==='mold'){f.sp='';f.mold=[.2,.5,.9,1][${i}];f.rot=${i}>2?1:0;c.save();c.translate(x,y);drawFruit(c,0,0,r,l,f.rot?'x':'');O.drawMold(c,r,f);c.restore();O.spores(c,f,r,t);}
   else if('${k}'==='ice'){f.sp='';f.frz=[3,2,1,2][${i}];drawFruit(c,x,y,r,l);O.drawIce(c,x,y,r,f);}
   else{if('${k}'==='bomb'&&${i}===2)f.fuse=1;c.save();if('${k}'==='ghost')c.globalAlpha=.42;drawFruit(c,x,y,r,l);c.restore();(${nw}?drawSp:__O.drawSp)(c,f,x,y,r,t);}}`);}catch(e){console.log(k,nw,e.stack.slice(0,400));}X+=wd[i]/2;});x.restore();}
  x.fillStyle='#444';x.font='20px sans-serif';x.fillText(k,6,n*Math.round(H*s)+20);});
 E.fs.writeFileSync('out/'+out+'.png',cv.toBuffer('image/png'));process.exit(0);});
