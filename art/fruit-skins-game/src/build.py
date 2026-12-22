"""Writes the strips and the sheets: python3 build.py (needs Pillow). now/ holds the skins as main v1.192 draws them, saved from the game's own skinBuild"""
from audit import *
O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');NAME=dict(silver='Silverware',mutant='Mutant',gold='Solid Gold',rot='Past It',mono='Black and White',eden='Eden',spec='Spectral')
def pair(n,k=4):
    ims=[(l,draw(n,l)) for l in range(11)];strip(ims).save(f'{O}/fruits-{n}.png')
    c=Image.open(f'{O}/now/{n}.png').convert('RGBA');W=sum(w*k+12 for w in AR[:11])+12;o=Image.new('RGBA',(W,130*k+8),'#fff3e6');p=0;x=12
    for l,im in ims:
        w=AR[l]
        for j,i in enumerate((c.crop((p,0,p+w,w)),im)):o.alpha_composite(i.resize((w*k,)*2,0),(x,12+j*(65*k)+60*k-w*k))
        p+=w;x+=w*k+12
    return o
if __name__=='__main__':
    S7=[(n,pair(n)) for n,_ in SETS]
    for n,o in S7:o.save(f'{O}/sheets/{n}.png')
    # everything on one still: each skin as it is now, then the redraw, with its name
    from PIL import ImageFont,ImageDraw
    try:F1=ImageFont.truetype('DejaVuSans-Bold.ttf',34)
    except OSError:F1=ImageFont.load_default(34)
    w=S7[0][1].width;h=S7[0][1].height;o=Image.new('RGB',(w,(h+64)*7),'#fff3e6');d=ImageDraw.Draw(o)
    for i,(n,im) in enumerate(S7):
        y=i*(h+64);d.rectangle((0,y,w,y+52),fill='#2f1f47');d.text((14,y+5),f'{NAME[n]}: now on top, the redraw under it',font=F1,fill='#f7b942');o.paste(im.convert('RGB'),(0,y+58))
    o.save(f'{O}/sheets/all-seven.png')
