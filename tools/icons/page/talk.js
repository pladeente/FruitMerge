/* the Dialogue tab: what the characters say, from talk.json (made from the game's lines.js by tools/talk/talk.js). Loaded after check.js, shares $ and el with check.js.
   TE['scalp-hello'] = {l: the part's lines, rv, t}: an edited part, whole. Saved as talk/<id> with l as JSON, and on this device. One made on an older round (rv) is in the game already and is dropped */
let TC=[],TE={},TN={},tdb=null,TW='';const TLS='overripe-talk-1',TMAX=95,TONE=75;
try{const o=JSON.parse(localStorage.getItem(TLS))||{};TE=o.e||{};TN=o.n||{};TW=o.w||'';}catch(e){}
const tKeep=()=>{try{localStorage.setItem(TLS,JSON.stringify({e:TE,n:TN,w:TW}));}catch(e){}},tSay=s=>{$('ts').textContent=s;};
const tJ=JSON.stringify,tId=(c,g)=>c.id+'-'+g.id,tL=(c,g)=>TE[tId(c,g)]?TE[tId(c,g)].l:g.l,tDiff=(c,g)=>{const e=TE[tId(c,g)];return !!e&&tJ(tClean(e.l))!==tJ(g.l);},tClean=l=>l.map(b=>b.map(s=>s.trim()).filter(Boolean)).filter(b=>b.length);
const tQ={},tTm={};
const tPush=async id=>{const q=tQ[id]=tQ[id]||{};if(q.on){q.again=1;return;}if(!tdb){tSay('Kept on this device');return;}q.on=1;tSay('Saving…');try{do{q.again=0;const note=id.endsWith('-note'),e=note?TN[id]||{n:'',t:0}:TE[id];await tdb.doc('talk/'+id).set(note?{n:e.n,t:e.t}:{l:tJ(tClean(e.l)),rv:e.rv,t:e.t});}while(q.again);tSay('Saved');}catch(e){tSay('Kept on this device only: it could not be saved. It tries again when you change something.');}q.on=0;};
const tLater=id=>{tKeep();tSay('Saving…');clearTimeout(tTm[id]);tTm[id]=setTimeout(()=>{delete tTm[id];tPush(id);},500);},tFlush=()=>{for(const id in tTm){clearTimeout(tTm[id]);delete tTm[id];tPush(id);}};
addEventListener('visibilitychange',()=>{if(document.hidden)tFlush();});addEventListener('pagehide',tFlush);
/* change a part: f gets a copy of its lines */
const tEdit=(c,g,f)=>{const id=tId(c,g),l=tL(c,g).map(b=>[...b]);f(l);TE[id]={l,rv:g.rv,t:Date.now()};tLater(id);tCount();};
const tCount=()=>{let n=0;for(const c of TC)for(const g of c.g)if(tDiff(c,g))n++;$('tc').textContent=n?`${n} ${n===1?'part':'parts'} changed, waiting to go into the game.`:'No changes waiting.';for(const b of $('tw').children){const c=TC.find(c=>c.id===b.dataset.w),k=c.g.filter(g=>tDiff(c,g)).length;b.lastChild.lastChild.textContent=k?k+' changed':c.g.reduce((a,g)=>a+tL(c,g).length,0)+' lines';b.setAttribute('aria-pressed',c.id===TW);}};
const tSize=t=>{t.style.height='auto';t.style.height=t.scrollHeight+6+'px';};
const tBtn=(t,f,c)=>{const b=el('button',c||'',t);b.type='button';b.onclick=f;return b;};
/* one part of a character: its lines, each a card with its boxes */
const tPart=(c,g,out,foc)=>{const s=out||el('section','tp'),L=tL(c,g),ch=tDiff(c,g),redo=f=>tPart(c,g,s,f);s.className='tp'+(ch?' chg':'');const h=el('div','th');h.append(el('h2','',g.t),el('p','',g.w));
 const ul=el('ul');L.forEach((bx,i)=>{const li=el('li');if(g.id==='hello'&&!i)li.append(el('small','first','Always said the very first time you ever meet'));
  bx.forEach((tx,j)=>{const d=el('div','tb'),t=el('textarea'),w=el('small','tl');t.value=tx;t.rows=1;t.id=`t-${tId(c,g)}-${i}-${j}`;t.maxLength=240;t.setAttribute('aria-label',`${g.t}, line ${i+1}, box ${j+1}`);const mx=g.one?TONE:TMAX,len=()=>{const n=t.value.replace(/\*/g,'').length;w.textContent=n>mx?`${n} letters. Over ${mx} the writing in the box gets smaller.`:(t.value.match(/\*/g)||[]).length%2?'One star has no partner.':'';tSize(t);};
   t.oninput=()=>{if(/\n/.test(t.value))t.value=t.value.replace(/\n+/g,' ');tEdit(c,g,l=>{l[i][j]=t.value;});len();s.classList.toggle('chg',tDiff(c,g));bk.hidden=!tDiff(c,g);};
   t.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();if(!g.one)add(j+1);}};
   d.append(t);if(bx.length>1){const x=tBtn('×',()=>{tEdit(c,g,l=>{l[i].splice(j,1);});redo([i,Math.max(0,j-1)]);},'tx');x.setAttribute('aria-label',`Remove box ${j+1} of line ${i+1}`);d.append(x);}li.append(d,w);requestAnimationFrame(len);});
  const add=j=>{tEdit(c,g,l=>{l[i].splice(j,0,'');});redo([i,j]);},a=el('div','ta');if(!g.one)a.append(tBtn('Add a box',()=>add(bx.length)));
  const rm=tBtn('Remove line',()=>{const old=tL(c,g)[i];tEdit(c,g,l=>{l.splice(i,1);});redo();const u=el('li','un');u.append(el('span','','Line removed.'),tBtn('Undo',()=>{tEdit(c,g,l=>{l.splice(i,0,old);});redo([i,0]);}));const U=s.querySelector('ul');U.insertBefore(u,U.children[i]||null);u.lastChild.focus();});if(L.length<2){rm.disabled=true;rm.title='Each part needs one line';}a.append(rm);li.append(a);ul.append(li);});
 const f=el('div','tf'),bk=tBtn('Back to what the game says',()=>{tEdit(c,g,l=>{l.splice(0,l.length,...g.l.map(b=>[...b]));});redo();});bk.hidden=!ch;f.append(tBtn('Add a line',()=>{tEdit(c,g,l=>{l.push(['']);});redo([L.length,0]);},'add'),bk);s.replaceChildren(h,ul,f);
 if(foc){const t=$(`t-${tId(c,g)}-${foc[0]}-${foc[1]}`);if(t){t.focus();t.setSelectionRange(t.value.length,t.value.length);}}return s;};
