// node build.js <work folder> : writes the Music page's recipes.js from the recipes and bands made before it, and own.json for wav.js (../README.md). The sounds and their names are those of voices.js
const fs=require('fs'),vm=require('vm'),W=process.argv[2],M=__dirname+'/../../synergy/page/music/',J=f=>JSON.parse(fs.readFileSync(W+'/'+f)),c={};
vm.runInNewContext(fs.readFileSync(M+'voices.js','utf8')+';this.v=VO',c);const RC=J('recipes.json'),FQ=fs.existsSync(W+'/fr.json')?J('fr.json'):{},R={},own=[];let n=0;
for(const k in c.v)for(const s of c.v[k].s){if(!s[2])continue;n++;if(!RC[s[2]]){console.log('no recipe',k,s[2]);continue}R[s[2]]=RC[s[2]];if(!s[2].includes('.'))own.push([s[2],k+'.'+s[2]])}
fs.writeFileSync(W+'/own.json',JSON.stringify(own));const q=JSON.stringify;
fs.writeFileSync(M+'recipes.js','/* each sound in the game as layers, version by version: [kind, start s, length s, level dB, pitch, filter, shape], and FQ where each boss\'s sounds sit in Hz. Made by tools/sounds/page/build.js, never by hand */\nconst FQ='+q(Object.fromEntries(Object.keys(c.v).filter(k=>FQ[k]).map(k=>[k,FQ[k]])))+';\nconst RC={\n'+Object.keys(R).map(k=>q(k)+':'+q(R[k])).join(',\n')+'};\n');
console.log(Object.keys(c.v).length+' bosses, '+n+' sounds, '+Object.keys(R).length+' recipes');
