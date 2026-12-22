"""Writes the strips and the sheets: python3 build.py (needs Pillow)"""
import os;from kit import *;import cut,sweet,tide,rogues,melon
O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
ALL=[('cut',cut),('sweet',sweet),('tide',tide),('rogues',rogues)]
for n,m in ALL:
    ims=build(m);strip(ims).save(f'{O}/fruits-{n}.png')
    # Dee's row (with the new Watermelon) over the new one, 4x, sitting on one floor line
    W=sum(w*4+12 for w in AR[:11])+12;o=Image.new('RGBA',(W,528),'#fff3e6')
    for j,row in enumerate(([(l,ORIG[l]) for l in range(10)]+[(10,melon.new())],ims)):
        x=12
        for l,im in row:o.alpha_composite(im.resize((AR[l]*4,)*2,0),(x,12+j*260+240-AR[l]*4));x+=AR[l]*4+12
    o.save(f'{O}/sheets/{n}.png')
w=melon.new()
# the new Watermelon and its four skin versions, side by side
o=Image.new('RGBA',(5*372+12,384),'#fff3e6')
for i,im in enumerate([w]+[m.F[10]() for n,m in ALL]):o.alpha_composite(im.resize((360,360),0),(12+i*372,12))
o.save(f'{O}/sheets/five-watermelons.png')
strip([(10,w)]).save(f'{O}/fruits-melon.png')
o=Image.new('RGBA',(1240,624),'#fff3e6');o.alpha_composite(ORIG[10].resize((600,600),0),(12,12));o.alpha_composite(w.resize((600,600),0),(628,12));o.save(f'{O}/sheets/watermelon.png')
