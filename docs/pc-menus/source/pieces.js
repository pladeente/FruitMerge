/* node pieces.js : writes ../kit/*.png (1 pixel = 1 cell, transparent, no text), ../kit/slices.json and ../kit/kit.css,
   then rebuilds a large copy of each stretchable piece from its nine parts and compares it with the kit's own drawing. */
const R=require('./rig'),fs=require('fs'),path=require('path'),OUT=path.join(__dirname,'../kit');fs.mkdirSync(OUT,{recursive:true});
const BT={main:'#f4bb4a',go:'#7bc950',daily:'#4cc9f0',run:'#b388eb',plain:'#523c80',dark:'#2e1f47',race:'#ff9a5c',coop:'#5fd0c4',challenge:'#b99af0',waiting:'#ff8fab',danger:'#f0705f'};
/* name, the size it is saved at, slices top right bottom left, how to draw it at any size (x,y,w,h), what it is */
const L=[
 ['window',32,44,[24,5,5,5],'pan(x,y,w,h,{hd:20,sh:0})','the window every page stands in, with its 20-cell head'],
 ['panel',16,16,[5,5,5,5],'pan(x,y,w,h,{sh:0})','a loose panel: profile, award to earn'],
 ['plate',16,16,[5,5,5,5],'plate(x,y,w,h)','a panel inside the window'],
 ['plate-head',24,32,[20,5,5,5],'plate(x,y,w,h,{hd:16})','a plate with a 16-cell head'],
 ['plate-chosen',16,16,[5,5,5,5],'plate(x,y,w,h,{ring:PC.cy})','the chosen run in Your runs'],
 ['run-card',16,16,[5,5,5,5],"pan(x,y,w,h,{fill:PC.vi,ring:'#d6bfff',sh:0})",'Continue run on the main menu'],
 ['well',12,12,[3,3,3,3],'well(x,y,w,h)','the dark box a list scrolls in'],
 ...Object.entries(BT).flatMap(([n,c])=>[['','n'],['-hover','h'],['-pressed','p']].map(([s,t])=>['button-'+n+s,20,16,[4,5,5,5],`btn('',x,y,w,h,'${c}',{st:'${t}'})`,`button face ${c}${s?', '+s.slice(1):''}`])),
 ['tab',24,18,[4,4,5,4],"tab0(x,y,w,h,{})",'a tab'],['tab-hover',24,18,[4,4,5,4],"tab0(x,y,w,h,{st:'h'})",'a tab, pointer over it'],['tab-pressed',24,18,[4,4,5,4],"tab0(x,y,w,h,{st:'p'})",'a tab, pressed'],['tab-on',24,18,[4,4,5,4],"tab0(x,y,w,h,{on:1})",'the open tab, 3 cells wider than the rest'],
 ['row',12,12,[3,3,3,3],'row(x,y,w,h,{})','a list row or a card'],['row-hover',12,12,[3,3,3,3],"row(x,y,w,h,{st:'h'})",'pointer over it'],['row-pressed',12,12,[3,3,3,3],"row(x,y,w,h,{st:'p'})",'pressed'],['row-selected',12,12,[3,3,3,3],'row(x,y,w,h,{on:1})','selected'],['row-you',12,12,[3,3,3,3],'row(x,y,w,h,{me:1})','your own row'],
 ['input',12,12,[3,3,3,3],"inp('',x,y,w,h)",'a text box'],['input-focus',12,12,[3,3,3,3],"well(x,y,w,h,{ring:PC.cy})",'a text box you are typing in'],
 ['drop-down',28,15,[4,15,5,4],"drop('','',x,y,w,h)",'Sort by, Show. Its arrow is part of the right edge, so the height stays 15'],
 ['choice-frame',12,12,[2,2,2,2],"sb(x,y,w,h,PC.k,1)",'behind the options of one setting'],['choice-off',12,12,[2,2,2,2],"bx(x,y,w,h,PC.hd)",'an option, 1 cell apart'],['choice-on',12,12,[2,2,3,2],"bx(x,y,w,h,PC.te);bx(x,y,w,1,mix(PC.te,'#ffffff',.45));bx(x,y+h-2,w,2,mix(PC.te,'#120a1f',.35))",'the chosen option'],
 ['scroll-track',6,12,[2,2,2,2],"sb(x,y,w,h,'#0d0716',0)",'6 wide'],['scroll-thumb',4,8,[2,1,1,1],"bx(x,y,w,h,'#6f58a3');bx(x,y,w,1,'#9a83cc')",'4 wide, 1 cell inside the track'],
 ['progress-track',12,5,[1,1,1,1],"sb(x,y,w,h,'#0d0716',0)",'5 high'],['progress-fill',10,3,[1,1,1,1],"bx(x,y,w,h,PC.te);bx(x,y,w,1,mix(PC.te,'#ffffff',.4))",'1 cell inside the track'],
 ['key',10,12,[2,2,4,2],"key0(x,y,w)",'a key cap, always 12 high, 10 wide or its text and 6'],['hint-bar',16,15,[4,4,4,4],"sb(x,y,w,h,PC.k,2)",'behind the keys, at 82%'],
 ['focus',36,36,[13,13,13,13],'focus(x+3,y+3,w-6,h-6)','the keyboard focus: 3 cells outside what it marks, the middle is empty'],
 ['tile-frame',28,28,[2,2,2,2],'tile0(x,y,w)','an item tile, 24 inside for its picture (Common)'],['tile-uncommon',28,28,[2,2,2,2],'tile0(x,y,w,1)','Uncommon'],['tile-rare',28,28,[2,2,2,2],'tile0(x,y,w,2)','Rare'],['tile-epic',28,28,[2,2,2,2],'tile0(x,y,w,3)','Epic'],['tile-legendary',28,28,[2,2,2,2],'tile0(x,y,w,4)','Legendary'],['tile-cursed',28,28,[2,2,2,2],'tile0(x,y,w,5)','RAR[5]'],['tile-7',28,28,[2,2,2,2],'tile0(x,y,w,6)','RAR[6]'],['tile-tool',28,28,[2,2,2,2],'tile0(x,y,w,0,PC.cy)','a tool'],['tile-not-met',28,28,[3,3,3,3],"tile0(x,y,w,1,0,1)",'not met yet, a ? goes in it (uncommon shown; its ring is the rarity colour at 55%)'],
 ['tick-box',13,13,null,"sb(x,y,w,h,PC.k,1);bx(x+1,y+1,w-2,h-2,PC.hd)",'empty tick box'],['tick-box-on',13,13,null,"sb(x,y,w,h,PC.k,1);bx(x+1,y+1,w-2,h-2,PC.te)",'ticked: the game\'s own check icon goes on it, 13 wide'],
 ['key-up',10,12,null,"key('↑',x,y)",'arrow key'],['key-down',10,12,null,"key('↓',x,y)",'arrow key'],['key-left',10,12,null,"key('←',x,y)",'arrow key'],['key-right',10,12,null,"key('→',x,y)",'arrow key'],
 ['pointer',8,11,null,'mouse(x,y)','the pointer in the pictures, for reference only'],['slider-knob',8,14,null,'sb(x,y,8,14,PC.k,1);bx(x+1,y+1,6,12,PC.cr)','the volume knob'],
 ['flag-new',22,10,[2,2,2,2],"sb(x,y,w,h,PC.k,1);sb(x+1,y+1,w-2,h-2,'#e63946',0)",'behind New! and the red counts'],
 ['chip',12,10,[2,2,2,2],"sb(x,y,w,h,CHC[1][0],1)",'behind a rarity word (Uncommon); the seven colours are in CHC, kit.js']];
