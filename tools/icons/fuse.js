/* The Fusions tab of the audit page (28 Dec, the user: a place to suggest fusions, with art).
   node tools/icons/fuse.js make: writes page/fuse.json, every charm, Orchard item and tool with its text, category and the fusions it is in already. Run it after an item or fusion is added or reworded, then publish fuse.json. A new item needs a place in GR: it stops and names it if not.
   node tools/icons/fuse.js read <file> [--save]: the user's ideas in words, with each item's text. The file is what db_list (collection `fuse`, as_file) saved. --save keeps them in saved/fusions.json too */
const vm=require('vm'),fs=require('fs'),path=require('path'),R0=path.join(__dirname,'../..'),PG=path.join(__dirname,'page/fuse.json');
const c={console,Math};c.window=c;c.localStorage={getItem:()=>null};c.document={addEventListener(){},querySelector:()=>null};vm.createContext(c);
for(const f of['icons.js','icons24.js','rogue.js'])vm.runInContext(fs.readFileSync(path.join(R0,f),'utf8'),c);
const{CH,TL,RAR,ICN}=vm.runInContext('({CH,TL,RAR,ICN})',c);
/* each item once, by what it is mostly about. In this order on the page */
const GR={
'Pets':'pet gbat ffox bpos rpos ckt lori falc curr whip bmin qok magpie bee mole hog lady flock bbath swoop bowl treats chrys appetite collar dbag pcount truffle wfed pack xpol treat bbrush gumt school hive whistle',
'Fruit families':'csq tpunch bbowl fsalad ftree medley zest picker cider pit citrus berry crop techb',
'Small fruit':'crumbs fry pip bite psq kindl nurs corch runner vineyd srain dew sieve shears knife lowp cake under',
'Big fruit':'heavy fever bbrk ball sky lslide oak tiki horn soil weed mulch hothouse scrump gourd espal valen oblos lterr tbrz brom ripen still2',
'Gold fruit':'gold leaf alch gberry pdirt gdel lemonade gplate gstd hall grain prosp ghour gapple midas',
'Boom and destroying':'boom compost ash shortf shrap demo zbomb bbomb cblast cbin bonfire gtree term wfall cbomb harvest',
'Fruit variants':'spec popper kintsugi compote mimic briar pea tyolk hvig seance chim splice haunt bvine ggraft monst lateh cplum bhedge podt mutag tstem wisp dfield sglass ftrap krose holly sunf squash cwill sbirch smash flyer dbub cactus helium stories spurt second2 loose colours herb couple para breeder',
'Wildcards':'joker wcard masq tarot vine',
'Rocks, frost and mould':'garg geode ppol bcheese isculpt hstone rgard mring fpock seasons petrify shatter',
'Combos and many merges':'chain hot metro fin dom droll echo htrick cresc moment knock glade hotbed shake whirl rumble blend stopw practice slist ladder timer',
'Where a merge happens':'hoard tidy wire limbo net wall low fshow balc cstage glass brink stooth phoenix pcook mtap sink dand lead anchor chairs',
'Throws and speed':'lob trick ricochet curve pinball quick rfire wsock rubber sling moon tilt',
'Tools':'bowl2 juggle spark show drive crowd encore battery dynamo jstart tremor recyc tsmith linger fright tsh ipact sbush elbow',
'"1 in" chances':'lucky snake shoe dnoth foot beckon',
'Coins and shop':'scratch piggy coupon wallet bank crew ribbon orch tjar lchange cint spender gobble mtree cash window rainy antique',
'Seeds':'abacus gard packet sprout hmoon sbank poly root vol pancake',
'Drops and timing':'bull early clutch bag tnote hpass snow slow ripe fertile close passer dblos lode cellar pyo terr comp bump mono drill second fore swap twin sample punnet lodestar polar tether rewind ddown reach tdrop scales2 skewer trapd capsule globe freeze2 claw ubend sunglass',
'One big merge':'crit dtake cmir lime nova lout smaple',
'Plain and growing Mult':'juicer honey vintage heir flag stow graft room cutting'};
const at={};for(const g in GR)for(const k of GR[g].split(' ')){if(at[k]||!CH[k]&&!TL[k]){console.log('GR: wrong or twice',k);process.exit(1);}at[k]=g;}
const all=[...Object.entries(CH).map(([k,v])=>[k,v,v.o?'o':'c']),...Object.entries(TL).map(([k,v])=>[k,v,'t'])];
if(process.argv[2]==='make'){
 const ic=new Set(JSON.parse(fs.readFileSync(path.join(__dirname,'page/icons.json'),'utf8')).map(r=>r.id)),bad=[],L=[];
 for(const[k,v,t]of all){if(v.lvp)continue; /* the later levels of Hybrid Vigour and Toolshed: the first stands for them */
  const p=ic.has(k)?k:ic.has(ICN[k])?ICN[k]:0;if(!p)bad.push('no icon '+k);if(!v.fu&&!at[k])bad.push('no category '+k);if(typeof v.d!=='string')bad.push('no text '+k);
  L.push({id:k,k:t,n:v.n,r:v.r||(v.fu?3:0),d:v.d,g:v.fu?undefined:at[k],p:p===k?undefined:p,fu:v.fu});}
 if(bad.length){console.log(bad.join('\n'));process.exit(1);}
 fs.writeFileSync(PG,JSON.stringify({r:RAR,g:Object.keys(GR)}).slice(0,-1)+',"i":[\n'+L.map(x=>JSON.stringify(x)).join(',\n')+'\n]}\n');console.log(L.length+' items');
}else if(process.argv[2]==='read'){
 const D=[],add=o=>{if(!o||typeof o!=='object')return;if(Array.isArray(o))return o.forEach(add);if(o.id&&o.data)D.push(o);else if(o.docs)add(o.docs);};const t=fs.readFileSync(process.argv[3],'utf8');try{add(JSON.parse(t));}catch(e){for(const l of t.split('\n'))try{add(JSON.parse(l));}catch(_){}}
 const N={c:'charm',o:'Orchard',t:'tool'},V=D.filter(d=>!d.data.x).sort((a,b)=>(a.data.m||0)-(b.data.m||0));
 for(const{id,data:d}of V){console.log(`\n${d.n||'(no name yet)'}  [${id}]`);for(const k of'cot')for(const i of(d.p||{})[k]||[]){const v=CH[i]||TL[i];console.log('  '+N[k]+': '+(v?`${v.n} (${i}, ${RAR[v.r||(v.fu?3:0)]}): ${v.d}`:i?'GONE '+i:'not picked yet'));}
  console.log('  Ability, '+(d.ab==='me'?'theirs: '+(d.d||'(nothing yet)'):'for Claude to suggest'));console.log('  Art, '+(d.ar==='me'?'theirs: edits/'+id:'for Claude to draw'));if(d.i)console.log('  Notes: '+d.i);}
 console.log(`\n${V.length} ideas, ${D.length-V.length} removed`);
 if(process.argv.includes('--save')){fs.writeFileSync(path.join(__dirname,'saved/fusions.json'),'{\n'+D.sort((a,b)=>a.id<b.id?-1:1).map(d=>JSON.stringify(d.id)+':'+JSON.stringify(d.data)).join(',\n')+'\n}\n');console.log('kept in saved/fusions.json');}
}else console.log('make, or read <file> [--save]');
