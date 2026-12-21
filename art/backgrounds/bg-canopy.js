/* Rainforest Canopy (Under Glass: win a Terrarium run at Ripeness 4 or more): looking up into the rainforest. Layered leaf clumps close the sky at the top, misty light shafts fall through the gaps, vines hang down with leaves,
   and big glossy leaves frame the jar at both sides, a red-eyed tree frog sitting on one.
   Live: the vines sway between two drawn poses; a blue morpho butterfly flutters along a looping path with two wing frames; the frog blinks and puffs its throat; drips fall from the leaf tips */
const CMO=[['KK.....KK','KbBK.KBbK','KBbBKBbBK','.KBBKBBK.','..KBKBK..','...K.K...'],['.........','..KK.KK..','.KbBKBbK.','..KBKBK..','...KKK...','...K.K...']],CMP={K:'#0e1a3a',B:'#3aa8ff',b:'#8ad8ff'},
 CFR=[['..KK.KK..','.KRrKRrK.','KGGKGKGGK','KGgGGGgGK','.KGyyyGK.','KO.KKK.OK'],['..KK.KK..','.KGGKGGK.','KGGKGKGGK','KGgGGGgGK','.KGyyyGK.','KO.KKK.OK'],['..KK.KK..','.KRrKRrK.','KGGKGKGGK','KGgGGGgGK','KGyyyyyGK','KO.KKK.OK']],CFP={K:'#0e2a0e',G:'#5ad83a',g:'#3aa82a',R:'#e8202a',r:'#1a0a0a',y:'#f4f0a0',O:'#ff8a2a'};
BGF.canopy=(c,W,H,t,ly,u)=>{const T=RMO?0:t,fr=RMO?0:Math.floor(T*1.1)%2,LV=['#7ad860','#4eb84a','#2e943e','#1e7034','#14542a'],LD=['#3e9a46','#2a7a3a','#1c5e30','#144a28','#0e3a22'];
 const G=bgCel(c,'canopy',W,H,ly,u,fr,(g,o)=>{const{nx,A,B,ix}=o;
  bgSky(g,nx,A,B,[[-190,'#0e3a26'],[-90,'#165a36'],[-50,'#1e6e40'],[-20,'#2a8048'],[0,'#3a8c4e'],[1,'#24502e'],[40,'#183c22'],[90,'#10281a']],
   (i,j)=>{const s=i+j*.4;return j<-6&&j>-86&&[[ix(.26),6],[ix(.55),4],[ix(.8),7]].some(([x0,w])=>s>=x0&&s<x0+w)&&bnD(i,j,.22)?[1,[200,240,190]]:0;}); /* three shafts through the gaps */
  /* the canopy: a back layer of dark clumps, then lit clumps, closing the top */
  const Bk=new Map(),Fr=new Map();for(let q=0;q<34;q++){const x=ix(-.45+q*.06)+Math.round(hsh(q*2.3)*4),y=-84-Math.round(hsh(q*5.1)*8);bgClump(Bk,x,y,7+Math.round(hsh(q)*3),LD,q);}for(let i=0;i<nx;i++)for(let j=-A;j<-88;j++)Bk.set(i+','+j,'#0e3a22');bgLay(g,A,Bk);
  for(let q=0;q<26;q++){const x=ix(-.42+q*.075)+Math.round(hsh(q*7.7)*5),y=-92-Math.round(hsh(q*3.9)*5);bgClump(Fr,x,y,6+Math.round(hsh(q*1.9)*3),LV,q+50);}bgLay(g,A,Fr,'#0a2a16');
  /* hanging vines with leaf pairs, two sway poses */
  const V=new Map();[[.08,50],[.2,34],[.37,58],[.62,40],[.74,62],[.93,38]].forEach(([f,len],n)=>{const x0=ix(f);for(let q=0;q<len;q++){const sw=Math.round(Math.sin(q*.09+n)*1.5*Math.min(1,q/18)*(fr?1:-1)*.6+Math.sin(q*.05+n*2)*1.2),x=x0+sw,y=-88+q;V.set(x+','+y,'#2e6a2a');if(q%6===3&&q>4){const s=(q/6|0)%2?1:-1;V.set((x+s)+','+y,'#5ab84a');V.set((x+2*s)+','+(y-1),'#5ab84a');V.set((x+s)+','+(y-1),'#7ad860');}}});bgLay(g,A,V,'#0a2a16');
  /* big leaves at the sides near the line */
  const Lf=new Map(),leaf=(x0,y0,len,dir,rise)=>{for(let q=0;q<len;q++){const x=x0+dir*q,st=q<6,b=st?0:(q-6)/(len-6),y=y0+Math.round(b*b*rise),w=st?0:Math.round(Math.sin(Math.pow(b,.7)*Math.PI)*5);for(let r=-w;r<=w;r++)Lf.set(x+','+(y+r),st?'#2e6a2a':r===0?'#a8e888':r<0?((q+r)%5===0?'#3e9a46':'#5ac84e'):((q-r)%5===0?'#1e6a30':'#2e8a3e'));}};
  leaf(ix(-.02),-12,34,1,6);leaf(ix(-.06),-30,30,1,8);leaf(ix(1.02),-14,32,-1,7);leaf(ix(1.06),-34,28,-1,9);bgLay(g,A,Lf,'#0a2a16');
  /* the forest floor under the line: ferns in silhouette */
  const F=new Map();for(let i=0;i<nx;i++){F.set(i+',1','#2e6a38');for(let j=3;j<B;j++)if((j+Math.round(Math.sin(i*.3)*1.5))%7===0&&hsh(i*1.1+j)<.5)F.set(i+','+j,'#1a4024');}bgLay(g,A,F);});
 const{ix}=G;
 /* the frog on the left leaf */
 const fb=RMO?0:(T%4<.2?1:(T%7)<.6?2:0);bnSpr(c,G,'cfr'+fb,ix(-.02)+15,-12-5-6+1,CFR[fb],CFP,0);
 /* the morpho: a loop over the jar, 14 s */
 if(!RMO||1){const p=(T%14)/14*Math.PI*2,x=ix(.5)+Math.round(Math.sin(p)*30),y=-58+Math.round(Math.sin(p*2)*10);{const mq=RMO?0:Math.floor(T*8)%2;bnSpr(c,G,'cmo'+mq,x,y,CMO[mq],CMP,Math.cos(p)<0);};}
 /* drips from the leaf tips */
 if(!RMO)[[ix(-.02)+33,-6],[ix(1.02)-31,-7]].forEach(([x,y],n)=>{const p=(T*.5+n*.5)%1;if(p<.6)return;const q=Math.floor((p-.6)*30);bgPx(c,G,x,y+1+q*q/3|0,'#c8f0ff');});};