R.ready((E,ev)=>{const{W}=E;const src=['kit.js','screens.js'].map(f=>fs.readFileSync(__dirname+'/'+f,'utf8')).join('\n')+`
 function tab0(x,y,w,h,o){const i=ico;ico=()=>{};try{tab('','x',x,y,w,h,o);}finally{ico=i;}}
 function key0(x,y,w){const k=keyW,t=tx;keyW=()=>w;tx=()=>{};try{key('.',x,y);}finally{keyW=k;tx=t;}}
 function tile0(x,y,n,r=0,col=0,un=0){const t=tx;tx=()=>{};try{tile(un?'':'a',x,y,{n,r,col:col||undefined,un,draw(){}});}finally{tx=t;}}`.replace(/^/,'');
 ev(fs.readFileSync(__dirname+'/sample.js','utf8'));ev(`window.UIR=(()=>{${src.replace('const keyW=','var keyW=')}\nreturn s=>eval(s);})()`);
 const draw=(code,w,h)=>{const m=8,c=E.createCanvas(512,256);W.__X=c.getContext('2d');ev(`UIR(${JSON.stringify('NT=0;begin(__X,512,256);{const x=8,y=8,w='+w+',h='+h+';'+code+'}')})`);const o=E.createCanvas(w,h);o.getContext('2d').drawImage(c,m,m,w,h,0,0,w,h);const all=c.getContext('2d').getImageData(0,0,512,256).data;let out=0;for(let y=0;y<256;y++)for(let x=0;x<512;x++)if(all[(y*512+x)*4+3]&&(x<m||y<m||x>=m+w||y>=m+h))out++;return[o,out];};
 const S={};let bad=0;for(const[n,w,h,sl,code,what]of L){const[c,out]=draw(code,w,h);if(out){console.log('SPILLS',n,out);bad++;}fs.writeFileSync(path.join(OUT,n+'.png'),c.toBuffer('image/png'));S[n]={w,h,...(sl?{slice:sl}:{}),what};
  if(sl){const fixed=/key$|drop-down|progress/.test(n)?h:h+37,tw=/scroll/.test(n)?w:w+51,th=/^tile/.test(n)?w+51:fixed,[big]=draw(code,tw,th),r=E.createCanvas(tw,th),x=r.getContext('2d');x.imageSmoothingEnabled=false;const[t,rr,b,l]=sl,X=[[0,l,0,l],[l,w-l-rr,l,tw-l-rr],[w-rr,rr,tw-rr,rr]],Y=[[0,t,0,t],[t,h-t-b,t,th-t-b],[h-b,b,th-b,b]];for(const[sx,sw,dx,dw]of X)for(const[sy,sh,dy,dh]of Y)if(sw>0&&sh>0)x.drawImage(c,sx,sy,sw,sh,dx,dy,dw,dh);const A=big.getContext('2d').getImageData(0,0,tw,th).data,B=x.getImageData(0,0,tw,th).data;let d=0;for(let i=0;i<A.length;i+=4)if(A[i+3]+B[i+3]&&(Math.abs(A[i]-B[i])>2||Math.abs(A[i+1]-B[i+1])>2||Math.abs(A[i+2]-B[i+2])>2||Math.abs(A[i+3]-B[i+3])>2))d++;if(d){console.log('DIFFERS',n,d);bad++;}}}
 fs.writeFileSync(path.join(OUT,'slices.json'),JSON.stringify(S,null,1).replace(/\[\s+(\d+),\s+(\d+),\s+(\d+),\s+(\d+)\s+\]/g,'[$1,$2,$3,$4]'));
 fs.writeFileSync(path.join(OUT,'kit.css'),'/* Written by source/pieces.js from slices.json. NOT TESTED in a browser: try one piece first.\n   --c is one cell in CSS pixels: set it on the menu\'s root (cell in screen pixels / devicePixelRatio). The slice is in the PNG\'s own pixels, the width in cells. */\n.pcm [class*="k-"]{border-style:solid;border-color:transparent;image-rendering:pixelated;box-sizing:border-box}\n'+L.filter(e=>e[3]).map(([n,,,s])=>`.pcm .k-${n}{border-width:${s.map(v=>`calc(var(--c)*${v})`).join(' ')};border-image:url(${n}.png) ${s.join(' ')} fill stretch}`).join('\n')+'\n');
 console.log(L.length,'pieces,',bad,'faults');process.exit();});
