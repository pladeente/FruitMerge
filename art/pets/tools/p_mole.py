from hab import *
# Mole: velvety slate-grey fur, a long pink snout with a round pink nose tip, tiny eyes almost hidden in the fur, big
# pink spade hands with pale claws turned out; popping out of a molehill of brown earth. Action: scrapes dirt off the
# hill with a hand (crumbs fly), then sniffs with its snout up.
FUR=ramp('#5d5a6e'); SNT=ramp('#f4b0bc'); HAND=ramp('#f2b2bc'); CLAW=['#fffaf0','#f2e6d2','#d6c4a8','#b09a7e']; DIRT=ramp('#9a6a3e'); DIRTD=ramp('#7a5030'); GRASS=ramp('#78c050')
def scene(pose='S'):
    s=Scene(); bl=pose=='B'; sc=pose=='A'; sn=pose=='A2'
    grass(s,62,GRASS,tufts=(4,84))
    s.add(s.blob([(14,64),(24,52),(48,46),(72,52),(82,64)]),DIRT,layer='bg',r=10)
    for x,y in ((26,58),(40,53),(60,56),(70,60),(48,60)): s.stamp(x,y,['dd','d.'],{'d':DIRTD[2]},layer='bg')
    s.stamp(56,52,['ss.','.ss'],{'s':'#b8b0a8'},layer='bg')
    cx=48; up=-2 if sn else 0
    s.add(s.blob([(cx-14,56),(cx-12,38),(cx-6,28+up),(cx+6,28+up),(cx+12,38),(cx+14,56)]),FUR,r=12)    # body rising from the hill
    # pointed pink snout, the round nose tip at the end
    sy=up
    s.add(s.blob([(cx-3,36+sy),(cx+3,36+sy),(cx+2,41+sy),(cx-2,41+sy)]),SNT,r=2.5,ol=False)
    s.add(s.E(cx,42+sy,3,2.4),SNT,r=2.2,lift=.1,ol=False)
    s.stamp(cx-1,42+sy,['k.k'],{'k':'#a04a5e'})
    s.stamp(cx-9,33+sy,['kw','kk'] if not bl else ['..','kk'],{'k':'#14101c','w':'#d8d4e8'}); s.stamp(cx+7,33+sy,['wk','kk'] if not bl else ['..','kk'],{'k':'#14101c','w':'#d8d4e8'})
    # big spade hands flat on the dirt, palms out, five fingers with pale claws digging forward
    lh=(-6 if sc else 0)
    for sd,dy in ((-1,lh),(1,0)):
        hx_=cx+sd*17; hy=52+dy
        s.add(s.line([(cx+sd*9,45+dy*.5),(hx_-sd*2,hy-1)],5),FUR,r=2)
        for i in range(5):
            x0=hx_-6+i*3; s.add(s.line([(x0,hy+2),(x0-sd*.6,hy+5)],[1.8,1]),CLAW,r=1,lc='dark')
        s.add(s.blob([(hx_-7,hy),(hx_-5,hy-4),(hx_+5,hy-4),(hx_+7,hy),(hx_+6,hy+3),(hx_-6,hy+3)]),HAND,r=3.5)
        for i in range(4): s.stamp(hx_-4.5+i*3,hy+1,['p'],{'p':HAND[2]})
    if sc:
        for x,y in ((cx-26,38),(cx-30,44),(cx-22,34)): s.stamp(x,y,['dd','dd'],{'d':DIRT[1]})
    return s
