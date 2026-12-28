/* The second set of curses (v1.257, the user, 28 Dec: a rule for each fruit pest and soil trouble on their list, using what was added to the game since the first curses). Creatures only, in the same shape as CUM in curses.js: left hand ones face right, right hand ones face left, both towards the pile. Rules: CUR (rogue.js), cuGen, cuDrop, cuTurn (engine.js) */
Object.assign(CUPL,{l:'#54402f',n:'#8f7252',p:'#cbb085',q:'#f2e2bd', /* tan */
 r:'#33421a',s:'#5f8426',u:'#9cc235',v:'#def08a'}); /* olive */
/* moves a finished drawing */
function cuSh(m,dx,dy){const q=new Map();for(const[k,c]of m){const[x,y]=k.split(',').map(Number);q.set((x+dx)+','+(y+dy),c);}return q;}
Object.assign(CUM,{
 /* Aphids: a fat green aphid, its rear in the air with the two little pipes, sucking sap through a straw. It flicks a drop of honeydew */
 aphid:{at:[-7,-9],dust:['#ffc020','#ffe870','#9cc235'],bit:['98','87'],
  mk(p){const o=gpN(),a=p==='a',r=p==='r';
   cuS(o,-8,-3,['..s...s...s.','.s...s....s.','s...s.....s.']);
   cuS(o,-9,-11,['...uvvu...','.uvvvvuuu.','uvvvuuuuss','uvvuuuusss','uuuuuuusss','suuuuussss','.sssssrrr.','..rrrrrr..'],1);
   for(const x of[-7,-3])cuS(o,x,-13,r||a?['p','p','s']:['.','p','s'],1);
   cuS(o,-6,-7,['s'],0);cuS(o,-4,-9,['s'],0);cuS(o,-2,-7,['r'],0);
   cuS(o,1,-15,['s....s','.s..s.','.s..s.','.s..s.']);
   cuS(o,0,-11,['.vvvuu.','vvvuuus','vvuuuus','uuuuuss','uuuusss','.sssss.'],1);
   if(p==='b')cuS(o,1,-8,['rr.rr']);else cuS(o,1,-9,p==='l'?['kw.kw','kw.kw']:['wk.wk','wk.wk']);
   if(a)cuS(o,2,-6,['kkk','.t.'],0);else{cuS(o,2,-6,['rr'],0);cuS(o,5,-6,['p','p','p','n','n'],1);}
   if(r)cuS(o,-12,-10,['.98.','9888','8887','.77.'],1);else if(!a)cuS(o,-11,-8,['98','87'],1);return cuSh(o.m,2,0);}},
 /* Ants: a red ant with a crumb of cake. It lifts the crumb over its head to call the others */
 ants:{at:[0,0],dust:['#a8401c','#e06a28','#cbb085'],turn:1,
  mk(p){const o=gpN(),a=p==='a',up=a||p==='r';
   cuS(o,-7,-3,['..L...L..L','.L...L...L','L....L....L']);
   cuS(o,-10,-9,['..MNM.','.MNNMM','LMNMML','LMMMLL','LLLLLK','.LLKK.'],1);
   cuS(o,-4,-6,['ML.','LLM','.KL'],0);
   cuS(o,-2,-7,['.MM','MML','LLK','.KK'],1);
   cuS(o,1,-15,['L....L','.L..L.','.L..L.']);
   cuS(o,-1,-12,['.MNNM..','MNNMMML','MNMMMLL','MMMMMLL','LMMMLLK','.LLLLK.'],1);
   if(p==='b')cuS(o,0,-9,['KK.KK']);else cuS(o,0,-10,p==='l'?['kw.kw','kw.kw']:['wk.wk','wk.wk']);
   cuS(o,1,-7,a?['kkkk']:['k..k']);
   if(up){cuS(o,-4,-13,['K','K','K','K']);cuS(o,-7,-17,['.qqp.','qqWpp','pqppn','.pnn.'],1);}
   else{cuS(o,3,-5,['KKK'],0);cuS(o,5,-6,['.qp','qpp','pnn'],1);}return o.m;}},
 /* Spider Mites: a round red mite with its two dark spots and eight thin legs. It spits a tuft of web that dries the fruit out */
 mites:{at:[4,-6],dust:['#ffffff','#cac8d4','#dc3a38'],bit:['W.W','.W.','W.W'],
  mk(p){const o=gpN(),a=p==='a',r=p==='r',u=r||a;
   const L=u?[[-9,-12,['b..','.b.','..b']],[-9,-8,['bb.','..b']],[-9,-4,['.bb','b..']],[-6,-2,['.b','b.']]]:[[-9,-9,['.bb','b..','b..']],[-9,-5,['.bb','b..','b..']],[-6,-2,['.b','b.']]],
    R=u?[[7,-12,['..b','.b.','b..']],[7,-8,['.bb','b..']],[7,-4,['bb.','..b']],[5,-2,['b.','.b']]]:[[7,-9,['bb.','..b','..b']],[7,-5,['bb.','..b','..b']],[5,-2,['b.','.b']]];
   for(const q of[...L,...R])cuS(o,...q);
   cuS(o,-6,-12,['....cddc....','..ccdeddcc..','.ccdeddcccc.','.cdddcccccb.','ccdccccccccb','caacccccaacb','caaccccccaab','ccccccccccbb','.ccccccccbb.','..bbccccbb..','...bbbbbb...'],1);
   if(p==='b')cuS(o,-3,-7,['aa..aa']);else cuS(o,-3,-8,p==='l'?['kw..kw','kw..kw']:['wk..wk','wk..wk']);
   cuS(o,-2,-5,r?['kkkkk','Wk.kW']:a?['.kkk.','.kkk.']:['kkkkk','W...W'],0);return o.m;}},
 /* Slugs and Snails: a snail with its eyes on stalks, sliding along the twig on its own slime */
 slugs:{at:[7,-7],dust:['#def08a','#9cc235','#f2e2bd'],bit:['vu','us'],
  mk(p){const o=gpN(),a=p==='a',r=p==='r',u=r||a?1:0;
   const st=(x,h)=>{if(p==='b')return cuS(o,x,-8,['q','p']);for(let j=0;j<h;j++)cuS(o,x,-7-j,['p']);cuS(o,x-1,-9-h,['WWW',p==='l'?'kWW':'WkW','WWW']);};
   cuS(o,-10,-2,['nppppppppppppppp.','lnnnnnnnnnnnnnnnnl']);
   st(2,2+u);st(8,2+u);
   cuS(o,1,-7,['..qqqpp.','.qqqpppn','.qqppppn','qqpppppn','.ppppppn'],1);
   cuS(o,4,-5,a?['kkk','kkk','.t.']:r?['kkkk']:['k...k','.kkk.']);
   cuS(o,-10,-12,['...JJJI...','..JqJIIIH.','.JJIIHHIIH','.JIHGGGHIH','JJHGJJIGHH','JIHGJIGGHG','IIHHGGHHHG','.IIHHHHHG.','.HIIIHHGG.','..GGGGGG..'],1);return cuSh(o.m,1,0);}},
 /* Mealybugs: a woolly white bug with a waxy fringe and a pink face. It puffs a tuft of its wool */
 mealy:{at:[6,-6],dust:['#ffffff','#cac8d4','#f2e2bd'],bit:['.WW','WWj','.jj'],
  mk(p){const o=gpN(),a=p==='a',r=p==='r',u=r||a?1:0;
   cuS(o,-7,-3,['j...j...j...j','i...i...i...i','.i...i.i...i.']);
   cuS(o,-8,-12-u,['....WWW..WWW....','..WWWWWWWWWWWj..','.WWWWWjWWWWWWjj.','WWWWWWWWWWWWWWjj','WWjWWWWWWWWWWWjj','WWWWWWWWWWWWWjji','WWWWjWWWWWWWjjji','jWWWWWWWWWWWjjji','.jjWWjjjWWjjjii.','..jjjjj.jjjiii..'],1);
   cuS(o,-2,-10-u,['.QRRRQ.','QRSRRRQ','QRRRRRP','QRRRRQP','QQRRQQP','.PQQPP.'],1);
   if(p==='b')cuS(o,-1,-7-u,['OO.OO']);else cuS(o,-1,-8-u,p==='l'?['kW.kW','kW.kW']:['Wk.Wk','Wk.Wk']);
   cuS(o,0,-6-u,a?['kkk','.k.']:r?['kkk']:['.OO.'],0);
   cuS(o,-3,-14-u,['i.....i','.i...i.'],1);
   if(r){cuS(o,-9,-9,['.W','Wj','.j'],1);cuS(o,8,-9,['W.','jW','i.'],1);}return o.m;}},
 /* Scale: a domed brown shell like a limpet, stuck to the twig, with two eyes in the dark under its rim. It lifts the shell and flicks off a flake */
 scale:{at:[5,-4],dust:['#c98a44','#96562a','#eebf78'],bit:['JI','HG'],
  mk(p){const o=gpN(),a=p==='a',r=p==='r',y=a?-14:r?-12:-11;
   if(r||a)cuS(o,-5,y+7,a?['kkkkkkkkkk','kkkkkkkkkk','kkkkkkkkkk','.p......p.','.n......n.','.n......n.','nn......nn']:['kkkkkkkkkk','kkkkkkkkkk','kkkkkkkkkk','.p......p.','nn......nn']);
   else cuS(o,-6,-4,['kkkkkkkkkkkk','kkkkkkkkkkkk','kkkkkkkkkkkk','lnnpnnnpnnnl']);
      cuS(o,-8,y,['......JJJ.......','....JJqqJJI.....','...JqJJIJIIHH...','..JJJIIJIIHHHH..','.JIIJJIIIHHIHHG.','.IIIIIHHHIIHHGG.','IHHIIIIIIHHHGGGG','GGHHHHHHHHHGGGGF'],1);
   cuS(o,-4,y+4,['H...H..G'],0);if(p==='b')cuS(o,-3,y+9,['HH..HH']);else cuS(o,-3,y+8,p==='l'?['oy..oy','ky..ky']:['yo..yo','yk..yk']);if(a)cuS(o,-1,y+10,['WW'],0);return o.m;}},
 /* Citrus Leafminer: a pale grub in the middle of a leaf, with the silver trail it has eaten behind it. It chews along and spits a shard */
 miner:{at:[7,-7],dust:['#b0ecfc','#ffffff','#86cf4a'],bit:['WX','XV'],
  mk(p){const o=gpN(),a=p==='a',r=p==='r';
   cuS(o,-6,-3,['B..','CB.','.BA']);
   cuS(o,-8,-16,['...........DDE','.......CCDDDED','.....CDDDDDEDD','...CDDDDDDEDDC','..CDDDDDDEDDDC','.CDDDDDDEDDDCC','.DDDDDDEDDDDCB','CDDDDDEDDDDCCB','CDDDDEDDDDDCCB','CDDDEDDDDDCCB.','DDDEDDDDCCCB..','CDEDDDCCCBB...','.CCCCCCBB.....'],1);
   cuS(o,-7,-13,['........X...','......WX.X..','.....W...W..','.....W..W...','......WW....','.WW.........','W..W........','X..WW.......','X...........'],0);
   cuS(o,-1,-7,['.vu','vvu','uus'],1);
   cuS(o,1,-9,['.vqqv..','vqqqvvu','qqqqvvu','vqqvvuu','vvvvuus','.uuuus.'],1);
   if(p==='b')cuS(o,2,-6,['ss.ss']);else cuS(o,2,-7,p==='l'?['kW.kW','kW.kW']:['Wk.Wk','Wk.Wk']);
   cuS(o,3,-5,a?['kkk','kkk']:r?['kkk','W.W']:['.kk'],0);return o.m;}},
 /* Earwigs: a brown earwig that curls its tail over its head like a scorpion, pincers first. It snips */
 earw:{at:[-1,-16],dust:['#96562a','#c98a44','#5e7d24'],bit:['H.H','G.G','.F.'],
  mk(p){const o=gpN(),a=p==='a',r=p==='r',u=r||a;
   cuS(o,-7,-3,['.p...p...p..','p...p...p...','p...p...p...']);
   if(u){cuS(o,-9,-7,['.HIII','HIIHH','HHHGG','.GGG.'],1);cuS(o,-10,-10,['HII.','HHIG','GHHG','.GG.'],1);cuS(o,-9,-13,['.HII','HIHG','GHHG','.GG.'],1);cuS(o,-7,-15,['HII','IHG','GGG'],1);
    cuS(o,-5,-19,a?['.pp..','p..pp','n.pp.','nnn..']:['.pp..','p..p.','n....','nnppp'],1);}
   else{cuS(o,-8,-14,['.p.p.','p...p','p..pn','.p.n.','.nnn.'],1);cuS(o,-8,-9,['.HII','HIIH','HIHG','GHGG','.GG.'],1);cuS(o,-5,-8,['HIII','IHIH','HHHG','GGGF'],1);}
   cuS(o,-3,-8,['HIII.','IIHHG','HHHGG','.GGF.'],1);
   cuS(o,1,-15,['p....p','.n..n.','.n..n.','.n..n.']);
   cuS(o,0,-11,['.JIII.','JIIIHH','IIIIHH','IIIHHG','HHHHGG','.GGGF.'],1);
   if(p==='b')cuS(o,1,-8,['FF.FF']);else cuS(o,1,-9,p==='l'?['kw.kw','kw.kw']:['wk.wk','wk.wk']);
   cuS(o,2,-6,a?['kkk']:['k.k'],0);return o.m;}},
 /* Queensland Fruit Fly: a wasp-coloured fly with yellow shoulders, red eyes and clear wings. It rubs its hands, then stings with its tail */
 qfly:{at:[6,-6],dust:['#ffd43b','#c0d860','#5e7d24'],bit:['b.','bk','.b'],
  mk(p){const o=gpN(),a=p==='a',r=p==='r',u=r||a?1:0;
   cuS(o,-6,-3,['K...K...K.','.K...K...K','K...K...K.']);
   if(u){cuS(o,-9,-17,['.XXX...','XWWXX..','XWXXXV.','XXXXVXV','.XXVXXV','..XXXV.','...VV..'],1);cuS(o,-1,-18,['...XXX.','.XXWWXX','XVXXWXX','XXVXXXV','.XXXVV.','..VV...'],1);}
   else cuS(o,-10,-13,['..XXXXX...','.XWWXXVXX.','XWWXXXXVXX','XXXXVXXXXX','.VVXXXXVV.','...VVVV...'],1);
   cuS(o,-9,-8,['..yHHH..','.HyHGHy.','HGyHGHyH','GFGyGFyG','.FGyFGG.','...FF...'],1);
   cuS(o,-3,-10,['.yHHH.','yyHHGy','HHHGyy','HHGGGy','.GGFF.'],1);
   cuS(o,2,-12,['.yyyy.','yyyoo7','yyooo7','yyooo7','7oo777','.7777.'],1);
   if(p==='b')cuS(o,3,-9,['aa.aa']);else{cuS(o,2,-11,['.cc.cc','.cc.cc','.bb.bb'],0);cuS(o,p==='l'?3:4,-10,['k..k'],0);cuS(o,3,-11,['e..e'],0);}
   cuS(o,4,-7,a?['kk']:['k'],0);cuS(o,3,-14,['K..K'],1);
   if(!u)cuS(o,6,-5,['K.','.K','K.'],1);return cuSh(o.m,1,0);}},
 /* Codling Moth: a grey moth with a copper patch at the tip of each banded wing. It spreads them, and a pink grub drops out */
 codl:{at:[5,-4],dust:['#9894aa','#cac8d4','#e06a28'],bit:['RQ','QP'],turn:1,
  mk(p){const o=gpN(),a=p==='a',r=p==='r',u=r||a;
   if(u){cuS(o,-10,-13,['ij......','jiihi...','ihhjihi.','hijihhih','ihhihjhi','MihhihhG','MMLhighh','MNMLhhgg','.MMLgg..','..LL....'],1);cuS(o,3,-13,['......ji','...ihiij','.ihijhhi','hihhijih','ihjhihhi','Ghhihhim','hhgihLMM','gghhLMNM','..ggLMM.','....LL..'],1);}
   else{cuS(o,-8,-11,['...jihh','..jihhi','.jihihh','.ihhihg','ihihhgh','hihhghh','Gihhghg','MLhhgg.','MNLGg..','MML....'],1);cuS(o,2,-11,['hhij...','ihhij..','hhihij.','ghihhi.','hghhihi','hhghhih','ghghhiG','.gghhLM','..gGLNM','....LMM'],1);}
   cuS(o,-2,-9,['jiih','ijhh','jihg','ihhg','jihg','ihgg','.hg.','.gf.'],1);
   cuS(o,-4,-19,['p......p','.n....n.','.n....n.','..n..n..']);
   cuS(o,-3,-15,['.jjji.','jWjjii','jjjjih','jjjiih','ijiihh','.ihhh.'],1);
   if(p==='b')cuS(o,-2,-12,['ff.ff']);else cuS(o,-2,-13,p==='l'?['kw.kw','kw.kw']:['wk.wk','wk.wk']);
   cuS(o,-1,-10,a?['kkk']:['.k.'],0);return cuSh(o.m,1,0);}},
 /* Cuckoo: a cuckoo chick in a nest that is not its own, mouth wide open, with an egg it will swap for your fruit */
 cuck:{at:[6,-6],dust:['#62c2ee','#b0ecfc','#c98a44'],bit:['XV','VU'],
  mk(p){const o=gpN(),a=p==='a',r=p==='r',u=r||a?-2:0;
   cuS(o,-5,-13+u,['..hhhg....','.hihhhg...','hihhhhhg..','ihhhhhhhg.','hhhhhhhhg.','hhhhhhhgg.','jihhhhgggg','ijjjijgggg','jhjhjhgg..','jjjjjjjg..'],1);
   cuS(o,-2,-15+u,['h.h','.hh'],1);
   if(p==='b')cuS(o,-2,-10+u,['ff.ff']);else cuS(o,-2,-11+u,p==='l'?['kw.kw','kw.kw']:['wk.wk','wk.wk']);
   cuS(o,3,(a?-13:r?-12:-10)+u,a?['...oo','.oocc','occcc','occcP','.oocc','...oo']:r?['..oo','oocc','oocc','..oo']:['oo.','ooo','77.'],1);
   cuS(o,-9,-5,['I.IHHIIHHIHHIHI.I','.IHJIHJIHIJHIHIH.','HIHHIHHJIHHIHHGIH','.GHIHGHHGHIHGHGG.','..GGHGGHGGGHGGG..'],1);
   if(!a){cuS(o,5,-8,['.XX.','XWXV','XXVV','.VU.'],1);cuS(o,4,-5,['HIHIH'],0);}return o.m;}},
 /* Gall Wasp: a small black wasp on the lump it has raised in the twig, with a long needle under its tail. It stings and the lump throbs */
 gall:{at:[6,-6],dust:['#cbb085','#8f7252','#9894aa'],bit:['ih','hg'],
  mk(p){const o=gpN(),a=p==='a',r=p==='r';
   cuS(o,-9,-5,a?['....qpppn.....','..qqpppppnn...','.qqpppnppppnn.','qpppppppppnnnl','ppnpppppnnnnll']:['..............','...qqpppn.....','..qppppnppnn..','.qppppppppnnl.','ppnpppppnnnnll'],1);
   const y=a?-1:0;
   cuS(o,-9,-16+y,r||a?['.XXX....','XWWXXX..','XWXXVXXX','.XXXXVXV','...VVVV.']:['........','.XXXXX..','XWWXVXXX','.XXXXVXV','...VVVV.'],1);
   cuS(o,-8,-11+y,['.fff.','fghff','ghgff','fgffM','.fMMM'],1);cuS(o,-4,-9+y,['M','M'],1);
   cuS(o,-3,-12+y,['.fgf.','fghgf','ggfff','ffff.'],1);
   cuS(o,-7,-6+y,r?['K','K','.']:['K','K','K'],1);
   cuS(o,-2,-8+y,['M.M.M','M.M.M','M..M.']);
   cuS(o,2,-14+y,['.ghf.','ghggff','hggggf','gggfff','ggffff','.ffff.'],1);
   if(p==='b')cuS(o,3,-11+y,['ii.ii']);else cuS(o,3,-12+y,p==='l'?['kw.kw','kw.kw']:['wk.wk','wk.wk']);
   cuS(o,4,-10+y,a?['www']:['.M.'],0);cuS(o,3,-18+y,['M....M','.M..M.','.M..M.','.M..M.']);return o.m;}},
 /* Goblin Swap: a goblin thief with a sack. It hides something behind its back, then holds up the fruit it took */
 gobsw:{at:[7,-9],dust:['#86cf4a','#c98a44','#cbb085'],turn:1,
  mk(p){const o=gpN(),a=p==='a',r=p==='r';
   cuS(o,-9,-10,['..ln...','...pp..','.pqppn.','pqppppn','pqpppnn','ppppnnl','npppnnl','.nnnll.'],1);
   cuS(o,-3,-2,['GG..GG.','GGG.GGG'],1);
   cuS(o,-4,-7,['.IIIHHH.','IIIHHHHG','IIHHHHGG','kkkyykkk','.HHHGGG.'],1);
   cuS(o,-8,-13,['CB...','DDC..','.CDDC','..BCC'],1);cuS(o,5,-13,['...BC','..CCB','CCCB.','CB...'],1);
   cuS(o,-4,-15,['..DDDDC..','.DEDDDDC.','DEDDDDDCC','DDDDDDDCC','DDDDDDDCB','CDDDDDCCB','.CCCCCBB.'],1);
   if(p==='b')cuS(o,-2,-12,['AA..AA']);else{cuS(o,-2,-13,p==='l'?['ky..ky','ko..ko']:['yk..yk','ok..ok']);cuS(o,-2,-14,['AA..AA'],0);}
   cuS(o,0,-10,['EDC'],1);cuS(o,-1,-9,r||a?['kkkkk','WkWkW']:['kkkk'],0);
   if(a){cuS(o,4,-6,['DDDC'],1);cuS(o,7,-11,['..D.','.dc.','decc','dccb','.cb.'],1);}else if(r)cuS(o,4,-5,['DC','.D'],1);else cuS(o,4,-6,['DC','DC','DC'],1);return o.m;}},
 /* Root Rot: a pale root with a sour face, its toes gone black. It shakes one off now and then */
 rrot:{at:[0,0],dust:['#3a1c1a','#54402f','#cbb085'],
  mk(p){const o=gpN(),a=p==='a',r=p==='r';
   cuS(o,-6,-4,a?['.nn..nn...nn','nn...nl....l','lF...FF....F','FF....F...FF']:['.nn..nn...nn','nn...nl....l','lF...FF....F','FF....F....F']);
   cuS(o,-5,-12,['.qqqpppp.','qqqqppppn','qqqpppppn','qqppppppn','qpppppnnn','ppppppnnl','.ppppnnnl','.nppnnnl.','..nnnll..'],1);
   cuS(o,2,-9,['n','.'],0);cuS(o,1,-5,['nl'],0);
   cuS(o,-7,-7,r||a?['pp','.n']:['.n','pn','F.'],1);cuS(o,4,-8,r||a?['n.','nl']:['n.','nl','.F'],1);
   cuS(o,-4,-16,['.sr..rs.','sr.sr.rs','r..sr..r','...rr...'],1);
   if(p==='b')cuS(o,-4,-8,['ll.ll']);else cuS(o,-4,-9,p==='l'?['wk.wk','wk.wk']:['kw.kw','kw.kw']);
   cuS(o,-3,-6,a?['kkkk','kttk']:['.kk.','k..k'],0);return o.m;}},
 /* Waterlogged: a frog sunk to its eyes in a tub of rain. It comes up to croak */
 wlog:{at:[0,0],dust:['#62c2ee','#b0ecfc','#2f83c6'],
  mk(p){const o=gpN(),a=p==='a',r=p==='r',y=a?-15:r?-14:-12;
   if(a||r)cuS(o,-6,y+3,['.DDDDDDDCCC.','DDDDDDDDDCCC','DDDDDDDDCCCB','EEEEEDDDCCCB','.EEEEEDDCCB.'],1);else cuS(o,-6,y+3,['.DDDDDDDCCC.','DDDDDDDDDCCC'],1);
   cuS(o,-6,y,['.DDC.','DDDCC','DDCCC','.CCC.'],1);cuS(o,1,y,['.DDC.','DDDCC','DDCCC','.CCB.'],1);
   for(const x of[-5,2])cuS(o,x,y+1,p==='b'?['...','BBB']:p==='l'?['WWW','WWk']:['WWW','WkW']);
   if(a)cuS(o,-4,y+5,['kkkkkkk','.QQQQQ.'],0);else if(r)cuS(o,-4,y+5,['kkkkkkk'],0);cuS(o,-1,y+4,['B.B'],0);
   cuS(o,-7,-8,['XVVVVXVVVVVVUU','.VUUUUUUVVUUU.'],1);
   cuS(o,-8,-6,['IIJIHIIIHHHIHHGG','GGGGGGGGGGGGGGFF','.IIJIHIIHHHIHHG.','.IIJIHIIHHHIHHG.','.fhhgfghggffggf.','..IJIHIIHHHIHG..'],1);return o.m;}},
 /* Underwatered: a cracked clay pot with a wilted plant hanging over the rim. While your Orchard is awake it stands up green */
 udry:{at:[0,0],dust:['#c98a44','#8f7252','#e06a28'],
  mk(p){const o=gpN(),a=p==='a',r=p==='r';
   if(r){cuS(o,-1,-14,['C','C','C','B'],0);cuS(o,-6,-17,['.CDD..','CDEDD.','DEDDCC','.CCCB.'],1);cuS(o,0,-18,['..DDDC','.DEDCC','DEDDCB','CCCBB.'],1);}
   else{cuS(o,-5,-13,['...HII..','.HHI.IH.','HI....IH','I......H'],0);cuS(o,-10,-11,a?['.nl.','npn.','nnl.','.n..','..l.']:['.nl.','npn.','npnl','nnl.','.l..'],1);cuS(o,3,-11,['.pn.','ppnl','pnnl','.nl.','.l..'],1);}
   cuS(o,-6,-10,['NNNNMMMMMML','MMMMMMLLLLK','.LLLLLKKKK.'],1);
   cuS(o,-5,-7,['NMMMMMMLK','MMMMMMMLK','MMMMMMLLK','MMMMMMLLK','.MMMMLLK.','.LLLLLKK.','..KKKKK..'],1);
   cuS(o,2,-10,['k..','.k.','k..','k..','.k.'],0);
   if(p==='b')cuS(o,-4,-5,['KK.KK']);else cuS(o,-4,-6,p==='l'?['wk.wk','wk.wk']:['kw.kw','kw.kw']);
   cuS(o,-3,-3,r?['k.k','.k.']:a?['kkk','ktk']:['.k.','k.k'],0);return o.m;}},
 /* Overwatered: a blue watering can that never knows when to stop. It tips and pours */
 owat:{at:[-9,-9],dust:['#62c2ee','#b0ecfc','#2f83c6'],
  mk(p){const o=gpN(),a=p==='a',r=p==='r';
   cuS(o,3,-13,['.VVU..','V...U.','.....U','.....T','.....T','....T.','UU.T..'],0);
   cuS(o,-9,a?-8:-10,a?['VV....','XVV...','VUVVU.','U..UUU']:['XV....','VUV...','.UVV..','..UVV.','...UUU'],1);
   cuS(o,-5,-12,['.XVVVVU.','UUTTTTTT'],1);
   cuS(o,-5,-10,['XVVVVVUUU','XVVVVVVUUT','XVVVVVVUUT','VVVVVVVUUT','VVVVVVUUTT','VVVVVVUUTT','VVVVVUUUTT','UUUUUUTTTT','XVVVVUUUUT','.TTTTTTTT.'],1);
   if(p==='b')cuS(o,-3,-7,['TT.TT']);else{cuS(o,-3,-8,p==='l'?['wk.wk','wk.wk']:['kw.kw','kw.kw']);cuS(o,-3,-9,['T...T'],0);}
   cuS(o,-3,-5,a?['kkkkk','.ttt.']:r?['kkkk']:['k...k','.kkk.'],0);
   if(a){cuS(o,-10,-4,['X..','V.X','..V'],0);}else cuS(o,-9,r?-7:-6,['X','V'],1);return o.m;}},
 /* Crown Rot: a turnip king whose crown has gone soft. The rot runs down his face and he pushes it back up */
 crot:{at:[0,0],dust:['#5e7d24','#33421a','#ffc020'],
  mk(p){const o=gpN(),a=p==='a',r=p==='r',y=a||r?-1:0;
   cuS(o,-4,-1,['nn..nn'],1);cuS(o,-1,-2,['p','n','l'],1);
   cuS(o,-7,-11,['..554433332...','.5544433333222','55444333333222','qqq44pp33ppn22','qqqqpppppppnnn','qqqqpppppppnnn','.qqqppppppnnn.','.qqpppppppnnn.','..qpppppnnnn..','....ppnnnn....'],1);
   cuS(o,-6,-16+y,['9..9...8..7','99.98.88.77','99989888877','98888888776','8c8878c8876'],1);
   cuS(o,-5,-12+y,a?['.sus.ssus.','..r...r...']:['uususssusr','.ur.sr.ss.','..r..r..s.','.....r....'],0);
   if(p==='b')cuS(o,-4,-7,['nn.nn']);else cuS(o,-4,-8,p==='l'?['wk.wk','wk.wk']:['kw.kw','kw.kw']);
   cuS(o,-4,-5,a?['kkkkk','.kkk.']:['.kkk.','k...k'],0);
   if(a){cuS(o,-9,-11,['.p','pp','pn','n.'],1);cuS(o,7,-11,['p.','pn','nn','.n'],1);}return o.m;}},
 /* Mineral Imbalance: a stone with a balance on its head, a crystal in each pan, never level. Now and then the two change places */
 minr:{at:[0,0],dust:['#b084f0','#62c2ee','#e8d0ff'],
  mk(p){const o=gpN(),a=p==='a',L=p==='l',lo=a?0:L?-1:1;
   cuS(o,-6,-8,['...jjiih...','..jjiiihhh.','.jiiiihhhhg','.jiiihhhhgg','jiiiihhhhgg','iiiihhhhggg','ihhhhhhgggf','.gggggggff.'],1);
   cuS(o,-1,-17,['9','8','8','8','8','8','8','7','7'],1);
   if(lo===0)cuS(o,-8,-15,['98888888888877'],0);else if(lo>0){cuS(o,-8,-14,['9888'],0);cuS(o,-4,-15,['8888888'],0);cuS(o,3,-16,['887'],0);}else{cuS(o,-8,-16,['988'],0);cuS(o,-5,-15,['8888888'],0);cuS(o,2,-14,['8877'],0);}
   const pan=(x,y,q)=>{cuS(o,x,y,['7...7'],0);cuS(o,x,y+4,['98887','.777.'],1);cuS(o,x+1,y,q?['.5.','543','432','321']:['.W.','WXV','XVU','VUT'],1);};
   pan(-10,-14+lo,!a);pan(3,-14-lo,a);
   if(p==='b')cuS(o,-4,-4,['ff.ff']);else cuS(o,-4,-5,L?['wk.wk','wk.wk']:['kw.kw','kw.kw']);
   cuS(o,-3,-2,a?['kk']:['kkk'],0);return o.m;}},
 /* Cross-Pollination: a flower that is two flowers, one half pink and one half gold. It puffs its pollen over everything */
 cross:{at:[-6,-9],dust:['#ffe870','#ffc020','#f0789c'],
  mk(p){const o=gpN(),a=p==='a',r=p==='r',u=r||a;
   cuS(o,-1,-4,['CB','CB','CB','BA'],1);cuS(o,-7,-4,u?['.CD...','CDDC..','.CCBBB']:['......','.CDDC.','CDCCBB'],1);cuS(o,2,-4,u?['...DC.','..DCCB','BBBBB.']:['......','.DCCB.','CCBBBA'],1);
   cuS(o,-8,-18,['.....RR......','..RR.RRQ.99..','.RQQRRQQ9988.','.RQQQRQQ98888.','..QQQPQP8887..','RRR.......99..','RQQQ......9888','QQQP......8887','.PP........77.','..RQQP.P788...','.RQQPQQP88888.','.QQP.QPP7888..','..PP.QP..77...','.....P........'],1);
   cuS(o,-5,-14,['.IHHHH.','IHHHHGG','HHHHHGG','HHHHGGG','HHHGGGF','.GGGGF.'],1);
   if(p==='b')cuS(o,-4,-11,['JJ.JJ']);else{cuS(o,-4,-12,p==='l'?['wk.wk','wk.wk']:['kw.kw','kw.kw']);cuS(o,-4,-13,['F...F'],0);}
   cuS(o,-3,-10,a?['kkk','kkk']:r?['kkk','.k.']:['kkk'],0);
   if(a)cuS(o,-10,-10,['9..','.8.','9.8'],0);return o.m;}},
 /* Goblin Toll: a fat goblin in a tall hat with a tin cup. He bites each coin to see if it is real */
 toll:{at:[-7,-6],dust:['#ffc020','#ffe870','#d07c10'],
  mk(p){const o=gpN(),a=p==='a',r=p==='r';
   cuS(o,-4,-2,['GG..GG.','GGG.GGG'],1);
   cuS(o,-5,-8,['..2333222.','.233322221','2333922221','2333222221','233392221.','.22222111.'],1);
   cuS(o,-10,-13,['CB...','DDC..','.CDDC','..BCC'],1);cuS(o,4,-13,['...BC','..CCB','CCCB.','CB...'],1);
   cuS(o,-5,-14,['.DDDDDDC.','DEDDDDDCC','DDDDDDDCC','DDDDDDCCB','DDDDDDCCB','CDDDDCCB.','.CCCCBB..'],1);
   cuS(o,-4,-18,['iihhhgg','cccccbb'],1);cuS(o,-6,-16,['ihhhhhhhggf'],1);
   if(p==='b')cuS(o,-4,-11,['AA..AA']);else{cuS(o,-4,-12,p==='l'?['yk..yk','ok..ok']:['ky..ky','ko..ko']);cuS(o,-4,-13,['AA..AA'],0);}
   cuS(o,-3,-10,['EDC'],1);cuS(o,-4,-9,a?['kkkkk']:['WkWkW'],0);
   if(a){cuS(o,-6,-10,['9y','88','77'],1);cuS(o,-8,-7,['.DDD','DDC.'],1);}
   else{cuS(o,-7,-6,['DDDC'],1);cuS(o,-10,-7+(r?-1:0),['jiih','jihg','jihg','.hg.'],1);if(r)cuS(o,-9,-11,['98','87'],1);}return o.m;}}
 /* v1.258 Magpie's Debt: an Australian magpie on the twig with a gold coin in its bill, a small hoard beside it. It hands over the coin, and it does not forget */
 ,magp:{at:[11,-14],dust:['#ffc020','#ffe870','#2c2840'],turn:1,
  mk(p){const o=gpN(),a=p==='a',r=p==='r';
   cuS(o,-10,-6,['.WW..','gWW..','gfW..','ggf..','.gf..'],1);
   cuS(o,-3,-2,['i...i','i...i','ii..ii'],1);
   cuS(o,-8,-17,['........ggff...','.......gffffff.','......WWfffffff','.....WWWfffffff','.....WWWfffffff','.....WWjffffff.','....gWWjfffff..','...ggWjfffffff.','..ggfffffffffff','.gWWWWWffffffff','.gWWWWjffffffff','ggggjjgffffffff','.gTgggggfffffff','..gTTggfffffff.','...ggggfffff...'],1);
   if(r||a)cuS(o,-10,-14,['gg........','gTgg......','ggTTgWW...','.ggTgWWWW.','...ggWWWj.','....ggjj..'],1);
   if(p==='b')cuS(o,2,-13,['ggg'],0);else cuS(o,2,-14,p==='l'?['cWf','cFc']:['fWc','cFc'],0);
   if(a){cuS(o,6,-16,['..jjj','jjjjh','jh...'],1);cuS(o,6,-12,['iih..','.hhhg'],1);cuS(o,10,-12,['.99.','9887','9887','.77.'],1);}
   else{cuS(o,6,-14,['jjjjih','ihhhg.'],1);cuS(o,10,-16+(r?-1:0),['.99.','9887','9887','.77.'],1);}
   cuS(o,6,-3,['.88..','98877','77777'],1);cuS(o,7,-3,['0'],0);return o.m;}}
 /* Locusts: a long tan and green locust with folded wings and a great bent back leg. It rubs the leg to call the others */
 ,locu:{at:[7,-8],dust:['#9cc235','#cbb085','#5f8426'],turn:1,
  mk(p){const o=gpN(),a=p==='a',r=p==='r',u=r||a;
   cuS(o,1,-3,['r..r','r...','rr..']);cuS(o,4,-3,['r.','.r','.rr']);
   if(a)cuS(o,-11,-17,['...qqq....','..qpqpqp..','.qpqppqpp.','qppqppqppp','ppqppqpppn','.ppqpppqpn','..nppqppnn','....nnppn.','......nn..'],1);
   cuS(o,-10,-7,['.pqqppqqppq.','pppqpppqpppq','nppnpppnpppn','.nnlnnnlnnn.'],1);
   cuS(o,-8,-4,['ssusssusss','.rrsrrrsr.'],1);
   cuS(o,-1,-9,['.uuuu.','uvvuuu','uvuuus','uuuuss','suusss','.ssss.'],1);
   cuS(o,4,-11,['.uuuu.','uvvuuu','uvuuuu','uuuuus','suuuss','.suss.','..ss..'],1);
   if(p==='b')cuS(o,6,-9,['rrr']);else{cuS(o,6,-10,p==='l'?['Fw.','FF.']:['.wF','.FF'],0);cuS(o,p==='l'?6:7,-10,['F','F'],0);cuS(o,p==='l'?7:8,-10,['w'],0);}
   cuS(o,7,-6,a?['kk','r.']:['rr'],0);
   cuS(o,7,-16,['...nn','..n..','.n...','.n...']);
   if(u)cuS(o,-6,-14,['....vv.','...vuu.','..vuus.','.vuus..','vuus...','sus....','s......'],1);
   else cuS(o,-5,-12,['..vv...','.vuus..','.vuuus.','vuu.sus','vu...su','u.....u'],1);
   cuS(o,-7,u?-7:-6,u?['s.....','.s....','..s...','...s..','....s.','....rr']:['s....','s....','.s...','.s...','rr...'],1);return o.m;}}
 /* Hermit Crab: an orange crab in a banded sea shell, one claw much bigger than the other. It lifts the big claw to send a smaller one into your fruit */
 ,crab:{at:[8,-9],dust:['#e06a28','#ffa050','#eebf78'],turn:1,
  mk(p){const o=gpN(),a=p==='a',r=p==='r',u=r||a;
   cuS(o,-9,-14,['...JJJII....','..JqqJJIII..','.JqJIIHIIIH.','JqJIHJJHIIHH','JJIHJIIIHIHG','JJIHIIHIHIHG','IJIIHHHIIHHG','IIJIIIIIHHGG','.IIJJIIHHGG.','..HHIIHHGG..','....GGGG....'],1);
   cuS(o,-8,-3,['.L..L..','L..L..L','L.L..L.']);
   cuS(o,0,-7,['.NMMML.','NNMMMML','MMMMMLL','LMMMLLK','.LLLLK.'],1);
   cuS(o,1,-3,['L.L..L','.L.L.L','.L..L.']);
   cuS(o,1,-10,['N...N','L...L','L...L'],0);
   if(p==='b')cuS(o,0,-12,['MMM.MMM','LLL.LLL'],1);else cuS(o,0,-13,p==='l'?['www.www','kww.kww','www.www']:['www.www','wwk.wwk','www.www'],1);
   cuS(o,2,-4,a?['kkk']:['k.k'],0);
   if(u){cuS(o,7,-9,['M.','LM','.L'],1);cuS(o,6,-17,a?['NN..NN','NMM.MM','MMM.ML','MMMMML','LMMMLL','.LLLL.']:['.NNNN.','NMMMMM','MMkkkk','MMMMML','LMMMLL','.LLLL.'],1);}
   else{cuS(o,7,-6,['.NNN..','NMMMM.','MMkkkk','MMMMML','LMMMLL','.LLLL.'],1);}
   cuS(o,-2,-4,['NM.','MkM','LL.'],1);return o.m;}}
 /* Goblin Bookie: a goblin in a checked cap and waistcoat, a pencil behind his ear, writing in his book. His slate hangs under the twig */
 ,book:{at:[-9,-7],dust:['#ffc020','#dc3a38','#fff6e6'],turn:1,
  mk(p){const o=gpN(),a=p==='a',r=p==='r';
   cuS(o,-4,-2,['GG..GG.','GGG.GGG'],1);
   cuS(o,-5,-8,['.wcbwcbw.','jwbcwbcww','jwcbybcww','jwbcwbcww','.wcbybcw.','..bcwbc..'],1);
   cuS(o,-10,-13,['CB...','DDC..','.CDDC','..BCC'],1);cuS(o,4,-13,['...BC','..CCB','CCCB.','CB...'],1);
   cuS(o,-5,-14,['.DDDDDDC.','DEDDDDDCC','DDDDDDDCC','DDDDDDCCB','DDDDDDCCB','CDDDDCCB.','.CCCCBB..'],1);
   cuS(o,-5,-18,['...qpqpq..','..qpnpnpn.','.qpnpnpnpn','.pnpnpnpnl','nnnnnnnll.'],1);
   cuS(o,3,-15,['...Q','..8.','.7..','k...'],1);
   if(p==='b')cuS(o,-4,-12,['AA..AA']);else{cuS(o,-4,-12,p==='l'?['yk..yk','ok..ok']:['ky..ky','ko..ko']);cuS(o,-4,-13,['AA..AA'],0);}
   cuS(o,-3,-10,['EDC'],1);cuS(o,-4,-9,a?['kkkkk','WkWkW']:r?['kkkkk']:['..kkk'],0);
   if(a){cuS(o,-9,-9,['DC.','.ww','..j'],1);cuS(o,-12,-14,['.99.','9887','9887','.77.'],1);cuS(o,3,-7,['ww.','.DC'],1);}
   else{cuS(o,-10,-7+(r?-1:0),['Hwwww.','HwkkkJ','Hwwwwj','Hwkkwj','.HHHH.'],1);cuS(o,-5,-5,['DC'],1);if(r)cuS(o,-6,-9,['.87','87.','k..'],1);}return o.m;}}
 /* Pruning Goblin: a goblin gardener in a straw hat and blue overalls with a pair of loppers as big as he is. He opens them wide and snips */
 ,prun:{at:[-9,-10],dust:['#86cf4a','#3fa03a','#c98a44'],turn:1,
  mk(p){const o=gpN(),a=p==='a',r=p==='r';
   cuS(o,-3,-2,['FF..FF.','FFF.FFF'],1);
   cuS(o,-4,-8,['.UeeeU..','VUUUUUT.','VUUyUUT.','VUUUUUT.','.UUUUTT.','.UU.UT..'],1);
   cuS(o,-9,-13,['CB...','DDC..','.CDDC','..BCC'],1);cuS(o,5,-13,['...BC','..CCB','CCCB.','CB...'],1);
   cuS(o,-4,-14,['.DDDDDDC.','DEDDDDDCC','DDDDDDDCC','DDDDDDCCB','DDDDDDCCB','CDDDDCCB.','.CCCCBB..'],1);
   cuS(o,-7,-19,['.....9988....','....998887...','....cccccb...','.099888888777','998888877776.'],1);
   if(p==='b')cuS(o,-3,-12,['AA..AA']);else{cuS(o,-3,-12,p==='l'?['yk..yk','ok..ok']:['ky..ky','ko..ko']);cuS(o,-3,-13,['AA..AA'],0);}
   cuS(o,-2,-10,['EDC'],1);cuS(o,-3,-9,a||r?['kkkkk','WkWkW']:['kkkk'],0);
   if(r)cuS(o,-13,-18,['j.....j','jj...jj','.ji.ij.','.jji.h.','..iih..','..KkK..','.cb.cb.','.cb.cb.','cb...cb','cb...cb','DC...DC'],1);
   else if(a)cuS(o,-13,-17,['...j...','..jji..','..jih..','..jih..','..iih..','..KkK..','..ccb..','..ccb..','..ccb..','.DDCC..'],1);
   else cuS(o,-11,-14,['..j..','.jji.','.jih.','.iih.','.KkK.','.ccb.','.ccb.','.ccb.','.DDC.','.ccb.','.ccb.','.cbb.'],1);return o.m;}}
 /* Fruit Bat Colony: a grey-headed flying fox asleep upside down in its folded wings, an orange collar at its neck. The rest of the colony hangs beside it (cuBats) */
 ,bats:{at:[0,24],hang:1,dust:['#47435c','#6c6882','#e06a28'],
  mk(p){return cuBt(p==='i'||p==='b'?'z':p==='l'?'l':p==='r'?'o':'a',p==='b'?1:0);}}
});
/* the marks a cursed fruit carries (engine.js cuMk: k = the kind, n = drops left), upright on the fruit whatever way it rolled. R = its radius in cells */
const CUX={
 /* wool: 9 tufts of three sizes round the rim, 6 with 2 drops left, 3 with 1 */
 w(R,n){const m=new Map(),q=n>2?9:n>1?6:3;for(let k=0;k<q;k++){const t=k/q*6.283-1.2,a=Math.max(1.4,R*[.35,.25,.31][k%3]),e=R*[.82,.96,.88][k%3],x=Math.cos(t)*e,y=Math.sin(t)*e;for(let j=Math.floor(y-a);j<=y+a;j++)for(let i=Math.floor(x-a);i<=x+a;i++){const d=Math.hypot(i-x,j-y);if(d<=a)m.set(i+','+j,(i-x)+(j-y)>a*.7||(i-x)+(j-y)>a*.1&&(i+j*2)%5===0?'#cac8d4':'#ffffff');}}return m;},
 /* a scale's shell: a ridged brown dome over the top two thirds */
 s(R){const m=new Map(),b=Math.round(R*.05);for(let j=-R-1;j<=b;j++)for(let i=-R-1;i<=R+1;i++){const d=Math.hypot(i,j);if(d>R+1.2)continue;const u=(i+j)/R,rg=Math.round(Math.hypot(i,j-b))%4===0;m.set(i+','+j,j===b?'#5f2f16':rg?(u<-.4?'#c98a44':'#6e3a1c'):u<-.9?'#eebf78':u<-.2?'#c98a44':u<.5?'#96562a':'#6e3a1c');}return m;},
 /* stung: a sore with a dark hole, and more rot spots the closer it is to going mouldy */
 q(R,n){const m=new Map(),x=Math.round(R*.3),y=-Math.round(R*.35),s=R>7?2:1;for(let j=-s-1;j<=s+1;j++)for(let i=-s-1;i<=s+1;i++){const d=Math.hypot(i,j);if(d<=s+1.1)m.set((x+i)+','+(y+j),d<=s*.6?'#3a1020':d<=s+.2?'#8a1e2a':'#c0d860');}
  [[-.5,-.1],[.1,.45],[-.2,-.6],[.55,.25],[-.45,.4]].slice(0,Math.max(0,5-n)).forEach(([u,v])=>{const i=Math.round(u*R),j=Math.round(v*R);for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]])m.set((i+a)+','+(j+b),a&b?'#5e7d24':'#9cc235');});return m;},
 /* a grub looking out of its hole (n = its bob) */
 c(R,n){const o=gpN(),x=Math.round(R*.25),y=-Math.round(R*.3);cuS(o,x-3,y-2,['.kkkkk.','kkkkkkk','kkkkkkk','.kkkkk.']);cuS(o,x-2,y-3-(n?1:0),['.RSR.','RSRRQ','RkRkQ','RRRQQ','.RQP.'],1);return o.m;},
 /* a gall: a tan lump on the fruit's shoulder */
 g(R){const m=new Map(),a=Math.max(2.2,R*.42),x=-Math.round(R*.45),y=-Math.round(R*.55);for(let j=-Math.ceil(a);j<=a;j++)for(let i=-Math.ceil(a);i<=a;i++){const d=Math.hypot(i,j),u=(i+j)/a;if(d<=a)m.set((x+i)+','+(y+j),u<-.8?'#f2e2bd':u<.1?'#cbb085':u<.8?'#8f7252':'#54402f');}m.set(x+','+y,'#3a2418');if(a>3)m.set((x+1)+','+y,'#3a2418');return m;},
 /* spikes: steel points all round the rim, light on the lit side. n = 1 as it pops something: they shoot out 2 cells further */
 p(R,n){const m=new Map(),N=Math.max(7,Math.round(R*6.283/6)),len=(R>7?4:3)+(n?2:0),E=R+len;for(let j=-E;j<=E;j++)for(let i=-E;i<=E;i++){const d=Math.hypot(i,j);if(d<R-(R>7?1.5:.6)||d>R+len+.4)continue;const s=6.283/N,t=Math.atan2(j,i)+1.571,o=((t/s+.5)%1+1)%1-.5,w=o*s*d,u=(d-R+1.5)/(len+1.5),h=(1-u)*2.1+.35;if(Math.abs(w)>h)continue;m.set(i+','+j,u>.72?'#ffffff':w<-.45?'#e4eaf4':w<.8?'#a9b4c8':'#6b7690');}return m;},
 /* a slug's slime over one side of the fruit: n = the way it faces (0 to 31, clockwise from the top), u = how far it has spread, 1 to 4. Its lower edge drips, a gloss runs along the rim */
 l(R,n,u){const m=new Map(),A=n/32*6.283,W=1.15*u/4;for(let j=-R-1;j<=R+1;j++)for(let i=-R-1;i<=R+1;i++){const d=Math.hypot(i,j);if(d>R+1)continue;const a=((Math.atan2(i,-j)-A+9.425)%6.283+6.283)%6.283-3.1416,b=Math.abs(a);if(b>W)continue;const e=R*(.66+.13*Math.sin(a*8+n)+.3*Math.max(0,b/W-.55));if(d<e)continue;m.set(i+','+j,d>R-.4&&b<W*.8?'#f2ffc0':d<e+1.1?'#5e7d24':(i*3+j*5+99)%11===0?'#f2ffc0':d<e+R*.16?'#9cc235':'#c8e060');}return m;},
 /* a locust sitting on top of the fruit, chewing (n = 1: head down) */
 b(R,n){const o=gpN(),y=-R-6;cuS(o,-6,y,n?['...vu......','..vusu.....','.vu..us....','qppqpps.uu.','nppnppnuvku','.ssusssuuuu','..r..r..sr.']:['...vu...n.n','..vusu..uu.','.vu..usuvku','qppqppsuuuu','nppnppnsus.','.ssusssss..','..r..r..r..'],1);return o.m;},
 /* a small hermit crab with the fruit for a shell: n = 0, 1 walking right (standing: 0), 2, 3 walking left */
 h(R,n){const o=gpN(),y=R-9,x=Math.round(R*.45);if(n<2){cuS(o,x-7,R-2,n?['.L..L..L.','L..L..L..']:['L..L..L..','.L..L..L.']);cuS(o,x-3,y+2,['.NMMM.','NMMMML','MMMMLL','.LLLL.'],1);cuS(o,x-2,y-1,['N..N','L..L','L..L'],0);cuS(o,x-4,y-4,['www.www','wwk.wwk','www.www'],1);cuS(o,x+3,y+(n?1:2),['.NN..','NMMM.','MMkkk','LMMML','.LLL.'],1);}
  else{cuS(o,-x-2,R-2,n>2?['.L..L..L.','..L..L..L']:['..L..L..L','.L..L..L.']);cuS(o,-x-3,y+2,['.NMMM.','NMMMML','NMMMLL','.LLLL.'],1);cuS(o,-x-2,y-1,['N..N','L..L','L..L'],0);cuS(o,-x-3,y-4,['www.www','kww.kww','www.www'],1);cuS(o,-x-8,y+(n>2?1:2),['..NN.','.NMMM','kkkMM','NMMML','.LLL.'],1);}return o.m;},
 /* a tuft of wool where something stuck to a Mealybug's fruit */
 y(R){const m=new Map(),a=R>7?3.4:2.6;for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const d=Math.hypot(i,j*1.15);if(d>a+((i*5+j*3)%3===0?.7:0))continue;m.set(i+','+j,i+j>a*.7?'#9894aa':(i*2+j)%4===0&&i+j>-2?'#cac8d4':'#ffffff');}return m;},
 /* a cuckoo's egg: pale blue with brown flecks, over the whole fruit */
 e(R){const m=new Map();for(let j=-R-2;j<=R+1;j++)for(let i=-R-1;i<=R+1;i++){const w=(R+1.1)*(j<0?.96-.1*(j/R)*(j/R):1),d=Math.hypot(i/w,j/(j<0?R+2.1:R+1.1));if(d>1)continue;const u=(i+j)/R,h=Math.abs(Math.sin(i*12.9+j*78.2)*437.5)%1;m.set(i+','+j,h>.93&&d<.88?'#8a5a2b':u<-.8&&d<.8?'#ffffff':u<-.1?'#cdeefc':u<.7?'#b0ecfc':'#62c2ee');}return m;}};
