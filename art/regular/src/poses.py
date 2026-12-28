"""The Regular's poses: koala.py draws him, this file has his other arms, the esky brought up in front, the ibis, and every frame by name"""
from koala import *
IB=['#120e1a','#2a2434','#453c50','#6e6478']               # the ibis: bare black head and bill
IW=['#9a8ca8','#cfc6d8','#f4f0f6','#ffffff']               # its feathers
CH=['#a8641c','#e0a02c','#f8d060','#fff0a0']               # chips
IC=['#4a6a8c','#8ab8d2','#c4e4ee','#f0fbff']               # ice
def paw(a,x,y,P,col=2,claw=2.4,r=2.35,rx=7,ry=6):
    """a palm and its fingers"""
    a.part(a.ell(x,y,rx,ry),F[col],[(a.ell(x-1.6,y-2,rx-2,ry-2.4),F[col+1]),(a.ell(x+4,y+4.4,rx-1,ry-2.6),F[col-1])]);fingers(a,P,r,claw)
def upper(a,P,hi,lo,ln=()):
    m=a.part(P,F[2],[(hi,F[3]),(lo,F[1])])
    for q in ln: a.line(q,F[1],on=m)
    return m
def near_wave(a,k=0):
    """the near arm up, waving: k tips the hand"""
    upper(a,[(38,69),(30,74),(24,84),(19,91),(18.6,82),(17.4,76,1),(7,78,1),(6.6,88),(8,97,1),(5.6,99.6,1),(11,102),(15,105.4,1),(22,104),(30,97),(39,88),(43,78)],[(38,66,1),(28,72),(21,86),(16,92),(13,78),(6,76,1),(6,92,1),(10,98),(18,99),(26,90),(34,78),(41,70,1)],[(43,75,1),(38,86),(28,95),(19,100),(8,98,1),(10,108,1),(24,107,1),(46,90,1)],([(26,88),(24,91)],[(14,86),(13.6,90)],[(33,77),(31,80)]))
    t=a.part([(27.4,78.4,1),(32,80.8),(41.4,82.2,1),(41,87,1),(31,85.8),(25,82.8,1)],T[2],[([(25,77,1),(33,80,1),(32,88,1),(23,84,1)],T[3]),([(37,80,1),(44,80,1),(44,89,1),(37,89,1)],T[1])])
    a.line([(26.6,79),(31.6,81.6),(40.8,82.8)],W[2],on=t);a.line([(25.6,82),(31,84.8),(40.6,86.2)],W[1],on=t)
    a.turn((-9,12)[k],12.4,76);paw(a,12.4,70.6,[(17.4,73,22,69.4),(8,66.4,6.8,61.8),(12.4,65,12.4,59.8),(16.8,66.4,18.2,61.8)],2,1.8,2.6,7.4,6.6);a.tf=None
def cup(a,n=5):
    """a paper cup of hot chips, n left"""
    C_=[(48,86,45,76),(52,86,51,73),(55.4,86,57,74.6),(59,86,61.6,77),(56.8,88,58.6,81)]
    for x0,y0,x1,y1 in C_[:n]: a.part(limb(a,x0,y0,x1,y1,1.5,1.5),CH[2],[(limb(a,x0+.9,y0,x1+.9,y1+.6,1.1,1.1),CH[1]),(limb(a,x0-.8,y0,x1-.8,y1,.5,.5),CH[3])])
    m=a.part([(44.6,84,1),(49,85.6,1),(54,84.6,1),(59,85.8,1),(63,84,1),(60.6,104,1),(47.4,104,1)],W[2],[([(47.6,82,1),(51.2,82,1),(52,106,1),(49.4,106,1)],R[2]),([(55.4,82,1),(59,82,1),(58,106,1),(55.4,106,1)],R[2]),([(60.6,82,1),(65,82,1),(62,106,1),(59.6,106,1)],W[1])])
