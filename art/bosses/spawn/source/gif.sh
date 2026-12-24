#!/bin/bash
# frames dir -> gif: name fps
cd /home/user/w/out; ffmpeg -v error -y -framerate $2 -i $1/%04d.png -vf "split[a][b];[a]palettegen=max_colors=160:stats_mode=full[p];[b][p]paletteuse=dither=none:diff_mode=rectangle" -loop 0 $1.gif; ls -la $1.gif | awk '{print $5,$9}'
