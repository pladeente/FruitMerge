from hab import *
# Honey Bee: a fuzzy golden-brown thorax, an abdomen in golden and dark brown bands with a fuzzy edge, big dark
# compound eyes with a shine, short elbowed antennae, clear veined wings beating in two poses, dark legs with yellow
# pollen baskets; beside a daisy. Action: dips into the daisy (pollen puffs out, the flower nods).
GOLD=ramp('#f2b632'); BRN=ramp('#5a3a22',hi='#7a5232'); THX=ramp('#c8902e'); WING=['#ffffff','#e6f4ff','#bcdcf2','#8fb6d6']; EYE=ramp('#2a2030',hi='#4a4060')
PET=['#ffffff','#f6f4ee','#dcd8cc','#b8b2a2']; CTR=ramp('#ffd43b'); STEM=ramp('#5fae4a'); POL=ramp('#ffcf3a')
def scene(pose='S'):
    s=Scene(); bl=pose=='B'; dip=pose in('A','A2'); ph=pose in('S2','A2')
    grass(s,64,tufts=(6,20,88))
    fx_,fy=72,30+(2 if dip else 0)
    s.k=1
    s.add(s.line([(fx_,64),(fx_-1,50),(fx_,fy+4)],2.4),STEM,layer='bg',r=1)
    s.add(s.blob([(fx_,52),(fx_+5,47),(fx_+10,48),(fx_+5,52)]),STEM,layer='bg',r=1.5)
    for k in range(10):
        a=k/10*2*math.pi; s.add(s.E(fx_+math.cos(a)*6.5,fy+math.sin(a)*4.2,3.6,1.8,a),PET,layer='bg',r=1.6,lc='dark')
    s.add(s.E(fx_,fy,4,3),CTR,layer='bg',r=3)
    if dip:
        for x,y in ((fx_+2,fy-12),(fx_+8,fy-9),(fx_+11,fy-3),(fx_+5,fy-15)): s.stamp(x,y,['.p.','ppp','.p.'],{'p':POL[0]},layer='bg')
    cx,cy=(38,34) if not dip else (44,30)
    s.k=1.35; s.o=(cx+4,cy)
    # wings (two beat poses), behind the body
    if ph: W=[[(cx-2,cy-7),(cx-7,cy-17),(cx+1,cy-20),(cx+5,cy-9)],[(cx+3,cy-7),(cx+8,cy-17),(cx+15,cy-15),(cx+9,cy-6)]]
    else:  W=[[(cx-2,cy-7),(cx-14,cy-12),(cx-12,cy-5),(cx,cy-4)],[(cx+3,cy-7),(cx+16,cy-12),(cx+17,cy-6),(cx+5,cy-4)]]
    for w in W: s.add(s.blob(w),WING,r=3,lc='#8fb6d6')
    # legs
    for i,(x,y) in enumerate(((cx-3,cy+5),(cx+2,cy+6),(cx+7,cy+5))):
        s.add(s.line([(x,y),(x-1,y+4),(x-2,y+7)],1.2),BRN,ol=False,shade='flat',flat=2)
    s.add(s.E(cx+6,cy+10,2,2.4),POL,r=1.5)                                                      # pollen basket
    # abdomen with bands, then the fuzzy thorax, then the head
    s.add(s.E(cx+12,cy+2,10,7.5,.25),GOLD,r=7)
    for i,dx in enumerate((7,12,17)):
        s.add(s.blob([(cx+dx,cy-5+i*.9),(cx+dx+3,cy-4.5+i*.9),(cx+dx+2,cy+8.5-i*.5),(cx+dx-1,cy+8-i*.5)]),BRN,ol=False,r=2)
    s.add(s.P([(cx+21,cy+3),(cx+24,cy+5),(cx+21,cy+6)]),BRN,r=1)                                  # sting tip
    s.add(s.E(cx+1,cy,7,6.5),THX,r=6)
    for x,y in ((cx-3,cy-4),(cx+3,cy-5),(cx+5,cy-1),(cx-1,cy+3),(cx+4,cy+4)): s.stamp(x,y,['h'],{'h':THX[0]})
    hx_,hy=cx-8,cy+1
    s.add(s.line([(hx_-1,hy-5),(hx_-3,hy-10),(hx_-7,hy-12)],1),BRN[3],ol=False,shade='flat')
    s.add(s.line([(hx_+2,hy-5),(hx_+2,hy-11),(hx_-1,hy-14)],1),BRN[3],ol=False,shade='flat')
    s.add(s.E(hx_,hy,5.5,5.8),BRN,r=5)
    s.add(s.E(hx_-1,hy-1,3,4.2),EYE,r=3,ol=False)                                                   # compound eye
    if not bl: s.stamp(hx_-2,hy-3,['ww','w.'],{'w':'#ffffff'})
    else: s.stamp(hx_-3,hy-1,['kkkk'],{'k':BRN[3]})
    s.stamp(hx_-5,hy+3,['yy'],{'y':GOLD[1]})
    return s
