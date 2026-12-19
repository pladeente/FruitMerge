import sys,importlib
from bk import *
mods=sys.argv[1:]
from PIL import Image
ims=[]
for m in mods:
  mod=importlib.import_module('b_'+m);fn=getattr(mod,m)
  for p2 in(0,1):
    L,fr=fn(bool(p2));ims.append(render(compose(L+fr),5,(42,30,64,255),(-15,-8,135,RIM_+12) if False else (-15,-8,135,82)))
o=Image.new('RGB',(ims[0].width*2+10,(ims[0].height+10)*len(mods)),(10,8,16))
for i,im in enumerate(ims):o.paste(im,((i%2)*(im.width+10),(i//2)*(im.height+10)))
o.save('beasts.png')
