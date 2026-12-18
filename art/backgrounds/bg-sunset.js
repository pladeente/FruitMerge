/* Sunset (Old Hand: win 10 runs): the sun going down over the sea. A banded purple to orange sky, a big striped sun sinking into the horizon at the line, still rays fanning out in dither, a headland with a lighthouse on the right.
   Live: the sea's light path breaks into short dashes that step through three drawn frames; three gulls cross in a loose line with two wing poses and wrap off screen; a sailboat drifts along the horizon; the lighthouse lamp blinks every 4 s */
const SGU=[['K...K','.K.K.','..K..'],['.....','KK.KK','..K..']],SGP={K:'#3a1a3a'},
 SBO=['....K.....','....KW....','....KWW...','....KWWW..','....KWWWW.','KKKKKKKKKK','.KBBBBBBK.','..KKKKKK..'],SBP={K:'#2a1430',W:'#fff0dc',B:'#7a3a5a'};
BGF.sunset=(c,W,H,t,ly,u)=>{const T=RMO?0:t;
 const G=bgCel(c,'sunset',W,H,ly,u,0,(g,o)=>{const{nx,A,B,ix}=o,sx=ix(.5),sy=-1;
  bgSky(g,nx,A,B,[[-190,'#2a1450'],[-130,'#4a1e6e'],[-90,'#7a2a7e'],[-62,'#b8406e'],[-40,'#e8606a'],[-22,'#ff8a5a'],[-10,'#ffb45a'],[-2,'#ffd47a'],[0,'#ffe09a'],[1,'#3a2a6a'],[12,'#2e2458'],[50,'#221a44'],[100,'#160f30']],
   (i,j)=>{if(j>0)return 0;const a=Math.atan2(sy-j,i-sx),k=Math.floor((a/Math.PI)*16);return k%2===0&&j<-12&&bnD(i,j,.12)?[.4,[255,236,180]]:0;}); /* eight rays fan out from the sun */
  /* the sun: retro bands that thin towards the bottom, cut by the horizon */
  const S=new Map(),R=18;bnDisc(S,sx,sy-6,R,(a,b,d)=>{const y=sy-6+b;if(y>0)return 0;const band=b>-6&&((b+6)%4<(b+6)/6);return band?0:b<-10?'#fff2b0':b<-2?'#ffd060':b<6?'#ffa040':'#ff7a3a';});bgLay(g,A,S);
  /* clouds: long flat bands lit underneath */
  const Cl=new Map();[[-74,.05,30],[-66,.62,40],[-52,.2,22],[-96,.4,26]].forEach(([y,f,w])=>{const x=ix(f);for(let q=0;q<w;q++){const h=q<2||q>w-3?1:q<5||q>w-6?2:3;for(let r=0;r<h;r++)Cl.set((x+q)+','+(y-r),r===h-1?'#d0708e':'#a04a7e');Cl.set((x+q)+','+(y+1),'#ffa07a');}});bgLay(g,A,Cl);
  /* the headland and lighthouse */
  const Hd=new Map(),hx=ix(.88);for(let i=hx-14;i<nx;i++){const h=Math.min(10,Math.round((i-hx+14)*.8));for(let j=-h;j<=0;j++)Hd.set(i+','+j,j===-h?'#5a2a5a':'#3a1a44');}
  for(let j=-26;j<-9;j++){const w=j<-22?1:2;for(let a=-w;a<=w;a++)Hd.set((hx+a)+','+j,((j+26)>>2)%2?'#f4e8e0':'#d84a5a');}for(let a=-3;a<=3;a++)Hd.set((hx+a)+',-27','#2a1430');for(let a=-2;a<=2;a++){Hd.set((hx+a)+',-31','#2a1430');}for(let j=-30;j<-27;j++){Hd.set((hx-2)+','+j,'#2a1430');Hd.set((hx+2)+','+j,'#2a1430');}
  bgLay(g,A,Hd,'#160a20');
  /* the sea under the line: wave dashes, darker down */
  const Se=new Map();for(let i=0;i<nx;i++)for(let j=2;j<B;j++){const r=(j*7+Math.floor(i/(3+j%4)))%11;if(r===0&&hsh(i*.9+j*1.3)<.6)Se.set(i+','+j,j<20?'#5a3e8a':'#3e2e6e');}bgLay(g,A,Se);});
 const{ix}=G,sx=ix(.5),f=RMO?0:Math.floor(T*3)%3;
 /* the light path: dashes in a narrowing column under the sun, three frames */
 bnPut(c,G,bnImg('slp'+f,G.Q,M=>{for(let j=1;j<40;j+=1+(j>12)){const w=Math.round(13-j*.25);if(w<1)break;for(let k=0;k<2;k++){const o=Math.floor(hsh(j*3.1+k+f*7.7)*w*2)-w,l=2+Math.floor(hsh(j+k*5+f)*3);for(let q=0;q<l;q++)M.set((o+q)+','+j,j<10?'#ffd47a':j<22?'#ff9a5a':'#c8607a');}}}),sx,0);
 /* gulls, a sailboat, the lamp */
 const gx=bnDrift(G,T,3,.1,20,-.3,1.3),wf=RMO?0:Math.floor(T*4);[[0,-80],[8,-84],[15,-78]].forEach(([dx,dy],n)=>bnSpr(c,G,'sgu'+((wf+n)%2),gx+dx,dy+(n===1&&wf%4<2?-1:0),SGU[(wf+n)%2],SGP,0));
 bnSpr(c,G,'sbo',bnDrift(G,T,.6,.4,10,-.2,1.2),-8+1,SBO,SBP,0);
 if(RMO||T%4<2.6){const hx=ix(.88);for(let a=-1;a<=1;a++){bgPx(c,G,hx+a,-29,'#fff4a0');bgPx(c,G,hx+a,-28,'#ffd040');}}};
