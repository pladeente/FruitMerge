"""python3 look.py <id> [part] [zoom]: every frame of an item, one by one, on cream and dark -> /tmp/w/look.png"""
import sys
from PIL import Image,ImageDraw
import importlib
import os
b=importlib.import_module('batch'+os.environ.get('B','1'));id=sys.argv[1];pt=sys.argv[2] if len(sys.argv)>2 else '';k=int(sys.argv[3]) if len(sys.argv)>3 else 5;bg=sys.argv[4] if len(sys.argv)>4 else '#f4ead2'
rows=[(a,v) for a,v in b.P.items() if a[0]==id and (not pt or a[1] in pt.split(','))]
MAXW=1900;cells=[]
x=y=0;rh=0;pos=[]
for a,v in rows:
    x=0;y+=rh+(16 if rows else 0);rh=0
    for n,f in enumerate(v['f']):
        w,h=f.size[0]*k+6,f.size[1]*k+6
        if x+w>MAXW:x=0;y+=rh;rh=0
        pos.append((f,x,y,a[1] if n==0 else ''));x+=w;rh=max(rh,h)
im=Image.new('RGB',(MAXW,y+rh+4),bg);d=ImageDraw.Draw(im)
for f,x,y,t in pos:
    d.rectangle([x,y,x+f.size[0]*k,y+f.size[1]*k],outline='#c9b8a0' if bg=='#f4ead2' else '#54406a');g=f.resize((f.size[0]*k,f.size[1]*k),0);im.paste(g,(x,y),g);d.text((x,y-12),t,fill='#888')
im.save('/tmp/w/look.png');print(im.size)
