const R=require('./rig2');R.ready((E,ev)=>{const n=9,cv=E.createCanvas(140*n,78*n),x=cv.getContext('2d');x.fillStyle='#f6eedb';x.fillRect(0,0,cv.width,cv.height);x.fillStyle='#86bc14';x.fillRect(0,46*n,cv.width,32*n);E.W.__X=x;
let i=0;for(const k of['sit','hot','stun','hotleap','leap','swim'])ev(`CTD.small(__X,'${k}',${(12+22*i++)*n},${20*n},${n},0)`);
i=0;for(const k of['tad0','tad1','tad2','tad3','hatch0','hatch1'])ev(`CTD.small(__X,'${k}',${(10+17*i++)*n},${60*n},${n},0)`);ev(`FXS.X=1;CTD.small(__X,'side',${115*n},${20*n+22*n},${n},1)`);
const b=(s,a,c)=>{const q=ev(s);x.imageSmoothingEnabled=false;x.drawImage(q.cv,(a+q.ax)*n,(c+q.ay)*n,q.w*n,q.h*n);};b(`CTD.eggs([[0,0],[8,3],[16,-1],[24,2],[32,0],[36,4]])`,4,68);b(`CTD.eggs([[0,0],[8,3],[16,-1],[24,2]],1)`,50,68);b(`CTD.eggs([[0,0],[8,3],[16,-1],[24,2]],2)`,84,68);
ev(`drawFruit(__X,${20*n},${34*n},${10*n},5,'')`);b(`CTD.coat(5,10,.7,1)`,20,34);ev(`drawFruit(__X,${46*n},${33*n},${11*n},7,'')`);b(`CTD.coat(7,11,.5,3)`,46,33);b(`CTD.pop(8,['#a02030','#e63946'])`,80,34);
E.fs.writeFileSync('out/look3.png',cv.toBuffer('image/png'));process.exit();});
