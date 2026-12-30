// Direct tests (26 Dec) of what jars can not show: shop prices, coins, levels, growth, drop rates, and items inside a Fusion II. Usage: node unit.js port. Prints FAIL lines, then a count
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');(async()=>{const b=await chromium.launch();const p=await(await b.newContext({serviceWorkers:'block'})).newPage();await p.goto('http://localhost:'+process.argv[2]+'/',{waitUntil:'domcontentloaded'});await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{for(const k in LOCK)PF.d.unlocked[k]=1;PF.save=()=>{};const O=[],T=(id,w,got,want)=>{O.push({id,w,got,want,ok:typeof want==='function'?!!want(got):JSON.stringify(got)===JSON.stringify(want)});};
const N=(ids=[],o={})=>{const R=RG.new('classic',1,'unit');R.dev=1;R.ch=[];R.or=[];R.coins=30;Object.assign(R,o);for(const id of ids)CH[id].o?R.or.push({id}):R.ch.push({id});return R;};
const t=(id,w,f)=>{try{f();}catch(e){O.push({id,w,ok:false,got:String(e).slice(0,140)});}};
const S=(R,o={})=>RG.score(R,10,{l:4,nr:1,fa:'x',fm:{},combo:0,bull:false,n:8,jd:6,dl:12,jm:3,sm:1,pu:0,tu:0,gold:0,rk:0,high:false,first:false,wb:0,pin:0,wt:0,...o}).m;
t('coupon','price',()=>T('coupon','shop price 1 less',RG.cost(N(['coupon']),6),RG.cost(N(),6)-1));
t('packet','seed',()=>T('packet','seed 1 less',RG.sdCost(N(['packet']),3),RG.sdCost(N(),3)-1));
t('sbank','seed',()=>{const a=N(['sbank']),c=N(['sbank']);a.sd[3]=3;c.sd[3]=6;T('sbank','price stops at level 3',RG.sdCost(c,3),RG.sdCost(a,3));});
t('cbin','seed',()=>{const a=N(['cbin']);a.jst={kills:9};T('cbin','3 less at most',RG.sdCost(a,3),Math.max(1,RG.sdCost(N(),3)-3));});
t('bank','interest',()=>{const a=N(['bank'],{coins:90}),c=N([],{coins:90}),cf=RG.jarCfg(a);RG.payout(a,cf,8);RG.payout(c,cf,8);T('bank','8 against 4',[a.lint,c.lint],[8,4]);});
t('snow','grow',()=>{const a=N(['snow']);RG.snow(a,5);const v=a.ch[0].v;RG.snow(a,4);T('snow','+.04 at 5 left, none at 4',[v,a.ch[0].v],[.04,.04]);T('snow','x1.04',+(S(a)/S(N())).toFixed(2),1.04);});
t('tnote','skip',()=>{const a=N(['tnote']);a.jar=0;RG.skip(a);T('tnote','+.12 a skip',a.ch[0].v,.12);});
t('hpass','skip',()=>{const a=N(['hpass']);a.jar=0;RG.skip(a);T('hpass','takes both',!!RG.skipTake(a,'both'),true);});
t('gobble','sell',()=>{const a=N(['gobble','juicer']),v=RG.sv(a,a.ch[1]),c0=a.coins;RG.sell(a,1);T('gobble','eats it, no coins',[a.ch[0].v,a.coins],[.25*v,c0]);});
t('lchange','sell',()=>{const a=N(['lchange','juicer']),v=RG.sv(a,a.ch[1]),c0=a.coins;RG.sell(a,1);T('lchange','2 more',a.coins-c0,v+2);});
t('gard','boss',()=>T('gard','1 level',RG.garden(N(['gard'])).length,1));
t('collar','xp',()=>{const a=N(['collar','pet']),c=N(['pet']);RG.pxp(a,a.ch[1],4);RG.pxp(c,c.ch[0],4);T('collar','twice',a.ch[1].x,2*c.ch[0].x);});
t('alpha','xp',()=>{const a=N(['alpha','pet']);RG.pxp(a,a.ch[1],4);T('alpha','three times',a.ch[1].x,12);T('alpha','x1.35 a pet',S(a)/S(N(['pet'])),x=>x>1.3&&x<1.75);});
t('vcap','caps',()=>T('hvig','30 40 55 70 90',[[],['hvig'],['hvig2'],['hvig3'],['hvig4']].map(x=>RG.vcap(N(x))),[.3,.4,.55,.7,.9]));
t('tsh','caps',()=>T('tsh','1 2 3 4',[[],['tsh'],['tsh2'],['tsh3']].map(x=>RG.tcap(N(x),'shake')),[1,2,3,4]));
t('graft','fusion',()=>{const a=N(['graft','volcano']),c=N(['volcano']);T('graft','+2 for a fusion',CH.graft.add({ch:{},nfu:1}),2);T('graft','counted in play',S(a)>S(c),true);});
t('root','fuse',()=>{const a=N(['root',...CH.volcano.fu]),s0=a.sd.reduce((x,y)=>x+y,0);const o={k:'fu',id:'volcano'};a.crate={opts:[o],tier:'wood'};let ok=RG.take(a,0);T('root','+2 levels',a.sd.reduce((x,y)=>x+y,0)-s0,2);});
t('crew','full',()=>{const k=Object.keys(CH).filter(k=>!CH[k].o&&!CH[k].fu&&!CH[k].req&&!CH[k].x&&!CH[k].add&&!CH[k].chip&&!PLK[k]&&CH[k].r<2);const a=N(['crew']);const n=RG.slots(a);while(a.ch.length<n)a.ch.push({id:k[a.ch.length]});T('crew','x2 when full',RG.ro(a).full&&!!RG.ro(a).full(),true);T('crew','x2',CH.crew.x({full:1}),2);});
t('spender','spent',()=>T('spender','up to x2',[0,2,10,20,40].map(q=>CH.spender.x({spt:q})),[1,1.1,1.5,2,2]));
t('cint','interest',()=>{const a=N(['cint'],{coins:40}),cf=RG.jarCfg(a);const k0=JSON.stringify([a.intc,a.st]);T('cint','+.05 a coin, up to 5',[CH.cint.add({intc:10}),CH.cint.add({intc:999})],[.5,5]);});
t('net','save',()=>{const a=N(['net']);T('net','works once',[RG.net(a),RG.net(a)],[true,false]);});
t('vintage','grow',()=>T('vintage','reads its growth',CH.vintage.add({ch:{v:.16}}),.16));
t('smash','grow',()=>{for(const [id,d] of [['smash',.25],['flyer',.25],['cactus',.1]]){const a=N([id]),o=RG.ro(a);o.grow(id,d);o.grow(id,d);T(id,'two goes, for the rest of the run',[a.ch[0].v,+(S(a)-S(N())).toFixed(2)],[2*d,2*d]);}});
t('dbub','two',()=>T('dbub','x8 for two Balloons only',[S(N(['dbub']),{bub:1})/S(N()),S(N(['dbub']))/S(N())],[8,1]));
t('recess','x2',()=>T('recess','x2 for a Strawberry and a Grape, +.25 a small one',[S(N(['recess']),{l:1})/S(N(),{l:1}),S(N(['recess']),{l:2})/S(N(),{l:2}),S(N(['recess']))/S(N()),+(S(N(['recess']),{ncs:4})-S(N())).toFixed(2)],[2,2,1,1]));
t('belfry','kp',()=>{const a=N(['wisp','gbat']);a.ch[0].x=9;RG.fuse(a,'belfry');T('belfry','keeps the bat\'s XP, x1.75 for a Ghost',[a.or.length,a.ch.map(c=>[c.id,c.x]),S(a,{ghm:true})/S(a),PLK.belfry],[0,[['belfry',9]],1.75,'bat']);});
t('china','grow',()=>{const a=N(['sglass','demo']);RG.fuse(a,'china');const o=RG.ro(a);o.grow('china',.2);o.grow('china',.2);T('china','a charm, +.2 a Glass',[a.or.length,a.ch[0].id,+(S(a)-S(N())).toFixed(2)],[0,'china',.4]);});
t('orfu','fuse',()=>{for(const id of['ppear','syrup']){const a=N(CH[id].fu);RG.fuse(a,id);T(id,'an Orchard item',[a.ch.length,a.or.map(o=>o.id)],[0,[id]]);}});
t('bfest','line',()=>T('bfest','x2.5 above the line only',[S(N(['bfest']),{hi:true})/S(N()),S(N(['bfest']))/S(N())],[2.5,1]));
t('wreck2','score',()=>{for(const id of['cwill','sbirch'])T(id,'an Orchard item, not a charm',[CH[id].o,CH[id].r],[1,1]);for(const id of['polar','tether'])T(id,'a tool with 5 charge',TL[id]&&RG.need(N(),id),5);});
t('b2fu','fuse',()=>{for(const id of['pogo','jackbox','power','aurora','wreck','lava']){const a=N(CH[id].fu);RG.fuse(a,id);T(id,'one Orchard item from its two halves',[a.ch.length,a.or.map(o=>o.id)],[0,[id]]);}});
t('b3fu','fuse',()=>{for(const id of['pinata','bubble','dolls','disco','puffer']){const a=N(CH[id].fu);RG.fuse(a,id);T(id,'one Orchard item from its two halves',[a.ch.length,a.or.map(o=>o.id)],[0,[id]]);}});
t('b4fu','fuse',()=>{for(const id of['wine','souffle','starter','eggs','crumble','hollow','flytrap','confetti','nye','mash','stunt','slevel','tmix','rcandy','ophouse','nleaf','obask','ehunt','hchest','grena','ofence','cboard']){const a=N(CH[id].fu);RG.fuse(a,id);T(id,'one Orchard item from its two halves',[a.ch.length,a.or.map(o=>o.id)],[0,[id]]);}});
t('b3ch','score',()=>{for(const id of['stories','spurt','second2','loose','colours']){const a=N([]);RG.chAdd(a,{id});RG.has(a,id).v=.5;T(id,'adds the Mult it has earned',[CH[id].r,CH[id].add({ch:RG.has(a,id)})],[1,.5]);}});
t('b5ch','score',()=>{for(const id of['elbow','window','beckon','slist','lowp']){const a=N([]);RG.chAdd(a,{id});RG.has(a,id).v=.5;T(id,'adds the Mult it has earned',[CH[id].r,CH[id].add({ch:RG.has(a,id)})],[1,.5]);}
 for(const id of['herb','para']){const a=N([]);RG.chAdd(a,{id});RG.has(a,id).v=.3;T(id,'multiplies by what it has earned',[CH[id].r,CH[id].x({ch:RG.has(a,id)})],[2,1.3]);}
 T('breeder','×2.5 from the 6th variant on',[CH.breeder.x({vd:5}),CH.breeder.x({vd:6})],[1,2.5]);T('practice','+0.04 for each time the size was made',CH.practice.add({l:3,mdn:10}),.4);});
