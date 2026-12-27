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
});
