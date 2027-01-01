/* the characters' lines, between lines.js (the game) and the Dialogue tab of the icon audit page.
   node tools/talk/talk.js make                    lines.js to tools/icons/page/talk.json (what the tab shows). A part whose lines changed goes up a round (rv)
   node tools/talk/talk.js pull <file> [--write]   the user's edits (what db_list as_file saved of the page's collection `talk`) into lines.js, then make. Without --write it only shows them
   One edit is {l: the part's lines as JSON, rv: the round it was made on, t}. An edit from an older round is in the game already and is skipped. `<who>-note` {n} is free text to us: it is printed, never written */
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'../..'),LF=path.join(R,'lines.js'),TF=path.join(R,'tools/icons/page/talk.json');
/* who, and for each part: its name, when it is said, 1 = one box only (said over the close-up, or while he does something) */
const W={
scalp:{n:'The Scalper',a:'Fox. Sells back what you sold.',tip:'A box that starts with Huehue makes him laugh.',g:{
 hello:['Hello','You tap him on the map. One of these at random.'],again:['Hello again','You met him before in the same run.'],rich:['You are rich','While he opens his coat, if you hold 30 coins or more.',1],
 sale:['You buy something','In the coat, after you buy.',1],poor:['Not enough coins','You try to buy what you can not afford.',1],limit:['His limit','You bought the most he sells.',1],soldout:['Sold out','You bought everything he had.'],
 hen:['You tap the hen','In the coat.',1],done:['Goodbye, you bought','His coat is shut and you bought something.'],bye:['Goodbye, now and then','Now and then in place of the one above.'],
 nothing:['Goodbye, you bought nothing','His coat is shut and you bought nothing.'],nosale:['Goodbye, bought nothing, now and then','Now and then in place of the one above.'],under:['Last words','As he leaves. Only the first line is used.',1]}},
reg:{n:'Spanna',a:'Koala. Thinks you are his mate Davo and that he owes you.',tip:'A box that starts with Zzz makes him nod off.',g:{
 hello:['Hello','You tap him on the map. One of these at random.'],again:['Hello again','You met him before in the same run.'],gum:['You have a gum tree','Hello, with Gum Tree in your Orchard: he always has a Rare then.'],
 esky:['He opens the esky','Over the open esky, before the picture closes in.',1],ibis:['You tap the ibis','In the esky.',1],take:['You take something','His esky is shut and you took something good.'],
 junk:['You take the junk','His esky is shut and you took the rubbish.'],nothing:['You take nothing','His esky is shut and you took nothing.'],under:['After he falls off his stool','Only his paw is left in the picture. Only the first line is used.',1]}},
swin:{n:'Dodgy',a:'Rabbit. Three cups, and one of your charms under them.',tip:'',g:{
 hello:['Hello','You tap him on the map. One of these at random.'],again:['Hello again','You met him before in the same run.'],ask:['Pick a charm','While you choose the charm to hand over.',1],speed:['Pick a speed','Slow, quick or blur.',1],
 shuffle:['The cups go round','While he moves them.',1],pick:['Which cup?','The cups have stopped.',1],win:['You found it','Your charm comes back better.'],lose:['Wrong cup','You get another charm of the same rarity.'],
 baby:['A baby rabbit is under the cup','A wrong cup, with one of his children in it.',1],nothing:['You walk away','You leave before you hand over a charm.'],bye:['Goodbye','After the game, as he leaves.',1]}},
tyg:{n:'Tygar',a:'Tiger shark. Lends coins, and sells what you can not afford yet.',tip:'A box that starts with Haha makes him laugh.',g:{
 hello:['Hello','You tap him on the map. One of these at random. The first is said the first time you ever meet him.'],again:['Hello again','You met him before in the same run.'],case:['He opens his case','Before the picture closes in.',1],
 loan:['You borrow','The case is shut and you took a loan.'],item:['You take an item and owe him','The case is shut, you took an item and did not pay all of it.'],paid:['You buy an item in full','The case is shut and you owe him nothing.'],
 nothing:['You take nothing','The case is shut and you took nothing.'],owe:['On the Pay back card','You tap Pay back Tygar? in the shop.',1],back:['You pay back the last of it','In the shop.',1]}},
tygc:{n:'Tygar collects',a:'You did not pay, and the boss of the next depth is beaten. It rains.',tip:'In Hello, the last box is the one he roars. The ones before it are calm.',g:{
 hello:['Hello','He is under the lamp again. The last box is roared.'],take:['He starts to take','Your coins start to go.',1],below:['You run out of coins','Your coins go below 0.',1],item:['He takes the item back','His claw comes down for it, or for the coins you borrowed.',1],
 sold:['The item is gone','You sold it or put it in a fusion, so you pay for it too.',1],end:['He is done','The case is shut.']}}};
