#!/bin/bash
# mont.sh out id id id
o=$1; shift; for i in "$@"; do ffmpeg -y -loglevel error -i vid/$i.mp4 -vf "fps=2,scale=216:-1,crop=216:300:0:68,tile=18x1" -frames:v 1 out/k_$i.png & done; wait
python3 - $o "$@" <<'P'
import sys
from PIL import Image
a=[Image.open(f'/home/user/work/out/k_{i}.png') for i in sys.argv[2:]];w=a[0].width;h=a[0].height
o=Image.new('RGB',(w,h*len(a)))
for n,i in enumerate(a): o.paste(i,(0,n*h))
k=2000/w;o.resize((2000,int(o.height*k)),Image.LANCZOS).save(f'/home/user/work/out/{sys.argv[1]}.png')
P
