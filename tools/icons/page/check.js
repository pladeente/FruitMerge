/* the checker: every icon as a card, Good, Fault and notes. The editor is edit.js, both share these names.
   AUD is the number of the check going on: a mark from an earlier check (its `a`) counts as no mark. pal.json holds the number we set, the page's database (meta/audit) a later one the user started.
   RV is the round of an icon: a mark or drawing made on an earlier round is for the picture before.
   Reviewed (purple, the user, 27 Dec): every icon marked good or drawn by the user in this check moves out of its kind into it, and can be drawn again from there. A fault, or Good taken off, puts it back. SH is the list on screen: it only changes when the filters do or a view closes, so Next and Previous stay in place */
const $=i=>document.getElementById(i),SN={f:'First 12',b:'Bag item',c:'Charm',o:'Orchard item',t:'Tool',u:'Upgrade',x:'Fusion',e:'Boss or curse',r:'Crate or other'},SP={o:'Orchard items',t:'Tools',u:'Upgrades',x:'Fusions',e:'Bosses and curses',r:'Crates and the rest',c:'Charms',b:'Bag items',f:'First 12'},SQ='ABCDEFGHIJKLMNOPQRSTUVWX';let I=[],P,M={},D={},db=null,cur=null,tm=0,saveQ={},AUD=1;
const LS='overripe-icon-audit-2';try{M=JSON.parse(localStorage.getItem(LS))||{};}catch(e){}
const paint=(c,s,n,p)=>{c.width=c.height=n;const x=c.getContext('2d');for(let i=0;i<s.length;i++)if(p[s[i]]){x.fillStyle=p[s[i]];x.fillRect(i%n,i/n|0,1,1);}return c;};
const el=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e;};
let WM=0;const NO={v:'',cells:[],note:''},RV={},mk=id=>M[id]&&(M[id].a||1)>=AUD&&(M[id].rv||1)>=(RV[id]||1)?M[id]:NO,art=r=>D[r.id]&&(D[r.id].rv||0)>=(RV[r.id]||1)&&D[r.id].g||r.g,own=r=>art(r)!==r.g||!!r.z,rev=r=>{const v=mk(r.id).v;return v==='ok'||v!=='fault'&&art(r)!==r.g;},label=r=>`${SN[r.s]} ${r.n}${r.r?', '+r.r:''}`,wrong=k=>[(k.cells||[]).join(' '),k.note].filter(Boolean).join(': ');
const vis=()=>{const s=$('set').value,w=$('show').value,q=$('q').value.trim().toLowerCase();return I.filter(r=>(q||!s||(s==='rev'?rev(r):r.s===s&&(w||!rev(r))))&&(!w||(w==='new'?!mk(r.id).v:w==='w'?r.w&&!mk(r.id).v:w==='mine'?own(r):mk(r.id).v===w))&&(!q||r.name.toLowerCase().includes(q))).sort((a,b)=>w==='w'?b.w-a.w:0);};
const count=()=>{const a=I.filter(r=>mk(r.id).v==='ok').length,b=I.filter(r=>mk(r.id).v==='fault').length;$('cnt').textContent=`${a+b} of ${I.length} checked, ${b} with a fault. Tap an icon to see it large.`;$('b1').style.width=a/I.length*100+'%';$('b2').style.width=b/I.length*100+'%';const n=I.filter(rev).length;$('rv').textContent='Reviewed, '+n;for(const o of $('set').options)if(o.value)o.textContent=o.value==='rev'?'Reviewed, '+n:`${SP[o.value]}, ${I.filter(r=>r.s===o.value&&!rev(r)).length}`;};
const dress=r=>{const k=mk(r.id);r.el.className=rev(r)?'rev '+k.v:k.v||'';r.nw.textContent=own(r)?'Your drawing':k.v?'':r.w?`New drawing, batch ${r.w}${r.w===WM?', the newest':''}`:r.rv?'Drawn again, please check':'';r.nt.textContent=k.v==='fault'?wrong(k)||'Tap the icon to say what is wrong.':'';};
/* icons that move in the game (`a` in icons.json, from draw/anim.py) */
const AN=[];if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{if(document.hidden)return;const t=performance.now();for(const a of AN){if(!a.c.isConnected)continue;const q=a.r.a.q,k=q[(t/a.r.a.t|0)%q.length];if(k===a.k)continue;a.k=k;a.c.width=24;paint(a.c,a.f[k],24,P.n);}},45);
const card=r=>{const a=el('article'),b=el('button','big');b.setAttribute('aria-label','Open '+r.name);const G=art(r);const bc=paint(document.createElement('canvas'),G,24,P.n);b.append(bc);if(r.a&&G===r.g)AN.push({r,c:bc,k:-1,f:[G,...r.a.f.map(d=>{const o=[...G];for(let i=0;i<d.length;i+=3)o[(d.charCodeAt(i+1)-97)*24+d.charCodeAt(i)-65]=d[i+2];return o.join('');})]});b.onclick=()=>shOpen(r);const t=el('div');t.append(el('b','n',r.name),el('small','',label(r)),r.nw=el('small','mine'),el('p','',r.d));const z=el('div','sz'),one=(s,n,p,px)=>{const h=el('span'),c=paint(document.createElement('canvas'),s,n,p);c.style.width=c.style.height=px+'px';h.append(c);return h;};z.append(one(G,24,P.n,24),one(G,24,P.n,48));if(r.o)z.append(one(r.o,12,P.o,48),'old');t.append(z);const c=el('div','act');for(const [v,n] of [['ok','Good'],['fault','Fault']]){const q=el('button','',n);q.dataset.v=v;q.onclick=()=>{const k=mk(r.id);set(r,{...k,v:k.v===v?'':v});if(v==='fault'&&mk(r.id).v)shOpen(r);};c.append(q);}const eb=el('button','','Edit');eb.setAttribute('aria-label','Edit '+r.name);eb.onclick=()=>edOpen(r);c.append(eb);r.nt=el('div','nt');a.append(b,t,r.nt,c);r.el=a;dress(r);};
let SH=[];const near=(r,n)=>{let i=SH.indexOf(r);if(i<0){const k=I.indexOf(r),a=SH.filter(q=>I.indexOf(q)<k).length;i=n>0?a-1:a;}return SH[i+n];};
const list=()=>{const v=SH=vis(),s=$('set').value;$('set').className=s==='rev'?'rev':'';$('rv').setAttribute('aria-pressed',s==='rev');$('m').replaceChildren(...(v.length?v.map(r=>r.el):[Object.assign(el('p','','Nothing here. Change the filters above.'),{id:'none'})]));};
const say=s=>{$('st').textContent=s;};
const push=async id=>{const q=saveQ[id]=saveQ[id]||{};if(q.on){q.again=1;return;}q.on=1;try{do{q.again=0;const k=mk(id);await db.doc('marks/'+id).set({v:k.v,cells:k.cells||[],note:k.note||'',rv:k.rv||1,a:AUD});}while(q.again);if(cur&&cur.id===id)say('Saved');}catch(e){say('Kept on this device only: it could not be saved. Use Copy a backup under More.');}q.on=0;};
const set=(r,k)=>{k={...k,rv:r.rv||1,a:AUD};M[r.id]=k;try{localStorage.setItem(LS,JSON.stringify(M));}catch(e){}dress(r);count();if(cur===r)bt();if(db)push(r.id);else say('Kept on this device');};
const bt=()=>{if(cur)for(const b of $('d').querySelectorAll('[data-v]'))b.setAttribute('aria-pressed',mk(cur.id).v===b.dataset.v);};
const grid=()=>{const c=$('g'),x=c.getContext('2d'),S=40,O=40,k=mk(cur.id),A=art(cur);x.fillStyle='#f0e0c8';x.fillRect(0,0,1040,1040);for(let i=0;i<576;i++){const f=P.n[A[i]];if(f){x.fillStyle=f;x.fillRect(O+i%24*S,O+(i/24|0)*S,S,S);}}x.strokeStyle='#8a745055';x.lineWidth=1;for(let i=0;i<=24;i++){x.beginPath();x.moveTo(O+i*S,O);x.lineTo(O+i*S,1000);x.moveTo(O,O+i*S);x.lineTo(1000,O+i*S);x.stroke();}x.fillStyle='#4a3860';x.font='600 25px "Nunito Sans",sans-serif';x.textAlign='center';x.textBaseline='middle';for(let i=0;i<24;i++)for(const e of [20,1020]){x.fillText(SQ[i],O+i*S+20,e);x.fillText(i+1,e,O+i*S+20);}for(const q of k.cells||[]){const a=O+SQ.indexOf(q[0])*S,b=O+(q.slice(1)-1)*S;x.lineWidth=9;x.strokeStyle='#fff';x.strokeRect(a+2,b+2,S-4,S-4);x.lineWidth=5;x.strokeStyle='#ff0050';x.strokeRect(a+2,b+2,S-4,S-4);}};
const cmp=()=>{const o=M[cur.id],c=$('cmp');c.replaceChildren();if(!cur.b||!cur.rv)return;c.append(paint(document.createElement('canvas'),cur.b,24,P.n),el('span','',`Before.${o&&(o.rv||1)<cur.rv&&o.note?' You said: '+o.note:''}`));};
const flush=()=>{clearTimeout(tm);tm=0;if(!cur)return;const k=mk(cur.id),t=$('note').value.trim();if(t!==(k.note||''))set(cur,{...k,note:t,v:t&&k.v!=='ok'?'fault':k.v});};
const shOpen=r=>{flush();cur=r;$('dn').textContent=r.name;$('dk').textContent=label(r);$('note').value=mk(r.id).note||'';say('');bt();cmp();grid();if(!$('d').open)$('d').showModal();$('d').scrollTop=0;};
const step=n=>{const r=near(cur,n);if(r)shOpen(r);else say(n>0?'That was the last one here.':'This is the first one here.');};
$('g').onclick=e=>{const b=$('g').getBoundingClientRect(),x=Math.floor((e.clientX-b.left)/b.width*26)-1,y=Math.floor((e.clientY-b.top)/b.height*26)-1;if(x<0||y<0||x>23||y>23)return;flush();const q=SQ[x]+(y+1),k=mk(cur.id),c=(k.cells||[]).includes(q)?k.cells.filter(z=>z!==q):[...(k.cells||[]),q];set(cur,{...k,cells:c,v:c.length?'fault':k.v});grid();};
$('note').oninput=()=>{clearTimeout(tm);tm=setTimeout(flush,600);};
for(const b of $('d').querySelectorAll('[data-v]'))b.onclick=()=>{flush();const k=mk(cur.id),v=b.dataset.v;set(cur,{...k,v:k.v===v?'':v});};
$('nx').onclick=()=>step(1);$('pv').onclick=()=>step(-1);$('x').onclick=()=>$('d').close();$('d').onclose=()=>{flush();cur=null;list();};
$('ed').onclick=()=>{const r=cur;$('d').close();edOpen(r,1);};
$('set').onchange=$('show').onchange=$('q').oninput=list;
let kd='';$('rv').onclick=()=>{const s=$('set');if(s.value==='rev')s.value=kd;else{kd=s.value;s.value='rev';}$('show').value='';$('q').value='';s.dispatchEvent(new Event('change'));};
/* More: the list of faults, a backup, a new check */
const tell=t=>{$('os').textContent=t;},clip=async(t,ok)=>{try{await navigator.clipboard.writeText(t);tell(ok);}catch(e){tell('The browser would not copy it. Try again.');}};
$('more').onclick=()=>{tell('');$('sure').hidden=true;$('o').showModal();};$('ox').onclick=()=>$('o').close();
$('copy').onclick=()=>{const f=I.filter(r=>mk(r.id).v==='fault');clip(f.map(r=>`${r.name} (${SN[r.s]} ${r.n})${wrong(mk(r.id))?': '+wrong(mk(r.id)):''}`).join('\n')||'No faults marked.',`Copied ${f.length}.`);};
/* the same shape db_list gives, so tools/icons/save.js can read it */
$('bak').onclick=()=>{const a=o=>Object.keys(o).map(id=>({id,data:o[id]}));clip(JSON.stringify({audit:AUD,edits:a(D),marks:a(M)}),'Copied. Paste it somewhere safe.');};
$('again').onclick=()=>{$('sure').hidden=false;$('yes').focus();};$('no').onclick=()=>{$('sure').hidden=true;};
$('yes').onclick=async()=>{const n=AUD+1;if(db)try{await db.doc('meta/audit').set({n,t:Date.now()});}catch(e){tell('It could not be saved, so nothing was cleared. Try again.');return;}
 AUD=n;try{localStorage.setItem(LS+'-n',n);}catch(e){}for(const r of I)dress(r);count();first();list();$('sure').hidden=true;tell('All clear. Every icon is unchecked again.');};
