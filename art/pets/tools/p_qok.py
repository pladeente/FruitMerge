from hab import *
# Quokka on Rottnest sand: warm grey-brown fur with a rusty tinge on the face, short round ears with ochre insides,
# small dark bead eyes, a dark nose, the famous smile, a pear-shaped seated body with wide hips, small paws holding a
# grass stalk, dark feet and a short dark tail on the sand. Action: chews its stalk, twitches an ear.
FUR=ramp('#8c7260'); FACE=ramp('#ad8268'); CRM=ramp('#c9ad92'); DRK=ramp('#4a3a34'); EAR=ramp('#d9a066'); SAND=ramp('#f0d6a0'); GR=ramp('#9ac85a')
def scene(pose='S'):
    s=Scene(); bl=pose=='B'; ch=pose=='A'; et=pose=='A2'
    s.add(s.R(-2,62,98,74),SAND,layer='bg',r=4)
    for x,y in ((6,66),(30,68),(70,67),(88,65)): s.stamp(x,y,['e'],{'e':SAND[2]},layer='bg')
    for x in (8,76,86): s.add(s.P([(x,63),(x+1.5,57),(x+3,63),(x+4.5,59),(x+6,63)]),GR,layer='bg',r=1.5)
    # side on facing left, hunched like a small wallaby, head turned a little to us
    cx=50
    s.k=1.15; s.o=(cx,64)
    s.add(s.line([(cx+10,60),(cx+20,62),(cx+28,63)],[4.5,3.6,2.4]),DRK,r=1.6)                      # short dark tail on the sand
    s.add(s.blob([(cx+4,62),(cx-12,62.5),(cx-13,64.5),(cx+6,64.5)]),DRK,r=1.5)                         # long hind foot
    s.add(s.blob([(cx-9,44),(cx-6,36),(cx+2,32),(cx+11,36),(cx+15,46),(cx+14,57),(cx+6,63),(cx-6,62),(cx-10,55)]),FUR,r=12)  # hunched body
    s.add(s.E(cx+6,53,8,8),FUR,r=7,lift=-.02,lc='dark')                                                   # haunch
    s.add(s.blob([(cx-9,44),(cx-4,40),(cx-1,48),(cx-3,58),(cx-8,57),(cx-10,51)]),CRM,ol=False,r=3)       # pale chest
    sy=1 if ch else 0
    hx_,hy=cx-9,28
    tw=-1.5 if et else 0
    s.add(s.E(hx_+5,hy-9+tw,4.2,4.8,-.2),FUR,r=3); s.add(s.E(hx_+5,hy-8.5+tw,2.2,2.8,-.2),EAR,ol=False,shade='flat')   # far ear
    s.add(s.E(hx_+11,hy-7,4.2,4.8,.5),FUR,r=3,lift=-.05); s.add(s.E(hx_+11,hy-6.5,2,2.6,.5),EAR,ol=False,shade='flat',flat=2)
    s.add(s.blob([(hx_-8,hy+3),(hx_-9,hy+1),(hx_-6,hy-3),(hx_-1,hy-7),(hx_+6,hy-8),(hx_+12,hy-4),(hx_+13,hy+3),(hx_+8,hy+8),(hx_,hy+8),(hx_-5,hy+6)]),FACE,r=9,ol=False)
    s.add(s.blob([(hx_-8,hy+3),(hx_-4,hy+2),(hx_+1,hy+4),(hx_+2,hy+7),(hx_-4,hy+7)]),CRM,ol=False,r=2,lift=.05)    # pale cheek and chin
    s.stamp(hx_+1,hy-3,['kk','kw'] if not bl else ['...','kkk'],{'k':'#1b1424','w':'#ffffff'})
    s.stamp(hx_-10,hy,['.kk','kkk'],{'k':'#2a1f24'})                                                       # nose at the snout tip
    s.stamp(hx_-8,hy+3,['k....','.kkk.'] if not ch else ['k...','.kk.'],{'k':'#4a2f2a'})                  # the smile
    # grass stalk in the corner of its mouth, held up by the little paws
    s.add(s.line([(hx_-3,hy+5+sy),(hx_-9,hy-2+sy),(hx_-14,hy-9+sy)],1.2),'#7fb04a',ol=False,shade='flat')
    s.add(s.blob([(hx_-14,hy-9+sy),(hx_-17,hy-13+sy),(hx_-18,hy-10+sy),(hx_-16,hy-7+sy)]),'#d8c070',r=1.5)
    s.add(s.line([(cx-4,42),(cx-9,38),(hx_-3,hy+9)],[3.4,3,2.6]),FACE,r=1.5,lc='dark')                      # forearm up to the chin
    s.add(s.E(hx_-3,hy+8.5,2,1.6),DRK,r=1)
    return s
