from hab import *
# Peregrine Falcon, side on facing left, upright on a rock ledge: blue-grey back and folded wings with darker bars and
# long dark primaries reaching the tail, a black hood with a thick moustache stripe, white cheek and throat, buff
# underparts with fine dark bars, a big dark eye in a yellow ring, a yellow cere, a short hooked grey bill, yellow feet.
# Action: looks round at us, then rouses (wings half open).
SLATE=ramp('#6c7c9a'); HOOD=ramp('#2e3240',hi='#4a5064'); CRM=ramp('#f4ecdc'); BUFF=ramp('#ead9b8'); YEL=ramp('#ffc83a'); BILL=ramp('#7d8296'); ROCK=ramp('#9a96a6')
def scene(pose='S'):
    s=Scene(); bl=pose=='B'; lk=pose=='A'; ro=pose=='A2'
    s.add(s.blob([(-4,60),(10,55),(40,54),(70,55),(92,57),(100,62),(100,74),(-4,74)]),ROCK,layer='bg',r=8)
    s.add(s.line([(26,61),(34,64),(40,63)],1),ROCK[2],layer='bg',shade='flat'); s.add(s.line([(70,61),(76,65)],1),ROCK[2],layer='bg',shade='flat')
    cx,by=46,54
    s.add(s.P([(cx+5,by-12),(cx+10,by-14),(cx+17,by+7),(cx+12,by+9)]),SLATE,lc='dark',r=2)
    for i in range(3): s.stamp(cx+12+i*1.3,by-2+i*3.5,['kkk'],{'k':SLATE[3]})
    s.add(s.blob([(cx-8,by-30),(cx,by-35),(cx+8,by-31),(cx+11,by-20),(cx+8,by-6),(cx+1,by-1),(cx-6,by-5),(cx-9,by-17)]),BUFF,r=10)
    for j in range(6):
        for i in range(3):
            s.stamp(cx-7+i*3+(j%2),by-24+j*3.5,['kk'],{'k':'#9a8566'})
    if ro:
        s.add(s.P([(cx-1,by-31),(cx+9,by-36),(cx+20,by-33),(cx+27,by-24),(cx+24,by-20),(cx+12,by-18),(cx+4,by-16)]),SLATE,lc='dark',r=4)
        for i in range(5): s.add(s.line([(cx+12+i*3,by-22+i*.3),(cx+16+i*3.2,by-9+i*.8)],[2.6,1.4]),SLATE,lc='dark',r=1,lift=-.08)
        for i in range(3): s.stamp(cx+5+i*5,by-30+i,['kk'],{'k':SLATE[3]})
    else:
        wing(s,[(cx-2,by-30),(cx+6,by-32),(cx+11,by-22),(cx+15,by-4),(cx+8,by-8),(cx+1,by-18)],SLATE,[(cx+6,by-16),(cx+15,by-3)],n=4)
        for i in range(3): s.stamp(cx+2+i*2,by-27+i*3,['kk'],{'k':SLATE[3]})
    s.add(s.blob([(cx-5,by),(cx-1,by),(cx,by+1.5),(cx-6,by+1.5)]),YEL,r=1); s.add(s.blob([(cx+1,by),(cx+5,by),(cx+6,by+1.5),(cx,by+1.5)]),YEL,r=1)
    s.stamp(cx-7,by+1,['k.k.k'],{'k':'#2a1a3a'})
    hx_,hy=cx-3,by-38
    s.add(s.blob([(hx_-7,hy),(hx_-4,hy-7),(hx_+3,hy-8),(hx_+9,hy-2),(hx_+8,hy+5),(hx_+1,hy+8),(hx_-5,hy+6)]),HOOD,r=6,ol=False)
    s.add(s.blob([(hx_-4,hy+4),(hx_+1,hy+3),(hx_+7,hy+1),(hx_+6,hy+6),(hx_,hy+9),(hx_-5,hy+7)]),CRM,ol=False,r=3)   # white cheek and throat
    s.add(s.P([(hx_-1,hy+1),(hx_+1.5,hy+1),(hx_+1,hy+8),(hx_-1,hy+7)]),HOOD,ol=False,shade='flat',flat=1)          # moustache stripe
    # bill: short, hooked, a yellow cere
    s.add(s.blob([(hx_-6,hy-1),(hx_-9,hy-.5),(hx_-10.5,hy+2),(hx_-9.5,hy+3.5),(hx_-6,hy+3)]),BILL,r=1.2)
    s.stamp(hx_-7,hy-1,['yy'],{'y':YEL[1]}); s.stamp(hx_-10,hy+2,['.k','k.'],{'k':BILL[3]})
    if lk: s.stamp(hx_-3,hy-3,['.yyy.','ywkky','ykkky','.yyy.'] if not bl else ['.yyy.','yyyyy','.yyy.'],{'y':YEL[1],'k':'#140f1c','w':'#ffffff'})
    else:  s.stamp(hx_-3,hy-3,['.yyy','ywkk','ykkk','.yyy'] if not bl else ['.yyy','yyyy','.yyy'],{'y':YEL[1],'k':'#140f1c','w':'#ffffff'})
    return s
