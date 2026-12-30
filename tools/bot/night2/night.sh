#!/bin/bash
# blocks of 5 seeds over every setup until the stop time (UTC epoch $1); each block is its own file, so it can be stopped and started again
S=${S:?a scratch folder with game/ (git archive of the measured commit) and run/ (setups.json)}; R=$S/run; export NODE_PATH=$(npm root -g) PORT=8150; cd $S/game/tools/bot
for b in $(seq 0 5 200); do for part in 0 1 2 3 4; do [ $(date +%s) -ge $1 ] && exit; f=$R/r_${b}_$part.json; [ -f $f.done ] && continue
python3 -c "
import json;s=json.load(open('$R/setups.json'))[$part::5]
for x in s:x['from']=$b
json.dump(s,open('$R/cur.json','w'))"
timeout 3000 node rbot.js $R/cur.json 5 4 $f > $R/out_${b}_$part.txt 2>$R/log.txt && touch $f.done; echo "$(date -u +%H:%M) block $b part $part"; done; done
