window.__N={drawSp,drawVar,drawIce,drawMold,spores};
/* old drawSp must reach the old drawVar and drawIce */
{const o=__O.drawSp;__O.drawSp=(c,f,x,y,r,t)=>{const a=drawVar,b=drawIce;drawVar=__O.drawVar;drawIce=__O.drawIce;try{o(c,f,x,y,r,t);}finally{drawVar=a;drawIce=b;}};}
