/* ---------- The Collector's map (art/maps/collect-map.js, 18 Dec 2026): the grounds of a private museum at dusk, a domed gallery on the skyline, marble terraces and pillared walls, the lane lined with brass posts and red velvet ropes, statues on plinths, urns, a fossil skeleton and a lit display case.
 The Collector looms over the boss stop beside its relic arch, drawn by its own jar scene (FXS.B_collect) at its true size.
 The display case's gem pulses on a whole cycle, dust motes and moths turn on closed loops, swallows cross and wrap off the map: nothing visibly restarts. ---------- */
(function(){const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,stars,ridge,terraces,wall,lane,tufts,signs,clouds,boss,rock,bush,lamp,drift}=MK;
const C={sky:['#2a1e3e','#36244a','#442a54','#56305c','#6a3a60','#804660','#985460','#b0665e','#c47a5e'],
 cloud:['#a0606a','#804e60','#603e54','#463048'],dome:['#5a4a6a','#4a3c5a','#3a2e4a','#2a2038'],
 g1:['#6a8a5a','#5e7c50','#527046','#46623c','#3a5432'],g2:['#5e7c50','#527046','#46623c','#3a5432','#2e4628'],g3:['#7a7268','#6c645a','#5e564e','#504842','#423a36'],
 marble:['#e8e4dc','#d0cabe','#b4ac9e','#948c80','#706860'],path:['#d8cfc0','#c4baa8','#aea290','#948a78','#787060'],
 brass:['#ffd87a','#d8a840','#a87a24','#6e4e16'],velvet:['#c0304a','#8a1e34','#5a1020'],gem:['#b8fff0','#5ae0c8','#2aa090','#145a50'],glass:['#a8c8d8','#6a8ea0'],
 bone:['#f0e8d0','#c8bca0','#8e8470'],bark:['#5a4a3e','#3e3228','#2a2018'],leaf:['#5e8a4a','#4a7038','#365628','#24401a'],gold:['#ffd43b','#c89a1a'],
 swal:['#1a1a2a','#e8e4dc'],dust:['#fff0d0','#e0c8a0'],moth:['#d8d0b8','#8a826c'],cloth:['#862e9c','#702484','#5a1c6c','#421450']};
const sp=sprs();
/* the gallery's dome and pediment on the skyline */
function gallery(G,x){ob(G);const y=Math.round(mT(x+16))+1;rect(G,x,y-9,32,10,(i,j)=>j===0?C.dome[0]:i%5===2?C.dome[3]:C.dome[1]);for(let j=0;j<4;j++)for(let i=j;i<32-j;i++)px(G,x+i,y-10-j,j===3?C.dome[0]:C.dome[2]);
 for(let j=0;j<9;j++){const w=Math.round(Math.sqrt(81-j*j)*1.2);for(let i=-w;i<=w;i++)px(G,x+16+i,y-14-j,i<-w*.3?C.dome[0]:i>w*.4?C.dome[2]:C.dome[1]);}rect(G,x+16,y-25,1,3,C.dome[0]);ol(G);
 for(let k=0;k<3;k++)px(G,x+6+k*10,y-5,'#e8b070');}
/* a marble column, fluted, with base and capital, optionally broken off */
function column(G,x,y,h,broke){ob(G);rect(G,x-1,y,5,1,C.marble[3]);rect(G,x,y-h,3,h,(i,j)=>i===0?C.marble[1]:i===2?C.marble[3]:C.marble[2]);if(broke){px(G,x,y-h-1,C.marble[1]);px(G,x+2,y-h-2,C.marble[2]);px(G,x+2,y-h-1,C.marble[2]);}else rect(G,x-1,y-h-1,5,1,C.marble[0]);ol(G);}
/* a statue on a plinth: a robed figure, arm raised */
function statue(G,x,y){ob(G);rect(G,x-3,y-4,7,5,(i,j)=>j===0?C.marble[0]:i===0?C.marble[1]:i===6?C.marble[4]:C.marble[2]);ol(G);
 ob(G);grid(['..h..','..hh.','.bbb.','abbb.','.bbbc','.bbb.','.bbb.','bbbbb'],{h:C.marble[1],b:C.marble[2],a:C.marble[1],c:C.marble[3]},G,x-2,y-12);px(G,x-3,y-11,C.marble[1]);px(G,x-3,y-12,C.marble[1]);ol(G);}
/* an urn on a short pedestal */
function urn(G,x,y){ob(G);grid(['.ccc.','c...c','.ddd.','ddddd','deddd','.ddd.','..d..','.fff.'],{c:C.marble[2],d:C.marble[2],e:C.marble[0],f:C.marble[3]},G,x-2,y-7);ol(G);}
/* brass stanchions with a red velvet rope, both sides of the lane */
const STN=[];
function stanchions(G){const pts=[[30,56],[40,61],[52,62],[60,66],[58,78],[48,85],[38,89],[32,95],[34,130],[37,142]];for(const[x,y]of pts){if(mpd(x,y)<2.4)continue;STN.push([x,y]);ob(G);rect(G,x,y-4,1,5,C.brass[2]);px(G,x,y-5,C.brass[0]);rect(G,x-1,y+1,3,1,C.brass[3]);ol(G);}
 for(let k=0;k+1<STN.length;k++){const[a,b]=STN[k],[c,d]=STN[k+1];if(Math.hypot(c-a,d-b)>16)continue;const n=Math.max(Math.abs(c-a),Math.abs(d-b));for(let i=1;i<n;i++){const u=i/n,X=Math.round(a+(c-a)*u),Y=Math.round(b-3+(d-b)*u+Math.sin(u*Math.PI)*1.5);px(G,X,Y,C.velvet[i%3===0?0:1]);}}}
/* a fossil skeleton on a low stand: a long-necked beast */
function fossil(G,x,y){ob(G);rect(G,x,y,22,2,(i,j)=>j?C.marble[3]:C.marble[1]);ol(G);ob(G);
 grid(['....................bb','...................b.b','..................b...','.................b....','.......bbbbbbbbbb.....','..bbbbbrrrrrrrrrb.....','.b....bbbbbbbbbb......','b......l.l....l.l.....','.......l.l....l.l.....','......ll.ll..ll.ll....'],{b:C.bone[0],r:C.bone[2],l:C.bone[1]},G,x,y-10);ol(G);}
/* a glass display case on a cabinet, a gem inside */
function cas(G,x,y){ob(G);rect(G,x,y-4,10,5,(i,j)=>j===0?C.bark[0]:i===0?C.bark[0]:C.bark[1]);ol(G);ob(G);rect(G,x,y-11,10,7,(i,j)=>i===0||i===9||j===0?C.glass[1]:(i+j)%7===0?C.glass[0]:'#2a3440');ol(G);}
const CASE=[78,98];
function world(){const G=cg();sky(G,C.sky,{pw:1.2,lx:20,ly:30,lr:40,la:1.3});stars(G,8,['#c8a8c8','#fff0d8'],10);
 ridge(G,x=>3+vn(x/8,2)*2,C.dome,{lit:1});gallery(G,56);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:10,ny:5,tint:(x,y,z,col,v,d)=>z===5&&((x>>2)+(y>>1))%2===0&&v===2?C.g3[1]:null});
 wall(G,2,C.marble,{st:'block',moss:['#6a8a5a','#46623c']});wall(G,4,C.marble,{st:'block'});
 lane(G,{p:C.path,f:C.marble,st:'flag'});stanchions(G);
 /* the top terrace: a row of columns, one broken, statues and the fossil */
 column(G,66,50,12);column(G,74,51,12,1);statue(G,86,52);statue(G,10,48);fossil(G,64,56);urn(G,40,47);bush(G,22,40,3,C.leaf,2);
 /* the middle terrace: the display case, urns, a broken column, topiary */
 cas(G,...CASE);urn(G,92,98);urn(G,66,98);column(G,8,96,9,1);statue(G,20,86);bush(G,88,84,3,C.leaf,3);
 /* the floor */
 urn(G,6,130);column(G,4,150,8,1);
 return MK.cv(G);}
