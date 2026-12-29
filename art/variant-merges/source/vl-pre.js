window.__O={drawSp,drawVar,drawIce,drawMold,spores};window.__CUO={...CUX};
window.cuMarkRaw=(c,q,x,y,r,l)=>{const P=3,R=Math.max(3,Math.round(r/P)),n=[5,4,2,1][[0,2,4,6].indexOf(l)],m=CUX[q](R,q==='q'?n:0);for(const[k,z]of m){const[i,j]=k.split(',').map(Number);c.fillStyle=z;c.fillRect(Math.round(x/P)*P+i*P,Math.round(y/P)*P+j*P,P,P);}};