def near_chips(a,n=5):
    """the same arm, the paw round a cup of chips"""
    upper(a,[(37,69),(29.5,73),(24,82),(18,92),(14,97.4,1),(17.4,99),(15,103.4,1),(19.6,104),(20,109,1),(25,108),(33,109),(42,106.6),(46,103,1),(45,92,1),(38,93.6),(35.6,91),(39,84),(43,77)],[(37,66,1),(28,70),(21,83),(12,96,1),(12,106,1),(18,104),(23,97),(29,86),(36,74),(41,69,1)],[(18,108,1),(26,103),(36,103.4),(48,99,1),(50,112,1),(16,112,1)],([(29,88),(27,92),(27.4,95)],[(24,98),(22,100.6)],[(33,80),(31.6,83)],[(36,99),(39,99.6)]))
    t=a.part([(27.4,78.4,1),(32,80.8),(41.4,82.2,1),(41,87,1),(31,85.8),(25,82.8,1)],T[2],[([(25,77,1),(33,80,1),(32,88,1),(23,84,1)],T[3]),([(37,80,1),(44,80,1),(44,89,1),(37,89,1)],T[1])])
    a.line([(26.6,79),(31.6,81.6),(40.8,82.8)],W[2],on=t);a.line([(25.6,82),(31,84.8),(40.6,86.2)],W[1],on=t)
    cup(a,n);a.part(a.ell(44.6,97.4,5.6,6.6),F[2],[(a.ell(43,95,4.4,4.4),F[3])]);fingers(a,[(46.6,92.6,55,93),(47,97,57,97.6),(46.6,101.4,55,102)],2.3,2)
def ibis(a,x,y,s=1,look=0,bite='',base=0,eye=1):
    """the ibis: x, y the middle of its head, s 1 faces right, -1 left. look: the bill's tilt, bite: a chip in it, base: how far down its neck goes"""
    X=lambda P:[(x+s*p[0],y+p[1])+tuple(p[2:]) for p in P]
    b=max(base+40,118-y);lo,hi=(IB[0],IB[2]) if s>0 else (IB[2],IB[0]);wl,wh=(IW[1],IW[3]) if s>0 else (IW[3],IW[1])
    a.part(X([(-5,-1,1),(-6.6,8),(-7,18,1),(3,18,1),(2,8),(4,2,1)]),IB[1],[(X([(-5,-1,1),(-6.6,8),(-8,20,1),(-4.6,20,1),(-3.6,8),(-2,0,1)]),hi),(X([(.4,4,1),(6,4,1),(6,20,1),(.6,20,1)]),lo)])
    for q in([(-4.6,9),(-1.4,10)],[(-4.8,13),(-1.4,14)]): a.line(X(q),IB[0])
    # the white ruff below the bare neck, and the breast
    a.part(X([(-8,15,1),(-5.4,18.6,1),(-3.6,15.6,1),(-1.4,19.4,1),(.8,15.6,1),(2.6,18.4,1),(5,16,1),(6.4,22),(9.6,30),(12,42),(13,b,1),(-13,b,1),(-13,40),(-10.6,28),(-9,20)]),IW[2],[(X([(2,17,1),(6,17,1),(14,34,1),(14,b+2,1),(4,b+2,1),(4,34)]),wl),(X([(-9,14,1),(-5.4,18,1),(-7,28),(-8.6,42),(-9,b+2,1),(-15,b+2,1),(-14,30,1)]),wh)])
    for q in([(-4,24),(-5,27.6)],[(1,23),(1.6,27)],[(-3,32),(-3.4,36)],[(3.6,33),(4.6,36.6)]): a.line(X(q),IW[1] if q[0][0]<3 else IW[0])
    import math
    c,d=math.cos(math.radians(look)),math.sin(math.radians(look));Q=lambda P:X([(p[0]*c-p[1]*d,p[0]*d+p[1]*c)+tuple(p[2:]) for p in P])
    if bite: a.part(limb(a,*Q([(21,18)])[0],*Q([(29,14)])[0],1.6,1.6),CH[2],[(limb(a,*Q([(21,19)])[0],*Q([(29,15)])[0],1.1,1.1),CH[1]),(limb(a,*Q([(21.4,17)])[0],*Q([(28.6,13.2)])[0],.5,.5),CH[3])])
    a.part(Q([(3,-2.6,1),(10,-1.6),(17,2.6),(22,8.6),(25,16,1),(23.6,16.6,1),(20,10.4),(14.6,6),(8,3.6),(2,3,1)]),IB[1],[(Q([(3,-3,1),(10,-2),(17,2),(22,8),(26,17,1),(21,9.6),(15,4),(8,.6),(2,0,1)]),IB[3])])
    a.part(Q([(-6,0),(-4.4,-4.6),(0,-6),(4.4,-4),(6,-.6),(4,3.6),(-1,5.4),(-5,3.6)]),IB[1],[(Q([(-7,-2,1),(-4,-7,1),(4,-7,1),(5,-3),(-1,-3.6),(-5,1,1)]),IB[2])])
    ex,ey=(int(math.floor(v)) for v in Q([(1.2,-1.4)])[0])
    if a.k>1: return   # a close-up has its own eye
    if eye: a.stamp_raw(ex-1,ey-1,[".rr.","rgkr","rkkr",".rr."],{'r':'#8c3a2c','k':'#120818','g':'#ffffff'})
    else: a.stamp_raw(ex-1,ey,["LLLL"],{'L':IB[3]})