const D=(()=>{const s=fs.readFileSync(LF,'utf8');return new Function(s+';return LNS')();})(),src=()=>fs.readFileSync(LF,'utf8').split('const LNS=')[0]+'const LNS={\n'+Object.entries(D).map(([w,g])=>w+':{\n'+Object.entries(g).map(([k,v])=>k+':[\n'+v.map(l=>'['+l.map(s=>JSON.stringify(s)).join(', ')+']').join(',\n')+']').join(',\n')+'}').join(',\n')+'};\n';
const make=()=>{let o=[];try{o=JSON.parse(fs.readFileSync(TF,'utf8'));}catch(e){}const T=Object.entries(W).map(([w,c])=>({id:w,n:c.n,a:c.a,tip:c.tip,g:Object.entries(c.g).map(([k,[t,wh,one]])=>{const q=((o.find(x=>x.id===w)||{}).g||[]).find(x=>x.id===k),l=D[w][k];if(!l)throw Error('no lines: '+w+' '+k);return{id:k,t,w:wh,...(one?{one:1}:{}),rv:q?q.rv+(JSON.stringify(q.l)!==JSON.stringify(l)):1,l};})}));
 for(const w in D)for(const k in D[w])if(!W[w]||!W[w].g[k])throw Error('not in the table here: '+w+' '+k);fs.writeFileSync(TF,'[\n'+T.map(c=>JSON.stringify(c)).join(',\n')+'\n]\n');console.log('talk.json:',T.map(c=>c.n+' '+c.g.reduce((a,g)=>a+g.l.length,0)+' lines').join(', '));};
const [,,cmd,f,wr]=process.argv;
if(cmd==='make')make();
else if(cmd==='pull'){const T=JSON.parse(fs.readFileSync(TF,'utf8')),E=[],add=o=>{if(!o||typeof o!=='object')return;if(Array.isArray(o))return o.forEach(add);if(o.id&&o.data)E.push(o);else if(o.docs)add(o.docs);},t=fs.readFileSync(f,'utf8');try{add(JSON.parse(t));}catch(e){for(const l of t.split('\n'))try{add(JSON.parse(l));}catch(_){}}
 let n=0;for(const{id,data}of E){const[w,k]=id.split('-'),c=T.find(x=>x.id===w),g=c&&c.g.find(x=>x.id===k);if(k==='note'){if(data.n)console.log(`\nNOTE, ${c?c.n:w}: ${data.n}`);continue;}if(!g){console.log('no such part:',id);continue;}if((+data.rv||0)<g.rv)continue;
  let l;try{l=JSON.parse(data.l);}catch(e){console.log('not readable:',id);continue;}l=l.map(b=>b.map(s=>String(s).replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/…/g,'...').replace(/[–—]/g,', ').replace(/\s+/g,' ').trim()).filter(Boolean)).filter(b=>b.length);if(!l.length){console.log('empty, left alone:',id);continue;}
  const A=g.l.map(b=>b.join(' / ')),B=l.map(b=>b.join(' / '));if(A.join('\n')===B.join('\n'))continue;n++;console.log(`\n${c.n}, ${g.t}`);for(const s of A)if(!B.includes(s))console.log('  - '+s);for(const s of B)if(!A.includes(s))console.log('  + '+s);for(const b of l)for(const s of b){if(/[^\x20-\x7e]/.test(s))console.log('  ! a letter the game font may not have: '+s);if((s.match(/\*/g)||[]).length%2)console.log('  ! an odd star: '+s);}D[w][k]=l;}
 console.log(`\n${n} parts changed`);if(wr==='--write'&&n){fs.writeFileSync(LF,src());make();}}
else console.log('make, or pull <file> [--write]');