const tShow=w=>{const c=TC.find(c=>c.id===w)||TC[0];if(!c)return;TW=c.id;tKeep();const id=c.id+'-note',n=el('section','tp tn'),t=el('textarea');t.id='t-'+id;t.maxLength=2000;t.value=(TN[id]||{}).n||'';t.setAttribute('aria-label','Ideas for '+c.n);t.oninput=()=>{TN[id]={n:t.value,t:Date.now()};tLater(id);tSize(t);};const h=el('div','th');h.append(el('h2','','Ideas'),el('p','','Anything else you want them to say or do. Claude reads this with your changes.'));n.append(h,t);
 $('tm').replaceChildren(...c.g.map(g=>tPart(c,g)),n);$('tt').textContent=['One line is said at a time, picked at random. A line can have several boxes: a tap moves to the next. *Stars* round a word make it red.',c.tip].filter(Boolean).join(' ');tCount();};
/* the two tabs, #dialogue in the address */
const tabTo=(k,push)=>{const d=k==='dialogue';$('page').classList.toggle('talk',d);$('tI').setAttribute('aria-pressed',!d);$('tD').setAttribute('aria-pressed',d);if(push&&location.hash!==(d?'#dialogue':''))history.replaceState(null,'',d?'#dialogue':'#icons');if(d){document.querySelectorAll('#tm textarea').forEach(tSize);tCount();}else tFlush();};
$('tI').onclick=()=>tabTo('icons',1);$('tD').onclick=()=>tabTo('dialogue',1);addEventListener('hashchange',()=>tabTo(location.hash.slice(1)));
const tBoot=async()=>{try{TC=await fetch('talk.json').then(r=>r.json());}catch(e){$('tc').textContent='The lines did not load. Close the page and open it again.';return;}
 for(const c of TC)for(const g of c.g){const e=TE[tId(c,g)];if(e&&(e.rv||0)<g.rv)delete TE[tId(c,g)];}
 $('tw').replaceChildren(...TC.map(c=>{const b=el('button'),i=el('img'),t=el('span');i.src='talk-'+c.id+'.png';i.alt='';i.width=136;i.height=114;b.dataset.w=c.id;t.append(el('b','n',c.n),el('small','',c.a),el('small','k',''));b.append(i,t);b.onclick=()=>{tFlush();tShow(c.id);};return b;}));
 tShow(TW);tabTo(location.hash.slice(1));};
/* called by check.js once the database is there: the newer of the two copies wins */
const tDb=async u=>{let s;try{s=await u.collection('talk').limit(500).get();}catch(e){tSay('Kept on this device only: the saved lines did not load.');return;}const had={},ck=id=>{const[w,k]=id.split('-'),c=TC.find(c=>c.id===w);return c&&c.g.find(g=>g.id===k);};let ch=0;
 for(const d of s.docs){const v=d.data(),t=+v.t||0;had[d.id]=t;if(d.id.endsWith('-note')){if(!(TN[d.id]&&TN[d.id].t>=t)){TN[d.id]={n:String(v.n||''),t};ch=1;}continue;}const g=ck(d.id);if(!g||(+v.rv||0)<g.rv||TE[d.id]&&TE[d.id].t>=t)continue;try{const l=JSON.parse(v.l);if(Array.isArray(l)&&l.length&&l.every(b=>Array.isArray(b)&&b.every(q=>typeof q==='string'))){TE[d.id]={l,rv:+v.rv,t};ch=1;}}catch(e){}}
 tdb=u;tKeep();if(ch&&TC.length&&!(document.activeElement&&document.activeElement.closest('#tm')))tShow(TW);for(const id in TE)if(TE[id].t>(had[id]||0))tPush(id);for(const id in TN)if(TN[id].t>(had[id]||0))tPush(id);if(TC.length)tCount();};
let tRz=0;addEventListener('resize',()=>{clearTimeout(tRz);tRz=setTimeout(()=>document.querySelectorAll('#tm textarea').forEach(tSize),80);});document.fonts&&document.fonts.ready.then(()=>document.querySelectorAll('#tm textarea').forEach(tSize));
const tReady=tBoot();
