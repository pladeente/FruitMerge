/* The Hardcore frame, Bare Bones. Taken unchanged from art/profile/frames.js. Needs kit.js (PFA). */
const FMP=(W,H,X0,Y0,F,n,fn)=>({W,H,X0,Y0,F,n,d(px,f){const s=PFA.S(W,H),cx=X0+9,cy=Y0+9,{box,D}=PFA,
  G={cx,cy,X0,Y0,X1:X0+17,Y1:Y0+17,
   band:(R=2,w=3)=>D(box(cx,cy,9+w,9+w,R+w),box(cx,cy,9,9,R)),
   /* a point on the square path d cells out from the picture's edge, u 0 to 1 clockwise from the top centre */
   P:(u,d)=>{const h=9+d,L=8*h;let q=((u%1)+1)%1*L;if(q<h)return[cx+q,cy-h];q-=h;if(q<2*h)return[cx+h,cy-h+q];q-=2*h;if(q<2*h)return[cx+h-q,cy+h];q-=2*h;if(q<2*h)return[cx-h,cy+h-q];q-=2*h;return[cx-h+q,cy-h];},
   /* 0 to 1 clockwise from the top centre, for a cell */
   ang:(x,y)=>(Math.atan2(y-cy,x-cx)/PFA.TAU+1.25)%1};
  fn(s,f,f/F,G);for(let y=Y0+1;y<Y0+17;y++)for(let x=X0+1;x<X0+17;x++)s.e(x,y); /* nothing covers the picture inside its 1-cell margin */
  s.out(px);}});
const FMD3={
 bones:FMP(34,46,8,17,12,'Bare Bones',(s,f,t,G)=>{const{box,circ,ell,seg,U,poly,R}=PFA,K=PFA.K,{cx,cy,X0,X1,Y0,Y1}=G,BN=['#ffffff','#f4ecd8','#e0d2b0','#b8a47c','#7a6a4a'],gl=[0,1,2,3,3,2,1,0,1,2,3,2][f];
  for(let k=0;k<6;k++){const u=(t+k/6)%1,x=2+k*6+Math.sin(u*5+k*2)*1.6,y=45-u*44;if(u<.85)s.p(x,y,u<.3?'#ff5a3a':u<.6?'#c0302a':'#6a1a22');}
  /* chains from the bottom corners */
  for(const sd of[-1,1]){const ax=sd<0?X0-1:X1+1,ay=Y1+2,sw=Math.sin(t*PFA.TAU+(sd>0?1:0))*.25;for(let i=0;i<5;i++){const x=ax+Math.sin(sw)*i*2,y=ay+i*2;
    if(i%2===0)s.fill(ell(x,y+1,1.1,1.6),R.silver,{r:1});else s.fill(ell(x,y+1,.6,1.6),R.silver,{r:1});}}
  s.fill(G.band(2),R.iron,{r:2,lift:.08});
  for(let i=0;i<16;i++){const[x,y]=G.P(i/16+1/32,1.5);s.p(x,y,'#ffc61a');s.p(x+1,y+1,'#9a5c00');}
  for(const[x,y]of[[X0-2,Y0-2],[X1+2,Y0-2],[X0-2,Y1+2],[X1+2,Y1+2]])s.fill(box(x+.5,y+.5,2.2,2.2,.8),R.gold,{r:1.5});
  /* crossed bones and the skull on top */
  const sy=Y0-8;for(const sd of[-1,1])s.fill(U(seg(cx-sd*8,sy+6,cx+sd*8,sy-3,1),circ(cx-sd*8.6,sy+6.6,1.2),circ(cx-sd*7.6,sy+7.4,1.1),circ(cx+sd*8.6,sy-3.6,1.2),circ(cx+sd*7.6,sy-4.4,1.1)),BN,{r:1});
  s.fill(U(circ(cx,sy-.5,6),box(cx,sy+3.5,4,2.6,1.4)),BN,{r:3});s.fill(box(cx,sy+6.2,3.2,1.3,.6),BN,{r:1,lift:.25});
  for(const ex of[cx-2.5,cx+2.5]){s.fill(ell(ex,sy+.6,1.7,2),['#140a10'],{ol:K,flat:0});const C=['#a3202c','#e63946','#ff5a64','#ffb3b8'][gl];s.p(ex,sy+1,C);if(gl>1){s.p(ex-1,sy+1,'#a3202c');s.p(ex,sy,C);}}
  s.p(cx,sy+3.5,'#140a10');for(let x=-2;x<=2;x+=2)s.p(cx+x,sy+6.5,'#7a6a4a');s.p(cx+1,sy+6.5,'#ffc61a');
  s.line(cx-3,sy-5,cx-4,sy-3,K);s.p(cx-3,sy-2,K);
 }),
};