/* the slug (engine.js slTk): m two steps of a crawl, z a rest with its eyes shut, c laying slime, f falling. Each side is drawn on its own */
const SLUG={m0:['.........WW.WW','.........Wk.Wk','.........p..p.','...qqqq..p..p.','..qHppHqqqqqqp','.qpppHpppHpppp','qppHpppppppkkn','nnnnnnnnnnnnn.'],
 m1:['.......WW.WW','.......Wk.Wk','...qqq.p..p.','..qHppqp..p.','.qpppHpqqqqp','.qpHppppHppp','qpppppHppkkn','nnnnnnnnnnn.'],
 z0:['...qqq......','..qHppq.....','..qpppp.....','.qppHpppp.pp','.qppppHpnn.n','qpHppppppppp','qpppppHppkkn','nnnnnnnnnnn.'],
 c0:['.qq............','qHpq......WW.WW','qppHqq....Wk.Wk','.qppppqq..p..p.','..qpHpppqqqqqp.','...qpppHpppppp.','..DEppHppppkkp.','.EDEEDnnnnnnn..','DEEDEDEDEDEDED.'],
 c1:['...............','.qqq......WW.WW','qHppqq....Wk.Wk','qpppHpqq..p..p.','.qpppppHqqqqqp.','..qpHpppppHppp.','.DEpppHppppkkp.','EDEEDnnnnnnnn..','.DEDEDEDEDEDEDE'],
 f0:['..qqq..','.qHppq.','qpppHWk','qppHpWW','npppppp','.nnnnn.'],
 M0:['WW.WW.........','kW.kW.........','.p..p.........','.p..p..qqqq...','pqqqqqqHppHn..','ppppHpppHpppn.','pkkpppppppHppn','.nnnnnnnnnnnnn'],
 M1:['WW.WW.......','kW.kW.......','.p..p.qqq...','.p..pqppHn..','pqqqqpHpppn.','pppHppppHpn.','pkkppHpppppn','.nnnnnnnnnnn'],
 Z0:['......qqq...','.....qppHn..','.....ppppn..','pp.ppppHppn.','n.nnpHppppn.','pppppppppHpn','pkkppHpppppn','.nnnnnnnnnnn'],
 C0:['............qq.','WW.WW......qpHn','kW.kW....qqHppn','.p..p..qqppppn.','.pqqqqqpppHpn..','.ppppppHpppn...','.pkkppppHppED..','..nnnnnnnDEEDE.','.DEDEDEDEDEDEED'],
 C1:['...............','WW.WW......qqq.','kW.kW....qqppHn','.p..p..qqpHpppn','.pqqqqqHpppppn.','.pppHpppppHpn..','.pkkppppHpppED.','..nnnnnnnnDEEDE','EDEDEDEDEDEDED.'],
 F0:['..qqq..','.qppHn.','kWHpppn','WWpHppn','ppppppn','.nnnnn.']};
