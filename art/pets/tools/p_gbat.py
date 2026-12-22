from hab import *
# Ghost Bat: pale ghostly grey-white fur, huge ears joined over the head, a tall pink nose leaf, big dark eyes, pale
# lavender-grey wing membranes with darker finger bones; hanging upside down by its feet from a gum branch in front of
# a full moon. Action: stretches its wings wide (membrane and finger bones), then folds them.
FUR=ramp('#e6e2ee',hi='#ffffff'); MEM=ramp('#a49cc0'); BONE=ramp('#7a6f96'); EAR=ramp('#dcc8d8'); LEAF=ramp('#f2a8b8'); MOON=['#fffbe0','#fff0b0','#f4dc8a','#e0c070']
def scene(pose='S'):
    s=Scene(); bl=pose=='B'; op=pose in('A','A2'); wide=pose=='A2'
    s.add(s.E(76,16,11,11),MOON,layer='bg',r=10,dither=False)
    for x,y,r in ((72,12,2),(80,20,1.6),(79,11,1.2)): s.add(s.E(x,y,r,r),MOON[1] if False else '#f0dc90',layer='bg',ol=False,shade='flat')
    s.add(s.line([(-3,6),(50,8),(99,5)],5),BARK,layer='bg',r=2.4)
    for x in (10,64): s.add(s.blob([(x,8),(x+3,13),(x+2,18),(x,14)]),LEAF if False else ramp('#7fae5a'),layer='bg',r=1.5)
    cx=40
    # feet gripping the branch
    s.add(s.line([(cx-3,9),(cx-3,14)],2),BONE,r=1); s.add(s.line([(cx+3,9),(cx+3,14)],2),BONE,r=1)
    if op:
        k=1.25 if wide else 1
        for sd in (-1,1):
            P=[(cx+sd*3,16),(cx+sd*14*k,13),(cx+sd*24*k,20),(cx+sd*26*k,32),(cx+sd*20*k,30),(cx+sd*16*k,38),(cx+sd*11*k,34),(cx+sd*6,42)]
            s.add(s.P(P),MEM,r=5,lc='dark',lift=.04 if sd<0 else -.04)
            for tip in ((24,20),(26,32),(16,38)):
                s.add(s.line([(cx+sd*4,18),(cx+sd*tip[0]*k,tip[1])],1),BONE[1],ol=False,shade='flat')
    else:
        s.add(s.E(cx,29,14,17),MEM,r=9,lc='dark')
        for sd in (-1,1): s.add(s.line([(cx+sd*9,15),(cx+sd*12,29),(cx+sd*8,43)],1),BONE[3],ol=False,shade='flat')
    # body hanging, the big head at the bottom (upside down: ears at the bottom, the nose leaf above the eyes)
    s.add(s.blob([(cx-5,15),(cx+5,15),(cx+6,28),(cx+5,39),(cx-5,39),(cx-6,28)]),FUR,r=8)
    hy=46
    for sd in (-1,1):
        s.add(s.P([(cx+sd*3,hy+2),(cx+sd*14,hy+2),(cx+sd*15,hy+17),(cx+sd*7,hy+11)]),EAR,r=3,lc='dark')
        s.add(s.P([(cx+sd*7,hy+4),(cx+sd*12,hy+5),(cx+sd*12.5,hy+13)]),LEAF[1],ol=False,shade='flat')
    s.add(s.E(cx,hy+1,10.5,8.5),FUR,r=8,ol=False)
    s.add(s.P([(cx-2.5,hy+1),(cx+2.5,hy+1),(cx+1.5,hy-6),(cx,hy-8),(cx-1.5,hy-6)]),LEAF,r=1.5)
    s.stamp(cx-1,hy+1,['kk'],{'k':'#a04a5e'})
    s.stamp(cx-9,hy+2,['.kk.','kwwk','kwkk','.kk.'] if not bl else ['....','kkkk'],{'k':'#14101c','w':'#ffffff'}); s.stamp(cx+4,hy+2,['.kk.','kwwk','kwkk','.kk.'] if not bl else ['....','kkkk'],{'k':'#14101c','w':'#ffffff'})
    return s
