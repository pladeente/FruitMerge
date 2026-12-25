/* node tools/icons/save.js <edits file> <marks file>: keeps the user's drawings and marks from the audit page in tools/icons/saved, one line an icon. The files are what db_list (as_file) saved. A newer save adds and updates, it never drops an icon */
const fs=require('fs'),path=require('path');
const read=f=>{const D=[];const add=o=>{if(!o||typeof o!=='object')return;if(Array.isArray(o))return o.forEach(add);if(o.id&&o.data)D.push(o);else if(o.docs)add(o.docs);};const t=fs.readFileSync(f,'utf8');try{add(JSON.parse(t));}catch(e){for(const l of t.split('\n'))try{add(JSON.parse(l));}catch(_){}}return D;};
const keep=(n,D,f)=>{const F=path.join(__dirname,'saved',n+'.json'),o=fs.existsSync(F)?JSON.parse(fs.readFileSync(F,'utf8')):{};for(const d of D)o[d.id]=f(d.data);const k=Object.keys(o).sort();fs.writeFileSync(F,'{\n'+k.map(i=>JSON.stringify(i)+':'+JSON.stringify(o[i])).join(',\n')+'\n}\n');console.log(n,D.length,'read,',k.length,'kept');};
const [,,e,m]=process.argv;
if(e&&e!=='-')keep('edits',read(e).filter(d=>typeof d.data.g==='string'),d=>({g:d.g,t:+d.t||0}));
if(m&&m!=='-')keep('marks',read(m),d=>({v:d.v||'',cells:d.cells||[],note:d.note||'',rv:+d.rv||1}));
