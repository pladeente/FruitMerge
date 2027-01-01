"""The preview's stage: the game's own icons and fruit, and Pic, a picture that the strips are laid on. Shared by every scenesN.py"""
import os,re,json,math
from PIL import Image
from kit import hx,tint
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../..');CREAM=hx('#f4ead2')
JUICE=['#e0405c','#ff8fab','#8a60d0','#ffc21a','#fb8500','#e63946','#f0c890','#f2d84a','#ff9ac0','#b8e8a0','#e63946']   # what a fruit's juice looks like, for the grey parts
_s=open(R+'/icons24.js').read();_p=json.load(open(R+'/tools/icons/page/pal.json'))['n'];_g={m[0]:m[1].split() for m in re.findall(r"(\w+):`([^`]*)`",_s)}
def gameicon(id):
    o=Image.new('RGBA',(24,24))
    for y,r in enumerate(_g.get(id,[])):
        for x,c in enumerate(r):
            if c in _p:o.putpixel((x,y),hx(_p[c]))
    return o
_f=Image.open(R+'/fruits.png').convert('RGBA');AR=[12,16,20,24,28,34,38,44,46,52,60,60];FR=[];_o=0
for w in AR:FR.append(_f.crop((_o,0,_o+w,w)));_o+=w
class Pic:
    P={}   # the batch's parts
    def __init__(s,w,h,bg=CREAM):s.im=Image.new('RGBA',(w,h),bg)
    def part(s,id,pt,n,x,y,crop=None,col=None):
        v=s.P[id,pt];f=v['f'][n%len(v['f'])];x-=v['foot'][0];y-=v['foot'][1]
        if x+f.size[0]<=0 or y+f.size[1]<=0:return s
        if col:f=tint(f,col)
        s.im.alpha_composite(f,(x,y)) if x>=0 and y>=0 else s.im.alpha_composite(f.crop((max(0,-x),max(0,-y),f.size[0],f.size[1])),(max(0,x),max(0,y)))
        return s
    def fruit(s,l,cx,cy,rot=0,clipy=None):
        """fruit l (0 the cherry), its middle at cx,cy"""
        f=FR[l];w=f.size[0]
        if rot:f=f.rotate(rot,0)
        x,y=round(cx-w/2),round(cy-w/2)
        if clipy is not None:f=f.crop((0,0,w,max(1,min(w,clipy-y))))
        if y+f.size[1]<=0 or x+w<=0 or x>=s.im.size[0]:return s
        if y<0:f=f.crop((0,-y,w,f.size[1]));y=0
        if x<0:f=f.crop((-x,0,f.size[0],f.size[1]));x=0
        s.im.alpha_composite(f,(x,y));return s
    def floor(s,y,x0=0,x1=None):
        x1=x1 or s.im.size[0]
        for x in range(x0,x1):
            for j,c in enumerate(('#f6dcc0','#f6dcc0','#e3b48e')):s.im.putpixel((x,y+j),hx(c))
        return s
    def wall(s,x,y0,y1):
        for y in range(y0,y1):
            for i in range(3):s.im.putpixel((x+i,y),hx('#f6dcc0' if i<2 else '#e3b48e'))
        return s
ease=lambda t:t*t*(3-2*t)
