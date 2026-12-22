from hab import *
# Bell Miner: a small olive-green honeyeater, darker olive wings and tail, a bright orange-yellow bill, a red-orange
# patch behind the eye, a dark eye, orange legs; on a gum branch under a hanging bell. Action: it sings "tink"
# (bill open, head up, the bell swings).
OLV=ramp('#9ab83a'); OLD=ramp('#6f8a2e'); BILL=ramp('#ffb23a'); ORG=ramp('#ff7a2a'); BELL=ramp('#ffd43b'); LEG=ramp('#ff9a3a')
def scene(pose='S'):
    s=Scene(); bl=pose=='B'; sg=pose in('A','A2'); op=pose=='A2'
    branch(s,60,52,6,BARK,leaves=((6,-1,-1),(88,1,1)))
    sw=(2 if sg and op else -1 if sg else 0)
    s.add(s.line([(80,-1),(80+sw*.3,10)],1),'#6e4420',layer='bg',shade='flat')
    s.add(s.blob([(80+sw,10),(76+sw,14),(75+sw,21),(85+sw,21),(84+sw,14)]),BELL,layer='bg',r=4)
    s.add(s.E(80+sw*1.4,22,1.6,1.4),BELL,layer='bg',r=1)
    cx,by=44,gy(60,52,44)-2.5
    s.add(s.P([(cx+5,by-12),(cx+10,by-13),(cx+19,by+5),(cx+14,by+7)]),OLD,lc='dark',r=2)
    s.add(s.blob([(cx-9,by-22),(cx-1,by-27),(cx+8,by-24),(cx+12,by-13),(cx+8,by-3),(cx,by-1),(cx-7,by-4),(cx-11,by-12)]),OLV,r=10)
    wing(s,[(cx-1,by-23),(cx+7,by-23),(cx+12,by-13),(cx+15,by-1),(cx+9,by-5),(cx+2,by-13)],OLD,[(cx+5,by-12),(cx+14,by-1)],n=3,coverts=[(cx+4,by-19,3.5,2.4,.5)])
    s.add(s.line([(cx-2,by-2),(cx-3,by+2)],1.6),LEG,r=1); s.add(s.line([(cx+3,by-2),(cx+3,by+2)],1.6),LEG,r=1)
    s.add(s.blob([(cx-6,by+1),(cx,by+1),(cx+1,by+2.5),(cx-6,by+2.5)]),LEG,r=1); s.add(s.blob([(cx,by+1),(cx+6,by+1),(cx+7,by+2.5),(cx,by+2.5)]),LEG,r=1)
    hx_,hy=cx-6,by-27-(2 if sg else 0)
    s.add(s.blob([(hx_-7,hy+1),(hx_-3,hy-6),(hx_+4,hy-7),(hx_+8,hy),(hx_+6,hy+6),(hx_,hy+8),(hx_-6,hy+5)]),OLV,r=6,ol=False)
    s.add(s.E(hx_+2.5,hy+2.5,2,1.6),ORG,ol=False,shade='flat')            # the patch behind the eye
    if op:
        s.add(s.P([(hx_-6,hy-1),(hx_-12,hy-4),(hx_-11,hy-2.5),(hx_-6,hy+.5)]),BILL,r=1)
        s.add(s.P([(hx_-6,hy+1.5),(hx_-11,hy+2.5),(hx_-6,hy+3)]),BILL,r=1)
    else:
        s.add(s.blob([(hx_-6,hy-1),(hx_-12,hy+.5),(hx_-6,hy+2.5)]),BILL,r=1)
    s.stamp(hx_-2,hy-1,['kw','kk'] if not bl else ['..','kk'],{'k':'#1b1424','w':'#ffffff'} if not bl else {'k':OLD[3]})
    if sg:
        for k,(x,y) in enumerate([(hx_-14,hy-10),(hx_-8,hy-16)][:1+op]):
            s.stamp(x,y,['..ww','..ww','..w.','..w.','www.','www.'],{'w':'#fff6b8'})
    return s