t('b7ch','score',()=>{
 {const a=N(['room']);T('room','x3 alone in 5 slots',[RG.slots(a),S(a)],[5,3]);a.ch.push({id:'juicer'},{id:'honey'});T('room','x2 with two others',S(a)/S(N(['juicer','honey'])),v=>Math.abs(v-2)<.01);a.ch.push({id:'bull'},{id:'early'});T('room','x1 when full',CH.room.x({emp:RG.emp(a)}),1);const b=N(['room','stow']);T('room','Stowaway takes no slot',RG.emp(b),4);a.ch.splice(2);a.up.pouch=1;T('room','one more slot, one more empty',RG.emp(a),4);}
 T('still2','+0.4 a fruit',[0,1,3].map(sln=>+S(N(['still2']),{sln}).toFixed(2)),[1,1.4,2.2]);
 {const sc=(ids,cut,o)=>{const a=N(ids);const c=a.ch.find(x=>x.id==='cutting');if(c&&cut)c.cut=cut;return S(a,o);};T('cutting','add twice',+(sc(['cutting','gobble'],0)).toFixed(2),1);
  T('cutting','Underdog twice',[sc(['cutting','under'],0,{sml:2}),sc(['cutting','under'],'under',{sml:2})],[2,3]);T('cutting','Breathing Room twice (3 empty)',sc(['cutting','room'],'room'),2.5*2.5);T('cutting','with Stowaway (x1.75): three times',+sc(['stow','cutting','under'],'under',{sml:2}).toFixed(2),7);
  const a=N(['cutting','under','juicer','pet']);T('cutting','picks',[RG.cuP(a,1),RG.cuP(a,1),RG.cuP(a,0),RG.cuP(a,3),RG.cuP(a,9)],[true,false,false,false,false]);RG.sell(a,1);T('cutting','sold: nothing, and no crash',[RG.cuC(a),S(a)>0],[null,true]);T('cutting','pick again',[RG.cuP(a,1),RG.cuC(a).id],[true,'juicer']);
  a.off=1;T('cutting','switched off by the Thief',S(a),S((()=>{const q=N(['cutting','juicer','pet']);q.off=1;return q;})()));
  T('cutting','never a pet, Legendary, Cursed or fused charm',Object.keys(CH).filter(k=>RG.cuK(k)&&(PLK[k]||CH[k].r>2||CH[k].fu)).length,0);T('cutting','how many it can copy',Object.keys(CH).filter(k=>RG.cuK(k)&&!CH[k].o).length,n=>n>95);}
 {const a=N(['timer']);T('timer','starts full',RG.ac(a.ch[0]),10);}});
