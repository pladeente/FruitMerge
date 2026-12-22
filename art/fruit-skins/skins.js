/* Overripe fruit skins, 22 Dec 2026 (art only, not wired in). The same shape as the entries in COS.fs (rogue.js).
   im = a strip laid out exactly like fruits.png (434x60, widths in ARW: 11 fruit, then the rock, which is the game's own, unchanged).
   ow = 1: the sprite keeps its own colours. r = the ramp the format asks for; it is never shown while the strip is drawn.
   NOTES.md has the two small changes skinBuild needs, and ideas for the awards. */
const FSN={
 cut:{n:'Fresh Cut',im:'fruits-cut.png',ow:1,r:['#6c253e','#e63946','#ffd9c0','#ffffff']},
 sweet:{n:'Sweet Tooth',im:'fruits-sweet.png',ow:1,r:['#522a18','#d99a4a','#ffc0d6','#ffffff']},
 tide:{n:'Low Tide',im:'fruits-tide.png',ow:1,r:['#0e3b34','#148066','#43d08a','#eafff8']},
 rogues:{n:"Rogues' Gallery",im:'fruits-rogues.png',ow:1,r:['#1a1230','#4a3c6c','#ffd43b','#fff6b8']}
};
