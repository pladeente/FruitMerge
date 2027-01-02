// The J-6 settings of each boss's song: node tools/sounds/page/j6.js  (writes tools/synergy/page/music/j6.js and checks each pick)
// j6-sets.json = Roland's chord set list (J-6 manual 1.02, page 28645807), all 100 sets: g genre, n the chord of each pad, v its notes (Roland's names, middle C is C4)
// PICK: boss: [[chord set, KEY, pads in order, label], ..., why]. KEY = semitones from C to the song's key for a set written in C, 0 for a set whose pads are their own notes
const fs=require('fs'),path=require('path'),D=__dirname,PG=path.join(D,'../../synergy/page/music'),S=JSON.parse(fs.readFileSync(path.join(D,'j6-sets.json')));
const PICK={
fog:[[10,4,'C G# F A#'],'Hold each pad for four bars. The note G is in all four, so the chord turns before anyone notices.'],
glut:[[9,-1,'C G G# F'],'Short stabs. Pad G pulls hardest back to pad C, so land the bite on G and stop dead.'],
sticky:[[72,3,'C C# F G#'],'Thick chords. Press each one a little late.'],
lock:[[98,-4,'C C# F B'],'All four sit on the same low A#, so the drone never moves. Pads C# and B are out of key on purpose.'],
mirror:[[9,0,'C G F# G'],'One pad a bar, in 3/4. Pad F# is the crooked one.'],
hour:[[9,-5,'C C# C G'],'Pad C# is a major chord one semitone above home. That is the desert in it.'],
swarm:[[58,4,'C C# C B'],'Pads C# and B put the bass one semitone above and below home, like the saws.'],
rot:[[13,2,'C C# F G'],'Pad C# leans on home from a semitone above and sounds ill. Stay on it longer than is nice.'],
tax:[[12,-4,'D G C G#'],'Pads D, G, C are the tidiest move in jazz. Short, on the off beat.'],
clock:[[8,-5,'C D# G# G'],'Change on beat 1 of a bar and nowhere else. Pad C holds the three notes of the wind-up arpeggio.'],
gamble:[[3,0,'D G A G#'],'Pads D and G are the Dm9 to G13 below. Keep pad G# for when a tune lands badly.'],
twins:[[48,4,'C G# D# A#'],'The low twin takes pads C and D#, the high twin answers with G# and A#.'],
miser:[[11,0,'C A# A G# G'],'The bass tiptoes down: C, A#, A, G#, G.'],
ice:[[36,-5,'C D# E'],'Four bars each. Notes stacked in fourths, wide and cold.'],
stone:[[30,1,'C D# D E'],'The bass walks down into the mine. One bar each, then the same four again as the answer.'],
prune:[[8,-3,'C F# G# B'],'Pad F# has a D# in the bass, the tritone. Play it short and leave beat 4 empty.'],
storm:[[16,0,'E C D B'],'Bare fifths for the horns. This set has only two notes a pad.'],
thief:[[87,5,'D C# D G'],'Pad D is the Gm6 below. Pad C# slides into it from a semitone under, as the trumpet does.'],
tide:[[2,0,'D E F C'],'Climb pads D, E, F as it swells, fall to pad C as it drains.'],
wilt:[[1,0,'C F# G B'],'Pad F# puts the note that is too bright right in the bass.'],
dark:[[68,4,'C C#'],'In for a bar on pad C, out for a bar on pad C#. The low E never moves.'],
masks:[[7,0,'C F G','Comedy'],[8,0,'C F G','Tragedy'],'The same three pads are C major on set 7 and C minor on set 8. Play it once, switch the set, play it again.'],
rival:[[9,-5,'G G# F B'],'Pads G and G# are D major against D#, as on the strings. Every pad here stays in his scale.'],
paint:[[38,2,'C G# A G F# B'],'One pad a bar, in 3/4. Pads G# and F# borrow a note from outside the key, for the vanity.'],
collect:[[56,-1,'C F A G'],'These sit high, so the bass has the low end to itself.'],
kraken:[[13,6,'C G# F G'],'Pad C for eight bars, then pad G#: the bass goes from F# to D. Keep pads F and G for near the end.'],
beat:[[96,0,'C B A# A G# G'],'For an extra layer. The pads go down one by one and the bass goes down with them.'],
slick:[[16,0,'B A G F#'],'Power chords for the guitar. Two notes a pad.'],
lodes:[[9,-5,'C F F# G'],'Pads F, F#, G climb a semitone at a time, the oldest chase trick there is.'],
bleak:[[10,0,'C G# D# G'],'For an extra layer. The note G is in all four.'],
lid:[[17,0,'A# G# D#'],'Each one lower than the last, like the lid.'],
audit:[[73,-1,'C D G A#'],'Hit it and let go. HOLD off.'],
web:[[98,0,'C F A# G'],'For an extra layer. The low D never moves, like a thread. Roll the notes by hand in the piano roll.'],
vise:[[26,0,'C C# D D#'],'The same chord on every pad, each a step higher. The harmony never moves, only the walls.'],
neg:[[20,0,'A# E'],'The same minor chord on A# and on E, as far apart as two notes get.'],
whale:[[21,0,'F# B'],'Four bars each. It needs only these two.'],
helix:[[15,0,'D F C A'],'Two notes a fourth apart on every pad: the double flute.'],
vamp:[[53,6,'C C# D E'],'From pad C to pad C# two notes stay and two move by a semitone. Go very slowly.'],
slime:[[22,0,'B D F G#'],'The same chord, three semitones higher each time. Only pad B is in the key, so it grows where it should not.'],
moo:[[44,1,'C A D D#'],'Pad C to pad A is what makes it Dorian. Stay on pad C for most of it.'],
melon:[[17,0,'F D# A#'],'The fanfare. For her tantrum go back and forth between pads A# and D#.'],
queen:[[37,0,'C# E F# D#'],'One rolled chord a bar.'],
reaper:[[95,0,'D D# G E'],'Pad D# is the cold one. Be back on pad D when the bell hits.'],
spawn:[[47,-5,'C B D# G'],'Pad C is home and pad B leans up to G# and back. Pads D# and G are for a rest.']};
const P='C C# D D# E F F# G G# A A# B'.split(' '),F={Db:'C#',Eb:'D#',Gb:'F#',Ab:'G#',Bb:'A#'},pc=n=>P.indexOf(F[n]||n),midi=x=>pc(x.slice(0,-1))+12*(+x.slice(-1)+1);
const SC={minor:[0,2,3,5,7,8,10],major:[0,2,4,5,7,9,11],Dorian:[0,2,3,5,7,9,10],Phrygian:[0,1,3,5,7,8,10],Lydian:[0,2,4,6,7,9,11],Mixolydian:[0,2,4,5,7,9,10],'Phrygian dominant':[0,1,4,5,7,8,10]};
// Roland writes M7, m7/9, M7/b5: here maj7, m9, maj7b5, so a slash is only ever a bass note
const name=(n,k,v)=>{if(!n)return v.map(m=>P[m%12]).join('+');const m=n.match(/^([A-G][#b]?)(.*?)(?:\/([A-G][#b]?))?$/);return P[(pc(m[1])+k+12)%12]+m[2].replace(/M(?=\d|$)/,'maj').replace('m7/9','m9').replace('m7/11','m7(11)').replace('/b5','b5').replace('7#5','7(#5)').replace('7#9','7(#9)')+(m[3]?'/'+P[(pc(m[3])+k+12)%12]:'')};
const SG=new Function(fs.readFileSync(path.join(PG,'songs.js'),'utf8')+';return SG')(),out=[];let bad=0;
for(const b in SG){if(!PICK[b]){bad++;console.log('NO PICK',b);continue}const why=PICK[b].at(-1),key=SG[b][0],to=key.split(' ')[0];
out.push(`${b}:`+JSON.stringify([PICK[b].slice(0,-1).map(([s,k,pd,lab])=>{const q=S[s],mode=lab==='Comedy'?'major':key.slice(to.length+1),sc=SC[mode].map(x=>(x+pc(to))%12),V=i=>q.v[i].split(' ').map(x=>midi(x)+k).sort((a,z)=>a-z),L=pd.split(' ');
if(L.some(p=>P.indexOf(p)<0)||k<-5||k>6){bad++;console.log('BAD',b)}
const fit=P.filter((p,i)=>!L.includes(p)&&V(i).every(m=>sc.includes(m%12)));console.log(b,key,lab||'','set',s,'KEY',k,L.map(p=>p+'='+name(q.n[P.indexOf(p)],k,V(P.indexOf(p)))).join(' '),'| also',fit.join(' '));
return[s,q.g,k,L.map(p=>{const i=P.indexOf(p);return[p,name(q.n[i],k,V(i)),V(i)]}),fit,lab||'']}),why]))}
fs.writeFileSync(path.join(PG,'j6.js'),`/* the Roland J-6 for each boss's song, made by tools/sounds/page/j6.js: [[chord set, its genre, KEY, pads in order [pad, chord, MIDI notes], other pads in key, label], ...], why */\nconst J6={\n${out.join(',\n')}\n};\n`);
for(const b in PICK)if(!SG[b]){bad++;console.log('NO SONG',b)}console.log(out.length,'bosses,',bad,'faults');process.exit(bad?1:0);