t('b6ch','score',()=>{const pr=(ch,l,o)=>{const a=N(ch);return RG.score(a,RG.bp(a,l),{l,nr:1,fa:FAM[l-1],fm:{},combo:0,n:8,jd:6,dl:12,jm:3,sm:1,pu:0,tu:0,gold:0,rk:0,wb:0,pin:0,wt:0,...o});};
 {const a=N(['rainy','antique','gobble']);const s0=RG.sv(a,a.ch[0]);a.ch[0].v=7;T('rainy','sells for 1 more a jar cleared',RG.sv(a,a.ch[0])-s0,7);T('antique','+0.1 for each coin all three sell for',[RG.svA(a),+(RG.score(a,10,{l:4,nr:1,fa:'ci',fm:{},combo:0,n:8,jd:6,dl:12,jm:3,sm:1,pu:0,tu:0,gold:0,rk:0,wb:0,pin:0,wt:0}).m-1).toFixed(2)],[a.ch.reduce((q,c)=>q+RG.sv(a,c),0),+(RG.svA(a)*.1).toFixed(2)]);RG.sell(a,0);T('rainy','Gobbler eats its price',RG.has(a,'gobble').v,(s0+7)*.25);}
 {const a=N(['rainy']);a.jar=0;RG.offer(a);RG.advance(a,0);T('rainy','+1 when a jar is cleared',a.ch[0].v,1);}
 T('techb','Berry Picker on a Lemon, Orange, Rockmelon and Apple pair',[4,5,10,6].map(l=>pr(['techb','picker'],l).chips-pr(['techb'],l).chips),[15,15,15,0]);T('techb','not without it',[4,5,10].map(l=>pr(['picker'],l).chips-pr([],l).chips),[0,0,0]);T('techb','keeps Citrus: Pome and Stone charms do not count it',pr(['techb','cider'],4).m,1);
 T('under','+0.5 a size',[0,1,4].map(sml=>pr(['under'],3,{sml}).m),[1,1.5,3]);T('ladder','steps',[0,1,2,3,6,9].map(stl=>pr(['ladder'],3,{stl}).m),[1,1.5,2,2.5,4,4]);T('cake','turned over',[1,2,5,10].map(l=>pr(['cake'],l).p),[66,55,28,3]);T('cake','not without it',[1,10].map(l=>pr([],l).p),[3,66]);});