function cuSlug(c,g,q,t){const P=g.P,f=q.m==='m'?fst(t,3)%2:q.m==='c'?fst(t,5)%2:0,k=(q.d<0?q.m.toUpperCase():q.m)+f,R=SLUG[k]||SLUG.m0,a=q.m==='f'?0:Math.round(q.a/(Math.PI/12))*Math.PI/12;c.save();c.translate(fq(q.x,P),fq(q.y,P));if(a)c.rotate(a);fzC(c,'slg'+k,0,0,P,()=>cuS(gpN(),-Math.round(R[0].length/2),1-R.length,R).m);c.restore();}
function cuMark(c,g,q,t){const P=g.P,R=Math.max(3,Math.round(q.r/P));if(q.k==='l'){const n=((Math.round(q.n/6.283*32)%32)+32)%32,u=Math.max(1,Math.ceil(q.u*4));fzC(c,'cml'+R+'.'+n+'.'+u,fq(q.x,P),fq(q.y,P),P,()=>CUX.l(R,n,u));return;}const n=q.k==='h'?(q.n&2)+(RMO?0:q.n&1?fst(t,10)%2:0):q.k==='b'?(RMO?0:Math.floor(t*2.2+q.x*.03)%3===0?1:0):q.k==='c'?(RMO?0:Math.floor(t*1.6+q.x*.01)%3===0?1:0):q.k==='w'||q.k==='q'||q.k==='p'?q.n:0;fzC(c,'cm'+q.k+R+'.'+n,fq(q.x,P),fq(q.y,P),P,()=>CUX[q.k](R,n));}
const CUHK={earw:'p',mealy:'w',scale:'s',qfly:'q',gall:'g',cuck:'e'};
/* in front of the fruit: the marks */
FXS.C_en.front=(c,g,s,t)=>{const l=s.l;if(!l.p||s.dnt!=null)return;for(const q of l.mk||[]){if(q.f){q.x=q.f.x+q.dx;q.y=q.f.y+q.dy;} /* where the fruit is now: the pile has moved since the scenes were told */
 const f=q.k==='p'&&q.y+q.r>g.bot-4*g.P;if(f){c.save();c.beginPath();c.rect(g.L-9,-9999,g.R-g.L+18,9999+g.bot);c.clip();}cuMark(c,g,q,t);if(f)c.restore();}if(l.sl)cuSlug(c,g,l.sl,t);if(l.bt)cuBats(c,g,s,t);};
