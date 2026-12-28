const R=require('./rig');const fs=require('fs');fs.mkdirSync('out/ic',{recursive:true});
R.ready((E,ev)=>{const sv=(n,c)=>fs.writeFileSync('out/'+n+'.png',c.toBuffer('image/png'));
 console.log(ev('typeof SPR'),ev('typeof ARW!=="undefined"&&ARW.join()'),ev('Object.keys(PXD24).length'),ev('Object.keys(CRSP).join()'));
 for(let l=0;l<11;l++){const w=ev(`ARW[${l}]`),c=E.createCanvas(w,w),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(ev(`SPR[${l}]`),0,0,w,w);sv('fr'+l,c);}
 for(const k of ev('Object.keys(PXD24)')){const g=ev(`PXD24[${JSON.stringify(k)}]`).trim().split('\n').map(s=>s.trim()),P=ev('PXP24'),c=E.createCanvas(24,24),x=c.getContext('2d');g.forEach((r,j)=>[...r].forEach((q,i)=>{if(P[q]){x.fillStyle=P[q];x.fillRect(i,j,1,1);}}));sv('ic/'+k,c);}
 process.exit();});
