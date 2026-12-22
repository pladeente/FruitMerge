from pk import *
BARK=ramp('#a07a5a'); GUMB=ramp('#d8c8b0'); LEAF=ramp('#7fae5a'); LEAFD=ramp('#5d8a4a'); GRASS=ramp('#78c050'); SOIL=ramp('#a0703f')
def branch(s,y0,y1,w=5,mat=None,leaves=((5,-1,-1),(86,1,1)),x0=-3,x1=99):
    """a gum branch from the left edge at y0 to the right edge at y1, with gum leaves (x, side, dir)"""
    mat=mat or BARK
    mid=((x0+x1)/2,(y0+y1)/2+1)
    s.add(s.line([(x0,y0),mid,(x1,y1)],w),mat,layer='bg',r=w*.45)
    for x,side,d in leaves:
        y=y0+(y1-y0)*(x-x0)/(x1-x0)
        s.add(s.line([(x,y),(x+3*d,y-3*side-1)],1.2),BARK,layer='bg',shade='flat',flat=2)
        s.add(s.blob([(x+3*d,y-3*side-1),(x+6*d,y-5*side-2.5),(x+11*d,y-4*side-4),(x+7*d,y-3*side-1)]),LEAF,layer='bg',r=1.6)
def gy(y0,y1,x,x0=-3,x1=99): return y0+(y1-y0)*(x-x0)/(x1-x0)+ (1-((x-(x0+x1)/2)/((x1-x0)/2))**2)*1
def grass(s,y=60,mat=None,tufts=(4,20,70,88)):
    mat=mat or GRASS
    s.add(s.R(-2,y,98,74),mat,layer='bg',r=4)
    for x in tufts:
        s.add(s.P([(x,y+1),(x+1.5,y-4),(x+2.5,y),(x+4,y-3),(x+5,y+1)]),mat,layer='bg',r=1.5,lift=.05)
def wing(s,pts,mat,prim,n=4,coverts=None):
    """a folded wing: the wing blob, scalloped covert rows (each a part with its own line) and long primaries as
    separate overlapping quills along prim=[(x0,y0),(x1,y1)] (root to tip)"""
    s.add(s.blob(pts),mat,lc='dark',r=4)
    (x0,y0),(x1,y1)=prim
    for i in range(n):
        f=i/(max(1,n-1)); ox=f*2.2; oy=-f*1.6
        s.add(s.line([(x0+ox,y0+oy),((x0+x1)/2+ox,(y0+y1)/2+oy),(x1+ox*.4,y1+oy*.4)],[3,2.6,1.6]),mat,lc='dark',r=1.2,lift=-.04*i)
    if coverts:
        for (cx,cy,rx,ry,rot) in coverts: s.add(s.E(cx,cy,rx,ry,rot),mat,lc='dark',r=2,lift=.04)
def feet(s,x,y,mat,n=3,d=-1):
    """toes round a perch: three toes forward of x, one back"""
    s.add(s.blob([(x-2.5,y-1),(x+2.5,y-1),(x+3,y+1.5),(x-3,y+1.5)]),mat,r=1.2)
