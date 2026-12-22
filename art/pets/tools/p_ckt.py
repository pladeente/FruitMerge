from hab import *
# Sulphur-crested Cockatoo: white, a long yellow crest swept back (raised and fanned when it shows off), a heavy grey-black
# hooked bill, a bare pale blue-white eye ring round a dark eye, grey feet, a yellow wash under the tail; on a gum branch,
# side on facing left. Action: crest up, then a headbang (head thrown down, crest flung forward).
WH=ramp('#eef0f6',hi='#ffffff',d1='#c9cbdc',d2='#9496b0'); YEL=ramp('#ffd93b'); BILL=ramp('#4e4c5a'); RING=ramp('#eef6ff',hi='#ffffff',d1='#cfe2f2',d2='#a9c4dc'); FOOT=ramp('#8f8a99')
def scene(pose='S'):
    s=Scene(); bl=pose=='B'; up=pose in('A','A2'); bang=pose=='A2'
    branch(s,60,55,6,BARK,leaves=((6,-1,-1),(88,1,1)))
    by=lambda x: gy(60,55,x)
    cx=50
    # tail: long, below the branch, pale yellow underneath
    s.add(s.P([(cx+4,46),(cx+11,46),(cx+15,69),(cx+9,70)]),WH,lc='dark',r=3)
    s.add(s.P([(cx+8,56),(cx+11,56),(cx+13,68),(cx+10,68)]),'#f6e7a0',ol=False,shade='flat')
    # body: upright, round chest
    s.add(s.blob([(cx-9,30),(cx-3,25),(cx+6,27),(cx+11,36),(cx+11,47),(cx+6,54),(cx-3,55),(cx-9,49),(cx-11,40)]),WH,r=10)
    # folded wing with coverts and primaries
    wing(s,[(cx-4,31),(cx+5,29),(cx+11,37),(cx+12,48),(cx+10,58),(cx+3,52),(cx-3,42)],WH,[(cx+1,46),(cx+10,59)],n=4,
         coverts=[(cx+3,34,4,3,.5),(cx+5,39,4.5,3,.6)])
    feet(s,cx-2,by(cx-2)-1,FOOT); feet(s,cx+4,by(cx+4)-1,FOOT)
    # head (lowered on the headbang)
    hx_,hy=(cx-10,32) if bang else (cx-6,22)
    # crest: swept back at rest, raised and fanned, or flung forward on the bang
    if bang:   qs=[[(hx_+2,hy-6),(hx_-4,hy-11),(hx_-10,hy-12)],[(hx_+3,hy-6),(hx_-1,hy-13),(hx_-6,hy-16)],[(hx_+4,hy-5),(hx_+3,hy-13),(hx_,hy-18)]]
    elif up:   qs=[[(hx_,hy-6),(hx_-2,hy-13),(hx_-3,hy-19)],[(hx_+2,hy-6),(hx_+3,hy-14),(hx_+4,hy-20)],[(hx_+3,hy-5),(hx_+7,hy-12),(hx_+11,hy-16)],[(hx_+4,hy-4),(hx_+10,hy-9),(hx_+15,hy-11)]]
    else:      qs=[[(hx_+1,hy-6),(hx_+7,hy-9),(hx_+13,hy-8)],[(hx_+2,hy-5),(hx_+8,hy-7),(hx_+14,hy-5)]]
    for q in qs: s.add(s.line(q,[2.6,2.2,1.2]),YEL,lc='dark',r=1)
    s.add(s.blob([(hx_-7,hy-2),(hx_-2.5,hy-8.5),(hx_+5.5,hy-8.5),(hx_+9.5,hy-1),(hx_+8,hy+7),(hx_,hy+9.5),(hx_-6,hy+6)]),WH,r=8,ol=False)
    # bill: heavy, hooked down
    s.add(s.blob([(hx_-5,hy-2),(hx_-11,hy-1),(hx_-13,hy+3.5),(hx_-11.5,hy+7.5),(hx_-9.5,hy+5),(hx_-6,hy+7),(hx_-4,hy+3)]),BILL,r=2.5)
    s.stamp(hx_-11,hy+3,['..k','kk.'],{'k':'#2a2436'})
    # bare eye ring and eye
    s.add(s.E(hx_+0.5,hy+1,2.2,2.2),RING,ol=False,shade='flat',flat=2)
    s.stamp(hx_-0.5,hy,['kk','kk'] if not bl else ['..','kk'],{'k':'#1b1424'})
    if not bl: s.stamp(hx_-0.5,hy,['w'],{'w':'#ffffff'})
    s.stamp(hx_+2,hy+6,['yy','.y'],{'y':'#f6e7a0'})   # yellow cheek wash
    return s