t('b5rr','shop',()=>{const a=N([]);RG.chAdd(a,{id:'window'});a.coins=99;a.shop=RG.stock(a,{});RG.reroll(a);RG.reroll(a);T('window','grows with each reroll',RG.has(a,'window').v,.2);});
t('trigger','rapid',()=>T('trigger','+.4 a rapid fire',+(S(N(['trigger']),{rf:2})-S(N())).toFixed(2),.8));
t('dayoff','skip',()=>{const a=N(['tnote','hpass']);a.ch[0].v=.24;RG.fuse(a,'dayoff');a.jar=0;const d0=RG.jarCfg(a).drops,b=N();b.jar=1;const w=RG.jarCfg(b).drops;RG.skip(a);const d1=RG.jarCfg(a).drops,bt=RG.skipTake(a,'both');RG.offer(a);RG.advance(a,0);T('dayoff','grows .2, both tickets, 3 drops for one jar',[a.ch[0].v,bt,d1-w,'xd'in a.ch[0]],[.44,true,3,false]);});
t('ghand','mult',()=>{const a=N([],{tl:[{id:'ghand',c:0}]}),w=N(['wallet']);T('ghand','keeps Fat Wallet',S(a),S(w));});
t('medusa','mult',()=>{const a=N([],{tl:[{id:'medusa',c:0}]});T('medusa','x3 on the gold line only',[S(a,{high:true})/S(N()),S(a)/S(N())],[3,1]);});
t('mesh','grow',()=>{const a=N(['pip'],{tl:[{id:'sieve',c:0}]});a.ch[0].v=.6;RG.fuse(a,'mesh');RG.made(a,1);T('mesh','takes Pip Collector\'s growth and goes on',[a.tl[0].id,a.tl[0].v,a.ch.length,+(S(a)-S(N())).toFixed(2)],['mesh',.63,0,.63]);});
t('dbl','table',()=>{const K=Object.keys(DVP),S=new Set(K.map(k=>[...DVP[k]].sort().join()));T('dbl','28 doubles, no pair twice, each with a name, a colour and a look',[K.length,S.size,K.filter(k=>!SPN[k]||!SPC[k]),K.filter(k=>!MXV[k]&&!['wgl','puf','regg','blz'].includes(k))],[28,28,[],[]]);
 T('dbl','the hybrids draw the same pair as the rules use',Object.keys(HYB).filter(k=>HYB[k].p.join()!==DVP[k].join()),[]);T('splice','every variant but Static has doubles to turn into, each with it inside',[...VSPS].filter(v=>v!=='static'&&!(DVL[v]||[]).length||(DVL[v]||[]).some(k=>!DVP[k].includes(v))),[]);const N0=Object.values({...CH,...TL}).map(q=>q.n.toUpperCase());T('dbl','no hybrid has the name of an item',Object.keys(HYB).filter(k=>N0.includes(SPN[k])),[]);});
