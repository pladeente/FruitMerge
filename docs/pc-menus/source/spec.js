/* node spec.js : writes ../SCREENS.md from ../layout/*.json and the notes below */
const fs=require('fs'),P=__dirname+'/../',N={
'01':['The first screen','menu() in app.js','No run saved, and signed out: picture 32. A challenge waiting: a fourth button, picture 33. Nothing new: no New! flags or counts. No award left: the award panel goes.'],
'02':['New run (`rstart`)','rgSetup in rogue-ui.js','Longest jar text: picture 34, the text scrolls. A locked jar shows its award in place of Start. Ripeness not open yet: dark and cannot be pressed.'],
'03':['Runs (`rnew`, `rslots`)','rgSlots in rogue-ui.js','Empty slot: slot 4. Delete asks first: picture 35.'],
'04':['Daily run (`mdly`)','dlyTab in rogue-ui.js','Run saved: Continue. Already played: the button is disabled and says so. Signed out or offline: the board shows its one line of text.'],
'05':['Shop (`budsh`)','budShop in daily.js','Enough Buds: the button is `#f4bb4a`. Bought: Yours in place of the price, and Equip. Today\'s stock: `docs/daily-shop-stock.md`.'],
'06':['Scores (`scores`)','showScores in social.js, wuLb in wide-ui.js','Friends, Daily all time and This device use this same list. Best of each: a heading and 3 rows for each Ripeness. Loading, empty, offline: one line of text in the middle of the list.'],
'07':['Scores, Daily','dlyBoard in core.js','An older day: the button on the right goes, the right arrow can be pressed.'],
'08':['Almanac (`almanac`)','almanac() in rogue-ui.js','Fruit, Orchard, Tools, Fusions, Upgrades and Bosses are this same page with their own list. Skins goes to screen 12. Search finds nothing: one line of text in the list.'],
'09':['A boss in the Almanac (`bbx`)','bbD in bossbook.js, wuBossP in wide-ui.js','Three bosses have a demo today (Spawn, The Masks, Citrus Leafminers): a purple Show me button over Back. A boss with no fruit reactions: What it does takes both columns.'],
'10':['Almanac, Awards','almanac() in rogue-ui.js','Earned: the date in green and no bar. Secret: Secret. in place of its text.'],
'11':['Almanac, Stats','alStats in rogue-ui.js','Under 65 cells a column: the count sits beside the icon and the name goes under it.'],
'12':['Skins (`looks`)','looks() in menus.js','Players, Jars, Backgrounds, Fruit, Sounds and Profile are this same wall, filtered. Wearing it: Take off. Locked: the award and its bar in place of the button. A sound set keeps the buttons its card has today (`skCard`).'],
'13':['Skins, Titles','skRows in menus.js','One column under 205 cells, three over 330. Locked: a lock before the name.'],
'14':['Your profile, top right (`soprof`)','prof in social.js','Signed out: one plate with Sign in and Create account in place of Account and Redeem code. Another player\'s profile: no Edit, and Challenge in place of Account.'],
'15':['Edit on Profile (`pfedit`)','pfSub in social.js','Frame is the same wall with frames. Title opens screen 13\'s list. Stats is a list of rows, three can be ticked.'],
'16':['Play (`sogt`)','hbPl in together.js','Nothing waiting: its one line of text. Signed out: Sign in.'],
'17':['Friends (`sogt`)','hbFr in together.js','No friends, no requests: their line of text in the plate.'],
'18':['Inbox (`soin`)','inbox in social.js','An empty plate keeps its place and shows its line of text.'],
'19':['Ranks (`sogt`)','hbRk in together.js','No rated race yet: Not ranked yet, and a button to play one.'],
'20':['Make a lobby (`sogm`), or Join','tgDraw in together.js','Not the host: the options are dim. Counting down: Stop. Co-op uses the same page with two players and its own options (`tm`, `gf`) in place of Who wins, Sabotage and Rated.'],
'21':['Challenge a friend (`sochn`)','chNewD in challenge.js','Nobody picked: the button says Pick a friend and is disabled.'],
'22':['Sign in (`acc`)','acct in app.js','An error is one line of red text (`#ff9a8c`) over the main button. Forgot password: the same window with only Email.'],
'23':['Create account (`acc`)','acct in app.js','Same error line. Pick a username: the same window with only Username.'],
'24':["What's new (`news`)",'news in social.js','The New! flags show on the updates since the last visit.'],
'25':['How to play (`howto`)','howto and MECH in app.js','The tiles get smaller in a narrow window, never under 16.'],
'26':['Report a bug (`fbk`)','fbkM in social.js','Sent: one line of text in place of the form. Feedback: the same form without the run.'],
'27':['Options (`opts`)','opts in menus.js','A music volume goes here when the music is in the game.'],
'28':['Options, Screen','wuOpts in wide-ui.js','Fullscreen is new.'],
'29':['Options, Game','wuOpts in wide-ui.js',''],
'30':['Options, Controls','nothing yet','All of it is new. Waiting for a key: the row says Press a key. A key already used: its other row turns red.'],
'31':['Not a screen: every part in every state','kit.js',''],'32':['Main menu, a new player','menu() in app.js',''],'33':['Main menu, a challenge waiting','menu() in app.js',''],'34':['New run with the longest jar text','rgSetup in rogue-ui.js',''],'35':['Delete on Your runs','rsdel in rogue-ui.js','Optional, see README.md.']};
const LS=fs.readFileSync(__dirname+'/screens2.js','utf8')+fs.readFileSync(__dirname+'/states.js','utf8'),T={};for(const m of LS.matchAll(/\['(\d\d-[a-z0-9-]+)',('[^']+'|"[^"]+")/g))T[m[1]]=m[2].slice(1,-1);
let o='# The screens, part by part\n\nWritten by `source/spec.js` from `layout/`. Cells, at 1920x1080 (480x270 cells). `x, y` is the top left corner in the window. "Held to" is the side a part keeps its distance from. Read `README.md` first.\n';
for(const f of fs.readdirSync(P+'layout').filter(f=>/json$/.test(f)).sort()){const n=f.slice(0,-5),k=n.slice(0,2),d=JSON.parse(fs.readFileSync(P+'layout/'+f,'utf8')),[op,code,st]=N[k],keys=d.draw.filter(e=>e.k==='key hints').flatMap(e=>e.keys);o+=`\n## ${k}. ${T[n]||n}\n\n\`screens/${n}.png\`. Opens from: ${op}. Code: \`${code}\`.\n`;if(st)o+=`\n**Other states:** ${st}\n`;if(keys.length)o+=`\n**Keys:** ${keys.join(', ')}.\n`;if(k==='31')continue;
 o+='\n| Part | x, y | w x h | Held to | Grows | Action | Notes |\n|---|---|---|---|---|---|---|\n';for(const p of d.parts){if(p.id==='key hints')continue;const c=s=>String(s||'').replace(/\|/g,'/');o+=`| ${p.in&&p.in!=='window'?p.in+': ':''}${p.id} | ${Math.round(p.x)}, ${Math.round(p.y)} | ${Math.round(p.w)} x ${Math.round(p.h)} | ${c(p.anchor)} | ${c(p.grow)} | ${p.act?(p.act[0]==='('?p.act:'`'+c(p.act)+'`'):''} | ${c([p.code&&'`'+p.code+'`',p.note].filter(Boolean).join('. '))} |\n`;}
 const B=d.draw.filter(e=>e.act&&(e.k==='button'||e.k==='input'||e.k==='drop-down'||e.k==='choice')&&(e.t||e.label||e.placeholder||e.options)&&!d.parts.some(p=>p.act===e.act)),seen=new Set(),q=B.filter(e=>!seen.has(e.act)&&seen.add(e.act));if(q.length)o+='\nOther buttons: '+q.map(e=>`${e.t||e.label||e.placeholder||e.options.join('/')} \`${e.act}\``).join(', ')+'.\n';}
fs.writeFileSync(P+'SCREENS.md',o);console.log(o.length,'characters');