# ---- the esky up in front. y: the top of its box
def box(a,y=95,ice=0):
    if ice:
        a.part([(31,y-9,1),(105,y-9,1),(110,y+1,1),(26,y+1,1)],IC[0],[([(31,y-9,1),(105,y-9,1),(105.6,y-7,1),(30.6,y-7,1)],'#2c4664')])
        for x,h,w in((29,5,9),(37,7,10),(47,5,9),(55,8,11),(66,6,9),(74,8,10),(84,5,10),(93,7,10),(101,4,7)):
            a.part([(x,y+2,1),(x+1,y-h+2,1),(x+w*.55,y-h,1),(x+w,y-h+2.6,1),(x+w,y+2,1)],IC[2],[([(x-1,y-h-1,1),(x+w*.55,y-h-1,1),(x+w*.5,y+2,1),(x-1,y+2,1)],IC[3]),([(x+w*.72,y-h,1),(x+w+1,y-h,1),(x+w+1,y+3,1),(x+w*.7,y+3,1)],IC[1])],ol=IC[0])
    a.part([(24.4,y,1),(111.6,y,1),(109,y+24,1),(27,y+24,1)],R[2],[([(24,y,1),(42,y,1),(43,y+25,1),(24,y+25,1)],R[3]),([(94,y,1),(113,y,1),(113,y+25,1),(93,y+25,1)],R[1]),([(24,y+4.6,1),(112,y+4.6,1),(112,y+6.4,1),(24,y+6.4,1)],R[1])])
    a.part([(23,y-.4,1),(113,y-.4,1),(112.6,y+4,1),(23.4,y+4,1)],W[1],[([(22,y-1,1),(114,y-1,1),(114,y+1.4,1),(22,y+1.4,1)],W[2]),([(98,y-1,1),(114,y-1,1),(114,y+5,1),(98,y+5,1)],W[0])])
    a.part([(56,y+9,1),(80,y+9,1),(80,y+16.6,1),(56,y+16.6,1)],W[1],[([(56,y+9,1),(80,y+9,1),(80,y+11,1),(56,y+11,1)],W[2])],ol=R[0]);a.line([(59,y+14),(76,y+14)],R[2],smooth=False)