t('hyo','fuse',()=>{T('hyo','every hybrid has a fusion made of its own two variants, all three 1 in 12',Object.keys(HYB).filter(k=>{const id=HYO[k],V=id?VSP.filter(v=>v[0]===id):[],D=id?DVS.filter(v=>v[0]===id):[];return !id||!CH[id]||V.map(v=>v[2]).sort().join()!==[...DVP[k]].sort().join()||V.concat(D).some(v=>v[1]!==12)||D.length!==1||D[0][2]!==k||CH[id].fu.some((q,i)=>!VSP.some(v=>v[0]===q&&V.some(w=>w[2]===v[2])));}),[]);});
/* Fusion II and other keep-all fusions: every part's own scoring must still be there */
const lost=[];for(const id in CH){const d=CH[id];if(!d.kp)continue;const parts=[],go=x=>{for(const q of CH[x]&&CH[x].fu||[]){parts.push(q);if(CH[q]&&CH[q].kp)go(q);}};go(id);const R=N([id]);for(const q of parts)if(CH[q]&&!RG.hz(R,q))lost.push(id+'<'+q);}T('kp','every part still counts as held',lost,[]);
const KP={};for(const id in CH)if(CH[id].kp){const go=x=>{for(const q of CH[x]&&CH[x].fu||[]){(KP[q]=KP[q]||[]).push(id);if(CH[q]&&CH[q].kp)go(q);}};go(id);}
return{O,KP};});
const bad=r.O.filter(x=>!x.ok);bad.forEach(x=>console.log('FAIL',x.id,x.w,'got',JSON.stringify(x.got),'want',typeof x.want==='undefined'?'(test)':JSON.stringify(x.want)));console.log(r.O.length,'tests,',bad.length,'fail');
/* rules that ask RG.has (the item itself) for a part a keep-all fusion holds: each is a rule the fusion may have lost */
const src=['rogue.js','rogue-ui.js','app.js','bag.js','menus.js','wide-ui.js','shopfront.js'];const hit={};for(const f of src)fs.readFileSync(path.join(__dirname,'..','..',f),'utf8').replace(/\/\*[\s\S]*?\*\//g,m=>m.replace(/[^\n]/g,'')).split('\n').forEach((l,i)=>{for(const m of l.matchAll(/RG\.has\(\w+,'(\w+)'\)/g))if(r.KP[m[1]])(hit[m[1]]=hit[m[1]]||[]).push(f+':'+(i+1));});
console.log('asked by name although a keep-all fusion can hold it:');for(const k in hit)console.log(' ',k,'in',r.KP[k].join(','),'|',[...new Set(hit[k])].join(' '));await b.close();})();
