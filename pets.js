/* ---------- skill tree portraits of the pets and levelling tools (pets.js; v1.163, redrawn by hand in v1.163.1).
 The user: in tone with Overripe's art and the bosses, cute, real effort and care, one portrait each (Pokémon style and seven forms a skill build were turned down; a part-built version with shaded ellipses was turned down as noisy). PZB[k] = {v:2, L: loop seconds, f(b,t)}: push the parts for time t; frames at 12 fps are cached in PZC and drawn by pzDraw. ---------- */
const PZC={};
function pzDraw(c,k,t,s){const S=PZB[k],n=Math.round(S.L*12),fr=RMO?0:Math.floor(t*12)%n,key=k+'|'+fr;let cv=PZC[key];
 if(!cv){const b=[];try{S.f(b,fr/12);}catch(e){if(typeof errLog!=='undefined')errLog.e=e;}cv=PZC[key]=pkRen(b);}
 c.imageSmoothingEnabled=false;c.clearRect(0,0,c.canvas.width,c.canvas.height);c.drawImage(cv,0,0,c.canvas.width,c.canvas.height);}
/* 48x36 cells, 4 CSS px a cell like the bosses' grid, colours from the game palette FXP only. A portrait is a list of parts {g:rows, L:legend, x, y, ol:1 outline it over the parts under it, no:1 no outline}. A legend maps a character to an FXP letter (flat) or to [light, mid, dark] (a material: a one-cell light edge top left, a dark edge bottom right, d2:1 on the part doubles the dark edge at the bottom). The whole picture gets the game's dark outline (k). pkM mirrors a left half into a symmetric grid. */
const PKW=48,PKH=36;
const pkM=(rows,odd=0)=>rows.map(r=>r+[...r].reverse().join('').slice(odd?1:0));
/* pkO(w,h,ch) a filled oval w x h cells; pkLn(x0,y0,x1,y1) the cells of a line as a part grid at its own corner [rows,x,y]; pkR mirrors a grid left to right */
const pkO=(w,h,ch='a')=>{const R=[];for(let j=0;j<h;j++){let r='';for(let i=0;i<w;i++){const u=(i+.5-w/2)/(w/2),v=(j+.5-h/2)/(h/2);r+=u*u+v*v<=1.08?ch:'.';}R.push(r);}return R;},pkR=g=>g.map(r=>[...r].reverse().join('')),
 pkLn=(x0,y0,x1,y1,ch='a')=>{x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);const X=Math.min(x0,x1),Y=Math.min(y0,y1),W=Math.abs(x1-x0)+1,H=Math.abs(y1-y0)+1,G=Array.from({length:H},()=>Array(W).fill('.')),n=Math.max(W,H)-1;for(let k=0;k<=n;k++){const x=Math.round(x0+(x1-x0)*k/(n||1)),y=Math.round(y0+(y1-y0)*k/(n||1));G[y-Y][x-X]=ch;}return[G.map(r=>r.join('')),X,Y];};
