const fs=require('fs'),vm=require('vm');
const D='/home/user/fruitmerge/';
let src=['lines.js','scalper.js','regular.js','swindler.js'].map(f=>fs.readFileSync(D+f,'utf8'));
const out={};
for(const [f,n] of [['scalper.js','SCP'],['regular.js','REGA'],['swindler.js','SWNA']]){
  let s=fs.readFileSync(D+f,'utf8');const i=s.indexOf('const '+n+'={');
  // balance braces outside strings
  let j=i+('const '+n+'=').length,d=0,q=null,k=j;
  for(;k<s.length;k++){const c=s[k];if(q){if(c==='\\')k++;else if(c===q)q=null;}else if('"\'`'.includes(c))q=c;else if(c==='{'||c==='['||c==='(')d++;else if(c==='}'||c===']'||c===')'){d--;if(!d)break;}}
  let LNS={};try{LNS=vm.runInNewContext(fs.readFileSync(D+'lines.js','utf8')+';LNS');}catch(e){console.log(e.message)}
  const o=vm.runInNewContext('('+s.slice(j,k+1)+')',{LNS});
  out[n]={P:o.P,R:o.R,F:o.F,S:o.S,A:o.A,W:o.W};console.log(n,Object.keys(o),Object.keys(o.F).length);
}
fs.writeFileSync('/tmp/w/npc.json',JSON.stringify(out));