const kinds=()=>Object.keys(SP).filter(k=>I.some(r=>r.s===k)),first=()=>{$('set').value=kinds().find(k=>I.some(r=>r.s===k&&!mk(r.id).v))||'';};
const boot=async h=>{
 try{const [a,b]=await Promise.all(['icons.json','pal.json'].map(f=>fetch(f).then(r=>r.json())));I=a;P=b;}catch(e){$('cnt').textContent='The icons did not load. Close the page and open it again.';return;}
 AUD=P.audit||1;try{AUD=Math.max(AUD,+localStorage.getItem(LS+'-n')||1);}catch(e){}
 WM=Math.max(0,...I.map(r=>r.w||0));for(const r of I)RV[r.id]=r.rv||1;for(const r of I)if(r.z&&(r.z===r.g||!okG(r.z)))delete r.z;for(const id in D)if(!okG(D[id].g))delete D[id];
 for(const k of ['rev',...kinds()]){const o=el('option');o.value=k;$('set').append(o);}
 first();let moved=0;$('set').addEventListener('change',()=>{moved=1;});edReady();
 for(const r of I)card(r);if(h&&h.set!=null){$('set').value=h.set;$('show').value=h.show;}count();list();
 if(h&&h.id){const r=I.find(r=>r.id===h.id);if(r){if(h.ed)edOpen(r);else{shOpen(r);$('note').value=h.note;flush();}}}
 const u=window.claude?.use?await window.claude.use('db').catch(()=>null):null;if(!u){if(E)est('Kept on this device.');return;}
 try{const [s,e,m]=await Promise.all([u.collection('marks').limit(1000).get(),u.collection('edits').limit(1000).get(),u.doc('meta/audit').get()]),had=new Set(),hd={};
  if(m.exists)AUD=Math.max(AUD,+m.data().n||1);
  for(const d of s.docs){const v=d.data();if((+v.a||1)<AUD)continue;had.add(d.id);M[d.id]={v:v.v||'',cells:Array.isArray(v.cells)?[...v.cells].map(String).filter(q=>/^[A-X]([1-9]|1\d|2[0-4])$/.test(q)):[],note:String(v.note||''),rv:+v.rv||1,a:+v.a||1};}
  for(const d of e.docs){const v=d.data();if(!v.rv)continue;hd[d.id]=+v.t||0;if(okG(v.g)&&!(D[d.id]&&D[d.id].t>(+v.t||0)))D[d.id]={g:v.g,t:+v.t||0,rv:+v.rv,l:okL(v.l)};}
  db=u;for(const id in D)if(D[id].t>(hd[id]||0)&&RV[id])pushD(id);for(const id in M)if(!had.has(id)&&RV[id]&&mk(id)!==NO&&(M[id].v||M[id].note))push(id);
  for(const r of I)card(r);count();if(!moved&&!cur&&!E&&!(h&&h.set!=null))first();
  if(E){if(!E.un.length&&art(E.r)!==flat().join(''))edLoad(E.r);else est('Every line saves by itself.');edMarks();}if(cur){bt();cmp();grid();if(document.activeElement!==$('note'))$('note').value=mk(cur.id).note;}else list();
 }catch(e){if(E)est('Kept on this device only: the saved work did not load.');}};
