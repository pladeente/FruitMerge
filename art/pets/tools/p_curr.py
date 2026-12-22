from hab import *
# Pied Currawong: glossy black, a long heavy black bill with a hooked tip, a bright yellow eye, a white patch on the
# folded wing, white under the tail and a white tail tip; on a fence post, side on facing left. Action: a rolling call
# (bill open and shut, head up).
BLK=ramp('#33313f',hi='#555366',d1='#24222e',d2='#16141c'); WHT=ramp('#f2f2f6'); POST=ramp('#9a6a42'); BILL=ramp('#2a2832',hi='#4a4856')
def scene(pose='S'):
    s=Scene(); bl=pose=='B'; ca=pose in('A','A2'); op=pose=='A2'
    s.add(s.R(38,50,58,74),POST,layer='bg',r=6); s.add(s.R(35,47,61,51),POST,layer='bg',r=2,lift=.08)
    s.add(s.line([(42,56),(42,70)],1),POST[2],layer='bg',shade='flat'); s.add(s.line([(53,54),(53,66)],1),POST[2],layer='bg',shade='flat')
    cx,by=48,47
    s.add(s.P([(cx+4,by-14),(cx+10,by-16),(cx+24,by+6),(cx+18,by+9)]),BLK,lc='dark',r=2)           # tail, long, down to the right
    s.add(s.P([(cx+18,by+5),(cx+23,by+3.5),(cx+24,by+6),(cx+18,by+9)]),WHT,ol=False,shade='flat')    # white tip
    s.add(s.blob([(cx-7,by-22),(cx,by-27),(cx+8,by-24),(cx+12,by-14),(cx+8,by-3),(cx,by),(cx-6,by-4),(cx-9,by-12)]),BLK,r=9)
    s.add(s.blob([(cx+2,by-4),(cx+8,by-6),(cx+9,by),(cx+4,by+1)]),WHT,ol=False,shade='flat')            # white undertail
    wing(s,[(cx-1,by-22),(cx+7,by-23),(cx+12,by-14),(cx+15,by-2),(cx+9,by-6),(cx+2,by-13)],BLK,[(cx+5,by-12),(cx+14,by-2)],n=3)
    s.add(s.blob([(cx+3,by-15),(cx+7,by-14),(cx+6,by-11),(cx+3,by-12)]),WHT,ol=False,shade='flat')    # wing patch
    s.add(s.line([(cx-2,by-1),(cx-3,by+1)],1.6),BLK,r=1); s.add(s.line([(cx+3,by-1),(cx+3,by+1)],1.6),BLK,r=1)
    hx_,hy=cx-5,by-28-(2 if ca else 0)
    s.add(s.blob([(hx_-6,hy),(hx_-3,hy-6),(hx_+4,hy-6),(hx_+8,hy),(hx_+6,hy+6),(hx_,hy+7),(hx_-5,hy+5)]),BLK,r=6,ol=False)
    # long heavy bill, hooked; open on the call
    if op:
        s.add(s.P([(hx_-4,hy-1),(hx_-16,hy-5),(hx_-17,hy-3.5),(hx_-15,hy-3),(hx_-4,hy+1)]),BILL,r=1.5)
        s.add(s.P([(hx_-4,hy+2),(hx_-14,hy+3),(hx_-13,hy+4.5),(hx_-4,hy+4)]),BILL,r=1.5)
    else:
        s.add(s.blob([(hx_-4,hy-1.5),(hx_-12,hy-1),(hx_-15,hy+0),(hx_-16,hy+2),(hx_-14,hy+2.5),(hx_-11,hy+3),(hx_-4,hy+3.5)]),BILL,r=1.5)
        s.stamp(hx_-13,hy+1,['kkkk'],{'k':'#0e0c14'})
    s.stamp(hx_,hy-1,['yy','yk'] if not bl else ['..','kk'],{'y':'#ffd83a','k':'#0e0c14'} if not bl else {'k':'#555366'})
    return s
