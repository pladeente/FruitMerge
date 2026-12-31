"""python3 export.py: writes <name>.png, <name>.gif and sheet.png one folder up. Each frame is checked first (build.check)."""
import importlib,os
from build import *
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
row=[]
for mod in('weepy','clove','slice'):
    M=importlib.import_module(mod);fs=M.frames();rare=getattr(M,'RARE',0)
    check(M.NAME,fs,*((16,24) if rare else (8,12)))
    w,h=fs[0].w,fs[0].h;s=Image.new('RGBA',(w*len(fs),h),(0,0,0,0))
    for i,f in enumerate(fs): s.paste(im(f),(i*w,0))
    s.save(f'{OUT}/{M.NAME}.png')
    pal=[rgb(BG)]+sorted({rgb(c) for f in fs for c in f.m.values()});pi=Image.new('P',(1,1));pi.putpalette(sum(pal,())+(0,0,0)*(256-len(pal)))
    big=[im(f,BG).convert('RGB').resize((w*8,h*8),0).quantize(palette=pi,dither=0) for f in fs]
    seq=[];t=0
    for i,n in M.HOLD:
        a=round(t*12.5);t+=n;seq.append((big[i],(round(t*12.5)-a)*10))
    seq[0][0].save(f'{OUT}/{M.NAME}.gif',save_all=True,append_images=[q for q,_ in seq[1:]],duration=[d for _,d in seq],loop=0,disposal=1,optimize=False)
    row+=[(fs[i],rare) for i in((0,3,4) if not rare else (0,7,8,10,11))]
def line(z,rz):
    L=[im(f,BG).convert('RGB').resize((f.w*(rz if r else z),f.h*(rz if r else z)),0) for f,r in row]
    H=max(i.height for i in L)+12;o=Image.new('RGB',(sum(i.width for i in L),H),rgb(BG));x=0
    for i in L: o.paste(i,(x,H-6-i.height));x+=i.width
    return o
a=line(6,6);b=a.convert('L').convert('RGB');c=line(6,3);d=c.convert('L').convert('RGB')
o=Image.new('RGB',(a.width,a.height*2+c.height*2),rgb(BG));y=0
for q in(a,b,c,d): o.paste(q,(0,y));y+=q.height
# the last row is grey to its end
o.paste(Image.new('RGB',(a.width-d.width,d.height),Image.new('RGB',(1,1),rgb(BG)).convert('L').convert('RGB').getpixel((0,0))),(d.width,y-d.height))
o.save(f'{OUT}/sheet.png')
