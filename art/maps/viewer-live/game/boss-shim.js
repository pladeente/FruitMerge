/* the four new bosses are not in the game's BOSS table yet: give the preview their names */
if(typeof BOSS!=='undefined')Object.assign(BOSS,{kraken:Object.assign({n:'The Kraken'},BOSS.kraken),lode:Object.assign({n:'The Lodestone'},BOSS.lode),slime:Object.assign({n:'Slime Mould'},BOSS.slime),bleak:Object.assign({n:'Bleak Night'},BOSS.bleak),masks:Object.assign({n:'The Masks'},BOSS.masks)});
