/* the Ideas tab: what we propose, for the user to say yes, change or no to (29 Dec). ideas.json has the text, written by hand: g = groups {t, w, i: [{id, n: name, k: kind, s: where it comes from, y: the user's own words, p: [ids it is fused from], b: what it is for (Extends, Bends a rule or Helps), d: what it does, h: a note, a: its scene, q: a question}]}. Loaded after fuse.js, shares its fB, fIc and FB.
   IA['id'] = {v: 'yes' | 'change' | 'no' | '', n: note, t: changed}, and IA.more = {n} for the box at the end. Saved as ideas/<id> and on this device, the newer copy wins. An id is never used again for another idea */
let IJ=null,IA={},idb=null;const ILS='overripe-ideas-1',IV=[['yes','Build it'],['change','Change it'],['no','No']];
try{IA=JSON.parse(localStorage.getItem(ILS))||{};}catch(e){}
const iKeep=()=>{try{localStorage.setItem(ILS,JSON.stringify(IA));}catch(e){}},iSay=s=>{$('is').textContent=s;},iIn=v=>({v:IV.some(x=>x[0]===v.v)?v.v:'',n:String(v.n||''),t:+v.t||0}),iQ={},iTm={};
const iPush=async id=>{const q=iQ[id]=iQ[id]||{};if(q.on){q.again=1;return;}if(!idb){iSay('Kept on this device');return;}q.on=1;iSay('Saving…');try{do{q.again=0;await idb.doc('ideas/'+id).set({...IA[id]});}while(q.again);iSay('Saved');}catch(e){iSay('Kept on this device only: it could not be saved. It tries again when you change something.');}q.on=0;};
const iFlush=()=>{for(const id in iTm){clearTimeout(iTm[id]);delete iTm[id];iPush(id);}};
addEventListener('visibilitychange',()=>{if(document.hidden)iFlush();});addEventListener('pagehide',iFlush);
const iSet=(id,o)=>{IA[id]={v:'',n:'',...IA[id],...o,t:Date.now()};iKeep();iSay('Saving…');clearTimeout(iTm[id]);iTm[id]=setTimeout(()=>{delete iTm[id];iPush(id);},500);iCnt();};
const iAll=()=>IJ.g.flatMap(g=>g.i),iCnt=()=>{const n=v=>iAll().filter(x=>(IA[x.id]||{}).v===v).length,a=n('yes'),b=n('change'),c=n('no');$('ic').textContent=`${a} to build, ${b} to change, ${c} no, ${iAll().length-a-b-c} to go`;};
const iNote=(id,lab,ph)=>{const t=el('textarea');t.id='i-'+id;t.maxLength=2000;t.rows=1;t.placeholder=ph;t.setAttribute('aria-label',lab);t.value=(IA[id]||{}).n||'';t.oninput=()=>{iSet(id,{n:t.value});tSize(t);};return t;};
const iCard=x=>{const c=el('article','id'),h=el('div','ih'),t=el('div'),b=el('div','ib'),dress=()=>{const v=(IA[x.id]||{}).v||'';c.dataset.v=v;b.querySelectorAll('button').forEach(q=>q.setAttribute('aria-pressed',q.dataset.i===v));};c.dataset.id=x.id;
 t.append(el('b','n',x.n),el('small','',x.k+(x.s?'. '+x.s:'')));h.append(t);c.append(h);if(x.y){const q=el('blockquote','',x.y);q.prepend(el('small','','You wrote'));c.append(q);}
 if(x.p){const p=el('div','ip');for(const k of x.p){const f=FB[k];if(!f)continue;const d=el('div'),s=el('div');s.append(el('b','n',f.n),el('small','',f.d));d.append(fIc(f),s);p.append(d);}c.append(p);}
 if(x.b)c.append(el('p','ir',x.b));c.append(el('p','iw',x.d));if(x.h)c.append(el('p','in',x.h));if(x.a)c.append(el('p','in','In the jar: '+x.a));if(x.q)c.append(el('p','iq',x.q));
 for(const[v,s]of IV){const q=fB(s,()=>{iSet(x.id,{v:(IA[x.id]||{}).v===v?'':v});dress();if(IA[x.id].v==='change')n.focus({preventScroll:true});});q.dataset.i=v;b.append(q);}
 const n=iNote(x.id,'Note on '+x.n,x.q?'Your answer, or what to change':'What to change, or anything else');c.append(n,b);dress();return c;};
const iShow=()=>{$('im').replaceChildren(...IJ.g.map(g=>{const s=el('section','ig'),l=el('div','il');l.append(...g.i.map(iCard));s.append(el('h2','',g.t),el('p','iu',g.w),l);return s;}),(()=>{const s=el('section','ig');s.append(el('h2','','Anything else'),iNote('more','Your own ideas','Ideas that are not here yet, or a note on all of them.'));return s;})());iCnt();iSize();};
const iSize=()=>document.querySelectorAll('#im textarea').forEach(tSize);
/* called by check.js: iGo once the items of the Fusions tab are there, iDb once the database is */
const iGo=async()=>{try{IJ=await fetch('ideas.json').then(r=>r.json());}catch(e){$('ic').textContent='The ideas did not load. Close the page and open it again.';return;}for(const k in IA)IA[k]=iIn(IA[k]);iShow();if(idb)iDb(idb);};
const iDb=async u=>{idb=u;if(!IJ)return;let s;try{s=await u.collection('ideas').limit(500).get();}catch(e){idb=null;iSay('Kept on this device only: your saved answers did not load.');return;}const had={};let ch=0;for(const d of s.docs){const v=iIn(d.data());had[d.id]=v.t;if(IA[d.id]&&IA[d.id].t>=v.t)continue;IA[d.id]=v;ch=1;}
 iKeep();for(const k in IA)if(IA[k].t>(had[k]||0))iPush(k);if(ch&&!(document.activeElement&&document.activeElement.closest('#im')))iShow();};