/* the held fruit's mark goes over it once the creature has thrown its bit (the engine draws the held fruit after the front scenes) */
FXS.C_e2.top=FXS.C_en.top=(c,g,s,t)=>{const l=s.l,k=CUHK[s.k];if(l.p&&s.dnt==null&&k&&l.hot&&l.hx!=null&&(RMO||s.at==null||s.at>.54))cuMark(c,g,{k,x:l.hx,y:l.hy,r:l.hr,n:k==='w'?3:k==='p'?0:5},t);};
const CUEV={cuant:'ants',cugrub:'codl',cuswap:'gobsw',culand:'locu',culeat:'locu',cucrab:'crab',culoan:'magp'}; /* whose event it is */
FXS.C_e2.ev=FXS.C_en.ev=(s,n,o,A,g)=>{if(RMO||!(s.p>0)||CUEV[n]!==s.k)return;const P=g.P;
 if(n==='cuant'){const sd=o.x-g.L<g.R-o.x?-1:1,x1=sd<0?g.L:g.R,W=Math.abs(x1-o.x)+o.r;
  fxAd(A,{k:'fn',x:o.x,y:o.y,T:1.2,fa:1,ly:1,d:(c,q,g2)=>{const u=Math.min(1,q.t/1.2),p=g2.P,x=fq(o.x+sd*W*Math.max(0,u-.15)/.85,p),y=fq(o.y-Math.min(1,u/.15)*3*p+(fst(q.t,8)%2)*p,p);c.save();c.beginPath();c.rect(g2.L,-9999,g2.R-g2.L,99999);c.clip();drawFruit(c,x,y,o.r,o.l);const N=Math.max(2,Math.round(o.r*2/(7*p)));for(let k=0;k<N;k++)fxBlob(c,fq(x+(k-(N-1)/2)*6*p,p),fq(y+o.r,p),p,cuS(gpN(),-2,0,fst(q.t+k*.1,8)%2?['IIJH.','k.k.k']:['IIJH.','.k.k.']).m);c.restore();}});}
 /* the moth tosses a grub over the fruit; it drops, lands head first, wriggles and drills in while crumbs fly. The hole it leaves is the mark (c) */
 else if(n==='cugrub'){const[x,y]=cuXY(s,g,-1),f=o.f,F0=[['.RSR.','RSRRQ','RRQQ.','.RRQ.','..RRQ','.RSRQ','RkRkQ','.RRQ.'],['.RSR.','RSRRQ','.RRQQ','.RRQ.','RRQ..','RSRQ.','RkRkQ','.RRQ.']],DG=[['..RS.','.RSRQ','.RRQ.','RSRQ.','RRQQ.','.RRRQ','..RQ.'],['.RS..','RSRQ.','.RRQ.','.RSRQ','.RRQQ','RRRQ.','.RQ..']];let nb=0;
  fxAd(A,{k:'fn',x,y,T:2.5,dl:.15,fa:1,ly:1,d:(c,q,g2)=>{const T=q.t-.15,p=g2.P;if(T<0||f.dead)return;const R=Math.max(3,Math.round(o.r/p)),X=f.x+Math.round(R*.25)*p,Y=f.y-Math.round(R*.3)*p,h=Math.min(y,Y-30*g2.K);
   if(T<.45){const u=T/.45;fxBlob(c,fq(x+(X-x)*u,p),fq(y+(h-y)*u-Math.sin(u*Math.PI)*16*g2.K,p),p,cuS(gpN(),-2,-4,F0[fst(T,10)%2]).m);}
   else if(T<.95){const u=(T-.45)/.5;fxBlob(c,fq(X,p),fq(h+(Y-h)*u*u,p),p,cuS(gpN(),-2,-7,F0[fst(T,10)%2]).m);}
   else{const u=Math.max(0,(T-1.25)/.95),k=Math.min(1,u);if(T>=2.1&&nb<9){nb=9;floatTxt('A grub got in!',f.x,f.y-o.r-12,'#c0396a',16);}if(k>0){const a=k<.3?1:2;fxBlob(c,fq(X,p),fq(Y,p),p,cuS(gpN(),-1-a,-(a>1?1:0),a>1?['.kkkkk.','kkkkkkk','.kkkkk.']:['.kkk.','.kkk.']).m);}
    c.save();c.beginPath();c.rect(X-30*p,-9999,60*p,9999+fq(Y,p)+2*p);c.clip();if(k<1)fxBlob(c,fq(X,p),fq(Y+7*p*k,p),p,cuS(gpN(),-2,-6,DG[fst(T,14)%2]).m);c.restore();
    if(k>0&&k<1&&Math.floor(k*6)>nb){nb=Math.floor(k*6);A.burst(X,Y,[FRUIT[f.l][0],'#fff6e6',FRUIT[f.l][0]],3,{v:80,vy:-90,g:420,T:.45});}}}});}
 /* a locust jumps off the twig and lands on a fruit, wings whirring */
 else if(n==='culand'){const[x,y]=cuXY(s,g,-1),f=o.f,W0=[['..qqp......','.qpqpp.....','..ppqpp.uu.','.ssuspsuvku','nppnppsuuuu','.ssusssss..','..r..r.....'],['...........','...vu......','..vusu..uu.','qpqppssuvku','.qppqpsuuuu','qpqpssss...','..r..r.....']];fxAd(A,{k:'fn',x,y,T:.62,fa:1,ly:1,d:(c,q,g2)=>{if(f.dead)return;const u=Math.min(1,q.t/.6),p=g2.P,Y=f.y-o.r;fxBlob(c,fq(x+(f.x-x)*u,p),fq(y+(Y-y)*u-Math.sin(u*Math.PI)*34*g2.K,p),p,cuS(gpN(),-6,-6,W0[fst(q.t,14)%2],1).m);}});}
 /* the swarm: each jumps from its own fruit to one of the three, they chew it away in bites from the outside in, then all fly off over the rim */
 else if(n==='culeat'){const E=o.e,L0=o.a,JW=[['..qqp......','.qpqpp.....','..ppqpp.uu.','.ssuspsuvku','nppnppsuuuu','.ssusssss..'],['...........','...vu......','..vusu..uu.','qpqppssuvku','.qppqpsuuuu','qpqpssss...']],EV=E.map((e,k)=>Array.from({length:9},(_,i)=>{const a=i*2.4+k,d=i<6?.95:.35;return[Math.cos(a)*e.r*d,Math.sin(a)*e.r*d,e.r*(i<6?.62:.7)];}));let nb=0;
  fxAd(A,{k:'fn',x:g.L,y:g.top,T:2.3,fa:1,ly:1,d:(c,q,g2)=>{const T=q.t,p=g2.P,bn=T<.45?0:Math.min(9,Math.floor((T-.45)/.1)+1);if(bn<9)E.forEach((e,k)=>{c.save();for(let i=0;i<bn;i++){const b=EV[k][i];c.beginPath();c.rect(e.x-e.r*2,e.y-e.r*2,e.r*4,e.r*4);const R=Math.max(p,b[2]);for(let j=-R;j<R;j+=p){const w=fq(Math.sqrt(Math.max(0,R*R-j*j)),p);c.rect(fq(e.x+b[0],p)-w,fq(e.y+b[1]+j,p),w*2,p);}c.clip('evenodd');}drawFruit(c,e.x,e.y,e.r,e.l,e.a);c.restore();if(bn>nb)A.burst(e.x,e.y,[FRUIT[e.l][0],'#fff6e6'],3,{v:90,vy:-60,g:420,T:.4});});nb=Math.max(nb,bn);
   L0.forEach((a,i)=>{const e=E[i%Math.max(1,E.length)]||{x:a[0],y:a[1],r:0},tx=e.x+((i%3)-1)*e.r*.6,ty=e.y-e.r*.5+(i>2?e.r*.7:0);let X,Y,w=1;if(T<.45){const u=T/.45;X=a[0]+(tx-a[0])*u;Y=a[1]+(ty-a[1])*u-Math.sin(u*Math.PI)*26*g2.K;}else if(T<1.45){X=tx+((fst(T,10)+i)%2)*p;Y=ty;w=0;}else{const u=(T-1.45)/.8;X=tx+(i%2?1:-1)*u*70*g2.K;Y=ty-(ty-g2.top+60*g2.K)*u*u;}fxBlob(c,fq(X,p),fq(Y,p),p,cuS(gpN(),-5,-5,w?JW[(fst(T,14)+i)%2]:['...vu......','..vusu.....','.vu..us....','qppqpps.uu.','nppnppnuvku','.ssusssuuuu'],1).m);});}});}
 /* a small crab hops down from the twig and climbs into its new shell */
 else if(n==='cucrab'){const[x,y]=cuXY(s,g,-1),f=o.f;fxAd(A,{k:'fn',x,y,T:.58,fa:1,ly:1,d:(c,q,g2)=>{if(f.dead)return;const u=Math.min(1,q.t/.56),p=g2.P,Y=f.y+o.r*.3;fxBlob(c,fq(x+(f.x-x)*u,p),fq(y+(Y-y)*u*u-Math.sin(u*Math.PI)*24*g2.K,p),p,cuS(cuS(gpN(),-3,-3,['.NMMM..NN.','NMMMMLNMM.','MMMMLLMkkk','.LLLL.LMM.','L.L.L..L..'],1),-3,-6,['www.www','wwk.wwk','www.www'],1).m);}});}
 /* the loan: 5 coins drop from its bill and fly to your purse */
 else if(n==='culoan'){const[x,y]=cuXY(s,g,-1),x0=x+11*P,y0=y-14*P;for(let i=0;i<5;i++)fxAd(A,{k:'fn',x:x0,y:y0,T:1.1,dl:.3+i*.12,fa:1,ly:1,d:(c,q,g2)=>{const T=q.t-.3-i*.12;if(T<0)return;const p=g2.P,u=Math.min(1,T/.7),f=fst(T,12)%4;fxBlob(c,fq(x0+u*(34+i*13)*g2.K,p),fq(y0-Math.sin(u*Math.PI)*26*g2.K+u*u*(g2.bot-y0)*.55,p),p,cuS(gpN(),-2,-2,f===0?['.99.','9887','9887','.77.']:f===2?['.9.','.8.','.8.','.7.']:['.9.','987','987','.7.'],1).m);}});}
 else if(n==='cuswap'){const l=s.l,x=l.hx==null?o.x:l.hx,y=l.hy==null?o.y:l.hy,sg=u=>Math.sin(u*Math.PI);fxAd(A,{k:'fn',x:o.x,y:o.y,T:.4,fa:1,ly:1,d:(c,q,g2)=>{const u=Math.min(1,q.t/.4),w=22*g2.K;drawFruit(c,o.x+(x-o.x)*u-sg(u)*w,o.y+(y-o.y)*u,10*g2.K,o.a);drawFruit(c,x+(o.x-x)*u+sg(u)*w,y+(o.y-y)*u,10*g2.K,o.b);}});}};
