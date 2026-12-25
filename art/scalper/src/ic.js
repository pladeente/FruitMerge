const fs=require('fs'),vm=require('vm');const s=fs.readFileSync('icons24.js','utf8');const c={};vm.createContext(c);vm.runInContext(s+';this.P=typeof PXP24!=="undefined"?PXP24:null;this.D=PXD24',c);
const o={};for(const k of ['us_glue','us_clear','kintsugi','juicer','juice','hot','magpie','volcano','honey','tote','midas','phoenix'])if(c.D[k])o[k]=(typeof c.D[k]=='string'?c.D[k].trim().split(/\s+/):c.D[k]);
fs.writeFileSync('ic.json',JSON.stringify({P:c.P,D:o}));console.log(Object.keys(o),Object.keys(c.D).length,JSON.stringify(c.P).slice(0,200));
