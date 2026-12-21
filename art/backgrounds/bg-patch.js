/* Melon Patch (Melon Farmer: make 10 watermelons): a melon field on a summer afternoon. A low farmhouse and a windmill on the far hill, a picket fence, then striped watermelons on curling vines along the line, big leaves and yellow flowers.
   Live: white clouds drift and wrap off screen; the windmill turns through two drawn blade poses (+ and x, 3 a second); a bee loops between the flowers on a figure-eight path in whole cells with two wing frames; heat shimmer is not used (it crawls) */
const PBE=[['.ww.','KYKY','YKYK','.KK.'],['ww..','KYKY','YKYK','.KK.']],PBP={K:'#2a2018',Y:'#ffd23a',w:'#e8f4ff'};
BGF.patch=(c,W,H,t,ly,u)=>{const T=RMO?0:t;
 const G=bgCel(c,'patch',W,H,ly,u,0,(g,o)=>{const{nx,A,B,ix}=o;
  bgSky(g,nx,A,B,[[-190,'#4ab0f0'],[-110,'#70c4f6'],[-60,'#9cd8f8'],[-26,'#c8ecf4'],[-14,'#e8f6dc'],[0,'#d8ee9a'],[1,'#86c24e'],[24,'#6aa640'],[90,'#457a2e']]);
  const H1=new Map(),top=i=>-34+Math.round(2.5*Math.sin(i*.05+1)+Math.sin(i*.17));for(let i=0;i<nx;i++){const t1=top(i);for(let j=t1;j<=0;j++)H1.set(i+','+j,j===t1?'#b8e07a':j<t1+3?'#9ccc62':j<-29?'#8ec258':bnD(i,j,.3)?'#bcc470':'#c8cc7e');}
  /* the field climbs to the hill in rows: each row a darker furrow */
  for(let i=0;i<nx;i++)for(const r of[-24,-16,-7])H1.set(i+','+(r+Math.round(Math.sin(i*.25+r))),'#a8a862');bgLay(g,A,H1);
  /* the farmhouse and the windmill tower on the hill */
  const Fm=new Map(),hx=ix(.3),ht=top(hx);for(let j=ht-5;j<=ht;j++)for(let i=hx;i<hx+10;i++)Fm.set(i+','+j,i<hx+2?'#f4eadc':'#e0d0bc');for(let q=0;q<4;q++)for(let i=hx-1+q;i<hx+11-q;i++)Fm.set(i+','+(ht-6-q),q?'#c8423a':'#e05a4a');Fm.set((hx+3)+','+(ht-3),'#6a8ab8');Fm.set((hx+6)+','+(ht-2),'#8a5a3a');Fm.set((hx+6)+','+(ht-1),'#8a5a3a');
  const wx=ix(.72),wt=top(wx);for(let j=wt-16;j<=wt;j++){const w=Math.round((j-(wt-16))/6);for(let a=-w;a<=w;a++)Fm.set((wx+a)+','+j,(a+j)%3?'#c8ccd6':'#9aa0ae');}
  bgLay(g,A,Fm,'#3a2a22');
  /* rows of melons on vines: small and far up the field, big along the line */
  const V=new Map(),Ml=new Map(),mel=(x,y,r)=>bnDisc(Ml,x,y,r,(a,b,d)=>{const st=Math.floor((a+r*2)/(r>3?2:1.5))%2;return d>r-.8?'#1e5a1e':a+b<-r*.6&&d<r*.6?'#9ae06a':st?'#2e7a26':'#5ab83a';});
  [[-27,1.6,13,0],[-20,2.3,15,6],[-11,3.2,18,3],[-3,4.6,23,11]].forEach(([r,mr,sp,of],n)=>{for(let i=0;i<nx;i++){const y=r+Math.round(Math.sin(i*.25+n));if(n>1||i%3)V.set(i+','+y,n<2?'#6ab048':'#4e9a36');}
   for(let i=of;i<nx;i+=sp){const y=r+Math.round(Math.sin(i*.25+n));if(n>1){bnS(V,i+4,y-5,['..GG..','.GLLG.','GLlLLG','GLLlLG','.GLLG.','..Gg..'],{G:'#2e7a26',L:'#5cb83e',l:'#3e9a30',g:'#2e7a26'});bnS(V,i+9,y-2,['.Y.','YoY','.Y.'],{Y:'#ffe04a',o:'#f0901a'});}else if(hsh(i+n)<.5)V.set((i+3)+','+(y-1),'#ffe04a');
    mel(i,y-Math.ceil(mr)+1,mr+hsh(i*1.3+n)*.6);}});
  bgLay(g,A,V,'#143a14');bgLay(g,A,Ml,'#0e2a0e');
  /* the soil and leaves under the line */
  const S=new Map();for(let i=0;i<nx;i++){S.set(i+',1','#a8d070');for(let j=3;j<B;j++)if((j+Math.round(Math.sin(i*.23)*1.5))%7===0&&hsh(i*.7+j)<.5)S.set(i+','+j,j<30?'#78b04a':'#5a923c');}bgLay(g,A,S);});
 const{ix}=G,wx=ix(.72),wt=-34+Math.round(2.5*Math.sin(wx*.05+1)+Math.sin(wx*.17))-16,q=RMO?0:Math.floor(T*3)%2;
 /* the windmill blades: four lattice sails, a + pose and an x pose */
 for(const[dx,dy]of q?[[1,1],[1,-1],[-1,1],[-1,-1]]:[[1,0],[-1,0],[0,1],[0,-1]])for(let k=1;k<=6;k++){const x=wx+dx*k,y=wt+dy*k;bgPx(c,G,x,y,'#5a4a3e');if(k>1){const sx=x+dy,sy=q?y:y-dx;bgPx(c,G,sx,sy,k%2?'#f4f0e6':'#d8d0c4');}} /* the sail sits on the turning side of each spar */
 bgPx(c,G,wx,wt,'#e05a4a');
 [[-100,26,.25,.2],[-78,16,.4,.6],[-90,11,.32,.85]].forEach(([y,w,v,ph],k)=>{const e=bnImg('pac'+k,G.Q,M=>bnCloud(M,w,k*11+3,['#ffffff','#ffffff','#f2f8ff','#d8e8f8','#bcd4ee'],1));bnPut(c,G,e,bnDrift(G,T,v,ph,w),y);});
 /* the bee: a figure eight over the field, 12 s a loop, one cell at a time */
 const p=RMO?0:(T%12)/12*Math.PI*2,bx=ix(.5)+Math.round(Math.sin(p)*28),by=-40+Math.round(Math.sin(p*2)*6);{const bq=RMO?0:Math.floor(T*10)%2;bnSpr(c,G,'pbe'+bq,bx,by,PBE[bq],PBP,Math.cos(p)<0);};};