/* Overwatered: water runs from his spout behind the pile, and the jar's floor stands in it, his half first and more with every pour (a merge there scores half): 3 cells of water with a ripple (l.wet = seconds since it began, since the last pour, and how much of the floor was and is wet) */
{const b0=FXS.C_de.back;FXS.C_de.back=(c,g,s,t)=>{const w=s.l.wet;if(s.l.p&&w&&!RMO&&w[1]>.1&&w[1]<1.15&&s.dnt==null){const P=g.P,[x,y]=cuXY(s,g,1),X=fq(x-10*P,P),y0=y-5*P,B=fq(g.bot,P),e=Math.min(B,y0+(w[1]-.1)*2600*g.K),a=w[1]>.85?fq(y0+(w[1]-.85)*2600*g.K,P):y0,f=fst(t,12);for(let v=a,k=0;v<e;v+=P,k++){const o=((k+f)%7<3?0:P)*(k>4?1:0);c.fillStyle='#1c4a86';c.fillRect(X-P+o,v,4*P,P);c.fillStyle=(k-f*2+400)%5===0?'#b0ecfc':'#62c2ee';c.fillRect(X+o,v,2*P,P);}if(e>=B)for(let k=0;k<5;k++){const u=((t*3+k*.37)%1);c.fillStyle=k%2?'#b0ecfc':'#62c2ee';c.fillRect(fq(X+(k-2)*5*P*u,P),fq(B-Math.sin(u*3.1)*7*P,P),P,P);}}b0(c,g,s,t);};
 FXS.C_de.front=(c,g,s,t)=>{const w=s.l.wet;if(!w||s.p<=0)return;const P=g.P,B=fq(g.bot,P),W=g.R-g.L,u=RMO?1:Math.min(1,Math.max(0,w[0]-.35)/1.3),wd=w[2]+(w[3]-w[2])*(RMO?1:Math.min(1,Math.max(0,w[1]-.35)/.6)),x0=fq(g.R-W*wd*u,P),f=RMO?0:fst(t,4);if(u<=0)return;c.save();c.beginPath();c.rect(x0,g.top,g.R-x0,B-g.top+P);c.clip();if(s.dnt!=null)c.globalAlpha=Math.max(0,1-s.dnt/.45);const A0=c.globalAlpha;for(let x=fq(g.L,P)-P,k=0;x<g.R+P;x+=4*P,k++){const h=(x<x0+4*P?1:x<x0+10*P?2:3+((k+f)%5===0?1:0))*P;c.globalAlpha=A0*.55;c.fillStyle='#2f83c6';c.fillRect(x,B-h,4*P,h);c.globalAlpha=A0*.9;c.fillStyle='#b0ecfc';c.fillRect(x,B-h-P,4*P,P);if((k*7+f)%6===0){c.fillStyle='#ffffff';c.fillRect(x+P,B-h+P,2*P,P);}}c.restore();};}
