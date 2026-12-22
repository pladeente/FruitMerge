/* Map icons for the 14 Duet bosses (22 Dec 2026). NOT wired into the game: art only, waiting on each boss.
   Same format as icons.js: 12x12 letter grids in the PXP palette ('.' is see-through), no new palette letters.
   Each is drawn from that boss's own sprite in art/bosses (see boss-icons.png, which also sets them beside the old boss icons at phone size).
   To wire one in with its boss: move its grid into the b_ icon block at the end of icons.js and add bosskey:'b_name' to ICN in rogue.js
   (the boss keys below are guesses; use whatever key the boss gets in BOSS). Anansi replaces the Collector, so b_anansi takes over from 'collect'.
   Open edges are on purpose only for the thin spider legs (Anansi, Weaver) and Bleak Night's stars. */
Object.assign(PXD,{
/* Helix */
b_helix:`
...kkkkkk...
.kkgllgggkk.
kglggggggGgk
kgGggGGggGgk
kgkGerrnGkgk
klkGkenkGklk
kgkgkneklkgk
kGkkebbnkkGk
kgk.kenk.kgk
kkk.knek.kkk
.kNNerrnNNk.
kNkkkNNkkkNk`,
/* The Chef */
b_chef:`
...kkkkkk...
..kwwwwwwk..
.kwswwwwswk.
.kwswwwwswk.
..kwwwwwwk..
..kssssssk..
.kNcDccDbNk.
kNNckcckcNNk
kNncsccscnNk
kNNcckkccNNk
.kNkkrrkkNk.
.kwwkrrkwwk.`,
/* The Maestro */
b_maestro:`
...kkkkkk...
..kyRyyRYk..
.kRwkwwkwRk.
kyRkkkkkkRYk
kyRkykkykRYk
kyRkkkkkkRYk
.kRwkwwkwRk.
..kYRYYRYk..
...kkYYkk...
.kkkkYYkkkk.
knynnnnnnyNk
kNNNNNNNNNNk`,
/* The Kraken */
b_kraken:`
...kkkkkk...
..kPwPPPPk..
.kPwPPPPPVk.
.kPPPPPPPVk.
kPkkkPPkkkPk
kVyyykkyyyVk
kVykkVVkkyVk
kVVyyVVyyVVk
.kVVPVVPVVk.
kVkPkVVkPkVk
kPkPkPPkPkPk
kk.kkkkkk.kk`,
/* Slime Mould */
b_slime:`
..kkkkkkkk..
.kceeceeeek.
kenekkkkeNek
klnneeeennlk
knlnnnnnnlNk
knkykNnkykNk
knkkkNnkkkNk
kNnlnnnnnlNk
klNnnkknnNlk
kllNnnnnNllk
.kNkNkkNkNk.
kNk.kkkk.kNk`,
/* Bleak Night */
b_bleak:`
....kkkk..y.
.ykkcccckk..
.kcscccccsky
.kcccccccsk.
kccccccccssk
kckkkcckkksk
kcssccccsssk
kccccccccssk
.kccckkccsk.
ykcscccccsk.
..kkcccskk..
....kkkk....`,
/* Mooleywonk */
b_mooley:`
...kGkkTk...
..kGgkgTGk..
.kGgTgGgTgk.
kTgGkgTkGgTk
kGgkkkkkkgGk
kTkkylkylkTk
kgGkkkkkkGgk
kTgkGkkTkgTk
kGkTgkkgTkGk
kTkGkTGkGkTk
.kkTkGkkTkk.
..kkkkkkkk..`,
/* The Negative */
b_negative:`
..kBwqwqwqBk
...kBqwqwqBk
...kBqwqwqBk
..kkkBwqwqBk
.kbbkBqwqwBk
kbtbkkBwqBk.
sqbkkkBwqBk.
kkbbbbbBBk..
.kqqqqqkk...
..kwwwk.....
..kDkDk.....
.kDDkDDk....`,
/* The Masks */
b_masks:`
..kkkkkkkk..
.kyrrrBBBBk.
krrrrrBBBBBk
krrkrrBBkBBk
krkrkrBkkBBk
krrrrrBBBbBk
krrrrrBBBbBk
krkrrrBBBBBk
kRrkkkkkkBBk
.kRRRRBBBkBk
..kRRRBBBBk.
...kkkkkkk..`,
/* Anansi (the new Collector) */
b_anansi:`
.Nk......kN.
kYNk.kk.kNYk
.kNkkrrkkNk.
..kkyggykk..
.kNkkkkkkNk.
kNkNnnnnNkNk
NkNnrnnrnNkN
YkNrwnnrwNkY
NkNnnnnnnNkN
kNkNcNNcNkNk
N..kkNNkk..N
k....kk....k`,
/* The Grandmaster */
b_gmaster:`
..kkkkkkkk..
.kwwwwwwwsk.
kwswwwwwwsdk
kswcbccbcsdk
kdsckcckcdsk
kswccccccsdk
kdsccccccdsk
.kdkcrrckdk.
..kkkcckkk..
.kGkwwwwkGk.
kGGgkwwkgGGk
kGGgYkkYgGGk`,
/* The Sky Whale */
b_whale:`
......kk....
.....kggk...
....kgllgk..
.....kgGk...
.....kNkk...
...kkgnggkk.
.kkBBBBBBBBk
kBkBBBBBwkBk
.kBBBBBBBBBk
kBkswswswswk
.k.kkwwkkkk.
....kwk.....`,
/* The Portrait */
b_portrait:`
kkkkkkkkkkkk
kYyyyyyyyyYk
kykkkkkkkkyk
kykNNNNNNkyk
kykNccccNkyk
kykNkcckNkyk
kykcpccpckyk
kykGcrrcGkyk
kykwwwwwwkyk
kykRrrrrRkyk
kYyyyyyyyyYk
kkkkkkkkkkkk`,
/* The Weaver */
b_weaver:`
....kcyk....
...kcyyYk...
D..kyyYYk..D
.D.kyYyYk.D.
.Y.kYyYYk.Y.
..D.kYYk.D..
DY.DksdkD.YD
..DDksdkDD..
...DkdDkD...
.YD.DkkD.DY.
D..YD..DY..D
..D......D..`});
