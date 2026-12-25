const fs=require('fs'),vm=require('vm');const c={};vm.createContext(c);vm.runInContext(fs.readFileSync('../duet/scalper.js','utf8')+';this.S=SCP;this.g=scpGrid',c);
const o={};for(const k of['box_side','box_up','plate'])if(c.S.F[k])o[k]=c.g(k);fs.writeFileSync('box.json',JSON.stringify({P:c.S.P,D:o}));for(const k in o)console.log(k,o[k][0].length,o[k].length);
