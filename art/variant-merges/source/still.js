// stills of all effects for the numbered sheet, and raw old/new looks for the second
const R=require('./rig');const{V,M,L}=require('./meta');const fs=require('fs');
R.ready((E,ev)=>{E.W.console=console;const mode=process.argv[2];
 if(mode==='m'){const cw=640,ch=470,top=96,cols=2,cv=E.createCanvas(cols*cw+20,top+11*(ch+0)+20),x=cv.getContext('2d');x.fillStyle='#fff3e2';x.fillRect(0,0,cv.width,cv.height);x.fillStyle='#3b2346';x.font='bold 40px sans-serif';x.fillText('22 merge animations, two for each variant',26,62);
  M.forEach(([id,n,d,t],i)=>{const v=['ghost','balloon','glass','ovr','cham','thorn','pod','yolk','coil','bridge','static'][i>>1],X=10+(i%2)*cw,Y=top+(i>>1)*ch;
   ev(`jar({ch:[],W:411,H:700,seed:5});step(60);G.g.load([1,3,2,0,4,1,3,2,0].map((l,i)=>[.1+.1*i,.07,l,0,0,0,0,0,0]));step(200);FLOAT.length=0;{const p=G.g.peek(),l=4,r=G.g.__rad(l);G.g.__fx().ev('vm',{k:'${id}',x:206,y:p.line+(688-p.line)*.52,r,l});}step(${Math.round(t*60)});`);const s=2.625,c=R.shot(ev,s);
   const sw=411*s,sh=sw*(300/620);const y1=s*({mist:700,grubs:700,sprouts:700,springs:700,quick:700,bunch:460,spooks:510,snakes:500,letgo:610,marbles:660,whiff:560,thorns:620,burrs:590,paint:590,spinners:540}[id]||600);x.save();x.beginPath();x.rect(X+10,Y+84,620,372);x.clip();const k=620/(411*s);const hh=372/k;x.drawImage(c,0,Math.max(0,y1-hh),sw,hh,X+10,Y+84,620,372);x.restore();x.strokeStyle='#e8cdb0';x.lineWidth=2;x.strokeRect(X+10,Y+84,620,372);
   x.fillStyle='#3b2346';x.font='bold 32px sans-serif';x.fillText((i+1)+'  '+n,X+12,Y+38);const w=x.measureText((i+1)+'  '+n).width;x.fillStyle='#b0503c';x.font='bold 24px sans-serif';x.fillText(V[v],X+26+w,Y+37);x.fillStyle='#3b2346';x.font='23px sans-serif';x.fillText(d,X+12,Y+70);});
  fs.writeFileSync(process.argv[3],cv.toBuffer('image/png'));console.log(cv.width,cv.height);}
 else{const s=2.625,ls=[1,3,6],rs=ls.map(l=>ev(`G.g?G.g.__rad(${l}):0`));process.exit(0);}
 process.exit(0);});