def lid(a,y,op=0):
    """op 0 shut, 1 half up, 2 all the way up: we look at its inside"""
    if not op:
        a.part([(22,y-7.6,1),(26,y-10,1),(110,y-10,1),(114,y-7.6,1),(114,y-.6,1),(22,y-.6,1)],W[1],[([(21,y-11,1),(115,y-11,1),(115,y-7,1),(21,y-7,1)],W[2]),([(21,y-2.6,1),(115,y-2.6,1),(115,y+1,1),(21,y+1,1)],W[0]),([(100,y-7,1),(115,y-7,1),(115,y+1,1),(100,y+1,1)],W[0])]);return
    h=(0,8,15)[op];z=y-9
    a.part([(32,z,1),(104,z,1),(109,z-h,1),(106,z-h-2,1),(30,z-h-2,1),(27,z-h,1)],W[1],[([(26,z-h-3,1),(110,z-h-3,1),(110,z-h+.4,1),(26,z-h+.4,1)],W[2]),([(90,z+1,1),(110,z+1,1),(112,z-h-3,1),(94,z-h-3,1)],W[0])])
    if op==2: a.part([(37,z-3,1),(99,z-3,1),(101.6,z-12,1),(34.4,z-12,1)],W[0],[([(38,z-1.6,1),(99,z-1.6,1),(99,z-4.6,1),(38,z-4.6,1)],W[2]),([(34,z-13,1),(102,z-13,1),(102,z-10.6,1),(34,z-10.6,1)],'#6e5e7e')],ol=None)
def mist(a,y,k):
    for i,(x,w) in enumerate(((34,12),(52,9),(72,13),(90,10))):
        d=(k+i)%3;a.part([(x,y-1-d*2),(x+w*.3,y-5-d*2),(x+w*.6,y-3-d*2),(x+w,y-2-d*2),(x+w*.6,y+1-d*2)],'#dcecf4',ol=None)
def hold(a,y,part=3):
    """both arms down round the esky, a paw on each top corner. y: where the paws go"""
    x0,x1=27,109
    if part&1: arms_down(a,y)
    if part&2: paws_on(a,y,x0,x1)
def arms_down(a,y):
    upper(a,[(37,69),(29,72),(20,79),(13,87),(8.6,91,1),(12,93.6),(10,98,1),(16,99),(22,97),(28,y+5),(31,y),(37,84),(43,77)],[(37,66,1),(28,69),(18,78),(7,90,1),(9,96,1),(17,92),(26,82),(38,72,1)],[(10,97,1),(18,95),(27,y+1),(34,y-2,1),(34,y+8,1),(18,102,1),(10,102,1)],([(20,86),(17.6,89)],[(26,80),(24,83)]))
    upper(a,[(92,69),(100,71),(110,78),(119,86),(124.6,90,1),(121.4,93),(124,97.4,1),(117,98.6),(111,97),(106,y+5),(103,y),(97,84),(92,78)],[(90,66,1),(100,69),(110,77),(116,84),(110,84),(100,77),(92,73,1)],[(125,88,1),(128,100,1),(112,102,1),(100,y+2,1),(106,y-1),(114,93),(120,91)],([(114,88),(116,91)],[(104,79),(106.6,82)]))
def paws_on(a,y,x0,x1):
    paw(a,x0,y,[(x0-3,y+1,x0-4,y+5.6),(x0+1.4,y+1.6,x0+1.2,y+6.6),(x0+5.6,y+1,x0+6,y+5.4)],2,1.8,2.3,7,5)
    paw(a,x1,y,[(x1-5.6,y+1,x1-6,y+5.4),(x1-1.4,y+1.6,x1-1.2,y+6.6),(x1+3,y+1,x1+4,y+5.6)],2,1.8,2.3,7,5)
def far_munch(a):
    """the leaves up at his mouth"""
    upper(a,[(90,69),(97,71),(104,77),(110,80.4),(106.4,76),(101,70.4),(97.4,67,1),(104.6,59,1),(111,65),(118.6,73.4),(123,80.4),(123.4,86.4,1),(119,87.6),(115,91,1),(109,90),(101,87.4),(94,83),(90.4,77,1)],[(90,66,1),(98,70),(106,77),(110,82),(108,86),(100,81),(90,74,1)],[(108,58,1),(128,76,1),(128,92,1),(104,94,1),(114,87),(116,80),(110,70)],([(98,74),(101,76)],[(110,72),(112,75)]))
