#!/bin/bash
# dir cols step
cd /home/user/w/out; python3 - "$@" <<'P'
import sys,glob
from PIL import Image
d,c=sys.argv[1],int(sys.argv[2]);st=int(sys.argv[3]) if len(sys.argv)>3 else 1;crop=[float(v) for v in sys.argv[4].split(',')] if len(sys.argv)>4 else None
L=sorted(glob.glob(d+'/*.png'))[::st];I=[Image.open(f).convert('RGB') for f in L]
if crop:I=[i.crop((int(crop[0]*i.width),int(crop[1]*i.height),int(crop[2]*i.width),int(crop[3]*i.height))) for i in I]
w,h=I[0].size;r=-(-len(I)//c);W=Image.new('RGB',(w*c,h*r))
for k,i in enumerate(I):W.paste(i,(k%c*w,k//c*h))
W.save(d+'.png');print(len(I),W.size)
P
