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
function pkRen(parts,W=PKW,H=PKH){const N=W*H,col=new Array(N).fill(null),own=new Int16Array(N).fill(-1);
 parts.forEach((p,pi)=>{const R=p.g,L=p.L,X=Math.round(p.x),Y=Math.round(p.y),mine=[];
  for(let j=0;j<R.length;j++){const r=R[j];for(let i=0;i<r.length;i++){const ch=r[i],v=L[ch];if(v==null)continue;const x=X+i,y=Y+j;if(x<0||y<0||x>=W||y>=H)continue;let c=v;
   if(Array.isArray(v)){const S=(a,b)=>{const q=R[j+b];return!!q&&q[i+a]===ch;};c=(!S(0,1)||!S(1,0)||(p.d2&&!S(0,2)))?v[2]:(!S(0,-1)||!S(-1,0))?v[0]:v[1];}
   col[y*W+x]=c;own[y*W+x]=pi;mine.push(y*W+x);}}
  if(p.ol)for(const k of mine){const x=k%W,y=(k-x)/W;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X2=x+a,Y2=y+b;if(X2<0||Y2<0||X2>=W||Y2>=H)continue;const q=Y2*W+X2;if(own[q]>=0&&own[q]<pi&&!parts[own[q]].no)col[q]='k';}}});
 const out=col.slice();for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=y*W+x;if(own[k]>=0)continue;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X2=x+a,Y2=y+b;if(X2<0||Y2<0||X2>=W||Y2>=H)continue;const q=own[Y2*W+X2];if(q>=0&&!parts[q].no){out[k]='k';break;}}}
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');for(let k=0;k<N;k++){const v=out[k];if(!v)continue;c.fillStyle=v[0]==='#'?v:FXP[v]||'#f0f';c.fillRect(k%W,(k-k%W)/W,1,1);}return cv;}
/* the possums (redrawn after the user's photos): crouched on all fours, side on, big head turned to us, the tail hanging down from the rump and curling at the end. pkFl mirrors a finished list of parts left to right */
const pkFl=b=>b.map(p=>{const w=Math.max(...p.g.map(r=>r.length));return Object.assign({},p,{g:p.g.map(r=>[...(r+' '.repeat(w-r.length))].reverse().join('').replace(/ /g,'.')),x:PKW-Math.round(p.x)-w});});
function pkPos(b,o,t){const fr=Math.floor(t*12),{B,H,T,C,ear,tail,bl,br,et,nt}=o,Y=4+br;
 b.push({g:o.perch,L:o.pL,x:0,y:o.py,d2:1});
 b.push({g:tail,L:T,x:35,y:13+Y,d2:1,ol:1});
 b.push({g:pkO(22,14,'b'),L:B,x:13,y:7+Y,d2:1,ol:1});b.push({g:pkO(11,11,'b'),L:B,x:27,y:10+Y,d2:1,ol:1});
 b.push({g:pkO(8,8,'c'),L:C,x:12,y:13+Y,no:1});
 b.push({g:['ff.','fff'],L:{f:['f','F','N']},x:31,y:o.py-1,ol:1});
 for(const s of[0,1])b.push({g:ear,L:o.eL,x:s?14:2,y:(s&&et?1:0)+Y-3,ol:1});
 b.push({g:pkO(16,14,'h'),L:H,x:3,y:Y,d2:1,ol:1});
 b.push({g:pkO(8,5,'c'),L:C,x:7,y:8+Y,no:1});
 const E=bl?['...','kk.']:['wk','kk','kk'];b.push({g:E,L:{k:'k',w:'w'},x:6,y:5+Y,no:1});b.push({g:E,L:{k:'k',w:'w'},x:13,y:5+Y,no:1});
 b.push({g:['qq'],L:{q:'q'},x:4,y:9+Y,no:1});b.push({g:['qq'],L:{q:'q'},x:15,y:9+Y,no:1});
 b.push({g:['.pp.','pppp'],L:{p:'p'},x:9,y:8+Y-(nt?1:0),ol:1});b.push({g:['w'],L:{w:'w'},x:10,y:8+Y-(nt?1:0),no:1});b.push({g:['k..k','.kk.'],L:{k:'k'},x:9,y:10+Y,no:1});
 if(o.wh)b.push({g:['dd....','..d...','......','.dd...'],L:{d:'D'},x:0,y:8+Y,no:1});
 for(const x of[6,12])b.push({g:['.ff.','ffff','f.ff'],L:{f:['f','F','N']},x,y:o.py-2,ol:1});}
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
/* Brushtail Possum: grey, tall pointed ears with orange insides, a pink nose and whiskers, crouched on a sagging power line, its long tail hanging down, grey then black and bushy, curling at the tip. 4 s: sniffs with its whiskers, the bushy tail sways, an ear twitches, blinks */
bpos:{v:2,L:4,f(b,t){const fr=Math.floor(t*12),ts=t>1.6&&t<2.8?(fr%6<3?1:-1):0,o={B:{b:['s','d','D']},H:{h:['s','d','D']},C:{c:['w','c','s']},T:{s:['s','d','D'],t:['D','x','k']},eL:{e:['s','d','D'],F:'F'},
  ear:['..e..','.eee.','.eFe.','eeFee','eeFFe','eeeee'],wh:1,bl:t>=3.6&&t<3.75,br:fr%16<8?0:1,et:t>.9&&t<1.1,nt:(t>.3&&t<.7&&fr%2)||(t>3&&t<3.3&&fr%2),py:24};
 o.tail=['..sss.......','...ssss.....','....ssss....','.....ssss...','.....ssss...','......tttt..','.....ttttt..','.....tttttt.','.....tttttt.','.....tttttt.','.....tttttt.','.....tttttt.','......tttttt','......tttttt','....tttttt..','...ttttt....','.tttttt.....','tttt........','.tt.........'].map((r,j)=>j>6&&ts?(ts>0?'.'+r.slice(0,-1):r.slice(1)+'.'):r);
 const W=[];for(let j=0;j<6;j++){let r='';for(let x=0;x<48;x++){const y=Math.round(2*Math.sin(Math.PI*x/47));r+=j===y?'v':j===y+1?'w':'.';}W.push(r);}o.perch=W;o.pL={w:'x',v:'D'};
 const p=[];pkPos(p,o,t);for(const q of pkFl(p))b.push(q);
}},
/* Ringtail Possum: rusty head and arms, a darker brown body and a cream chest, round ears, big round dark eyes, crouched along a pale gum branch, its tail hanging down and curling into a white ring at the tip. 4 s: breathes, the tail ring curls tighter and opens, an ear twitches, it sniffs, blinks */
rpos:{v:2,L:4,f(b,t){const fr=Math.floor(t*12),cu=t>1.2&&t<2.4,o={B:{b:['n','e','N']},H:{h:['E','n','N']},C:{c:['w','c','s']},T:{n:['n','e','N'],w:['w','c','s']},eL:{e:['n','e','N'],p:'p'},
  ear:['.eeee.','eeeeee','eppppe','eppppe','eeeeee','.eeee.'],ring:1,bl:t>=3.5&&t<3.65,br:fr%16<8?0:1,et:t>2.8&&t<3,nt:t>.4&&t<.8&&fr%2,py:24};
 o.tail=['..nnn.......','...nnnn.....','....nnnn....','.....nnnn...','.....nnnn...','......nnnn..','......nnn...','.....nnnn...','....nnnn....','...nnnn.....','..wwww......'].concat(cu?['.ww..ww.....','ww....w.....','ww...ww.....','.wwwww......']:['.ww...ww....','ww.....ww...','ww.....ww...','ww....ww....','.wwwwww.....']);
 const Br=[];for(let j=0;j<8;j++){let r='';for(let x=0;x<48;x++){const y=Math.round(x*3/47);r+=j>=y&&j<y+3?'s':'.';}Br.push(r);}o.perch=Br;o.pL={s:['s','d','D']};
 pkPos(b,o,t);for(const[x,y]of[[3,25],[20,26],[40,27]])b.push({g:['d'],L:{d:'d'},x,y,no:1});b.push({g:['.g','gg','g.'],L:{g:['l','g','G']},x:44,y:23});
}},
/* v1.169 the birds' portraits (hand-built from ovals and small grids like the possums). pkBr: a gum branch from x0 to x1 sloping dy, with leaves. Cockatoo: on a branch, blinks, then headbangs (head up with the crest fanned, head thrown down with the crest flung forward, 6 fps) and settles. Lorikeets: two on a branch preen, then squabble (wings up, hopping, a feather drifts). Falcon: on a rock ledge, looks about, rouses its feathers and half opens its wings. Currawong: on a post, its yellow eye blinking, gives a rolling call (beak open and shut, sound arcs). Whipbird: hidden in ferns, pops up and cracks (beak open, tail flicked up, the white whip line flashes), then ducks back. Bell Miner: on a gum twig, sings notes, a little bell chimes, hops along */
pkBr(b,y0,dy){const g=[];for(let j=0;j<4+Math.abs(dy);j++){let r='';for(let x=0;x<48;x++){const y=Math.round(x*dy/47);r+=j>=y&&j<y+3?'e':'.';}g.push(r);}b.push({g,L:{e:['E','e','N']},x:0,y:y0,d2:1});for(const[x,y,f]of[[3,-3,0],[40,dy-4,1],[44,dy-1,0]])b.push({g:f?['.gg','ggg','gg.']:['gg.','ggg','.gg'],L:{g:['l','g','G']},x,y:y0+y});},
ckt:{v:2,L:4,f(b,t){const fr=Math.floor(t*12),hb=t>1.4&&t<3.4,ph=hb?Math.floor(t*6)%2:0,bl=t>=1&&t<1.12,up=hb&&!ph||t>=3.4&&t<3.7,dn=hb&&ph,X=12,Y=6;
 PZB.pkBr(b,30,-2);
 b.push({g:['ss','sss','.sss','..ss','..sss','...ss'],L:{s:['w','s','d']},x:X+20,y:Y+20,ol:1});
 b.push({g:pkO(16,19,'w'),L:{w:['w','w','s']},x:X+8,y:Y+8,d2:1,ol:1});b.push({g:['.wwww','wwwwww','wwwwww','wwwwww','.wwwww','.wwwww','..wwww','..wwww','...www','...www','....ww','....ww'].map(r=>r.replace(/a/g,'w')),L:{w:['w','s','d']},x:X+15,y:Y+10,ol:1});
 for(const x of[X+11,X+16])b.push({g:['D.D','DDD'],L:{D:'D'},x,y:Y+25,no:1});
 const hx=X+1+(dn?-2:0),hy=Y+1+(dn?4:up?-1:0);
 b.push({g:up||hb?['.yy.......','yyyy..y...','..yyy.yy..','...yyyyyy.','....yyyyy.','.....yyy..']:dn?[]:[],L:{y:['h','y','Y']},x:hx+3,y:hy-5,ol:1});
 if(dn)b.push({g:['yy.......','.yyy.....','..yyyy...','...yyyyy.'],L:{y:['h','y','Y']},x:hx-4,y:hy-1,ol:1});
 if(!hb&&!up)b.push({g:['...yy','.yyy.','yyy..'],L:{y:['h','y','Y']},x:hx+7,y:hy-2,ol:1});
 b.push({g:pkO(13,12,'w'),L:{w:['w','w','s']},x:hx,y:hy,d2:1,ol:1});
 b.push({g:['jjjj','j..j','jjjj'],L:{j:'j'},x:hx+2,y:hy+3,no:1});b.push({g:bl?['..','kk']:['wk','kk'],L:{k:'k',w:'w'},x:hx+3,y:hy+4,no:1});
 b.push({g:['..DDD','.dDDDD','dDDDD.','DDDD..','.DD...','..D...'],L:{D:'D',d:'d'},x:hx-4,y:hy+5,ol:1});b.push({g:['pp'],L:{p:'p'},x:hx+5,y:hy+8,no:1});
 if(dn&&fr%2)for(const[i,j]of[[-4,-3],[-6,2],[14,-4]])b.push({g:['w'],L:{w:'h'},x:hx+i,y:hy+j,no:1});
}},
lori:{v:2,L:4,f(b,t){const sq=t>1.5&&t<3.1,fr=Math.floor(t*8),pr=t<1.2&&t>.5;PZB.pkBr(b,26,2);
 const bird=(x,y,f,wu,hop,bl)=>{const P=[];y-=hop;P.push({g:['gg','ggg','.ggg','..gg','..ggg','...gg'],L:{g:['g','G','H']},x:x+11,y:y+13,ol:1});P.push({g:pkO(11,13,'g'),L:{g:['l','g','G']},x:x+4,y:y+5,d2:1,ol:1});P.push({g:pkO(6,6,'o'),L:{o:['y','o','r']},x:x+4,y:y+9,no:1});P.push({g:['bbb','.bb'],L:{b:'b'},x:x+6,y:y+15,no:1});
  P.push({g:wu?['..gg','.ggg','gggg','ggg.','gg..']:pkO(6,9,'g'),L:{g:['l','g','H']},x:x+(wu?10:9),y:y+(wu?0:7),ol:1});
  P.push({g:pkO(9,8,'B'),L:{B:['b','B','V']},x:x+1,y:y,d2:1,ol:1});P.push({g:['kk','kw'].map(r=>r),L:{k:'k',w:bl?'k':'o'},x:x+3,y:y+3,no:1});P.push({g:['rr','rrr','Rr.'],L:{r:'r',R:'R'},x:x-1,y:y+4,ol:1});
  P.push({g:['D.D'],L:{D:'D'},x:x+6,y:y+18,no:1});return f?P.map(p=>Object.assign({},p,{g:p.g.map(r=>[...r].reverse().join('')),x:2*x+15-p.x-Math.max(...p.g.map(r=>r.length))})):P;};
 const h1=sq&&fr%2?2:0,h2=sq&&fr%2===0?2:0;b.push(...bird(sq?10:8,8,1,sq&&fr%2===0,h1,t>3.5&&t<3.62));b.push(...bird(sq?22:26,10,0,sq&&fr%2,h2,t>2.2&&t<2.32&&!sq));
 if(pr)b.push({g:['k'],L:{k:'k'},x:12,y:15,no:1});if(sq){const u=(t-1.5)/1.6;b.push({g:['.g','gg','g.'],L:{g:['l','g','G']},x:20+Math.round(Math.sin(u*9)*3),y:4+Math.round(u*14),no:1});}
}},
falc:{v:2,L:4,f(b,t){const lk=t>.8&&t<1.8,ro=t>2.2&&t<2.9,wo=t>2.4&&t<2.8,bl=t>3.3&&t<3.42,X=13,Y=4+(ro?1:0);
 b.push({g:['....dddddddddddddddddddddddddd....','..dddddddddddddddddddddddddddddd..','dddddddddddddddddddddddddddddddddd'].concat(Array(5).fill('d'.repeat(34))),L:{d:['s','d','D']},x:7,y:28,d2:1});
 b.push({g:['UU','UUU','.UUU','.UUU','..UU'],L:{U:['u','U','x']},x:X+15,y:Y+20,ol:1});
 b.push({g:pkO(12,19,'c'),L:{c:['c','f','F']},x:X+5,y:Y+7,d2:1,ol:1});for(let j=0;j<6;j++)b.push({g:j%2?['D.D.D']:['.D.D.'],L:{D:'D'},x:X+7,y:Y+12+j*2,no:1});
 b.push({g:wo?['..UUUU','.UUUUUU','UUUUUUUU','UUUUUUU.','UUUUUU..','.UUUU...']:['.UUU.','UUUUU','UUUUUU','UUUUUU','UUUUUU','UUUUUU','.UUUUU','.UUUUU','.UUUUU','..UUUU','..UUUU','..UUUU','...UUU','...UUU','....UU','....UU','.....U','.....U'],L:{U:['u','U','x']},x:X+(wo?14:12),y:Y+(wo?5:8),ol:1});
 for(const x of[X+8,X+12])b.push({g:['y.y','yyy'],L:{y:'y'},x,y:27,no:1});
 const hx=X+3+(lk?-1:0),hy=Y;b.push({g:pkO(12,11,'D'),L:{D:['U','D','x']},x:hx,y:hy,d2:1,ol:1});b.push({g:['ww','www','ww.'],L:{w:'w'},x:hx+2,y:hy+7,no:1});b.push({g:['xx','xx','xx','.x'],L:{x:'x'},x:hx+5,y:hy+6,no:1});
 b.push({g:['yyy','y.y','yyy'],L:{y:'y'},x:hx+2,y:hy+3,no:1});b.push({g:[bl?'k':'k'],L:{k:bl?'y':'k'},x:hx+3,y:hy+4,no:1});
 b.push({g:['.yy','yDD','.Dk'],L:{y:'y',D:'D',k:'k'},x:hx-2,y:hy+4,ol:1});
}},
curr:{v:2,L:4,f(b,t){const ca=t>1.6&&t<3.2,op=ca&&Math.floor(t*8)%2,bl=t>.9&&t<1.02||t>3.6&&t<3.72,X=12,Y=4-(ca?1:0);
 b.push({g:Array(12).fill('eeeeee'),L:{e:['E','e','N']},x:21,y:24,d2:1});b.push({g:['eeeeeeeeee'],L:{e:['E','e','N']},x:19,y:23,ol:1});
 b.push({g:['xx','xxx','.xxx','.xww','..ww','..xw'],L:{x:['D','x','k'],w:'w'},x:X+18,y:Y+16,ol:1});
 b.push({g:pkO(14,17,'x'),L:{x:['D','x','k']},x:X+7,y:Y+6,d2:1,ol:1});b.push({g:pkO(8,13,'x'),L:{x:['D','x','k']},x:X+13,y:Y+8,ol:1});b.push({g:['ww','ww'],L:{w:'w'},x:X+15,y:Y+14,no:1});
 for(const x of[X+10,X+14])b.push({g:['D.D','DDD'],L:{D:'D'},x,y:21,no:1});
 const hx=X+3,hy=Y;b.push({g:pkO(12,11,'x'),L:{x:['D','x','k']},x:hx,y:hy,d2:1,ol:1});b.push({g:['yy','yk'],L:{y:'y',k:'k'},x:hx+3,y:hy+3,no:1});if(bl)b.push({g:['xx','xx'],L:{x:'x'},x:hx+3,y:hy+3,no:1});
 b.push({g:op?['...kkkk','kkkkkkk','.......','...kkkk','..kkkkk']:['....kkk','.kkkkkk','kkkkkkk','..kkkkk'],L:{k:'k'},x:hx-6,y:hy+(op?2:3),ol:1});b.push({g:['ddd'],L:{d:'D'},x:hx-3,y:hy+(op?3:4),no:1});
 if(ca){const u=(t-1.6)%.5/.5;for(let k=0;k<3;k++){const r=3+((u+k/3)%1)*12;for(let a=-2;a<=2;a++){const x=Math.round(hx-6-Math.cos(a*.35)*r),y=Math.round(hy+4+Math.sin(a*.35)*r);if(x>=0)b.push({g:['w'],L:{w:'w'},x,y,no:1});}}}
}},
whip:{v:2,L:4,f(b,t){const up=t>.8&&t<3.4,cr=t>1.9&&t<2.3,fr=Math.floor(t*12),Y=up?(t<1?Math.round((1-(t-.8)/.2)*8):t>3.2?Math.round((t-3.2)/.2*8):0):8,X=14;
 const fern=(x,y,f)=>{const g=['......g......','.....gG...g..','..g.gGg..gG..','..gGgG..gG...','g..gGGgGG..g.','gG..gGGG..gG.','.gGgGGGGgGG..','..gGGGGGGG...'];b.push({g:f?pkR(g):g,L:{g:'g',G:'H'},x,y,no:1});};
 fern(0,22,0);fern(34,21,1);b.push({g:['G'.repeat(48),'G'.repeat(48)].concat(Array(4).fill('H'.repeat(48))),L:{G:'G',H:'H'},x:0,y:30,no:1});
 b.push({g:cr?['........gg','......ggg.','....gggg..','..gggg....','gggg......']:['ggg.......','gggggg....','.ggggggggg','....gggggg'],L:{g:['g','G','H']},x:X+16,y:Y+(cr?5:12),ol:1});
 b.push({g:pkO(16,11,'g'),L:{g:['g','G','H']},x:X+5,y:Y+10,d2:1,ol:1});b.push({g:['.H..H.','..H..H','...H..'],L:{H:'H'},x:X+12,y:Y+14,no:1});
 const hx=X+1,hy=Y+2;b.push({g:['..x..','.xxx.','xxxxx'],L:{x:'x'},x:hx+4,y:hy-3,ol:1});b.push({g:pkO(11,10,'x'),L:{x:['D','x','k']},x:hx,y:hy,d2:1,ol:1});b.push({g:['ww','www','.ww'],L:{w:'w'},x:hx+5,y:hy+5,no:1});b.push({g:['wk','kk'],L:{w:'w',k:'k'},x:hx+3,y:hy+3,no:1});
 b.push({g:cr?['kk..','.k..','....','.k..','kk..']:['kkk.','..kk'],L:{k:'k'},x:hx-3,y:hy+(cr?3:5),ol:1});
 fern(8,24,0);fern(24,25,1);
 if(cr)for(let x=0;x<14;x++)b.push({g:['w'],L:{w:'w'},x:hx-4-x*1,y:hy+4+Math.round(Math.sin(x*1.3+fr)*2),no:1});
}},
bmin:{v:2,L:4,f(b,t){const sg=t>1.4&&t<2.7,op=sg&&Math.floor(t*8)%2,hop=t>3.1&&t<3.4?2:0,hx0=t>3.25?2:0,bl=t>.7&&t<.82,X=14+hx0,Y=8-hop;
 PZB.pkBr(b,27,-3);b.push({g:['....kk..','...kyyk.','..kyhyYk','..kyhyYk','.kyhyyyYk','.kkkkkkkk','....kYk..'],L:{k:'k',y:'y',h:'h',Y:'Y'},x:38,y:4+(sg&&Math.floor(t*8)%2?1:0),no:1});b.push({g:['N','N','N','N'],L:{N:'N'},x:42,y:0,no:1});
 b.push({g:['gg','ggg','.ggg','..gg'],L:{g:['g','G','H']},x:X+13,y:Y+12,ol:1});b.push({g:pkO(13,12,'g'),L:{g:['l','g','G']},x:X+3,y:Y+5,d2:1,ol:1});b.push({g:['aaa..','aaaa.','aaaaa','.aaaa','..aaa','...aa'].map(r=>r.replace(/a/g,'g')),L:{g:['l','g','G']},x:X+9,y:Y+7,ol:1});
 for(const x of[X+6,X+9])b.push({g:['D.D','DDD'],L:{D:'D'},x,y:Y+16,no:1});
 const hx=X,hy=Y;b.push({g:pkO(10,9,'l'),L:{l:['h','l','g']},x:hx,y:hy,d2:1,ol:1});b.push({g:['AA','A.'],L:{A:'A'},x:hx+6,y:hy+3,no:1});b.push({g:bl?['..','kk']:['wk','kk'],L:{w:'w',k:'k'},x:hx+3,y:hy+3,no:1});b.push({g:['kk'],L:{k:'k'},x:hx+1,y:hy+4,no:1});
 b.push({g:op?['yy.','...','yy.']:['yyy','.yy'],L:{y:'y'},x:hx-3,y:hy+(op?3:4),ol:1});
 if(sg){const u=(t-1.4)/1.3;for(let k=0;k<2;k++){const v=(u*2+k*.5)%1,x=Math.round(hx-4-v*4+k*2),y=Math.round(hy-1-v*8);if(y>=0)b.push({g:['.kk','.k.','kk.','kk.'],L:{k:'k'},x,y,no:1});}}
}}
};