def munch(a,k=0):
    a.turn(0,0,0,k,-k)
    a.line([(98,65),(93,61),(87,58)],L);leaf(a,95,60,97.4,50.4,2.6,-1.6);leaf(a,97,63.4,85,72.4,3,-2,(0,1,2));leaf(a,92,60,83.4,51.4,2.7,1.6)
    a.part([(95,63),(98,58),(105,57),(110,61),(110,68),(105,72),(98,71),(95,68)],F[2],[([(94,56,1),(104,55,1),(103,62),(94,66,1)],F[3]),([(106,57,1),(113,57,1),(113,74,1),(97,74,1),(105,69)],F[1])])
    fingers(a,[(104,60.4,97.4,60),(104.6,64.4,96.6,64.6),(103.6,68.4,97.6,69)],2.3,0);a.tf=None
# ---- whole frames
def S(m='grin',e='rest',near='scratch',k=0,far='sprig',sp=0,hd={},ib=None,chips=5,bx=1):
    """beside the esky"""
    a=Art(136,114)
    if bx: esky(a)
    body(a)
    if far=='munch': far_munch(a)
    else: arm_far(a)
    if near=='scratch': arm_near(a,k)
    elif near=='wave': near_wave(a,k)
    elif near=='chips': near_chips(a,chips)
    head(a,m,e,**hd)
    if far=='munch': munch(a,k)
    else: sprig(a,sp)
    if ib: ibis(a,**ib)
    return a
def O(m='grin',e='rest',op=2,y=98,hd={},ib=None,ms=None,py=None):
    """the esky up in front of him"""
    Y=py if py is not None else (y-9 if not op else y-17 if op==1 else y-24)
    a=Art(136,114);body(a)
    if op: hold(a,Y,1)
    head(a,m,e,**{**dict(rot=5,dy=0),**hd})
    if op: lid(a,y,op)
    if ib and op: ibis(a,**ib)
    box(a,y,1 if op else 0)
    if not op: lid(a,y)
    if ms is not None: mist(a,y-2,ms)
    hold(a,Y,2 if op else 3);return a
def slide(dy,m,e,hd={},**k):
    """he goes down behind the edge: him moved down, the esky left where it is"""
    b=S(m,e,hd=hd,bx=0,**k);n=Art(136,114);n.g[dy:]=b.g[:114-dy];q=Art(136,114);esky(q)
    x=q.g!=None;x[:82]=0;n.g[x]=q.g[x];return n
def gone(k=0):
    """only the leaves are left, held up from under the edge"""
    a=Art(136,114);esky(a);a.part([(52,115,1),(53,104),(51.6,95,1),(63,95,1),(64,104),(65,115,1)],F[2],[([(50,94,1),(56,94,1),(56,116,1),(50,116,1)],F[3]),([(61,94,1),(66,94,1),(66,116,1),(61,116,1)],F[1])]);sprig(a,-8+k*14,-60,25);return a
