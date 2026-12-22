from hab import *
# Rainbow Lorikeets (two, the right one mirrored): violet-blue head, orange-red bill, red eye, a yellow-green collar,
# green back, wings and long pointed tail, an orange-red breast with yellow at the sides, a deep blue belly; side on,
# facing each other on a branch. Action: they squabble (wings raised, beaks open, leaning in).
BLU=ramp('#4f62e0'); GRN=ramp('#37b04a'); RED=ramp('#ff5a2a'); YEL=ramp('#ffc93b'); BEL=ramp('#2c3a9a'); BILL=ramp('#ff5f30'); LIME=ramp('#c4e84a'); FOOT=ramp('#8f8a99')
def bird(bl,sq,ph,lean):
    s=Scene(); cx,by=70-lean,55
    s.add(s.P([(cx+3,by-10),(cx+7,by-11),(cx+19,by+9),(cx+16,by+10)]),GRN,lc='dark',r=2)                 # long pointed tail
    s.add(s.blob([(cx-6,by-20),(cx,by-24),(cx+7,by-21),(cx+10,by-12),(cx+7,by-3),(cx,by-1),(cx-5,by-4),(cx-8,by-11)]),GRN,r=8)
    s.add(s.blob([(cx-7,by-17),(cx-2,by-20),(cx+2,by-14),(cx,by-8),(cx-6,by-9),(cx-8,by-12)]),RED,ol=False,r=3)  # breast
    s.add(s.blob([(cx-3,by-16),(cx+1,by-15),(cx,by-11)]),YEL,ol=False,shade='flat')
    s.add(s.blob([(cx-6,by-9),(cx,by-8),(cx+3,by-3),(cx,by-1),(cx-5,by-4)]),BEL,ol=False,r=3)          # blue belly
    if sq:
        s.add(s.blob([(cx+1,by-18),(cx+5,by-30+ph*2),(cx+11,by-35+ph*3),(cx+14,by-26),(cx+9,by-15)]),GRN,lc='dark',r=3)
        for i in range(4): s.add(s.line([(cx+6+i*2,by-24+i),(cx+9+i*2.4,by-33+ph*3+i*1.5)],[1.8,1.2]),GRN,lc='dark',r=1,lift=-.06*i)
        s.add(s.blob([(cx+8,by-28+ph*2),(cx+11,by-33+ph*3),(cx+13,by-27)]),YEL,ol=False,shade='flat')   # yellow underwing flash
    else:
        wing(s,[(cx,by-21),(cx+6,by-21),(cx+10,by-13),(cx+13,by-2),(cx+8,by-6),(cx+2,by-13)],GRN,[(cx+5,by-12),(cx+12,by-2)],n=3)
    s.add(s.blob([(cx+1,by-23),(cx+6,by-21),(cx+3,by-18),(cx-1,by-19)]),LIME,ol=False,shade='flat')    # collar
    hx_,hy=cx-3,by-26
    s.add(s.blob([(hx_-6,hy+1),(hx_-3,hy-5),(hx_+3,hy-6),(hx_+7,hy-1),(hx_+5,hy+5),(hx_-1,hy+6),(hx_-5,hy+5)]),BLU,r=5,ol=False)
    if sq and ph:
        s.add(s.blob([(hx_-5,hy-1),(hx_-9,hy-1),(hx_-10,hy+2),(hx_-8,hy+1.5),(hx_-5,hy+1)]),BILL,r=1.2)
        s.add(s.blob([(hx_-5,hy+2.5),(hx_-8,hy+3.5),(hx_-5,hy+4.5)]),BILL,r=1)
    else:
        s.add(s.blob([(hx_-5,hy-1),(hx_-9,hy-.5),(hx_-10.5,hy+2.5),(hx_-9,hy+4.5),(hx_-5,hy+3.5)]),BILL,r=1.5)
    s.stamp(hx_-1,hy-1,['rr','rk'] if not bl else ['..','kk'],{'r':'#ff3a2a','k':'#1b1424'})
    feet(s,cx,by,FOOT)
    return s
def scene(pose='S'):
    s=Scene(); bl=pose=='B'; sq=pose in('A','A2'); ph=pose=='A2'
    branch(s,57,57,6,BARK,leaves=((4,-1,-1),(90,1,1)))
    s.kids.append((bird(bl,sq,ph,4 if sq else 0),False,0))
    s.kids.append((bird(bl,sq,1-ph,4 if sq else 0),True,0))
    return s
