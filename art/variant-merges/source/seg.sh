#!/bin/bash
v=$1;a=$2;b=$3
ffmpeg -y -loglevel error -i vid/$a.mp4 -i vid/$b.mp4 -loop 1 -framerate 30 -i cap/$v.png -filter_complex "[0:v]crop=540:760:0:160[l];[1:v]crop=540:760:0:160[r];[l][r]hstack[j];[2:v]format=yuv420p[c];[c][j]vstack=shortest=1" -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -r 30 seg/$v.mp4
for e in $a $b; do ffmpeg -y -loglevel error -i vid/$e-s.mp4 -loop 1 -framerate 30 -i cap/s_$e.png -filter_complex "[0:v][1:v]overlay=14:180:shortest=1" -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -r 30 seg/s_$e.mp4; done