Z=dict(rot=13,dy=3,dx=-1)
FR={
'rest':lambda:S(),'rest2':lambda:S(k=1,hd=dict(dy=1)),'blink':lambda:S(e='blink'),'lookl':lambda:S(e='left',k=1),'lookr':lambda:S(e='down',m='shut'),
'mun1':lambda:S('o','down',far='munch',hd=dict(lf='')),'mun2':lambda:S('chew','blink',far='munch',k=1,hd=dict(lf='')),'mun3':lambda:S('chew','rest',hd=dict(lf='stub')),
'say1':lambda:S('a',hd=dict(rot=5)),'say2':lambda:S('o','rest'),'say3':lambda:S('shut','rest'),
'tip1':lambda:S('a','wide',sp=-9,hd=dict(rot=5)),'tip2':lambda:S('o','left',sp=3),'tip3':lambda:S('grin','rest',sp=-4),
'laugh1':lambda:S('wide','happy',sp=-8,hd=dict(rot=3,dy=1)),'laugh2':lambda:S('wide','happy',sp=2,k=1,hd=dict(rot=6,dy=2)),
'nod1':lambda:S('o','blink',hd=dict(rot=10,dy=1)),'nod2':lambda:S('slack','blink',hd={**Z,'bub':1}),'nod3':lambda:S('slack','blink',k=1,hd={**Z,'dy':4,'bub':2}),'nod4':lambda:S('o','wide',sp=-10,hd=dict(rot=4,dy=1,bub=3)),
'chip1':lambda:S('shut','down',near='chips'),'chip2':lambda:S('grin','rest',near='chips',ib=dict(x=16,y=88)),'chip3':lambda:S('grin','rest',near='chips',ib=dict(x=16,y=66)),
'chip4':lambda:S('grin','blink',near='chips',ib=dict(x=25,y=70,look=4),hd=dict(rot=6)),'chip5':lambda:S('shut','rest',near='chips',chips=4,ib=dict(x=15,y=70,look=-42,bite=1)),'chip6':lambda:S('o','down',near='chips',chips=4,hd=dict(rot=9,dy=1)),
'open1':lambda:S('grit','left',near='scratch',far='sprig',sp=4,hd=dict(rot=11,dy=2,lf='up')),'open2':lambda:O('grit','blink',0,109,hd=dict(rot=10,dy=2,lf='up'),py=102),'open3':lambda:O('grit','happy',0,98,hd=dict(rot=6,dy=1)),
'open4':lambda:O('o','down',1,hd=dict(rot=6),ms=0),'open5':lambda:O('grin','wide',2,ms=1),'open6':lambda:O('grin','wide',2,ms=2),
'open':lambda:O(),'openb':lambda:O(e='blink'),'ib1':lambda:O(e='down',ib=dict(x=80,y=88,s=-1)),'ib2':lambda:O(e='down',ib=dict(x=82,y=81,s=-1,look=-36,bite=1)),'ib3':lambda:O(m='shut',e='down',ib=dict(x=82,y=80,s=-1,look=-30,bite=1,eye=0)),
'show1':lambda:O('a',hd=dict(rot=4)),'show2':lambda:O('o'),'show3':lambda:O('shut'),
'take1':lambda:S('grin','happy',sp=-12,hd=dict(rot=4)),'take2':lambda:S('shut','happy',sp=3,hd=dict(rot=8)),
'none1':lambda:S('o','wide',hd=dict(rot=5)),'none2':lambda:S('aw','down',hd=dict(rot=11,dy=2)),'none3':lambda:S('aw','blink',k=1,hd=dict(rot=12,dy=2)),
'bye1':lambda:S('grin','rest',near='wave',k=0),'bye2':lambda:S('a','happy',near='wave',k=1,hd=dict(rot=5)),'bye3':lambda:slide(9,'o','wide',near='wave',k=0,hd=dict(rot=-3,dx=2,lf='up')),'bye4':lambda:slide(40,'grit','wide',near='wave',k=1,hd=dict(rot=-6,dx=3,lf='up')),
'bye5':lambda:slide(80,'grit','blink',hd=dict(rot=-6,dx=3,lf='up')),'bye6':lambda:gone(0),'bye7':lambda:gone(1),
}
if __name__=='__main__':
    import sys
    N=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1] else list(FR);k=int(sys.argv[2]) if len(sys.argv)>2 else 3;c=int(sys.argv[3]) if len(sys.argv)>3 else 6
    W_,H_=136*k+6,114*k+6;I=Image.new('RGB',(c*W_,-(-len(N)//c)*H_),'#3a3040');bad=[]
    for i,n in enumerate(N):
        a=FR[n]();g=a.g;f=g!=None;I.paste(img(a,k),(i%c*W_,i//c*H_))
        e=[(x,y) for y in range(114) for x in(0,135) if f[y,x]]+[(x,0) for x in range(136) if f[0,x]]
        if e: bad.append((n,e[:4]))
        ImageDraw.Draw(I).text((i%c*W_+3,i//c*H_+2),n,fill='#fff')
    I.save('/tmp/claude-0/s/835132922996/scratchpad/kp.png');print('edge',bad)
