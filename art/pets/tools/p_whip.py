from hab import *
# Eastern Whipbird: black head, crest and breast, a white cheek patch, an olive-green back, wings and a long, broad,
# drooping tail, a pale belly, a dark eye; standing on top of a fern clump, side on facing left. Action: it cracks its
# whip (bill open, crest up, tail flicked up), then peeks lower in the ferns.
BLK=ramp('#2e2c36',hi='#4a4856'); OLV=ramp('#6f8a3a'); BELLY=ramp('#9aa070'); WHT=ramp('#f4f4f0'); FERN=ramp('#4f9a45'); FERND=ramp('#2f6e34'); GND=ramp('#5a4a3a')
def fern(s,x,y,h,mat,flip=1,layer='bg'):
    for k,(dx,dy) in enumerate([(-10,-h*.7),(-4,-h),(3,-h*.95),(9,-h*.65)]):
        tip=(x+dx*flip,y+dy); mid=(x+dx*.5*flip,y+dy*.6)
        s.add(s.line([(x,y),mid,tip],[3,2.2,1]),mat,layer=layer,r=1,lift=.03*k)
        for j in range(1,5):
            t=j/5; px=x+(tip[0]-x)*t; py=y+(tip[1]-y)*t+(mid[1]-(y+tip[1])/2)*4*t*(1-t)
            for sd in (-1,1): s.add(s.line([(px,py),(px+sd*2.6,py-1.5)],1.2),mat,layer=layer,r=.8,ol=False)
def scene(pose='S'):
    s=Scene(); bl=pose=='B'; cr=pose=='A'; pk=pose=='A2'
    s.add(s.R(-2,64,98,74),GND,layer='bg',r=3)
    fern(s,20,66,22,FERND); fern(s,78,66,20,FERND,-1)
    s.add(s.blob([(26,66),(32,52),(48,47),(64,52),(70,66)]),FERN,layer='bg',r=8)          # the clump the bird stands on
    for x in (30,40,50,60): s.add(s.line([(x,60),(x+2,54)],1),FERND,layer='bg',shade='flat')
    cx,by=46,(52 if not pk else 58)
    tu=-8 if cr else 0
    s.add(s.blob([(cx+7,by-12),(cx+12,by-13),(cx+24,by-4+tu*.6),(cx+34,by+5+tu),(cx+31,by+8+tu),(cx+21,by+1+tu*.6),(cx+9,by-6)]),OLV,lc='dark',r=2)   # long drooping tail
    for i in range(3): s.add(s.line([(cx+16+i*5,by-6+i*3+tu*(i/3)),(cx+19+i*5,by-4+i*3+tu*(i/3))],1),OLV[3],ol=False,shade='flat')
    s.add(s.blob([(cx-7,by-14),(cx-1,by-19),(cx+7,by-18),(cx+12,by-11),(cx+8,by-3),(cx,by-1),(cx-6,by-4),(cx-8,by-9)]),OLV,r=8)
    s.add(s.blob([(cx-6,by-8),(cx,by-6),(cx+5,by-3),(cx,by-1),(cx-5,by-4)]),BELLY,ol=False,r=3)
    s.add(s.blob([(cx-8,by-14),(cx-3,by-17),(cx,by-12),(cx-2,by-8),(cx-7,by-9)]),BLK,ol=False,r=3)                        # black breast
    wing(s,[(cx-1,by-17),(cx+6,by-17),(cx+11,by-10),(cx+14,by-2),(cx+8,by-5),(cx+1,by-11)],OLV,[(cx+4,by-9),(cx+13,by-2)],n=3)
    if not pk:
        s.add(s.line([(cx-2,by-1),(cx-3,by+3)],1.6),BLK,r=1); s.add(s.line([(cx+3,by-1),(cx+3,by+3)],1.6),BLK,r=1)
    hx_,hy=cx-5,by-21
    crest=[(hx_+2,hy-4),(hx_+5,hy-12),(hx_+7,hy-9),(hx_+6,hy-3)] if cr else [(hx_+2,hy-4),(hx_+7,hy-10),(hx_+9,hy-7),(hx_+6,hy-2)]
    s.add(s.blob(crest),BLK,r=2)
    s.add(s.blob([(hx_-6,hy+1),(hx_-3,hy-5),(hx_+4,hy-6),(hx_+7,hy),(hx_+5,hy+6),(hx_,hy+7),(hx_-5,hy+5)]),BLK,r=5,ol=False)
    s.add(s.blob([(hx_-2,hy+2),(hx_+3,hy+1),(hx_+3,hy+5),(hx_-1,hy+5)]),WHT,ol=False,shade='flat')                       # white cheek
    if cr:
        s.add(s.P([(hx_-5,hy-1),(hx_-12,hy-4),(hx_-11,hy-2),(hx_-5,hy+.5)]),BLK,r=1)
        s.add(s.P([(hx_-5,hy+1.5),(hx_-11,hy+3),(hx_-5,hy+3)]),BLK,r=1)
    else:
        s.add(s.blob([(hx_-5,hy-1),(hx_-11,hy+.5),(hx_-5,hy+2.5)]),BLK,r=1)
    s.stamp(hx_-1,hy-2,['kw','kk'] if not bl else ['..','ww'],{'k':'#0c0a12','w':'#6a6878'})
    if cr:
        s.add(s.line([(hx_-13,hy-4),(hx_-18,hy-8),(hx_-24,hy-5),(hx_-30,hy-10),(hx_-36,hy-6)],1),'#fff6b8',shade='flat',ol=False)
    if pk: fern(s,46,66,14,FERN,1,layer='fg')    # leaves in front when it ducks
    return s