function pkRen(parts){const W=PKW,H=PKH,N=W*H,col=new Array(N).fill(null),own=new Int16Array(N).fill(-1);
 parts.forEach((p,pi)=>{const R=p.g,L=p.L,X=Math.round(p.x),Y=Math.round(p.y),mine=[];
  for(let j=0;j<R.length;j++){const r=R[j];for(let i=0;i<r.length;i++){const ch=r[i],v=L[ch];if(v==null)continue;const x=X+i,y=Y+j;if(x<0||y<0||x>=W||y>=H)continue;let c=v;
   if(Array.isArray(v)){const S=(a,b)=>{const q=R[j+b];return!!q&&q[i+a]===ch;};c=(!S(0,1)||!S(1,0)||(p.d2&&!S(0,2)))?v[2]:(!S(0,-1)||!S(-1,0))?v[0]:v[1];}
   col[y*W+x]=c;own[y*W+x]=pi;mine.push(y*W+x);}}
  if(p.ol)for(const k of mine){const x=k%W,y=(k-x)/W;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X2=x+a,Y2=y+b;if(X2<0||Y2<0||X2>=W||Y2>=H)continue;const q=Y2*W+X2;if(own[q]>=0&&own[q]<pi&&!parts[own[q]].no)col[q]='k';}}});
 const out=col.slice();for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=y*W+x;if(own[k]>=0)continue;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X2=x+a,Y2=y+b;if(X2<0||Y2<0||X2>=W||Y2>=H)continue;const q=own[Y2*W+X2];if(q>=0&&!parts[q].no){out[k]='k';break;}}}
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');for(let k=0;k<N;k++){const v=out[k];if(!v)continue;c.fillStyle=v[0]==='#'?v:FXP[v]||'#f0f';c.fillRect(k%W,(k-k%W)/W,1,1);}return cv;}
const PZB={
/* Mole (hand-drawn, v1.163.1): a round grey bean popping out of its molehill, big shiny eyes, a round pink nose, pink mitten hands with cream claws on the dirt. 4 s: breathes and sniffs, scrapes dirt off the hill with its right hand, ducks into the hill and pops back up with happy eyes, blinks */
mole:{v:2,L:4,f(b,t){const fr=Math.floor(t*12),br=fr%12<6?0:1,duck=t>2.8&&t<3.3?Math.min(6,Math.round((t-2.8)*30)):0,pop=t>=3.3&&t<3.75,snf=t>.6&&t<1.2&&fr%2,scr=t>1.6&&t<2.4?(fr%4<2?1:2):0,bl=t>=3.85;
 const V={v:['s','d','D']},bx=12,by=7+br+duck;
 b.push({g:pkM(['....NNNNNNNNNN','..NNNNNNNNNNNN','NNNNNNNNNNNNNN']),L:{N:'N'},x:10,y:22});
 b.push({g:pkM(['........vvvv','.....vvvvvvv','...vvvvvvvvv','..vvvvvvvvvv','.vvvvvvvvvvv','.vvvvvvvvvvv','vvvvvvvvvvvv','vvvvvvvvvvvv','vvvvvvvvvvvv','vvvvvvvvvvvv','vvvvvvvvvvvv','vvvvvvvvvvvv','vvvvvvvvvvvv','vvvvvvvvvvvv','vvvvvvvvvvvv','.vvvvvvvvvvv','.vvvvvvvvvvv','.vvvvvvvvvvv','..vvvvvvvvvv','..vvvvvvvvvv']),L:V,x:bx,y:by,d2:1});
 /* sheen on the head */
 b.push({g:['.ww','w..'],L:{w:'s'},x:bx+6,y:by+2,no:1});
 /* eyes: shiny ovals, happy arcs after the pop, a line when blinking */
 const E=pop?['.k.','k.k']:bl?['...','...','kk.']:['wk','kk','kk'];for(const ex of[7,15])b.push({g:E,L:{k:'k',w:'w'},x:bx+ex,y:by+6+(pop?1:0),no:1});
 b.push({g:['qq'],L:{q:'q'},x:bx+4,y:by+11,no:1});b.push({g:['qq'],L:{q:'q'},x:bx+18,y:by+11,no:1});
 /* nose and smile */
 b.push({g:['.pp.','pppp','.mm.'],L:{p:'p',m:'m'},x:bx+10,y:by+9-(snf?1:0),ol:1});b.push({g:['w'],L:{w:'w'},x:bx+11,y:by+9-(snf?1:0),no:1});
 b.push({g:['k..k','.kk.'],L:{k:'k'},x:bx+10,y:by+13,no:1});
 /* the hill, in front of the body */
 const hill=[];for(let j=0;j<13;j++){let r='';for(let i=0;i<48;i++){const u=(i+.5-24)/25,v=(j+23.5-36)/12.6;r+=u*u+v*v<=1?'h':'.';}hill.push(r);}
 b.push({g:hill,L:{h:['E','n','N']},x:0,y:24,d2:1,ol:1});
 b.push({g:['..e.......N...........e........N','.......e.......N.....................e','N.............................N','..........e.........'],L:{e:'e',N:'N'},x:9,y:28,no:1});
 for(const[x,y,g]of[[2,32,['.l.','gl.','g.g']],[43,31,['.l','lg','gg']],[38,33,['l.','gl']],[6,30,['.l','gg']]])b.push({g,L:{l:'l',g:'g'},x,y});
 b.push({g:['.s.','sdd','.D.'],L:{s:'s',d:'d',D:'D'},x:30,y:28});b.push({g:['ss','dD'],L:{s:'s',d:'d',D:'D'},x:15,y:31});
 /* the hands on the lip; the right one scrapes */
 const H0=['.c.c.c...','.c.c.c...','ppppppp..','pppppppp.','pppppppp.','.pppppp..','..pppp...'],H1=['c..c..c..','.c.c.c...','..ppppp..','.ppppppp.','pppppppp.','.pppppp..','..pppp...'],HL={c:'c',p:['p','p','m']};
 b.push({g:H0,L:HL,x:6,y:24+(duck?1:0),ol:1});
 const hr=scr?H1:H0;b.push({g:hr.map(r=>[...r].reverse().join('')),L:HL,x:33,y:24-(scr===1?3:scr===2?1:0)+(duck?1:0),ol:1});
 /* clods off the scrape, crumbs on the pop */
 if(t>1.65&&t<2.6)for(let q=0;q<3;q++){const u=((t-1.65)*1.5+q*.33)%1;b.push({g:[q%2?'ee':'e'],L:{e:q%2?'e':'N'},x:38+u*9,y:21-u*12+u*u*14});}
 if(t>=3.3&&t<3.8){const u=(t-3.3)/.5;for(let q=0;q<4;q++)b.push({g:['e'],L:{e:q%2?'e':'E'},x:14+q*6+(q%2?u*2:-u*2),y:5+u*10+(q%3)});}
}},
/* the shared grass strip along the bottom of a portrait, blades along its top */
pkGrass(b,y=31){const g=[];for(let j=0;j<36-y;j++)g.push('g'.repeat(48));b.push({g,L:{g:['l','g','G']},x:0,y,d2:1,no:1});const t=[];for(let i=0;i<48;i++)if((i*7)%5<2)t.push(i);for(const i of t)b.push({g:[(i*3)%4?'l':'g'],L:{l:'l',g:'g'},x:i,y:y-1,no:1});},
/* Hedgehog (hand-drawn): a dome of brown spines with light streaks, a peach face poking out left, a big shiny eye, a black button nose, blush, little feet; an apple and a fallen leaf in the grass. 4 s: breathes and sniffs, bristles (the spines stand up, it squints), shuffles a step and back, blinks */
hog:{v:2,L:4,f(b,t){const fr=Math.floor(t*12),br=fr%12<6?0:1,snf=t>.4&&t<1.2&&fr%3===0,bri=t>1.6&&t<2.4,sh=t>2.6&&t<3.2?-1:0,step=t>2.6&&t<3.2&&fr%2,bl=t>=3.6&&t<3.75,X=8+sh,Y=11;
 PZB.pkGrass(b);b.push({g:['.N','rr.','qrrr','rrrR','.RR.'].map((r,i)=>i?r:'..N'),L:{N:'N',q:'q',r:'r',R:'R'},x:40,y:26});b.push({g:['gg'],L:{g:'g'},x:43,y:25});b.push({g:['.oo','ooo','oo.'],L:{o:['y','o','o']},x:3,y:31});
 b.push({g:['FF'],L:{F:'F'},x:X+6+(step?1:0),y:Y+19});b.push({g:['FF'],L:{F:'F'},x:X+15-(step?1:0),y:Y+19});
 const B=['..........S....S....S.........','.........SS...SS...SS...S.....','.......S.SSS.SSS.SSS.S.SS.....','......SSSSSSSSSSSSSSSSSSSSS.S.','....S.SSSSSSSSSSSSSSSSSSSSSSS.','....SSSSSSSSSSSSSSSSSSSSSSSSSS','...SSSSSSSSSSSSSSSSSSSSSSSSSS.','...SSSSSSSSSSSSSSSSSSSSSSSSSSS','..ffffffSSSSSSSSSSSSSSSSSSSSSS','.ffffffffSSSSSSSSSSSSSSSSSSSS.','fffffffffSSSSSSSSSSSSSSSSSSSSS','fffffffffSSSSSSSSSSSSSSSSSSSSS','fffffffffSSSSSSSSSSSSSSSSSSSS.','.ffffffffSSSSSSSSSSSSSSSSSSSSS','..ffffffffSSSSSSSSSSSSSSSSSSS.','...fffffffffSSSSSSSSSSSSSSSSS.','....fffffffffffSSSSSSSSSSSSS..','.....fffffffffffffSSSSSSSSS...','......ffffffffffffffff........'];
 const yb=Y+br;if(bri)b.push({g:['....S....S....S....S...','...SS...SS...SS...SS..S','..S.S..S.S..S.S..S.S.S.'],L:{S:['E','n','N']},x:X+8,y:yb-2});
 b.push({g:B,L:{S:['E','n','N'],f:['c','f','F']},x:X,y:yb,d2:1});
 for(const[i,j]of[[12,5],[18,6],[24,7],[15,10],[21,11],[26,12],[18,14],[24,15],[11,8],[27,8]])b.push({g:['.E','E.','N.'].map(r=>r),L:{E:'E',N:'N'},x:X+i,y:yb+j-1,no:1});
 b.push({g:['ff','fF'],L:{f:'f',F:'F'},x:X+8,y:yb+6,ol:1});
 b.push({g:bl?['..','..','kk']:bri?['k.','.k','k.']:['wk','kk','kk'],L:{k:'k',w:'w'},x:X+5,y:yb+9,no:1});
 b.push({g:['wk','kk'],L:{w:'w',k:'k'},x:X-1-(snf?1:0),y:yb+10});b.push({g:['qq'],L:{q:'q'},x:X+6,y:yb+13,no:1});b.push({g:['F.','.F'],L:{F:'F'},x:X+2,y:yb+13,no:1});
}},
/* Busy Bee (hand-drawn): a round yellow face with big shiny eyes, blush and a smile, a striped body, wings beating in two poses; a daisy that nods when the bee dips in for pollen, which puffs out and fills its leg sacks. 3 s */
bee:{v:2,L:3,f(b,t){const fr=Math.floor(t*12),dip=t>1.1&&t<2.3,dx=dip?Math.min(7,Math.round((t-1.1)*20)):t>=2.3&&t<2.6?Math.round((2.6-t)*23):0,X=6+dx,Y=11+(fr%6<3?0:1)+(dip?2:0),nod=t>1.4&&t<1.8?1:0,full=t>1.6||t<.2,bl=t>2.7&&t<2.8,wu=fr%2;
 PZB.pkGrass(b);
 /* the daisy */
 const fx=31,fy=12+nod;b.push({g:Array(19-nod).fill('gg'),L:{g:['l','g','G']},x:fx+6,y:fy+7});b.push({g:['.ggg','gggg','gg..'],L:{g:['l','g','G']},x:fx+8,y:fy+12});b.push({g:['ggg.','gggg','..gg'].map(r=>[...r].reverse().join('')),L:{g:['l','g','G']},x:fx+2,y:fy+16});
 b.push({g:['....w.w.w....','..wwwwwwwww..','.wwwwwwwwwww.','wwwwwyyywwwww','.wwwyyyyywww.','wwwwyyyyywwww','.wwwwyyywwww.','..wwwwwwwww..','....w.w.w....'],L:{w:['w','w','s'],y:['h','y','Y']},x:fx,y:fy});
 if(dip&&t>1.5)for(let q=0;q<4;q++){const u=((t-1.5)*2+q*.25)%1;b.push({g:['y'],L:{y:'y'},x:fx+4+q*2+(q%2?u*3:-u*3),y:fy-1-u*6});}
 /* wings behind */
 const Wu=['.iii.','iiiii','iiiii','.iii.'],Wd=['iiiii.','.iiiiii','..iiii.'];b.push({g:wu?Wu:Wd,L:{i:['w','i','j']},x:X+9,y:Y-(wu?3:0)});b.push({g:wu?Wu:Wd,L:{i:['w','i','j']},x:X+14,y:Y-(wu?2:-1)});
 /* body, legs, pollen sacks */
 b.push({g:['...yyxxyyx...','.yyyxxyyxxy..','yyyyxxyyxxyy.','yyyyxxyyxxyyk','yyyyxxyyxxyy.','.yyyxxyyxxy..','...yyxxyy....'],L:{y:['h','y','Y'],x:['D','x','x'],k:'k'},x:X+8,y:Y+3,d2:1});
 b.push({g:['k.k'],L:{k:'k'},x:X+11,y:Y+10});if(full){b.push({g:['oo'],L:{o:'o'},x:X+10,y:Y+11});b.push({g:['oo'],L:{o:'o'},x:X+13,y:Y+11});}
 /* head */
 b.push({g:pkO(11,10,'h'),L:{h:['h','y','Y']},x:X,y:Y+1,ol:1,d2:1});
 for(const ex of[2,6])b.push({g:bl?['..','..','kk']:['wk','kk','kk'],L:{w:'w',k:'k'},x:X+ex,y:Y+3,no:1});
 b.push({g:['q'],L:{q:'q'},x:X+1,y:Y+7,no:1});b.push({g:['q'],L:{q:'q'},x:X+9,y:Y+7,no:1});b.push({g:['k..k','.kk.'],L:{k:'k'},x:X+3,y:Y+6,no:1});
 for(const[ax,dir]of[[3,-1],[7,1]]){b.push({g:dir<0?['x..','.k.','..k']:['..x','.k.','k..'],L:{k:'k',x:'x'},x:X+ax+(dir<0?-2:0),y:Y-2});}
}},
/* Ladybird (hand-drawn): a glossy red dome with black spots, a black head with big white eyes and a pink smile, on a leaf. 4 s: walks on the spot (legs), twitches its antennae, splits its shell and buzzes its wings, closes up, blinks */
lady:{v:2,L:4,f(b,t){const fr=Math.floor(t*12),wk=t<1.2,bob=wk&&fr%4<2?1:0,tw=t>1.3&&t<1.8&&fr%2,op=t>1.9&&t<3?(t<2.05||t>2.85?1:2):0,bl=t>=3.4&&t<3.55,X=13,Y=10+bob;
 PZB.pkGrass(b,33);
 b.push({g:['.......gggggggggggggggggg.......','...ggggggggggggggggggggggggggg..','gggggggggggggggggggggggggggggggggg','..gggggggggggggggggggggggggggg....'],L:{g:['l','g','G']},x:6,y:27,d2:1});b.push({g:['GGGGGGGGGGGGGGGGGGGGGGGGGGG'],L:{G:'G'},x:9,y:29,no:1});
 for(let q=0;q<3;q++)for(const sd of[0,1]){const lx=X+3+q*3+sd*8,ph=wk&&(fr+q+sd)%4<2;b.push({g:ph?['k','.k']:['k','k'],L:{k:'k'},x:lx,y:Y+15});}
 if(op){const fl=fr%2,W=fl?['.iiii','iiiiii','.iii.']:['iii.','iiiii','iiiiii','.iiii'];b.push({g:pkR(W),L:{i:['w','i','j']},x:X-3,y:Y-2-op});b.push({g:W,L:{i:['w','i','j']},x:X+19,y:Y-2-op});}
 const SH=['.......rrrr','....rrrrrrr','..rrrrrrrrr','.rrrrrrrrrr','.rrrrrrrrrr','rrrrrrrrrrr','rrrrrrrrrrr','rrrrrrrrrrr','rrrrrrrrrrr','rrrrrrrrrrr','.rrrrrrrrrr','..rrrrrrrrr'],SL={r:['q','r','R']};
 b.push({g:SH,L:SL,x:X-op,y:Y-op,d2:1});b.push({g:pkR(SH),L:SL,x:X+11+op,y:Y-op,d2:1});
 for(const[i,j,g]of[[3,4,['xx','xx']],[7,1,['xx']],[4,8,['xxx','xxx']],[8,6,['xx','xx']],[15,3,['xx','xx']],[13,8,['xxx','.xx']],[18,6,['xx','xx']]])b.push({g,L:{x:'x'},x:X+i+(i<11?-op:op),y:Y+j-op,no:1});
 b.push({g:['.ww','w..'],L:{w:'w'},x:X+3-op,y:Y+1-op,no:1});
 b.push({g:['..xxxxxxxx..','.xxxxxxxxxx.','xxxxxxxxxxxx','xxxxxxxxxxxx','xxxxxxxxxxxx','.xxxxxxxxxx.','..xxxxxxxx..'],L:{x:['D','x','k']},x:X+5,y:Y+9,ol:1});
 const E=bl?['....','....','wwww']:['.ww.','wkww','wkkw','.ww.'];b.push({g:E,L:{w:'w',k:'k'},x:X+6,y:Y+9,no:1});b.push({g:E,L:{w:'w',k:'k'},x:X+11,y:Y+9,no:1});b.push({g:['q..q','.qq.'],L:{q:'q'},x:X+9,y:Y+13,no:1});
 b.push({g:tw?['x..','.k.','..k','..k']:['.x.','.k.','..k','..k'],L:{k:'k',x:'x'},x:X+6,y:Y+5});b.push({g:tw?['..x','.k.','k..','k..']:['.x.','.k.','k..','k..'],L:{k:'k',x:'x'},x:X+14,y:Y+5});
}},
/* Magpie (hand-drawn): a round black bird with a blue sheen, white belly and shoulder, a big white-ringed eye, a short grey beak and a long tail, on a branch beside a gold coin. 4 s: tilts its head, flicks its tail, hops over, pecks the coin (it glints), flicks again, blinks */
mag:{v:2,L:4,f(b,t){const fr=Math.floor(t*12),hop=t>1.2&&t<1.6?(t<1.4?2:1):0,hx=t>=1.4&&t<3.5?-3:0,pk=t>2&&t<2.6?(fr%3?2:1):0,tilt=t>.3&&t<1?1:0,tl=(t>.5&&t<.8)||(t>3&&t<3.3)?1:0,bl=t>=3.65&&t<3.8,X=16+hx,Y=8-hop;
 b.push({g:['eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee','eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee','eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee'],L:{e:['E','e','N']},x:0,y:29,no:1});
 b.push({g:['..ee','.ee.','ee..'],L:{e:['E','e','N']},x:38,y:26});b.push({g:['.gg','ggg','gg.'],L:{g:['l','g','G']},x:41,y:23});b.push({g:['gg.','ggg','.gg'],L:{g:['l','g','G']},x:2,y:26});
 for(const q of[0,8,19,30,40])b.push({g:['N.N'],L:{N:'N'},x:q+2,y:30,no:1});
 b.push({g:['.yy.','yhyy','yyYy','.YY.'],L:{y:'y',h:'h',Y:'Y'},x:7,y:25});if(pk===2&&fr%2)b.push({g:['..w..','.....','w.w.w','.....','..w..'],L:{w:'w'},x:6,y:19,no:1});
 b.push({g:['xxxx.....','xxxxxx...','.xxxxxxx.','...xxxxxx','.....xxxx'].map((r,i)=>tl?r:r),L:{x:['U','x','k']},x:X+12,y:Y+12-(tl?2:0)});b.push({g:['bb'],L:{b:'B'},x:X+16,y:Y+14-(tl?2:0),no:1});
 b.push({g:['D.D','D.D','DDDD'],L:{D:'D'},x:X+6,y:Y+19+hop});
 b.push({g:['....xxxxxxx...','..xxxxxxxxxxx.','.xxxxxxxwwwwxx','xwwwwwxxwwwwxx','xwwwwwwxxxxxxx','xwwwwwwwxxxxxx','.wwwwwwwxxxxx.','..wwwwwwxxxx..','...wwwwxxx....'],L:{x:['U','x','k'],w:['w','w','s']},x:X+1,y:Y+11,d2:1});
 const hy=Y+3+tilt+pk*2,hxx=X-1-(pk?1:0);b.push({g:['...xxxxxx...','.xxxxxxxxxx.','xxxxxxxxxxxx','xxxxxxxxxxxx','xxxxxxxxxxxx','xxxxxxxxxxxx','xxxxxxxxxxxx','.xxxxxxxxxx.','..xxxxxxxx..'],L:{x:['U','x','k']},x:hxx,y:hy,ol:1});
 b.push({g:['..dd','dddd','..DD'],L:{d:'d',D:'D'},x:hxx-3,y:hy+4});
 b.push({g:bl?['....','....','wwww','....']:['.ww.','wkww','wkkw','.ww.'],L:{k:'k',w:'w'},x:hxx+2,y:hy+2,no:1});
}},
/* Caterpillar (hand-drawn, after the user's lime caterpillar): a big round lime head with shiny eyes, blush, red-tipped antennae, five round segments, on a bitten leaf. 4 s: inches along (a hump runs from tail to head), munches the leaf, looks up and smiles, blinks */
cat:{v:2,L:4,f(b,t){const fr=Math.floor(t*12),inch=t<1.6,mu=t>1.8&&t<2.8&&fr%3!==0,lk=t>2.9&&t<3.6,bl=t>=3.7&&t<3.82,X=4,Y=15;
 PZB.pkGrass(b,33);
 b.push({g:['.........GGGGGGGGGGGGGGGGGGGGGGGGGGGGG....','.....GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG.','..GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG','GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG','..GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG...'],L:{G:['l','g','G']},x:2,y:27,d2:1});
 b.push({g:['ggggggggggggggggggggggggggggggggg'],L:{g:'G'},x:6,y:29,no:1});
 const sz=[9,9,8,8,7],P=[];for(let q=0;q<5;q++){const h=inch?Math.max(0,Math.round(Math.sin((t/1.6*2.2-q*.35)*Math.PI)*2.4)):0;P.push([X+11+q*6,Y+4-h+(9-sz[q])]);}
 for(let q=4;q>=0;q--){const[x,y]=P[q];b.push({g:['GG..GG'],L:{G:'G'},x:x+1,y:y+sz[q]});b.push({g:pkO(sz[q],sz[q],'l'),L:{l:['h','l','g']},x,y,ol:1,d2:1});b.push({g:['h'],L:{h:'h'},x:x+2,y:y+2,no:1});}
 const hy=Y-(lk?1:0)+(mu?1:0);b.push({g:['x......x','.k....k.','..k..k..','..k..k..'],L:{k:'k',x:'r'},x:X+2,y:hy-4});
 b.push({g:pkO(13,12,'l'),L:{l:['h','l','g']},x:X,y:hy,ol:1,d2:1});b.push({g:['.hh','h..'],L:{h:'h'},x:X+3,y:hy+2,no:1});
 const E=bl?['..','..','kk']:lk?['.k','k.k'.slice(0,2)]:['wk','kk','kk'];for(const ex of[3,8])b.push({g:lk?['.k.','k.k']:E,L:{w:'w',k:'k'},x:X+ex,y:hy+4,no:1});
 b.push({g:['qq'],L:{q:'q'},x:X+1,y:hy+8,no:1});b.push({g:['qq'],L:{q:'q'},x:X+10,y:hy+8,no:1});
 b.push({g:mu?['kkk','krk','.k.']:['k..k','.kk.'],L:{k:'k',r:'r'},x:X+5,y:hy+8,no:1});
 if(mu)for(let q=0;q<2;q++)b.push({g:['g'],L:{g:'g'},x:X+2-q*2,y:hy+12+((fr+q)%3)});
}},
/* Slingshot (hand-drawn): a wooden fork with a leather-wrapped grip in a grass tuft, red bands to a leather pouch holding a cherry. 3 s: pulls back (bands stretch, it trembles), lets go (the cherry flies off up left with speed lines, the bands twang), a new cherry drops into the pouch */
sling:{v:2,L:3,f(b,t){/*v2*/const fr=Math.floor(t*12),pull=t<.2?0:t<1?Math.round((t-.2)/.8*6):t<1.4?6:t<1.5?-2:t<1.6?1:0,tr=t>1&&t<1.4&&fr%2,has=t<1.4||t>2.6,drp=t>2.3&&t<2.6?Math.round((2.6-t)*30):0,X=14,Y=4;
 PZB.pkGrass(b);for(let q=0;q<6;q++)b.push({g:['.l.','.l.','lgl'],L:{l:'l',g:'g'},x:X+q*3-3+(q>2?11:0),y:28});
 const F=['.ee..............ee.','eeee............eeee','eeee............eeee','.eeee..........eeee.','..eeee........eeee..','...eeee......eeee...','....eeee....eeee....','.....eeeeeeeeee.....','......eeeeeeee......','.......eeeeee.......','.......eeeeee.......','.......nnnnnn.......','.......nnnnnn.......','.......nnnnnn.......','.......nnnnnn.......','.......nnnnnn.......','.......eeeeee.......','.......eeeeee.......','.......eeeeee.......','.......eeeeee.......','.......eeeeee.......','.......eeeeee.......','.......eeeeee.......','.......eeeeee.......','.......eeeeee.......','.......eeeeee.......','.......eeeeee.......','.......eeeeee.......'];
 const tl=[X+1,Y+1],tr2=[X+18,Y+1],px=X+10+(tr?1:0),py=Y+4+pull*1.6;
 const band=(a)=>{const[g,x,y]=pkLn(a[0],a[1],px,py,'r');b.push({g,L:{r:'r'},x,y});};band(tl);
 b.push({g:F,L:{e:['E','e','N'],n:['f','F','N']},x:X,y:Y,d2:1});for(const j of[12,14])b.push({g:['NNNNNN'],L:{N:'N'},x:X+7,y:Y+j,no:1});
 b.push({g:['.NN.','NnnN','.NN.'],L:{N:'N',n:'n'},x:px-2,y:py,ol:1});
 if(has){const cy=py-3-drp;b.push({g:['.N','N.'],L:{N:'G'},x:px,y:cy-2});b.push({g:['.rr.','rqrr','rrrR','.RR.'],L:{r:'r',q:'q',R:'R'},x:px-2,y:cy,ol:1});}
 band(tr2);
 if(t>=1.4&&t<1.9){const u=(t-1.4)/.5,cx=px-2-u*24,cy=py-3-u*26;b.push({g:['.rr.','rqrr','rrrR','.RR.'],L:{r:'r',q:'q',R:'R'},x:cx,y:cy});for(let q=1;q<4;q++)b.push({g:['ww'],L:{w:'w'},x:cx+3+q*3,y:cy+3+q*2,no:1});}
}},
/* Stopwatch (hand-drawn): a chrome stopwatch on a red cushion with gold trim, crown and side button, a white face with ticks, a red hand that steps and a small lap dial. 4 s: ticks round, the crown is pressed (it clicks down, the face flashes yellow, the hand snaps back to 12, the watch jumps), ticks on */
stopw:{v:2,L:4,f(b,t){const fr=Math.floor(t*12),pr=t>2&&t<2.25,jp=t>2.05&&t<2.35?(t<2.2?2:1):0,fl=t>2.05&&t<2.2,tk=Math.floor(t*4),st=(t<2.05?tk:Math.max(0,tk-8))%16,X=12,Y=4-jp;
 b.push({g:pkO(34,9,'r'),L:{r:['q','r','R']},x:7,y:27,d2:1});b.push({g:['y'+'.'.repeat(30)+'y','yy'+'.'.repeat(28)+'yy'],L:{y:'y'},x:7,y:31});b.push({g:['yyyyyyyyyyyyyyyyyyyyyyyyyy'],L:{y:'Y'},x:11,y:33,no:1});for(const x of[5,39])b.push({g:['.y.','yYy','.y.','.y.'],L:{y:'y',Y:'Y'},x,y:31});
 b.push({g:['.ss.','ssss','.dd.'],L:{s:['w','s','d'],d:'d'},x:X+10,y:Y+(pr?1:0)});b.push({g:['dd','dd'],L:{d:['s','d','D']},x:X+11,y:Y+3});b.push({g:['.ss.','s..s','.ss.'].map(r=>r),L:{s:'s'},x:X+10,y:Y-3+(pr?1:0)});
 b.push({g:['ss','sd'],L:{s:'s',d:'d'},x:X+20,y:Y+6});
 b.push({g:pkO(24,24,'c'),L:{c:['w','s','d']},x:X,y:Y+5,d2:1});
 b.push({g:pkO(19,19,'f'),L:{f:fl?'h':'w'},x:X+2.5,y:Y+7.5,no:1});
 const cx=X+12,cy=Y+17;for(let q=0;q<12;q++){const a=q/12*Math.PI*2,r=8;b.push({g:[q%3?'d':'D'],L:{d:'d',D:'k'},x:cx-.5+Math.sin(a)*r,y:cy-.5-Math.cos(a)*r,no:1});}
 b.push({g:pkO(5,5,'s'),L:{s:'s'},x:cx-2.5,y:cy+2,no:1});b.push({g:['k'],L:{k:'k'},x:cx-.5+Math.sin(tk/2)*1.5,y:cy+4-Math.cos(tk/2)*1.5,no:1});
 const a=st/16*Math.PI*2,[g,lx,ly]=pkLn(cx-.5,cy-.5,cx-.5+Math.sin(a)*7,cy-.5-Math.cos(a)*7,'r');b.push({g,L:{r:'r'},x:lx,y:ly,no:1});b.push({g:['RR','RR'],L:{R:'R'},x:cx-1,y:cy-1,no:1});
 if((t*.5)%1<.15)b.push({g:['.w','w.','w.'],L:{w:'w'},x:X+6,y:Y+10,no:1});
 if(fl)for(let q=0;q<8;q++){const an=q/8*Math.PI*2;b.push({g:['y'],L:{y:'y'},x:cx+Math.cos(an)*15,y:cy+Math.sin(an)*15,no:1});}
}},
/* v1.164 the Australian pets, hand-drawn on the same grid. Ghost Bat: pale and big-eared, hanging upside down from a gum branch in front of a full moon, lavender wings wrapped round it, a pink nose leaf. 4 s: sways, stretches its wings wide, blinks */
gbat:{v:2,L:4,f(b,t){const fr=Math.floor(t*12),sw=fr%24<12?0:1,op=t>1.3&&t<2.5,bl=t>=3.3&&t<3.45,gx=Math.round(-6+((t+1)%4)/4*58),X=16+sw,Y=4;
 b.push({g:pkO(12,12,'m'),L:{m:['h','y','Y']},x:33,y:2});b.push({g:['.Y.','YY.','...','..Y'],L:{Y:'Y'},x:37,y:5,no:1});b.push({g:['Y'],L:{Y:'Y'},x:40,y:10,no:1});
 b.push({g:['eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee','.eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee.'],L:{e:['E','e','N']},x:0,y:1,d2:1});
 for(const[x,y,g]of[[3,3,['.g','gg','g.']],[10,3,['g.','gg','.g','.g']],[43,3,['gg','.g']],[30,3,['.g','g.']]])b.push({g,L:{g:['l','g','G']},x,y});
 const V={v:['w','s','d']},Wg={w:['P','V','x']};
 b.push({g:['d...d','d...d'],L:{d:'D'},x:X+5,y:3,no:1});
 if(op){for(const s of[-1,1]){const W=['wwwwwwwww.','.wwwwwwwww','..wwwwwwww','...wwwwwww','....wwwwww','.....wwww.','......ww..'],g=s<0?W:pkR(W);b.push({g,L:Wg,x:s<0?X-8:X+14,y:Y+3});const[l,lx,ly]=pkLn(s<0?X+1:X+14,Y+3,s<0?X-6:X+21,Y+8,'k');b.push({g:l,L:{k:'x'},x:lx,y:ly,no:1});}}
 b.push({g:pkO(15,17,op?'v':'w'),L:op?V:Wg,x:X,y:Y+1,d2:1});
 if(op)b.push({g:pkO(7,11,'v'),L:V,x:X+4,y:Y+4,no:1});else b.push({g:['.V.....V.','..V...V..','...V.V...','....V....','....V....','....V....'],L:{V:'V'},x:X+3,y:Y+4,no:1});
 const hy=Y+16;for(const s of[0,1]){const E=['eeeee..','epppeee','.epppee','..eeeee','....ee.'],g=s?pkR(E):E;b.push({g,L:{e:['w','s','d'],p:'p'},x:s?X+12:X-4,y:hy-1});}
 b.push({g:pkO(17,13,'v'),L:V,x:X-1,y:hy,d2:1,ol:1});
 b.push({g:bl?['...','kk.']:['wk','kk','kk'],L:{k:'k',w:'w'},x:X+3,y:hy+3,no:1});b.push({g:bl?['...','.kk']:['wk','kk','kk'],L:{k:'k',w:'w'},x:X+11,y:hy+3,no:1});
 b.push({g:['qq'],L:{q:'q'},x:X+1,y:hy+7,no:1});b.push({g:['qq'],L:{q:'q'},x:X+13,y:hy+7,no:1});
 b.push({g:['p..p','pppp','.mm.'],L:{p:'p',m:'m'},x:X+6,y:hy+5,no:1});b.push({g:['k....k','.kwwk.'],L:{k:'k',w:'w'},x:X+5,y:hy+8+(op?0:0),no:1});
 if(op&&fr%3===0)b.push({g:['w.w'],L:{w:'h'},x:X+6,y:Y-1,no:1});
}},
/* Flying Fox (redrawn after the user's photo of a grey-headed flying fox): hanging upside down from a gum branch, long dark wings wrapped down its sides, a grey furry body, a rusty orange mantle round the neck, the grey head at the bottom (nose up, big dark eyes below it, small dark round ears). 4 s: sways, twitches its nose, fans its wings out and back, blinks */
ffox:{v:2,L:4,f(b,t){const fr=Math.floor(t*12),sw=fr%24<12?0:1,fan=t>1.5&&t<2.3?(fr%4<2?2:1):0,nt=(t>.5&&t<.8)||(t>3&&t<3.2),bl=t>=3.6&&t<3.75,X=17+sw;
 b.push({g:['eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee','.eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee.'],L:{e:['E','e','N']},x:0,y:0,d2:1});
 for(const[x,y,g]of[[2,2,['.g','gg','gg','g.']],[9,2,['g.','gg','.g']],[38,2,['gg','gg','.g']],[44,2,['g.','gg']]])b.push({g,L:{g:['l','g','G']},x,y});
 b.push({g:['k...k','D...D'],L:{k:'k',D:'D'},x:X+4,y:2,no:1});
 const S={s:['s','d','D']},Wn={w:['D','x','k']};
 b.push({g:pkO(14,23,'s'),L:S,x:X,y:3,d2:1});
 b.push({g:['.d....d....','....d....d.','..d....d...','d....d...d.','...d....d..','.d...d....d'],L:{d:'d'},x:X+2,y:7,no:1});
 const WG=Array.from({length:21},(_,j)=>{const w=Math.min(5,2+Math.floor(j/3))-(j>18?j-18:0);return('w'.repeat(Math.max(1,w))+'.......').slice(0,6);});
 b.push({g:WG,L:Wn,x:X-3-fan,y:3,ol:1});b.push({g:pkR(WG),L:Wn,x:X+11+fan,y:3,ol:1});
 if(fan){b.push({g:['k','k','k'],L:{k:'x'},x:X-4-fan,y:9,no:1});b.push({g:['k','k','k'],L:{k:'x'},x:X+17+fan,y:9,no:1});}
 b.push({g:['c'],L:{c:'c'},x:X-2-fan,y:23,no:1});b.push({g:['c'],L:{c:'c'},x:X+15+fan,y:23,no:1});
 b.push({g:pkO(16,7,'o'),L:{o:['o','Y','N']},x:X-1,y:19,d2:1,ol:1});
 for(const ex of[0,11])b.push({g:['.ee','eee','ee.'].map(r=>ex?[...r].reverse().join(''):r),L:{e:['D','x','k']},x:X+ex,y:32});
 b.push({g:pkO(14,11,'s'),L:S,x:X,y:23,d2:1,ol:1});
 b.push({g:['.kk.','kkkk','.kk.'],L:{k:'k'},x:X+5,y:24-(nt?1:0),no:1});b.push({g:['w'],L:{w:'d'},x:X+6,y:24-(nt?1:0),no:1});
 b.push({g:bl?['...','kk.']:['wk','kk','kk'],L:{k:'k',w:'w'},x:X+2,y:28,no:1});b.push({g:bl?['...','.kk']:['wk','kk','kk'],L:{k:'k',w:'w'},x:X+10,y:28,no:1});
 b.push({g:['qq'],L:{q:'q'},x:X+1,y:31,no:1});b.push({g:['qq'],L:{q:'q'},x:X+11,y:31,no:1});
}},
/* Brushtail Possum: grey, big pink-lined ears, a pink nose, a huge black bushy tail hanging down over the wooden fence rail it sits on with an apple it pinched. 4 s: ears twitch, it nibbles the apple, the tail swishes, it looks round, blinks */
bpos:{v:2,L:4,f(b,t){const fr=Math.floor(t*12),et=(t>.4&&t<.6)||(t>2.9&&t<3.1),nb=t>1&&t<2.2&&fr%4<2,ts=t>2.2&&t<3?(fr%6<3?1:0):0,lr=t>3.1&&t<3.6?1:0,bl=t>=3.7&&t<3.85,X=12,Y=4;
 b.push({g:['ffffffffffffffffffffffffffffffffffffffffffffffff','ffffffffffffffffffffffffffffffffffffffffffffffff','ffffffffffffffffffffffffffffffffffffffffffffffff'],L:{f:['E','e','N']},x:0,y:28,d2:1});
 for(const x of[6,24,40])b.push({g:['pp','pp','pp','pp','pp'],L:{p:['E','e','N']},x,y:31});b.push({g:['N...........N..........N'],L:{N:'N'},x:9,y:29,no:1});
 const T={t:['D','x','k']},S={s:['s','d','D']};
 b.push({g:['.tt.......','..ttt.....','...tttt...','...ttttt..','....ttttt.','....ttttt.','....tttttt','....tttttt','...ttttttt','...tttttt.','....tttt..','.....tt...'].map((r,j)=>j>5&&ts?'.'+r.slice(0,-1):r),L:T,x:X+15,y:Y+15,d2:1});
 b.push({g:pkO(17,14,'s'),L:S,x:X+1,y:Y+11,d2:1,ol:1});b.push({g:pkO(9,9,'c'),L:{c:['w','c','s']},x:X+5,y:Y+14,no:1});
 const hx=X+lr;for(const s of[0,1]){const E=et&&!s?['..s.','.sps','sspps','sppps'].map(r=>r.slice(0,4)):['.s..','sps.','spps','spps'],g=s?pkR(E):E;b.push({g,L:{s:['s','d','D'],p:'p'},x:s?hx+13:hx,y:Y-1+(et&&!s?1:0),ol:1});}
 b.push({g:pkO(17,12,'s'),L:S,x:hx,y:Y+1,d2:1,ol:1});b.push({g:pkO(7,5,'c'),L:{c:['w','c','s']},x:hx+5,y:Y+7,no:1});
 b.push({g:bl?['...','kk.']:['wk','kk','kk'],L:{k:'k',w:'w'},x:hx+4,y:Y+4,no:1});b.push({g:bl?['...','kk.']:['wk','kk','kk'],L:{k:'k',w:'w'},x:hx+11,y:Y+4,no:1});
 b.push({g:['qq'],L:{q:'q'},x:hx+2,y:Y+8,no:1});b.push({g:['qq'],L:{q:'q'},x:hx+13,y:Y+8,no:1});
 b.push({g:['ppp','.p.'],L:{p:'p'},x:hx+7,y:Y+7+(nb?1:0),ol:1});b.push({g:['k.k','.k.'],L:{k:'k'},x:hx+7,y:Y+9+(nb?1:0),no:1});
 b.push({g:['.g..','rrrr','rhrr','rrrr','.rr.'],L:{g:'G',r:['q','r','R'],h:'w'},x:X+6,y:Y+17-(nb?1:0),ol:1});if(t>1.6)b.push({g:['cc'],L:{c:'c'},x:X+8,y:Y+18-(nb?1:0),no:1});
 b.push({g:['ss...ss'],L:{s:'s'},x:X+5,y:Y+21-(nb?1:0),no:1});b.push({g:['sss....sss'],L:{s:['s','d','D']},x:X+3,y:Y+24});
}},
/* Ringtail Possum: rusty brown, round ears, white patches under the eyes, in the fork of a gum tree its tail hanging down and curling round under the branch, white at the tip. 4 s: the tail curls tighter and loosens, it peeks round, tilts its head, blinks */
rpos:{v:2,L:4,f(b,t){const fr=Math.floor(t*12),cu=t>1&&t<2.2?1:0,tl=t>2.5&&t<3.3?1:0,bl=t>=3.5&&t<3.65,br=fr%16<8?0:1,X=14,Y=4+br;
 b.push({g:['.....nnnn.......','....nnnnn.......','....nnnnnn......','.....nnnnnn.....','......nnnnnnn...','.......nnnnnnnnn','........nnnnnnnn','.........nnnnnnn'],L:{n:['E','e','N']},x:32,y:2,d2:1});
 b.push({g:['nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn','nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn','nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn'],L:{n:['E','e','N']},x:0,y:25,d2:1});
 for(const[x,y,g]of[[2,21,['.gg','ggg','gg.','g..']],[44,21,['gg.','ggg','.gg','..g']],[40,0,['gg','.g']],[26,30,['.g.','ggg']]])b.push({g,L:{g:['l','g','G']},x,y});
 const R={n:['E','n','N']},tx=X+15;
 const TL=cu?['nn......','.nn.....','..nn....','..nn....','..nn....','..nn....','..nn.ww.','..nn.nw.','..nn.nn.','...nnnn.','....nn..','........']:['nn......','.nn.....','..nn....','..nn....','..nn....','..nn....','..nn..ww','..nn..nw','..nn..nn','...nn.nn','....nnn.','.....n..'];b.push({g:TL,L:{n:['n','e','N'],w:'w'},x:X+11,y:24,d2:1,ol:1});
 b.push({g:pkO(14,14,'n'),L:R,x:X+1,y:Y+8,d2:1,ol:1});b.push({g:pkO(8,9,'c'),L:{c:['w','c','s']},x:X+4,y:Y+11,no:1});
 const hx=X+(tl?1:0),hy=Y+(tl?1:0);for(const s of[0,1]){const E=['.nn.','nppn','nppn','.nn.'];b.push({g:E,L:{n:['E','n','N'],p:'p'},x:s?hx+11:hx,y:hy-2,ol:1});}
 b.push({g:pkO(15,11,'n'),L:R,x:hx,y:hy,d2:1,ol:1});
 b.push({g:['ww','.w'],L:{w:'c'},x:hx+3,y:hy+7,no:1});b.push({g:['ww','w.'],L:{w:'c'},x:hx+10,y:hy+7,no:1});
 b.push({g:bl?['...','kk.']:['wk','kk','kk'],L:{k:'k',w:'w'},x:hx+3,y:hy+4,no:1});b.push({g:bl?['...','.kk']:['wk','kk','kk'],L:{k:'k',w:'w'},x:hx+10,y:hy+4,no:1});
 b.push({g:['qq'],L:{q:'q'},x:hx+1,y:hy+7,no:1});b.push({g:['qq'],L:{q:'q'},x:hx+12,y:hy+7,no:1});
 b.push({g:['.pp.','.pp.'],L:{p:'p'},x:hx+5,y:hy+6,ol:1});b.push({g:['k..k','.kk.'],L:{k:'k'},x:hx+5,y:hy+8,no:1});
 b.push({g:['nn....nn'],L:{n:['n','e','N']},x:X+4,y:Y+19-br});b.push({g:['nn......nn'],L:{n:['n','e','N']},x:X+2,y:23});
}}
};
