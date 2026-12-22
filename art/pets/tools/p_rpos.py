from hab import *
# Common Ringtail Possum: rusty-brown head, limbs and flanks, grey-brown back, cream chest, short round ears with a
# white patch behind, big round dark eyes with white patches under them, a dark tail with a white tip curled into a ring;
# crouched along a pale gum branch.
RUST=ramp('#c47c48'); BACK=ramp('#7a5a4c'); CRM=ramp('#f1e3c8'); TAIL=ramp('#4a3a36'); WHT=ramp('#f4f1ea'); NOSE=ramp('#e88a8a'); PAD=['#f6d0c4','#eab0a4','#d4948a','#b07470']
Y0,Y1=58,50
def by(x): return gy(Y0,Y1,x)
def scene(pose='S'):
    s=Scene(); bl=pose=='B'; cu=pose=='A'; sn=pose=='A2'
    branch(s,Y0,Y1,6,GUMB,leaves=((8,-1,-1),(90,1,1)))
    # tail: hangs off the rump and curls into a ring, the last third white
    if cu: tl=[(70,44),(76,49),(78,56),(76,62),(71,64),(68,60),(71,57),(74,59)]
    else:  tl=[(70,44),(76,49),(78,56),(77,63),(72,67),(67,64),(68,59),(72,58)]
    s.add(s.line(tl[:5],[6,5.5,5,4.4,4]),TAIL,r=2.2)
    s.add(s.line(tl[4:],[4,3.6,3.2,3]),WHT,r=1.8)
    s.add(s.line([(62,45),(62,50),(60.5,by(60.5)-1.5)],[5.6,5,4.4]),RUST,r=2.5)
    s.add(s.line([(38,45),(38.5,50),(37.5,by(37.5)-1.5)],[6,5.2,4.4]),RUST,r=2.5)
    s.add(s.blob([(28,40),(40,35),(55,34),(66,37),(70,43),(66,49),(52,50),(36,49),(27,46)]),BACK,r=8)
    s.add(s.blob([(30,45),(45,47),(62,46),(66,48),(52,50.5),(36,50)]),RUST,ol=False,r=3)   # rusty flank
    s.add(s.E(62,45,6,5.2,.3),RUST,r=5)
    s.add(s.blob([(23,39),(30,37.5),(35,42),(34,48),(29,49.5),(25,45)]),CRM,ol=False,r=4)
    s.add(s.blob([(57.5,by(58)-1.8),(63,by(62.5)-2.2),(64,by(63.5)+.6),(57,by(57)+1.4)]),PAD,r=1.5)
    s.add(s.blob([(34,by(34.5)-1.8),(40.5,by(40)-2.2),(41.5,by(41)+.6),(33.5,by(33.5)+1.4)]),PAD,r=1.5)
    hx_,hy=27,29
    et=pose=='A'
    s.add(s.E(hx_-9,hy-7.5,4.4,4.4),RUST,r=3); s.add(s.E(hx_+9,hy-7.5-(1 if et else 0),4.4,4.4),RUST,r=3)
    s.add(s.E(hx_-9.5,hy-8,2.2,2.4),'#e9b49a',ol=False,shade='flat')
    s.add(s.E(hx_+9.5,hy-8-(1 if et else 0),2.2,2.4),'#e9b49a',ol=False,shade='flat')
    s.add(s.blob([(hx_-11.5,hy-2),(hx_-8,hy-8),(hx_,hy-9.5),(hx_+8,hy-8),(hx_+11.5,hy-2),(hx_+8,hy+4),(hx_+3,hy+9),(hx_,hy+10),(hx_-3,hy+9),(hx_-8,hy+4)]),RUST,r=8)
    # white patches under the eyes
    s.add(s.E(hx_-6.5,hy+3.5,2,1.1),WHT,ol=False,shade='flat'); s.add(s.E(hx_+6.5,hy+3.5,2,1.1),WHT,ol=False,shade='flat')
    if bl: E_=['......','.kkkk.','k....k']
    else:  E_=['.kkkk.','kwwkkk','kwkkkk','kkkkkk','.kkkk.']
    s.stamp(hx_-9,hy-3,E_,{'k':'#1b1424','w':'#ffffff'}); s.stamp(hx_+3,hy-3,E_,{'k':'#1b1424','w':'#ffffff'})
    ny=hy+5-(1 if sn else 0)
    s.stamp(hx_-2,ny,['pppp','pPPp','.kk.'],{'p':NOSE[1],'P':NOSE[2],'k':'#5a3a4a'})
    return s
