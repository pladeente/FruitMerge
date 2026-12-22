from hab import *
# Grey-headed Flying Fox: hanging upside down from a gum branch, long dark leathery wings wrapped round its body,
# a rusty orange mantle round the neck, a grey furry head at the bottom with a long fox snout pointing up, big dark eyes,
# small round dark ears. Action: opens its wings (membrane, finger bones, thumb claws), fans itself, folds them.
WNG=ramp('#3e3644',hi='#5a5064'); MAN=ramp('#d07a34'); HEAD=ramp('#9c98a6'); EAR=ramp('#3a3440'); NOSE=ramp('#2a2430'); BONE=ramp('#57506a')
def scene(pose='S'):
    s=Scene(); bl=pose=='B'; op=pose in('A','A2'); wide=pose=='A2'
    s.add(s.line([(-3,6),(50,9),(99,5)],5),BARK,layer='bg',r=2.4)
    for x,sd in ((8,1),(70,-1),(84,1)): s.add(s.blob([(x,8),(x+2*sd,13),(x+1*sd,20),(x-1*sd,14)]),ramp('#7fae5a'),layer='bg',r=1.5)
    cx=46
    s.add(s.line([(cx-3,9),(cx-3,14)],2),BONE,r=1); s.add(s.line([(cx+3,9),(cx+3,14)],2),BONE,r=1)
    if op:
        k=1.3 if wide else 1.1
        for sd in (-1,1):
            P=[(cx+sd*4,14),(cx+sd*16*k,12),(cx+sd*26*k,20),(cx+sd*28*k,34),(cx+sd*22*k,31),(cx+sd*18*k,42),(cx+sd*12*k,38),(cx+sd*6,46)]
            s.add(s.P(P),WNG,r=5,lc='dark',lift=.05 if sd<0 else -.04)
            for tip in ((26,20),(28,34),(18,42)): s.add(s.line([(cx+sd*5,16),(cx+sd*tip[0]*k,tip[1])],1),BONE[0],ol=False,shade='flat')
            s.stamp(cx+sd*16*k-1,11,['k'],{'k':'#d8d0c0'})
    else:
        s.add(s.E(cx,29,14,17),WNG,r=9,lc='dark')
        for sd in (-1,1): s.add(s.line([(cx+sd*9,15),(cx+sd*12,29),(cx+sd*8,43)],1),BONE[3],ol=False,shade='flat')
    s.add(s.blob([(cx-5,15),(cx+5,15),(cx+6,28),(cx+5,39),(cx-5,39),(cx-6,28)]),WNG,r=6,lift=.06)          # furry body between
    hy=49
    s.add(s.blob([(cx-12,hy-8),(cx-6,hy-13),(cx+6,hy-13),(cx+12,hy-8),(cx+10,hy-2),(cx-10,hy-2)]),MAN,r=5)                           # rusty mantle
    for sd in (-1,1): s.add(s.E(cx+sd*8,hy+10,3,3.4),EAR,r=2,lc='dark')                                     # ears at the bottom
    s.add(s.E(cx,hy+3,11,8.5),HEAD,r=8,ol=False)
    # long fox snout pointing up toward the chest, the dark nose at its tip, the eyes below it
    s.add(s.blob([(cx-4,hy+3),(cx+4,hy+3),(cx+2.6,hy-6),(cx-2.6,hy-6)]),ramp('#b8aea0'),r=3,lc='dark')
    s.stamp(cx-2,hy-7,['kkkk','.kk.'],{'k':'#2a2430'})
    s.stamp(cx-9,hy+2,['.kk.','kwwk','kwkk','.kk.'] if not bl else ['....','kkkk'],{'k':'#14101c','w':'#ffffff'}); s.stamp(cx+5,hy+2,['.kk.','kwwk','kwkk','.kk.'] if not bl else ['....','kkkk'],{'k':'#14101c','w':'#ffffff'})
    return s
