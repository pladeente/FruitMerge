from hab import *
# Ladybird, side on walking left on a leaf: a glossy red dome of wing cases with black spots, a black pronotum with a
# white patch at the front corner, a small black head with short antennae, black legs. Action: lifts its wing cases and
# buzzes its clear wings (two beat poses), then closes up.
RED=ramp('#e63946',hi='#ff8080'); BLK=ramp('#2a2232',hi='#4e465c'); LEAF=ramp('#6cb44a'); VEIN=ramp('#3f8a3a'); WING=['#ffffff','#eef8ff','#c8e0f2','#98bcd8']
def scene(pose='S'):
    s=Scene(); bl=pose=='B'; op=pose in('A','A2'); ph=pose=='A2'
    s.add(s.blob([(-2,60),(20,50),(54,47),(84,50),(98,56),(98,74),(-2,74)]),LEAF,layer='bg',r=8)
    s.add(s.line([(-2,64),(40,58),(98,60)],1.4),VEIN,layer='bg',shade='flat',flat=2)
    for x in (14,74,86): s.add(s.line([(x,59),(x+8,52)],1),VEIN,layer='bg',shade='flat',flat=1)
    cx,cy=50,40; s.k=1.25; s.o=(cx,cy+8)
    st=0 if pose!='S' else 0
    for i,x in enumerate((cx-8,cx-1,cx+6)):
        s.add(s.line([(x,cy+4),(x-2,cy+8),(x-3.5,cy+10)],1.6),BLK,ol=False,shade='flat',flat=2)
    if op:
        a=-3 if ph else 0
        s.add(s.blob([(cx+2,cy-6),(cx+14,cy-14+a),(cx+28,cy-10+a),(cx+16,cy-4)]),WING,r=3,lc='#98bcd8')
        s.add(s.blob([(cx+2,cy-4),(cx+16,cy-6-a*.5),(cx+27,cy+0),(cx+12,cy+1)]),WING,r=3,lc='#98bcd8')
        s.add(s.blob([(cx-6,cy-6),(cx+2,cy-15),(cx+12,cy-16),(cx+14,cy-10),(cx+4,cy-4)]),RED,r=6)       # wing case lifted
        for x,y in ((cx+3,cy-11),(cx+9,cy-12)): s.add(s.E(x,y,2,1.8),BLK,ol=False,r=1.5)
        s.add(s.blob([(cx-10,cy+3),(cx-8,cy-4),(cx,cy-7),(cx+8,cy-4),(cx+11,cy+3),(cx,cy+5)]),RED,r=7,lift=-.08)  # the far case
        s.add(s.E(cx+4,cy-1,2,1.8),BLK,ol=False,r=1.5)
    else:
        s.add(s.blob([(cx-11,cy+4),(cx-9,cy-5),(cx,cy-10),(cx+10,cy-7),(cx+15,cy+1),(cx+12,cy+5),(cx,cy+6)]),RED,r=10)
        for x,y,r in ((cx-4,cy-5,2.4),(cx+5,cy-6,2.4),(cx+10,cy-1,2.2),(cx,cy+1,2.2),(cx-7,cy+2,1.8),(cx+6,cy+2,1.8)):
            s.add(s.E(x,y,r,r*.85),BLK,ol=False,r=1.5)
    # pronotum and head at the front
    s.add(s.blob([(cx-16,cy+3),(cx-14,cy-3),(cx-9,cy-5),(cx-8,cy+4)]),BLK,r=4)
    s.add(s.E(cx-14,cy+.5,1.8,2.2),'#f6f2ee',ol=False,shade='flat')
    s.add(s.line([(cx-18,cy-1),(cx-21,cy-5),(cx-23,cy-5)],1),BLK,ol=False,shade='flat')
    s.add(s.E(cx-18,cy+3,3.4,2.8),BLK,r=2.4)
    s.stamp(cx-20,cy+2,['ww','wk'] if not bl else ['..','ww'],{'w':'#f6f2ee','k':'#14101c'})
    return s
