from hab import *
# Hedgehog: a dome of brown spines with pale tips in rows, a tan face and belly fur, a pointed snout with a black
# button nose, a round shiny black eye, a small round ear, little dark feet; in the grass with a red apple.
# Action: bristles (spines up, eye squints), then sniffs toward the apple.
SP=ramp('#8a6040'); TIP=ramp('#e8d4b0'); FACE=ramp('#e2c6a2'); FEET=ramp('#6a4a3a'); APL=ramp('#e63946'); LEAF=ramp('#5fae4a')
def scene(pose='S'):
    s=Scene(); bl=pose=='B'; br=pose=='A'; sn=pose=='A2'
    grass(s,60,tufts=(2,30,86))
    s.add(s.E(16,55,6,5.6),APL,layer='bg',r=5); s.add(s.line([(16,50),(17,46)],1.2),'#6e4420',layer='bg',shade='flat'); s.add(s.E(20,47,3,1.4,-.4),LEAF,layer='bg',r=1)
    cx,by=56,60; R=4 if br else 0; dx=-2 if sn else 0
    s.k=1.2; s.o=(cx,by)
    s.add(s.E(cx-10+dx,by-1,3,2),FEET,r=1.5); s.add(s.E(cx+8,by-1,3,2),FEET,r=1.5)
    # spines: a dome with a spiky edge, the coat in short back-swept strokes with pale tips
    pts=[]
    for k in range(23):
        a_=math.pi*(1-k/22); rr=1 if k%2 else (1.13 if not br else 1.22)
        pts.append((cx+4+math.cos(a_)*19*rr,by-3-math.sin(a_)*(21+R)*rr))
    s.add(s.P([(cx-14,by-2)]+pts+[(cx+22,by-2)]),SP,r=14)
    import random; rnd=random.Random(5)
    for k in range(70):
        a_=rnd.uniform(.08,.95)*math.pi; f=rnd.uniform(.25,.95)
        x=cx+4+math.cos(a_)*19*f; y=by-4-math.sin(a_)*(20+R)*f
        L=3.2; ang=a_-(.5 if not br else .25)
        x2,y2=x+math.cos(ang)*L,y-math.sin(ang)*L
        s.add(s.line([(x,y),(x2,y2)],1),SP[3] if k%3 else SP[2],ol=False,shade='flat')
        s.stamp(x2,y2,['t'],{'t':TIP[1] if k%2 else TIP[2]})
    # face and snout poking out on the left
    fx_=cx-12+dx
    s.add(s.blob([(fx_+8,by-16),(fx_+2,by-17),(fx_-6,by-12),(fx_-13,by-8),(fx_-13,by-6),(fx_-4,by-3),(fx_+8,by-2)]),FACE,r=6,ol=False)
    s.stamp(fx_-15,by-9,['.kk','kkk','.kk'],{'k':'#1b1424'})
    s.stamp(fx_-3,by-13,['kk','kw','kk'] if not (bl or br) else ['...','kkk'],{'k':'#1b1424','w':'#ffffff'})
    s.add(s.E(fx_+4,by-16,2.4,2),FACE,r=1.5,lc='dark')
    return s
