# Duet's jar animations to the game's sheet jaranim.png: one row a jar in JARS order, 32x32 cells, transparent. The GIFs and the Python that draws them: art/jar-picker on origin/claude/project-thread-sfd6zj.
# python3 tools/jar-gif.py <folder>        every <jar id>.gif in it (art/jar-picker/32): rewrites those rows
# python3 tools/jar-gif.py in.gif kennel   one jar (32x32 cells at any scale; a flat background is made clear)
# Prints the JAN entries (each frame's ms) for rogue-ui.js.
import sys,os
from PIL import Image
ID='classic kit bare see clock giant moon hour green kennel quarry jester relay market graft terra hard rand blend'.split()
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','jaranim.png');C=28
src=sys.argv[1];jobs=[(i,os.path.join(src,i+'.gif')) for i in ID if os.path.exists(os.path.join(src,i+'.gif'))] if os.path.isdir(src) else [(sys.argv[2],src)]
def clear(q): # a flat background: the part joined to the border goes, and the holes in handles above the jar (rows 0 to 7)
    p=q.load()
    if any(p[x,y][3]==0 for x in range(32) for y in range(32)):return q
    bg=p[0,0];st=[(x,y) for x in range(32) for y in(0,31)]+[(x,y) for y in range(32) for x in(0,31)]+[(x,y) for x in range(32) for y in range(8)];seen=set();o=q.copy();r=o.load()
    while st:
        x,y=st.pop()
        if (x,y) in seen or not(0<=x<32 and 0<=y<32) or p[x,y]!=bg:continue
        seen.add((x,y));r[x,y]=(0,0,0,0);st+=[(x+1,y),(x-1,y),(x,y+1),(x,y-1)]
    return o
S=Image.open(OUT).convert('RGBA') if os.path.exists(OUT) else Image.new('RGBA',(32*C,32*len(ID)))
for id,f in jobs:
    im=Image.open(f);n=ID.index(id);M=[];assert im.n_frames<=C,'%s has %d frames, the sheet holds %d: widen C here and 28em in janCss'%(id,im.n_frames,C)
    S.paste((0,0,0,0),(0,32*n,32*C,32*n+32))
    for i in range(im.n_frames):
        im.seek(i);c=im.convert('RGBA');q=c.resize((32,32),0);assert q.resize(c.size,0).tobytes()==c.tobytes(),'not clean 32x32 pixels'
        S.paste(clear(q),(32*i,32*n));M.append(im.info.get('duration',100))
    print("%s:[%s],"%(id,','.join(map(str,M))))
PX=list(S.get_flattened_data());PX=[c if c[3] else (0,0,0,0) for c in PX];K=[(0,0,0,0)]+sorted(set(PX)-{(0,0,0,0)});assert len(K)<=256,'over 256 colours';ix={c:i for i,c in enumerate(K)}
o=Image.new('P',S.size);o.putpalette([v for c in K for v in c[:3]]);o.putdata([ix[c] for c in PX]);o.save(OUT,optimize=True,transparency=0) # an exact palette: no colour moves
assert [c if c[3] else (0,0,0,0) for c in Image.open(OUT).convert('RGBA').get_flattened_data()]==PX;print(len(K)-1,'colours,',os.path.getsize(OUT),'bytes')