function fore(){const G=cg();urn(G,4,159);urn(G,92,159);return MK.cv(G);}
const sign=signs({post:C.brass,board:['#8a5a3a','#704630','#563424','#3e2418','#28160e'],cloth:C.cloth,
 orn:G=>{px(G,14,0,C.gem[0]);px(G,13,1,C.gem[1]);px(G,14,1,C.gem[0]);px(G,15,1,C.gem[2]);px(G,14,2,C.gem[2]);},
 born:G=>{px(G,16,3,C.gold[0]);px(G,17,4,C.gold[1]);px(G,16,5,C.gold[0]);}});
/* the Collector floats in a bank of mist (18 Dec): the jar stops his robe on the jar's floor, the mist hides that line, and his lantern and cage are drawn whole */
const CB=MK.bank(80,12,['#c8b8d8','#9a88b0','#6e5e88'],6),col=boss({id:'B_collect',box:[-12,18,110,94],at:[6,89],q:5,z:139,keep:[[20,30,80,80]],enc:{k:'fade',dur:1.8},lay:['bg','front'],n:34,hx:48,bk:1});
const SW=[['s...s','.sws.','..s..'],['.....','sswss','.....']];
MAPS.collect={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[0,6,1,0],[1,14,.8,50],[2,22,1.2,20]],C.cloud,sp,'coc');
  /* the gem in the case pulses, with a soft glow, on a whole 3 s cycle */
  {const f=Math.floor((t%3)*4)%12,s=f<6?f:12-f;b.push({k:'cg'+s,x:CASE[0]-3,y:CASE[1]-15,w:16,h:12,bk:1,cv:sp('cg'+s,16,12,G=>{for(let j=0;j<12;j++)for(let a=0;a<16;a++){const d=Math.hypot(a-8,(j-6)*1.3);if(d<7&&by(a,j)<(7-d)/7*(.15+s*.06))px(G,a,j,'#2a5a58');}})});
   b.push({k:'gm'+(s>3?1:0),x:CASE[0]+3,y:CASE[1]-8,w:4,h:4,cv:sp('gm'+(s>3?1:0),4,4,G=>{grid(['.ab.','abcd','.cd.','..d.'],{a:C.gem[0],b:C.gem[1],c:C.gem[2],d:C.gem[3]},G,0,0);if(s>3)px(G,1,0,'#fff');})});}
  /* swallows cross the evening sky and wrap */
  [[9,14,0],[11,22,40],[8,8,70]].forEach(([v,y,ph],i)=>{const x=drift(t,v,5,ph),fr=Math.floor(t*6+i)%2,Y=Math.round(y+Math.sin(t*1.4+i)*2);b.push({k:'sw'+fr,x,y:Y,w:5,h:3,cv:sp('sw'+fr,5,3,G=>grid(SW[fr],{s:C.swal[0],w:C.swal[1]},G,0,0))});});
  /* dust motes turn slowly in the lamplight of each terrace, on closed loops */
  for(let i=0;i<10;i++){const cx=10+hs(i,1)*76,cy=[40,82,122][i%3]+hs(i,2)*12,a=t*(.4+hs(i,3)*.4)+i,x=Math.round(cx+Math.cos(a)*4),y=Math.round(cy+Math.sin(a*1.3)*3);if(Math.sin(t*.9+i)>-.3)b.push({k:'dm'+(i%2),x,y,w:1,h:1,cv:sp('dm'+(i%2),1,1,G=>px(G,0,0,C.dust[i%2]))});}
  /* a moth worries the display case glass */
  {const a=t*2.4,x=Math.round(CASE[0]+5+Math.cos(a)*6),y=Math.round(CASE[1]-9+Math.sin(a*2)*3),fr=Math.floor(t*10)%2;b.push({k:'mt'+fr,x,y,w:3,h:2,cv:sp('mt'+fr,3,2,G=>grid(fr?['.m.','mbm']:['m.m','.b.'],{m:C.moth[0],b:C.moth[1]},G,0,0))});}
  {const f=col.frame(t);if(f){b.push(f);b.push({k:'cbk',x:10,y:133,w:80,h:12,cv:CB,z:141,bk:1});}}}};
})();
