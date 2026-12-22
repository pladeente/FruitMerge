from PIL import Image
import math
PAL={'k':'#2a1a3a','w':'#ffffff','c':'#fff2d8','C':'#e9d6b4','s':'#cfc0a4',
 'r':'#d63447','R':'#8f1d2c','L':'#ff6b7f',
 'y':'#e8b72e','Y':'#a87318','Q':'#ffe07a',
 'P':'#b388eb','M':'#7b3fb0','V':'#4a2470',
 't':'#26a69a','T':'#1b6b5f','q':'#7fe0d0',
 'd':'#8f8a99','D':'#5f5a6b',
 'g':'#7bc950','G':'#38862a','e':'#b8ec6e',
 'o':'#fb8500','O':'#b85c00','h':'#ffb347',
 'B':'#2a1a3a'}
RAIN=['#e63946','#fb8500','#ffd43b','#7bc950','#4cc9f0','#b388eb']
BG='#3c2c53'
def hx(h): h=h.lstrip('#');return tuple(int(h[i:i+2],16) for i in (0,2,4))+(255,)
class Cv:
  def __init__(s,n): s.n=n;s.im=Image.new('RGBA',(n,n),(0,0,0,0))
  def px(s,x,y,col):
    if 0<=x<s.n and 0<=y<s.n:
      s.im.putpixel((x,y),hx(PAL.get(col,col)) if col!='.' else (0,0,0,0))
  def get(s,x,y): return s.im.getpixel((x,y))
  def grid(s,g,x0,y0,pal=None,skip='.'):
    for j,row in enumerate(g):
      for i,ch in enumerate(row):
        if ch==skip: continue
        col=(pal or {}).get(ch,ch)
        s.px(x0+i,y0+j,col)
def mirror(rows,swap):
  out=[]
  for r in rows:
    rr=''.join(swap.get(ch,ch) for ch in reversed(r))
    out.append(r+rr)
  return out
def save_gif(frames,durs,path,scale=1,bg=None):
  ims=[]
  for f in frames:
    im=f
    if bg:
      b=Image.new('RGBA',im.size,hx(bg));b.alpha_composite(im);im=b
    if scale>1: im=im.resize((im.width*scale,im.height*scale),Image.NEAREST)
    ims.append(im)
  if bg:
    pims=[i.convert('RGB').quantize(colors=255,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE) for i in ims]
    pims[0].save(path,save_all=True,append_images=pims[1:],duration=durs,loop=0,disposal=2,optimize=False)
  else:
    cols=[(255,0,255)]
    for i in ims:
      for c in i.getdata():
        if c[3] and c[:3] not in cols: cols.append(c[:3])
    assert len(cols)<=256,len(cols)
    idx={c:k for k,c in enumerate(cols)};flat=[v for c in cols for v in c]+[0]*(768-3*len(cols))
    out=[]
    for i in ims:
      p=Image.new('P',i.size);p.putpalette(flat)
      p.putdata([idx[c[:3]] if c[3] else 0 for c in i.getdata()])
      out.append(p)
    out[0].save(path,save_all=True,append_images=out[1:],duration=durs,loop=0,disposal=2,transparency=0,optimize=False)
def sheet(frames,path,scale=8,cols=7,bg=BG):
  n=frames[0].width;rows=(len(frames)+cols-1)//cols;pad=4
  S=Image.new('RGBA',(cols*(n*scale+pad),rows*(n*scale+pad)),hx('#111111'))
  for k,f in enumerate(frames):
    b=Image.new('RGBA',f.size,hx(bg));b.alpha_composite(f)
    S.paste(b.resize((n*scale,n*scale),Image.NEAREST),((k%cols)*(n*scale+pad),(k//cols)*(n*scale+pad)))
  S.save(path)
