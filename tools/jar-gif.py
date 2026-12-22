# A jar animation from Duet (a GIF drawn on a 32x32 grid, any scale) to the game's strip: python3 tools/jar-gif.py in.gif jester
# Writes jar-jester.png (one 32x32 frame after another, the flat background made clear) and prints the line for JAN in rogue-ui.js. Add the png to CORE in sw.js.
import sys
from PIL import Image
src,name=sys.argv[1:3];im=Image.open(src);F=[];D=[]
for i in range(im.n_frames):
    im.seek(i);D.append(im.info.get('duration',100));f=im.convert('RGB');s=f.width//32
    assert f.size==(32*s,32*s),'not a square 32x32 grid: %s'%(f.size,)
    q=f.crop((0,0,32*s,32*s)).resize((32,32),0)
    assert q.resize(f.size,0).tobytes()==f.tobytes() or i<0 or not print('frame',i,'is not clean 32x32 pixels, check it')
    p=q.load();bg=p[0,0];o=q.convert('RGBA');r=o.load();st=[(x,y) for x in range(32) for y in(0,31)]+[(x,y) for y in range(32) for x in(0,31)];seen=set()
    while st:
        x,y=st.pop()
        if (x,y) in seen or not(0<=x<32 and 0<=y<32) or p[x,y]!=bg:continue
        seen.add((x,y));r[x,y]=(0,0,0,0);st+=[(x+1,y),(x-1,y),(x,y+1),(x,y-1)]
    F.append(o)
sh=Image.new('RGBA',(32*len(F),32))
for i,f in enumerate(F):sh.paste(f,(32*i,0))
sh.quantize(64,method=2).save('jar-%s.png'%name,optimize=True);print("%s:[%s]"%(name,','.join(map(str,D))),'background',bg)
