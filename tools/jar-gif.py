# Duet's jar animations to the game's sheet jaranim.png: one row a jar in JARS order, 32x32 cells, the flat background made clear.
# python3 tools/jar-gif.py all.gif         the sheet GIF of all 19 (5 across, 128px tiles, 8px gaps): rewrites every row
# python3 tools/jar-gif.py in.gif kennel   one jar's own GIF (32x32 cells, any scale): rewrites that row, keeps the GIF's own frame times
# Both print the JAN entries (each frame's ms) for rogue-ui.js. A sheet GIF ticks at one speed, so held frames lose their length: a jar's own GIF is better.
import sys,os
from PIL import Image
ID='classic kit bare see clock giant moon hour green kennel quarry jester relay market graft terra hard rand blend'.split()
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','jaranim.png');C=28
im=Image.open(sys.argv[1]);only=sys.argv[2] if len(sys.argv)>2 else '';F=[];D=[]
for i in range(im.n_frames):im.seek(i);D.append(im.info.get('duration',100));F.append(im.convert('RGB').copy())
def cell(f,box):
    c=f.crop(box);q=c.resize((32,32),0);assert q.resize(c.size,0).tobytes()==c.tobytes(),'not clean 32x32 pixels';return q
def clear(q): # the background joined to the border goes, and so do the holes in handles above the jar (rows 0 to 7)
    p=q.load();bg=p[0,0];o=q.convert('RGBA');r=o.load();st=[(x,y) for x in range(32) for y in(0,31)]+[(x,y) for y in range(32) for x in(0,31)]+[(x,y) for x in range(32) for y in range(8)];seen=set()
    while st:
        x,y=st.pop()
        if (x,y) in seen or not(0<=x<32 and 0<=y<32) or p[x,y]!=bg:continue
        seen.add((x,y));r[x,y]=(0,0,0,0);st+=[(x+1,y),(x-1,y),(x,y+1),(x,y-1)]
    return o
S=Image.open(OUT).convert('RGBA') if os.path.exists(OUT) else Image.new('RGBA',(32*C,32*len(ID)))
for n,id in enumerate(ID):
    if only and id!=only:continue
    if only:G=[cell(f,(0,0)+f.size) for f in F];T=D
    else:
        x,y=8+136*(n%5),8+136*(n//5);G=[cell(f,(x,y,x+128,y+128)) for f in F];N=len(G)
        P=next(p for p in range(1,N+1) if N%p==0 and all(G[i].tobytes()==G[i%p].tobytes() for i in range(N)));G=G[:P];T=D[:P]
    A=[];M=[]
    for g,t in zip(G,T):
        if A and A[-1].tobytes()==g.tobytes():M[-1]+=t
        else:A.append(g);M.append(t)
    assert len(A)<=C,'%s has %d frames, the sheet holds %d: widen C here and in style.css'%(id,len(A),C)
    S.paste((0,0,0,0),(0,32*n,32*C,32*n+32))
    for i,g in enumerate(A):S.paste(clear(g),(32*i,32*n))
    print("%s:[%s],"%(id,','.join(map(str,M))))
PX=list(S.get_flattened_data());PX=[c if c[3] else (0,0,0,0) for c in PX];K=[(0,0,0,0)]+sorted(set(PX)-{(0,0,0,0)});assert len(K)<=256,'over 256 colours';ix={c:i for i,c in enumerate(K)}
o=Image.new('P',S.size);o.putpalette([v for c in K for v in c[:3]]);o.putdata([ix[c] for c in PX]);o.save(OUT,optimize=True,transparency=0) # an exact palette: no colour moves
assert [c if c[3] else (0,0,0,0) for c in Image.open(OUT).convert('RGBA').get_flattened_data()]==PX;print(len(K)-1,'colours,',os.path.getsize(OUT),'bytes')