/* Goblin Bookie's slate, on two strings under his twig: the fruit he bet on, the drops left in chalk, two marks for the ones made; then a tick or a cross (l.bk) */
{const f0=FXS.C_de.front;FXS.C_de.front=(c,g,s,t)=>{const b=s.l.bk;if(!b||s.p<=0||s.dnt!=null){if(f0)f0(c,g,s,t);return;}const P=g.P,[x,y]=cuXY(s,g,1),X=x-9*P,Y=y+7*P,q=(i,j,w,h,z)=>{c.fillStyle=z;c.fillRect(X+i*P,Y+j*P,w*P,h*P);},K='#2a1a3a';
 q(3,-5,1,5,'#cbb085');q(14,-5,1,5,'#cbb085');q(-1,0,20,17,K);q(0,-1,18,19,K);q(0,0,18,17,'#96562a');q(0,0,18,1,'#c98a44');q(0,0,1,17,'#c98a44');q(2,2,14,13,K);q(2,2,14,12,'#2c4a48');q(2,2,14,1,'#1c3432');
 if(b.w){const G=b.w>0?['.........a','........aa','.......aa.','a.....aa..','aa...aa...','.aa.aa....','..aaa.....','...a......']:['aa.....aa.','.aa...aa..','..aa.aa...','...aaa....','...aaa....','..aa.aa...','.aa...aa..','aa.....aa.'];G.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]==='a')q(4+i,4+j,1,1,b.w>0?'#86cf4a':'#ff7848');});return;}
 drawFruit(c,X+6.5*P,Y+7*P,3.6*P,b.l);T(c,String(b.t),X+12.8*P,Y+7.2*P,5.4*P,b.t<4?'#ff7848':'#fff6e6');
 for(let k=0;k<2;k++){const on=k<b.n,h=on&&k===b.n-1&&b.h<.4?1:0;q(4+k*6,12-h,4,1+h,on?'#ffc020':'#86a8a2');}};}
