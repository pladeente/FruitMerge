from pk import *
from title import *
from npc import fr
from cocky import cocky
from PIL import ImageFont,ImageDraw
IC='/root/r/out/ic/';FRP='/root/r/out/'
def ic(n):return Image.open(IC+n+'.png').convert('RGBA')
def fruit(l):return Image.open(FRP+f'fr{l}.png').convert('RGBA')
FNT=ImageFont.truetype('/root/w/f.ttf',15)
def text(s,col,ol=None,size=20,sh=0):
    """the game's own pixel font, hard edged. size 20: capitals 11 cells high, 27: 15"""
    F=ImageFont.truetype('/root/w/f.ttf',size);m=Image.new('1',(400,50));d=ImageDraw.Draw(m);d.fontmode='1';d.text((10,30),s,fill=1,font=F,anchor='ls')
    x0,y0,x1,y1=m.getbbox();a=np.asarray(m.crop((x0-1,y0-1,x1+1,y1+1+sh)))>0;im=np.zeros(a.shape+(4,),np.uint8)
    if ol:
        P=np.pad(a,1);O=np.zeros_like(a)
        for dx in(0,1,2):
            for dy in(0,1,2):O|=P[dy:dy+a.shape[0],dx:dx+a.shape[1]]
        for k in range(sh):O|=np.pad(O,((1,0),(0,0)))[:-1]
        im[O]=hx(ol)+(255,)
    im[a]=hx(col)+(255,);return Image.fromarray(im)
def pil(p):return p.img(1)
def put(D,s,x,y):D.alpha_composite(s,(max(0,int(x)),max(0,int(y))),(max(0,-int(x)),max(0,-int(y))))
def bar(w,v=.62,frame='#6b4d9a',back='#1b1029',cols=('#ff8fab','#e63946','#a3202c'),tip='#fff2d8',ol='#120a1f'):
    """the loading bar as the game has it, a cell taller"""
    h=12;p=Pix(w,h);p.part(box(1,1,w-1,h-1,1.6),frame,ol);p.c[2:h-2,3:w-3]=back;p.c[3:h-3,2:w-2]=back;W=int((w-8)*v)
    for j,c in enumerate((cols[0],cols[0],cols[1],cols[1],cols[2],cols[2])):p.c[3+j,4:4+W]=c
    p.c[3:9,4+W]=tip;return pil(p)
def down(im,n):
    """the last row carries on, as the game draws them"""
    w,h=im.size;o=Image.new('RGBA',(w,h+n));o.paste(im);o.paste(im.crop((0,h-1,w,h)).resize((w,n),0),(0,h));return o
def word_im(s,H,kinds,i0=0,mode='fruit',ol=OL,pad=16):
    w=int(width(s,H))+8;p=Pix(w+4,int(H)+pad+14);word(p,s,5,pad-4,H,kinds,i0,mode=mode,ol=ol);return pil(p)

def bulbs(D,P,seed=0):
    """a drooping string of coloured lights through points"""
    W,H=D.size;g=Pix(W,H);C=[('#8e1c38','#ff5a5a','#ffd0b0'),('#a85a12','#ffc63a','#fffbe0'),('#1d5a38','#7be05a','#e8ffc0'),('#234a86','#5cc8ff','#e0faff'),('#6b2a86','#e07aff','#ffe0ff')]
    n=0
    for (x0,y0),(x1,y1) in zip(P,P[1:]):
        L=abs(x1-x0);pts=[(x0+(x1-x0)*t,y0+(y1-y0)*t+L*.16*4*t*(1-t)) for t in np.linspace(0,1,24)]
        for a,b in zip(pts,pts[1:]):g.part(seg(*a,*b,.35),'#4a3a6a',ol=None)
        k=max(2,int(L/15))
        for i in range(k):
            t=(i+.5)/k;x=round(x0+(x1-x0)*t);y=round(y0+(y1-y0)*t+L*.16*4*t*(1-t));c=C[n%5];n+=1
            g.part(box(x-1.5,y,x+1.5,y+2),'#5a4a6a');g.part(ell(x,y+4.5,2.6,3.2),c[1],OL);g.px(c[2],(int(x-1),int(y+3)),(int(x-1),int(y+4)));g.px(c[0],(int(x+1),int(y+5)),(int(x+1),int(y+6)))
    D.alpha_composite(pil(g))
def crate(w,h):
    """a slatted fruit box, front on"""
    g=Pix(w,h);R=['#4a2c28','#6e4430','#8f5f3c','#b8854e','#dcae70']
    g.part(box(1,1,w-1,h-1,1),R[1])
    y=1
    while y<h-3:
        g.part(box(1,y,w-1,min(h-1,y+8),1),lin(R[1:],0,y,w*.3,y+12,[.3,.55,.85]));y+=9
    for x in(1,w-7):g.part(box(x,1,x+6,h-1,1),lin(R[1:],x,0,x+6,h,[.2,.5,.9]))
    for x in(4,w-4):
        for yy in range(5,h-2,9):g.px(R[0],(x-1,yy))
    return pil(g)
