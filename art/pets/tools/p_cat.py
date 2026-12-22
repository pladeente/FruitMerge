from hab import *
# Caterpillar: bright lime-green, a row of round segments each with a pale band and a small dark breathing spot, stubby
# legs under each segment, a rounder glossy head with two little dark eyes and a pale face, short red-tipped antennae;
# on a bitten leaf. Action: inches along (a hump runs from tail to head), then munches the leaf edge.
LIME=ramp('#86d44a',hi='#c4f27a'); BAND=ramp('#d6f6a0'); HEAD=ramp('#7cc842'); FACE=ramp('#e8ffb8'); LEAF=ramp('#4fa34a'); VEIN=ramp('#2f7a34'); RED=ramp('#e63946')
def scene(pose='S'):
    s=Scene(); bl=pose=='B'; hump=pose=='A'; mu=pose=='A2'
    s.add(s.blob([(-2,58),(14,49),(40,47),(66,50),(88,48),(98,54),(98,74),(-2,74)]),LEAF,layer='bg',r=8)
    s.add(s.E(10,48,7,4),'#000000',layer='bg',shade='flat') if False else None
    s.add(s.line([(-2,63),(50,58),(98,61)],1.4),VEIN,layer='bg',shade='flat',flat=2)
    # body: six segments from the tail (right) to the head (left)
    xs=[76,68,60,52,44,36]; hy_=[0,0,0,0,0,0]
    if hump: hy_=[0,-2,-6,-3,0,0]
    by=48
    for i,(x,dy) in enumerate(zip(xs,hy_)):
        s.add(s.line([(x,by+dy+3),(x,by+dy+7 if dy<-1 else by+7)],[2.6,2.6]),HEAD,r=1,lc='dark')                  # stubby leg
    for i,(x,dy) in enumerate(zip(xs,hy_)):
        r=6.4 if i else 5.6
        s.add(s.E(x,by+dy-2,r,6.6),LIME,r=6,lc='dark')
        s.stamp(x+2,by+dy+1,['k'],{'k':'#2f5a2a'})
    hx_,hy=27+(-1 if mu else 0),by-8
    s.add(s.line([(hx_-1,hy-8),(hx_-3,hy-13)],1.2),HEAD[3],ol=False,shade='flat'); s.stamp(hx_-4,hy-14,['rr'],{'r':RED[1]})
    s.add(s.line([(hx_+4,hy-8),(hx_+5,hy-13)],1.2),HEAD[3],ol=False,shade='flat'); s.stamp(hx_+5,hy-14,['rr'],{'r':RED[1]})
    s.add(s.E(hx_,hy,8.5,8.5),HEAD,r=8)
    s.add(s.E(hx_-1,hy+4,3.6,2.4),FACE,ol=False,shade='flat',flat=1)
    s.stamp(hx_-5,hy-2,['kk','kw'] if not bl else ['..','kk'],{'k':'#14201c','w':'#ffffff'}); s.stamp(hx_+2,hy-2,['kk','kw'] if not bl else ['..','kk'],{'k':'#14201c','w':'#ffffff'})
    s.stamp(hx_-3,hy+4,['k..k','.kk.'] if not mu else ['.kkk.','.k.k.','.kkk.'],{'k':'#2f5a2a'})
    return s