/* one hanging bat, feet at 0,0. e = z asleep, o awake, l looking left, a wide awake with its mouth open; w = 1 the wings drawn in a little (its breath) */
const BTB=['....i...i....','....h...h....','....hg..hg...','....ghhhg....','...ghhhggg...','..hhghhggfg..','..hhgghggffg.','.hhgghhgfgffg','.hhggfhhgfggf','hhgggfhhggfgf','hhggfhhhggfgf','hhggfhhgggfgf','hhgfghhgggfgf','hhgfghhggfggf','hgffghhggfggf','hgfgghhgfgggf','.gfgghhgfggf.','.gfgghggfggf.','..fggMNMfgf..','...MNNNMML...','...MNNMMML...','..jMMMMMMLi..','..jjiMMMiih..','..jiiiiiiih..'],
 BTC=['....i...i....','....h...h....','....hg..hg...','....ghhhg....','....hhhggg...','...hghhggfg..','..hhgghggffg.','..hgghhgfgff.','.hhggfhhgfgg.','.hgggfhhggfg.','.hggfhhhggfg.','.hggfhhgggfg.','.hgfghhgggfg.','.hgfghhggfgg.','.gffghhggfgg.','.gfgghhgfggg.','..fgghhgfggf.','..fgghggfggf.','...ggMNMfgf..','...MNNNMML...','...MNNMMML...','..jMMMMMMLi..','..jjiMMMiih..','..jiiiiiiih..'],
 BTE={z:['..iiiiiiiih..','..ikkiiikkh..','.hhiijjiihhg.','.hg.ijjh.gg..','.g...kk...g..'],o:['..iwkiiikwh..','..iyyiiiyyh..','.hhiijjiihhg.','.hg.ijjh.gg..','.g...kk...g..'],l:['..kwiiikwih..','..yyiiiyyih..','.hhiijjiihhg.','.hg.ijjh.gg..','.g...kk...g..'],a:['..iwkiiikwh..','..iyyiiiyyh..','.hhikkkkihhg.','.hg.mttm.gg..','.g..WmmW..g..']};
