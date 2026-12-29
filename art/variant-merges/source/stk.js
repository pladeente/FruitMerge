// all 11 fruit in one row, coat ks ; node stk.js out k
const R=require('./rig');const [,,out,k='sticky']=process.argv;R.ready((E,ev)=>{E.W.console=console;ev('jar({ch:[],W:411,H:760});step(60)');const s=2.2,rs=[...Array(11).keys()].map(l=>ev(`G.g.__rad(${l})`)),W=rs.slice(0,9).reduce((a,r)=>a+r*2.45+8,10),H=rs[8]*2.6+10,cv=E.createCanvas(Math.round(W*s),Math.round(H*s)),x=cv.getContext('2d');x.scale(s,s);x.fillStyle='#fffaf2';x.fillRect(0,0,W,H);E.W.__X=x;let X=10;
 for(let l=0;l<9;l++){const r=rs[l];X+=r*1.22;ev(`drawFruit(__X,${X},${H-r*1.3-6},${r},${l});drawSp(__X,{x:0,y:0,l:${l},sp:'${k}',seed:.13*${l},bl:5,ov:2},${X},${H-r*1.3-6},${r},1.3);`);X+=r*1.22+8;}
 E.fs.writeFileSync('out/'+out+'.png',cv.toBuffer('image/png'));process.exit(0);});
