"""Fellas: letter grids to pictures. A frame is a dict (x,y)->colour, drawn whole each time.
K the dark line, W the white of an eye, . nothing. The outer line is closed at the end by line()."""
K='#2a1a3a'; W='#fffffe'; BG='#241636'
def rgb(h): return tuple(int(h[i:i+2],16) for i in (1,3,5))
class F:
    def __init__(s,w,h,P): s.w,s.h,s.P,s.m=w,h,P,{}
    def col(s,c): return K if c=='K' else W if c=='W' else s.P[c]
    def st(s,x,y,rows,ln=0,n=None):
        """stamp rows at x,y. ln: a dark line where it lies on what is there. n: every row must be this long"""
        L=[]
        for j,r in enumerate(rows):
            if n and len(r)!=n: raise SystemExit('row %d is %d long, not %d: %s'%(j,len(r),n,r))
            for i,c in enumerate(r):
                if c!='.': L.append((x+i,y+j,c))
        if ln:
            for i,j,c in L:
                for a,b in((1,0),(-1,0),(0,1),(0,-1)):
                    if (i+a,j+b) in s.m: s.m[i+a,j+b]=K
        for i,j,c in L: s.m[i,j]=s.col(c)
        return s
    def line(s):
        o=[(i+a,j+b) for (i,j),c in s.m.items() if c!=K for a,b in((1,0),(-1,0),(0,1),(0,-1)) if (i+a,j+b) not in s.m]
        for q in o: s.m[q]=K
        return s
    def tidy(s,n=4,keep=()):
        """scraps: a patch of n cells or fewer with the dark line all round it is filled in, except inside the boxes in keep"""
        seen=set();gone=set()
        for q in list(s.m):
            if q in seen or s.m[q]==K: continue
            st=[q];seen.add(q);L=[]
            while st:
                x,y=st.pop();L.append((x,y))
                for a,b in((1,0),(-1,0),(0,1),(0,-1)):
                    r=(x+a,y+b)
                    if r in s.m and s.m[r]!=K and r not in seen: seen.add(r);st.append(r)
            if len(L)<=n and not any(x0<=x<=x1 and y0<=y<=y1 for x,y in L for x0,y0,x1,y1 in keep): gone|=set(L)
        for q in gone: s.m[q]=K
        N=((1,0),(-1,0),(0,1),(0,-1),(1,1),(1,-1),(-1,1),(-1,-1))
        for q in [q for q,c in s.m.items() if c==K and not any(s.m.get((q[0]+a,q[1]+b),K)!=K for a,b in N) and any((q[0]+a,q[1]+b) not in s.m for a,b in N)]: del s.m[q]
        return s
def fit(fs,cx,floor):
    """one frame size for all: the smallest that holds every pose with the body's middle (cx, like 14.5) in the middle, the line under the feet (row floor) at the bottom"""
    if floor is None: floor=max(y for _,y in fs[0].m)
    xs=[x for f in fs for x,_ in f.m];ys=[y for f in fs for _,y in f.m]
    assert max(ys)<=floor,('below the floor',max(ys),floor,[max(y for _,y in f.m) for f in fs])
    h=int(max(cx-min(xs),max(xs)-cx)+.5);w=2*h;dx=h-.5-cx;dy=-min(ys)
    assert dx==int(dx),cx
    for f in fs: f.m={(x+int(dx),y+dy):c for (x,y),c in f.m.items()};f.w,f.h=w,floor+dy+1
    return fs
def ground(f,y):
    """nothing goes into the floor: y is the last row of feet, the dark line comes under it"""
    f.m={q:c for q,c in f.m.items() if q[1]<=y};return f
