from pk import *
# Common Brushtail Possum: silver-grey, cream chest and belly, big oval ears (dark backs, pinkish-orange insides),
# big dark eyes, pink nose, dark muzzle sides, whiskers, a bushy tail grey at the root then black, a bare curled tip;
# crouched side on along a sagging power line, head turned to us.
FUR=ramp('#a7a3b2'); FURD=ramp('#7d7889'); CRM=ramp('#efe6d3'); BLK=ramp('#3a3442'); EAR=ramp('#e6b4a0'); NOSE=ramp('#f08ea0')
PAD=['#f6d0c4','#eab0a4','#d4948a','#b07470']; WIRE=ramp('#5f5a6b'); POLE=ramp('#8b5a36')
def wire_y(x): return 52+5*math.sin(math.pi*x/95)
def scene(pose='S'):
    s=Scene(); bl=pose=='B'; sn=pose in('A','A2'); tw=pose=='A2'; br=1 if pose=='A' else 0
    # the power line, sagging, with a pole insulator at the right edge
    pts=[(x,wire_y(x)) for x in range(-4,101,6)]
    s.add(s.line(pts,2.4),WIRE,layer='bg',r=1.2)
    s.add(s.line([(88,62),(88,73)],5),POLE,layer='bg')
    s.add(s.E(88,61.5,4,2.2),ramp('#cfd6e0'),layer='bg')
    # tail: from the rump, over the wire, hanging down, bushy and black, curling at the tip
    tx=0 if pose!='A2' else 1
    tail=[(70,47),(75,52),(77,57),(77.5+tx,61),(76+tx,64.5),(72+tx,66),(70+tx,63.5)]
    s.add(s.line(tail[:3],[8,7.5,7]),FUR)
    s.add(s.line(tail[1:],[7.5,7.5,7,5.5,3.5,2.5]),BLK)
    # legs first (the body overlaps their tops), then the body, haunch, throat and paws
    s.add(s.line([(63,46),(63,52),(61.5,wire_y(61.5)-1.5)],[6,5.4,4.6]),FURD,r=2.5)   # hind leg
    s.add(s.line([(38,44),(38.5,50),(37.5,wire_y(37.5)-1.5)],[6.4,5.6,4.8]),FURD,r=2.5) # front leg
    s.add(s.blob([(28,40),(40,34),(55,33),(66,36),(71,43),(67,49),(52,50),(36,49),(27,46)]),FUR,r=8)
    s.add(s.E(64,45.5,6.2,5.4,.3),FUR,r=5,lift=-.03)             # haunch
    s.add(s.blob([(23,39),(30,37.5),(35,42),(34,48),(29,49.5),(25,45)]),CRM,ol=False,r=4)  # cream throat and chest
    s.add(s.blob([(58.5,wire_y(59)-1.8),(64,wire_y(63.5)-2.2),(65,wire_y(64.5)+.6),(58,wire_y(58)+1.4)]),PAD,r=1.5)  # hind foot round the wire
    s.add(s.blob([(34,wire_y(34.5)-1.8),(40.5,wire_y(40)-2.2),(41.5,wire_y(41)+.6),(33.5,wire_y(33.5)+1.4)]),PAD,r=1.5)
    # head: turned to us, ears up; broad cheeks tapering to a pointed snout
    hx_,hy=27,29-br*.5
    s.add(s.E(hx_-8,hy-10.5,4.2,7.2,-.28),FURD,r=3); s.add(s.E(hx_+8,hy-10.5+(-1 if tw else 0),4.2,7.2,.28+(.14 if tw else 0)),FURD,r=3)
    s.add(s.E(hx_-7.8,hy-10,2.2,5.2,-.28),EAR,ol=False,r=2,lift=.05)
    s.add(s.E(hx_+7.8,hy-10+(-1 if tw else 0),2.2,5.2,.28+(.14 if tw else 0)),EAR,ol=False,r=2,lift=.05)
    s.add(s.blob([(hx_-12,hy-2),(hx_-8,hy-8),(hx_,hy-9.5),(hx_+8,hy-8),(hx_+12,hy-2),(hx_+8,hy+4),(hx_+3,hy+9),(hx_,hy+10),(hx_-3,hy+9),(hx_-8,hy+4)]),FUR,r=8)
    s.add(s.blob([(hx_-2.5,hy+7.5),(hx_+2.5,hy+7.5),(hx_+1.5,hy+9.5),(hx_-1.5,hy+9.5)]),CRM,ol=False,r=1.5)  # pale chin
    # dark bands from the eyes down the sides of the snout
    s.add(s.P([(hx_-8.5,hy-1),(hx_-5,hy-2),(hx_-2,hy+4),(hx_-3.5,hy+6)]),'#5f5a6b',ol=False,shade='flat')
    s.add(s.P([(hx_+8.5,hy-1),(hx_+5,hy-2),(hx_+2,hy+4),(hx_+3.5,hy+6)]),'#5f5a6b',ol=False,shade='flat')
    # eyes: big, dark, a catchlight
    if bl: E_=['......','.kkkk.','k....k']
    else:  E_=['.kkkk.','kwwkkk','kwkkkk','kkkkkk','.kkkk.']
    s.stamp(hx_-9,hy-3,E_,{'k':'#1b1424','w':'#ffffff'}); s.stamp(hx_+3,hy-3,E_,{'k':'#1b1424','w':'#ffffff'})
    # nose (twitches up on a sniff) and mouth
    ny=hy+3-(1 if sn else 0)
    s.stamp(hx_-2,ny+1,['pppp','pPPp','.kk.'],{'p':NOSE[1],'P':NOSE[2],'k':'#5a3a4a'})
    return s
