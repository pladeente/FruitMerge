# a sheet of the old 12x12 icons: old.py <batch>[,batch] (run ../list.js first)
import json,sys
from PIL import Image,ImageDraw
import os
S=os.environ.get('ICON_OUT','/tmp/icons')+'/'
d=json.load(open(S+'list.json'));P=d['P'];I=[i for i in d['I'] if i['b'] in map(int,sys.argv[1].split(','))]
W=14;c=80;im=Image.new('RGB',(W*c,((len(I)+W-1)//W)*(c+12)),'#f1e2c6');D=ImageDraw.Draw(im)
for n,i in enumerate(I):
    x0=n%W*c+4;y0=n//W*(c+12)+2
    for k,q in enumerate(i['o']):
        if q in P: D.rectangle([x0+k%12*6,y0+k//12*6,x0+k%12*6+5,y0+k//12*6+5],fill=P[q])
    D.text((x0,y0+74),i['id'],fill='#000')
im.save(S+'old.png')
