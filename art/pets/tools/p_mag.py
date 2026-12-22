from hab import *
# Australian Magpie: black head, breast and belly, a white nape and back of the neck, a grey mantle, a white shoulder
# bar on the folded wing, white rump, black tail with a white base, a red eye, a pale bluish bill with a black tip, long
# dark legs; on a gum branch beside a gold coin. Action: carols (head up, bill open and shut), then looks down at the coin.
BLK=ramp('#33333f',hi='#55586e',d1='#26242e',d2='#17161e'); WHT=['#ffffff','#f2f3f8','#d6d8e6','#b4b6c8']; GRY=ramp('#a4a6b6'); BILL=ramp('#dfe3ee'); COIN=ramp('#ffd43b')
def scene(pose='S'):
    s=Scene(); bl=pose=='B'; ca=pose=='A'; lk=pose=='A2'
    branch(s,61,56,6,BARK,leaves=((4,-1,-1),(90,1,1)))
    s.add(s.E(18,gy(61,56,18)-4.5,4.4,4.2),COIN,layer='bg',r=4)
    s.stamp(16,gy(61,56,18)-7,['YY','Y.','YY'],{'Y':COIN[2]},layer='bg')
    if lk: s.stamp(15,gy(61,56,18)-9,['.w.','www','.w.'],{'w':'#fff6b8'},layer='bg')
    cx,by=54,gy(61,56,54)-3
    s.k=1.22; s.o=(cx,by+1)
    s.add(s.P([(cx+5,by-12),(cx+11,by-13),(cx+24,by+2),(cx+19,by+5)]),BLK,lc='dark',r=2)                 # tail
    s.add(s.P([(cx+5,by-12),(cx+11,by-13),(cx+13,by-9),(cx+8,by-7)]),WHT,ol=False,shade='flat')            # white tail base
    s.add(s.blob([(cx-8,by-21),(cx-1,by-26),(cx+8,by-24),(cx+12,by-14),(cx+8,by-4),(cx,by-1),(cx-6,by-5),(cx-10,by-13)]),BLK,r=9)
    wing(s,[(cx-1,by-22),(cx+7,by-23),(cx+12,by-13),(cx+16,by-1),(cx+9,by-5),(cx+2,by-13)],BLK,[(cx+5,by-12),(cx+15,by-1)],n=3)
    s.add(s.blob([(cx,by-21),(cx+6,by-22),(cx+9,by-17),(cx+3,by-16)]),GRY,ol=False,r=2)                     # grey mantle
    s.add(s.blob([(cx+1,by-15),(cx+7,by-14),(cx+10,by-9),(cx+5,by-10)]),WHT,ol=False,shade='flat')          # shoulder bar
    s.add(s.line([(cx-2,by-2),(cx-3,by+3)],1.6),BLK,r=1); s.add(s.line([(cx+3,by-2),(cx+3,by+3)],1.6),BLK,r=1)
    hx_,hy=cx-6,by-27-(3 if ca else 0)+(3 if lk else 0)
    s.add(s.blob([(hx_+1,hy-3),(hx_+7,hy-3),(hx_+9,hy+5),(hx_+6,hy+9),(hx_+2,hy+6)]),WHT,r=3)              # white nape
    s.add(s.blob([(hx_-6,hy+1),(hx_-3,hy-5),(hx_+3,hy-6),(hx_+6,hy-1),(hx_+4,hy+5),(hx_-1,hy+6),(hx_-5,hy+5)]),BLK,r=5,ol=False)
    bx=hx_-5
    if ca and pose=='A':
        s.add(s.P([(bx,hy-1.5),(bx-9,hy-5),(bx-9,hy-3.5),(bx,hy+.5)]),BILL,r=1); s.stamp(bx-9,hy-5,['kk'],{'k':'#26242e'})
        s.add(s.P([(bx,hy+1.5),(bx-8,hy+2.5),(bx,hy+3)]),BILL,r=1)
        s.stamp(hx_-16,hy-14,['..ww','..ww','..w.','..w.','www.','www.'],{'w':'#fff6b8'})
    elif lk:
        s.add(s.P([(bx,hy-1),(bx-7,hy+4),(bx-6,hy+5),(bx+1,hy+2.5)]),BILL,r=1); s.stamp(bx-7,hy+4,['kk'],{'k':'#26242e'})
    else:
        s.add(s.P([(bx,hy-1.5),(bx-9,hy+.5),(bx-9,hy+1.5),(bx,hy+2.5)]),BILL,r=1); s.stamp(bx-9,hy+.5,['kk'],{'k':'#26242e'})
    s.stamp(hx_-1,hy-1,['rr','rk'] if not bl else ['..','kk'],{'r':'#d0303a','k':'#1b1424'} if not bl else {'k':'#55586e'})
    return s
