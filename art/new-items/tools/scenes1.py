"""What the player sees of batch 1: the gifs and the sheet, put together from the same strips the game gets."""
import os,re,json,math
from PIL import Image
import batch1 as b
from kit import hx
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../..');P=b.P;CREAM=hx('#f4ead2')
ITEMS=dict(scales2='Kitchen Scales',skewer='Skewer',trapd='Trapdoor',bowl2='Bowling Ball',sunglass='Burning Glass',capsule='Time Capsule')
OPEN={'mid','tip','shoot','out','handle','quiver','glass'}   # parts that join another one, or hold see-through glass: their open sides are meant
HALVES={};NEAR=dict(scales2=['scales'],skewer=['sharp','bomb'],trapd=['cellar'],bowl2=['seance','bowls'],sunglass=['mglass','hvig'],capsule=['jar_classic'])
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
    def __init__(s,w,h,bg=CREAM):s.im=Image.new('RGBA',(w,h),bg)
    def part(s,id,pt,n,x,y,crop=None):
        v=P[id,pt];f=v['f'][n%len(v['f'])];x-=v['foot'][0];y-=v['foot'][1]
        if crop:f=f.copy();f.paste((0,0,0,0),[max(0,crop[0]-x) if 0 else 0,0,0,0])
        s.im.alpha_composite(f,(x,y)) if x>=0 and y>=0 else s.im.alpha_composite(f.crop((max(0,-x),max(0,-y),f.size[0],f.size[1])),(max(0,x),max(0,y)))
        return s
    def fruit(s,l,cx,cy,rot=0,clipy=None):
        """fruit l (0 the cherry), its middle at cx,cy"""
        f=FR[l];w=f.size[0]
        if rot:f=f.rotate(rot,0)
        x,y=round(cx-w/2),round(cy-w/2)
        if clipy is not None:f=f.crop((0,0,w,max(1,min(w,clipy-y))))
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
def rest(id,pt,n,t):v=P[id,pt];return (t*v['fps']//12)%len(v['f'])
# ---- kitchen scales: the piece on the rim above, the two pans and the glint in the jar below
def g_scales():
    F=[];T=62
    for t in range(T):
        p=Pic(132,116);a=t-18
        p.floor(46,10,122)
        if 0<=a<14:p.part('scales2','act',a,66,45)
        else:p.part('scales2','rest',(t//4),66,45)
        p.floor(110);o=8<=t<46
        L,R_=(5,3) if a<10 else (4,4)   # Apple and Lemon become two Oranges
        for x,l in((36,L),(98,R_)):
            w=AR[l];y=110-w/2-(7 if l>3 else 5 if 1 else 0)*(1 if o else 0);pn='pan48' if l>4 else 'pan32'
            if not o:y=110-w/2
            p.fruit(l,x,y)
            if o:p.part('scales2',pn,0,x,110 if 0 else round(y+w/2))
        if 0<=a<10:
            q=ease(a/9);p.part('scales2','glint',a//2,round(36+62*q),round(84-22*math.sin(q*math.pi)))
        F.append(p.im)
    return F
# ---- skewer: through four fruit
def bar(p,x1,y,x0,tp,tn,hp=None,hn=0):
    """handle at x0, point at x1"""
    for x in range(x1-34,x0-16,-16):
        f=P['skewer','mid']['f'][0]
        if x<x0:f=f.crop((x0-x,0,16,5));x=x0
        p.im.alpha_composite(f,(x,y-2)) if x>=0 else None
    p.part('skewer',tp,tn,x1,y)
    if hp:p.part('skewer',hp,hn,x0,y)
def g_skewer():
    F=[];L0=[(2,52),(1,80),(1,108),(3,138)]
    for t in range(58):
        p=Pic(184,64);y=36;s=t-10
        k=max(0,min(1,(s-9)/5));k=ease(k)
        tip_=min(172,-20+s*26) if s<30 else 172-(s-30)*22
        # pushed together along the skewer, the two Strawberries merge into a Grape
        X=[52+(68-52)*k,80+(90-80)*k,108+(106-108)*k,138+(130-138)*k]
        FRS=[(2,X[0]),(1,X[1]),(1,X[2]),(3,X[3])] if s<14 else [(2,70),(2,97),(3,128)] if s<30 or 1 else L0
        if s<0:FRS=L0
        if s>=0 and tip_>6:
            x0=max(24,tip_-148) if s<30 else tip_-148
            if s<30:x0=min(24,tip_-20) if tip_<60 else 24
            if s<7:bar(p,tip_,y,max(-30,tip_-148),'shoot',s)
            elif s<30:bar(p,172,y,24,'tip',0,'quiver' if s<13 else 'handle',s-7 if s<13 else 0)
            else:bar(p,tip_,y,tip_-148,'out',s-30,'handle',0) if tip_-148>-4 else bar(p,tip_,y,0,'out',min(3,s-30))
        for l,x in FRS:p.fruit(l,x,y)   # the fruit lie over it: it goes through them and every face stays free
        if s>=0 and tip_>6:
            for n,(l,x) in enumerate(L0):
                e=s-round((x-AR[l]/2+20)/26)
                if 0<=e<4 and s<12:p.part('skewer','puff',e,round(x-AR[l]/2)+1,y)
        F.append(p.im)
    return F
# ---- trapdoor: two fruit fall through
def g_trap():
    F=[]
    for t in range(74):
        p=Pic(132,76);fl=70;a=t-12
        seq=[('shut',0)]*12+[('open',i) for i in range(6)]+[('hang',i) for i in(0,1,2,3,0,1,2,3)]+[('close',i) for i in range(7)]+[('shut',0)]*60
        p.floor(fl);p.part('trapd',*seq[t],66,fl-1)
        for n,(l,x,y0,t0) in enumerate(((2,55,fl-11,2),(3,79,fl-13,4),(1,65,fl-29,5))):
            e=t-44-n*7
            if e>=0:
                y=min(y0,-4+1.3*e*e);p.fruit(l,x,y);continue
            d=max(0,a-t0);y=y0+.55*d*d if a>=0 else y0;y+=0
            if y-AR[l]/2<fl-4:
                cl=fl-3 if a>=t0-1 and a>=2 else None
                p.fruit(l,x,y-(0),rot=d*9*(1 if l%2 else -1),clipy=cl if d else None)
        for l,x in((5,18),(4,116)):p.fruit(l,x,fl-AR[l]/2)
        F.append(p.im)
    return F
# ---- bowling ball: down, along the floor, out; the skittles on the rim above
def g_bowl():
    F=[];fl=124;wl=126
    for t in range(78):
        p=Pic(144,130);p.floor(46,24,120);p.floor(fl,0,wl+3);p.wall(wl,56,fl)
        s=t-30
        if 0<=s<12:p.part('bowl2','act',s,72,45)
        elif 12<=s<22:p.part('bowl2','set',s-12,72,45)
        else:p.part('bowl2','rest',0,72,45)
        a=t-6
        gt=0 if a<22 else min(2,(a-22)//2+1) if a<34 else 3 if a<36 else 0
        p.part('bowl2','gutter',gt,wl,fl-1)
        # where it is: falls for 8 frames, then rolls right
        if a>=0:
            if a<9:x,y=24,64+(fl-15-64)*(a/8)**2
            else:x,y=24+(a-8)*5.2,fl-15
            fx=[(1,54,fl-8),(2,70,fl-10),(0,84,fl-6),(1,96,fl-8)]
        else:fx=[(1,54,fl-8),(2,70,fl-10),(0,84,fl-6),(1,96,fl-8)]
        for n,(l,x0,y0) in enumerate(fx):
            if a>=0:
                h=a-(8+(x0-AR[l]/2-24-15)/5.2)
                if h>0:
                    q=min(1,h/12);X=x0+[-10,-14,-16,-12][n]*math.sin(q*math.pi);y0-=[26,34,22,30][n]*4*q*(1-q);p.fruit(l,X,y0,rot=round(360*q) if q<1 else 0);continue
            p.fruit(l,x0,y0)
        if a>=0 and x<wl+18:
            v=P['bowl2','ball'];k=round((x-24)/15/(math.pi/4))%8 if a>=9 else 0;f=v['f'][k];X,Y=round(x)-17,round(y)-16
            if X+34>wl:f=f.crop((0,0,max(1,wl-X),34))
            if X<wl:p.im.alpha_composite(f,(X,Y))
        F.append(p.im)
    return F
# ---- burning glass over a pear: two sizes up would be the gain, held too long it burns
def g_sun():
    F=[]
    for t in range(76):
        p=Pic(112,118);fl=98;p.floor(fl);cx,cy=46,0
        on=6;l=4 if t<on+14 else 5 if t<on+30 else 6
        if t<on+44:
            r=AR[l];cy=fl-r/2;p.fruit(l,cx,cy)
            if t>=on+4:
                st=0 if t<on+12 else 1 if t<on+24 else 2
                hy=round(cy-r*.28)
                if t<on+34:
                    p.part('sunglass','smoke',(t//2),cx,hy) if st==2 else p.part('sunglass','spot',st,cx,hy)
                else:p.part('sunglass','flames',t-on,cx,round(cy-8))
            dx=max(0,(4-(t-on)))*9 if t>=on else 60
            if t>=on and t<on+40:p.part('sunglass','glass',t//4,round(cx+dx),round(cy-r*.2-dx*.2))
        elif t<on+60:p.part('sunglass','ash',(t-on-44)//2,cx,fl-1)
        F.append(p.im)
    return F
# ---- time capsule: a grape goes in, comes back as an orange
def g_cap():
    F=[]
    seq=[None]*8+[('bury',i) for i in(0,0,1,2,3,3,4,5,0,6,7,8,9)]+[('flag',i//2) for i in range(18)]+[('back',i) for i in(0,1,2,0,1,2,3,4,5,5,6,7,8,9)]+[None]*12
    for t,z in enumerate(seq):
        p=Pic(112,76);fl=70;p.floor(fl)
        for l,x in((3,20),(1,92)):
            e=t-50;dx=0 if e<0 else (min(1,e/3))*(4 if x>50 else -4);p.fruit(l,x+dx,fl-AR[l]/2)
        if t<8:p.fruit(2,56,fl-10)
        if z:
            back=z[0]=='back'
            if back and z[1]>=8:p.fruit(4,56,fl-14)
            if z[0]=='bury' and 8<=t<13:
                y=[fl-26,fl-50,fl-58,fl-54,fl-44][t-8]
                if t<12:p.part('capsule',*z,56,fl-1);p.fruit(2,56,y) if y>10 else None
                else:
                    p.fruit(2,56,fl-36,clipy=fl-27);p.part('capsule',*z,56,fl-1)if 0 else p.im.alpha_composite(P['capsule','bury']['f'][z[1]].crop((0,27,52,54)),(56-27,fl-1-51+27))
            else:p.part('capsule',*z,56,fl-1)
        elif t>20:p.fruit(4,56,fl-14)
        F.append(p.im)
    return F
GIF=dict(scales2=g_scales,skewer=g_skewer,trapd=g_trap,bowl2=g_bowl,sunglass=g_sun,capsule=g_cap)
def still(id,t):
    im=GIF[id]()[t];px=im.load();return im
def cut(id,pt,n):
    f=P[id,pt]['f'][n];return f.crop(f.getbbox())
def clear(w,h,f):
    p=Pic(w,h,(0,0,0,0));f(p);b_=p.im.getbbox();return p.im.crop(b_)
def sk(st):
    def f(p):
        if st:
            bar(p,140,20,24,'tip',0,'handle',0)
            for l,x in((2,52),(1,76),(3,104)):p.fruit(l,x,20)
        else:bar(p,110,20,24,'tip',0,'handle',0)
    return f
SHEET=dict(scales2=lambda:[cut('scales2','rest',0),cut('scales2','act',3)],skewer=lambda:[clear(160,40,sk(0)),clear(160,40,sk(1))],trapd=lambda:[cut('trapd','shut',0),cut('trapd','hang',0)],
 bowl2=lambda:[clear(90,50,lambda p:(p.part('bowl2','ball',0,18,26),p.part('bowl2','rest',0,58,40))),cut('bowl2','act',4)],
 sunglass=lambda:[cut('sunglass','glass',0),clear(80,80,lambda p:(p.fruit(6,28,40),p.part('sunglass','flames',0,28,32),p.part('sunglass','glass',0,28,30)))],
 capsule=lambda:[cut('capsule','flag',0),cut('capsule','back',6)])
