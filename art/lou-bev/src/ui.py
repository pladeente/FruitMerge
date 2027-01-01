"""the boxes and buttons of a mock-up, in cells, and the game's own font on top once it is big"""
from base import *
import os,base64,re
from PIL import ImageFont
def speech(a,x,y,w,h,name=None,tail=None):
    """the cream box the map's characters talk in"""
    a.part(box(x,y,x+w,y+h),'#f4e4c8',[(box(x+2,y+2,x+w-2,y+h-2),'#fff4de'),(box(x+2,y+h-3,x+w-2,y+h-2),'#e6cfae')])
    for q in((x,y),(x+w-1,y),(x,y+h-1),(x+w-1,y+h-1)): a.put(L,(int(q[0]),int(q[1])))
    if tail:
        tx,ty=tail;a.part([(x+1,ty-4,1),(tx,ty+2,1),(x+1,ty+4,1)],'#f4e4c8');a.g[int(ty-3):int(ty+3),int(x-1):int(x+2)]='#f4e4c8';a.g[int(ty-5):int(ty+5),int(x+2):int(x+4)]='#fff4de';a.g[int(ty-5):int(ty+5),int(x):int(x+2)]='#f4e4c8'
    if name:
        n=a.part(box(x+4,y-10,x+4+name,y-1),'#4a3a78',[(box(x+4,y-10,x+4+name,y-8.4),'#f2bd2c'),(box(x+4,y-3,x+4+name,y-1),'#33265a')]);a.put('#ffe680',(x+6,y-6),(x+1+name,y-6))
def button(a,x,y,w,h,c=('#2c7a30','#58b848','#a0e070')):
    a.part(box(x,y,x+w,y+h),c[1],[(box(x,y,x+w,y+1.5),c[2]),(box(x,y+h-2,x+w,y+h),c[0])]);
GREEN=('#2c7a30','#58b848','#a0e070');CREAM=('#c8a592','#ecd4ba','#fff3df');GREY=('#5a5468','#8c869a','#b6b0c6')
_f={}
def font(px):
    if px not in _f:
        t=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../font.css')).read();open('/tmp/j15.woff2','wb').write(base64.b64decode(re.search(r'base64,([^)]+)\)',t).group(1)));_f[px]=ImageFont.truetype('/tmp/j15.woff2',px)
    return _f[px]
def final(a,T,name,k=6,m=12):
    """crop the spare cells, k times as big, then the words: (x, y in cells of the whole picture, size in cells, colour, text, anchor)"""
    im=img(a,k,'#000000').crop((m*k,m*k,(a.w-m)*k,(a.h-m)*k));d=ImageDraw.Draw(im);d.fontmode='1'
    for x,y,s,c,t,*an in T: d.text(((x-m)*k,(y-m)*k),t,fill=c,font=font(int(s*k)),anchor=(an or ['la'])[0])
    im.save(name);return im
