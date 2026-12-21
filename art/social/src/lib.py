import math,json,copy
class G:
    def __init__(s): s.c=[['.']*16 for _ in range(16)]
    def cp(s): g=G(); g.c=copy.deepcopy(s.c); return g
    def p(s,x,y,ch):
        if 0<=x<16 and 0<=y<16: s.c[y][x]=ch
    def get(s,x,y): return s.c[y][x] if 0<=x<16 and 0<=y<16 else '.'
    def pts(s,ch,*xy):
        for x,y in xy: s.p(x,y,ch)
    def row(s,y,x0,txt):
        for i,ch in enumerate(txt):
            if ch!=' ': s.p(x0+i,y,ch)
    def spr(s,x0,y0,rows):
        for j,r in enumerate(rows):
            for i,ch in enumerate(r):
                if ch!=' ': s.p(x0+i,y0+j,'.' if ch=='_' else ch)
    def blob(s,inside,fill,shade=None,light=None,cx=8,cy=8,sh=.55,lt=-.75,out='k'):
        # inside(x,y)->bool on cell centres; outline drawn on 4-neighbours outside
        S=set((x,y) for y in range(16) for x in range(16) if inside(x+.5,y+.5))
        for (x,y) in S:
            for a,b in((1,0),(-1,0),(0,1),(0,-1)):
                if (x+a,y+b) not in S: s.p(x+a,y+b,out)
        for (x,y) in S:
            # distance to edge in cells (approx): count of steps to outside along right-down and left-up
            ch=fill
            if shade and ((x+1,y+1) not in S or (x+1,y) not in S and (x,y+1) not in S or (x+2,y+1) not in S and (x+1,y+2) not in S): ch=shade
            if light and ((x-1,y-1) not in S and (x-1,y) in S or (x-1,y) not in S and (x,y-1) not in S) and x<cx and y<cy: ch=light
            s.p(x,y,ch)
        return S
    def rows(s): return [''.join(r) for r in s.c]
def circ(cx,cy,r): return lambda x,y:(x-cx)**2+(y-cy)**2<=r*r
def ell(cx,cy,rx,ry): return lambda x,y:((x-cx)/rx)**2+((y-cy)/ry)**2<=1
def pack(frames,t,name,extra=None):
    base=frames[0][0].rows(); fr=[]
    for g,d in frames:
        r=g.rows(); o={str(i):r[i] for i in range(16) if r[i]!=base[i]}
        F={}
        if o: F['o']=o
        F.update(d or {})
        fr.append(F)
    e={'n':name,'t':t,'g':base}
    if len(frames)>1: e['fr']=fr
    if extra: e.update(extra)
    return e