function cuBt(e,w,d){const o=gpN();cuS(o,-6,0,w?BTC:BTB);cuS(o,-6,24,BTE[e]);if(d)for(const[k,z]of o.m)o.m.set(k,z==='#6c6882'?'#47435c':z==='#47435c'?'#38334c':z==='#ffa050'?'#a8401c':z==='#e06a28'?'#7c3018':z);return o.m;} /* d = the back row, in its neighbours' shade */
const BTF=[['hh.......................hh','hghh...................hhgf','.hgghh......i.i......hhggf.','.hgfgghh....iji....hhggfgf.','..hgfgggh..iwjwi..hgggfgf..','..hgfgggghhikjkihhggggfgf..','...hgfgggghMNNNMhgggfgff...','...hgf.gggfMNNMLfggg.fgf...','....h...ggfgMMLgfgg...f....','.........gfgggggfg.........','..........fgggggf..........','............f.f............'],
 ['............i.i............','............iji............','...........iwjwi...........','......hhhhhikjkihhhhh......','...hhhgggggMNNNMgggggghh...','.hhggfgggfgMNNMLgfggfggghh.','hggggfggfggfMMLfggfggfggggf','hgg.gfgg.fggggggf.ggfg.ggff','hg...fg...fggggf...gf...gff','h....f.....f.f......f....f.']];
/* the Fruit Bat Colony (l.bt: f = seconds since it was scared off, -1 while it hangs; c = the running combo; q = how far down it reaches): two rows, wing to wing, across the jar beside the one on the twig. They breathe, one looks round now and then, and as a combo grows they wake: some at 2, all at 3. At 4 they fly off over the rim */
function cuBats(c,g,s,t){const b=s.l.bt,P=g.P;if(!b||s.p<=0||s.dnt!=null||b.f>1.6)return;const[x0]=cuXY(s,g,-1),X=x0+9*P,W=g.R-X,n=Math.max(4,Math.floor(W/(12*P))),st=W/n,age=s.age||0;c.save();c.beginPath();c.rect(g.L,-9999,g.R-g.L,9999+g.bot);c.clip();
 for(let r=0;r<2;r++)for(let i=0;i<n;i++){const x=X+st*(i+(r?.5:.02))+(r?0:st*.02),L=29*P,y=r?b.q-L:Math.min(fq(g.top,P)+2*P,b.q-L-5*P),h=Math.abs(Math.sin(i*12.9+r*78.2)*437.5)%1;if(!r&&i===0)continue;
  if(b.f>=0&&!RMO){const u=b.f-h*.35;if(u>=0){const v=Math.min(1.2,u),d=(i%2?1:-1)*(12+h*30)*g.K;const f=fst(t+h,9)%2;fzC(c,'btf'+f,fq(x+d*v,P),fq(y+14*P-v*v*520*g.K,P),P,()=>cuS(gpN(),-13,-6,BTF[f]).m);continue;}}else if(b.f>=0)continue;
  const dn=RMO?0:Math.max(0,1-(age-.3-h*.6)/.35),wk=b.f>=0||b.c>=3||b.c===2&&h>.5,lk=!RMO&&Math.floor(t*.7+h*9)%7===0,e=b.f>=0?'a':wk?'o':lk?'l':'z',w=RMO?0:(Math.floor(t*.9+h*2)%2);if(dn>=1)continue;fzC(c,'bt'+e+w+r,fq(x,P),fq(y-dn*40*P,P),P,()=>cuBt(e,w,!r));}c.restore();}
/* their icons (badges, the depth map, the boss page): the creature itself on 24x24, made when first shown */
if(typeof PXL!=='undefined')for(const k in CUM)if(!PXL[k])PXL[k]=()=>{const cv=document.createElement('canvas');cv.width=cv.height=24;const c=cv.getContext('2d'),m=CUM[k].mk('i');let a=99,b=99,e=-99,f=-99;for(const q of m.keys()){const[i,j]=q.split(',').map(Number);a=Math.min(a,i);b=Math.min(b,j);e=Math.max(e,i);f=Math.max(f,j);}const ox=Math.round((24-(e-a+1))/2)-a,oy=Math.round((24-(f-b+1))/2)-b;c.fillStyle='#2a1a3a';for(const q of m.keys()){const[i,j]=q.split(',').map(Number);for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]])c.fillRect(i+ox+u,j+oy+v,1,1);}for(const[q,z]of m){const[i,j]=q.split(',').map(Number);c.fillStyle=z;c.fillRect(i+ox,j+oy,1,1);}return cv;};
