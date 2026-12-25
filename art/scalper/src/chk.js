const fs=require('fs');const {SCP,g,ic}=new Function(fs.readFileSync('scalper.js','utf8')+';return {SCP,g:scpGrid,ic:SCP_ICON}')();
const C=JSON.parse(fs.readFileSync('chk.json'));let bad=0,n=0;
for(const k in C){const G=g(k);if(G.length!=C[k].length)bad++;C[k].forEach((r,y)=>{const R=[...G[y]];if(R.length!=r.length)bad++;r.forEach((c,x)=>{n++;if((SCP.P[R[x]]||'')!=c)bad++;});});}
for(const l in SCP.S)for(const [id] of SCP.S[l]){if(l.startsWith('close_')){if(id&&!SCP.F['u_'+id])console.log('missing',l,id);if(id&&!SCP.F['s_'+id]&&!id.startsWith('eye'))console.log('missing s',l,id);}else if(!SCP.F[id])console.log('missing',l,id);}
const used=new Set(Object.values(SCP.S).flat().map(a=>a[0]));console.log('cells',n,'wrong',bad,'unused portrait frames',Object.keys(SCP.F).filter(k=>!/^[su]_|^close/.test(k)&&!used.has(k)));
console.log(Object.values(SCP.L).flat(2).filter(s=>/[—;]|suitcase/.test(s)),Object.keys(SCP.L).map(k=>k+SCP.L[k].length).join(' '));
