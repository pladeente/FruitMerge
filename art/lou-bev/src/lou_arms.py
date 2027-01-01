"""Lou's arms, third go (1 Jan 2027), built as Tygar's are: the sleeve is the side of her coat, from the collar out and DOWN to a low elbow, and only the forearm and the hand come forward.
python3 lou_arms.py <folder>: the four stills and her beside Tygar. Nothing else uses this file until Dee says yes to them"""
import sys,json,math
import lou
from lou import *
from kit import img
GR=(F[1],F[2],F[3],F[4])
def coat(a):
    """her coat as it was, but its sides hidden under the sleeves"""
    old=a.part;n=[0]
    def part(p,*r,**k):
        n[0]+=1
        if n[0]==1: p=[(43,70),(36,73),(30,79),(28,90),(28,115,1),(108,115,1),(108,92),(106,82),(100,75),(94,72),(86,68)]
        return old(p,*r,**k)
    a.part=part;lou.body(a);a.part=old
# ---- the near side
def sleeve_down(a):
    """down her side, round the elbow, in along the front, turned back above the wrist"""
    s=a.part([(43,73.4),(33,75.6),(23.6,80.6),(16.4,89),(11.4,99),(10.4,106.6),(14,111.6),(23,113),(31,110.6),(36,107,1),(30,96,1),(33,91),(37.6,86),(43,81)],K[2],
      [([(44,72,1),(32,75),(22,81),(14,91),(9,102),(10,110,1),(13.6,108,1),(15.6,98),(22,88),(31,80.6),(44,76.4,1)],K[3]),([(44,80,1),(38,86),(32,92),(26,99),(21,104),(15,108),(12,110,1),(16,116,1),(32,114,1),(38,107,1),(35,103,1),(27,106),(24,104),(31,95,1),(39,88,1),(46,84,1)],K[1])])
    strokes(a,s,K[1],[(18,96),(21,99)],[(16.4,101),(19.6,102.4)],[(31,80),(28,85)]);strokes(a,s,K[0],[(24,97),(21.4,101.4)])
    for q in((34,79),(24,86),(15,98)): daisy(a,*q,s)
def cuff_near(a):
    a.part([(30.6,92,1),(33.6,89.6),(36.6,89.4,1),(41.6,101.6,1),(39.4,104.4),(36,105.6,1)],K[3],[([(33,98,1),(43,94,1),(45,106,1),(33,108,1)],K[2])])
def hand_flat(a):
    """wrist, the back of the hand, four toes over the edge of the roll"""
    h=a.part([(36,92.4,1),(41,89.6),(47,86.6),(54,87),(59,90),(60,94),(56,97.4),(48,98.6),(42.4,99),(39.6,100.6,1)],F[2],[([(35,91,1),(42,88),(48,85,1),(55,86,1),(51,90.4),(43,93.4),(37,96,1)],F[3]),([(61,89,1),(61,99,1),(41,102,1),(45,97),(55,95.4)],F[1])])
    a.put(F[4],(48,88),(49,88),(43,91));strokes(a,h,F[1],[(42,92.4),(43,95)])
    for q in((44.4,95.6,42.8,100.4),(49.2,96.2,48.8,102.4),(54,95.4,54.8,101.8),(58,93.4,60.2,98.6)): toe(a,*q,r=2)
def sleeve_up(a):
    """the same shoulder and the same low elbow, the forearm straight up in front of it"""
    s=a.part([(43,73.4),(33,75.6),(24,80.4),(17,88),(10.4,98),(7.6,105.6),(9.4,111),(15,113),(23,110.4),(30,104),(36,95),(43,83)],K[2],
      [([(44,72,1),(32,75),(22,81),(14,91),(16,94,1),(22,88),(31,80.6),(44,76.4,1)],K[3]),([(44,82,1),(36,90),(30,98),(22,105),(12,110),(12,115,1),(26,112,1),(38,98,1),(46,88,1)],K[1])])
    for q in((34,79),(31,90)): daisy(a,*q,s)
    strokes(a,s,K[1],[(33,81),(30,86)])
    f=a.part([(8.4,107.6),(13,111),(19.4,109.4),(23.4,104),(24.2,97),(23.4,90.4,1),(11.4,90.4,1),(9,98)],K[2],[([(8,110,1),(7,98,1),(11,89,1),(15.4,89,1),(13.6,98),(13,107,1)],K[3]),([(20.6,89,1),(26,89,1),(26,106,1),(16,113,1),(13,110.4,1),(19,105)],K[1])])
    daisy(a,17,100,f);strokes(a,f,K[1],[(14,106),(17,106.6)])
def cuff_up(a):
    a.part([(10,92.6,1),(9.6,87.4,1),(17,88.2),(24.6,87.4,1),(24.8,92.4,1),(17,93.6)],K[3],[([(15,86,1),(26,86,1),(26,95,1),(16,95,1)],K[2]),([(21.4,86,1),(26,86,1),(26,95,1),(21.4,95,1)],K[1])])
def wrist_up(a):
    w=a.part([(12.6,89.6,1),(13,84),(12.4,79,1),(21.6,79,1),(21.2,84),(21.8,89.6,1)],F[2],[([(11,78,1),(15.4,78,1),(15.4,91,1),(11,91,1)],F[3]),([(19.4,78,1),(23,78,1),(23,91,1),(19.4,91,1)],F[1])]);return w
def finger(a,x0,y0,x1,y1,r=2.5):
    """a bent finger laid across, lit along the top"""
    a.part(limb(a,x0,y0,x1,y1,r,r),F[2],[(limb(a,x0,y0-1.2,x1,y1-1.2,1,1),F[3]),(limb(a,x0,y0+1.7,x1,y1+1.7,.8,.8),F[1])])
def hand_point(a):
    """one finger up, the one beside the thumb; the other two folded down on the palm, the thumb out to the side"""
    wrist_up(a);toe(a,20.4,73,18,58.8,r=2.5)
    a.part([(8.6,79),(7.8,73),(10,68.6),(17,67.6),(23,69),(24.6,74),(23.4,80),(20,82.6),(13,82.6)],F[2],[([(7,66,1),(18,66,1),(13,72),(11,80,1),(7,80,1)],F[3]),([(21.4,66,1),(26,66,1),(26,84,1),(12,84,1),(20,79)],F[1])])
    for x in(10.8,16): a.part(limb(a,x,69.4,x-.2,75,2.7,2.5),F[2],[(limb(a,x-.9,69,x-1,73.6,1,.9),F[3]),(limb(a,x+1.7,70,x+1.5,75,.7,.7),F[1])]);a.put(F[4],(int(x-1),68))
    toe(a,21.6,78.6,29.4,74.4,r=2.5)
    strokes(a,None,F[1],[(12,79.6),(17,79.4)])
def hand_ticket(a):
    """the ticket flat against her palm, three fingers folded over the bottom of it and the thumb up its side"""
    wrist_up(a)
    a.part([(7.6,78),(7.4,73),(10,69),(24,69),(26,73),(24.6,79),(20.6,83),(12.6,83)],F[2],[([(6,66,1),(14,66,1),(11,76),(13,84,1),(6,84,1)],F[3]),([(21.4,68,1),(28,68,1),(28,85,1),(12,85,1),(20,79)],F[1])])
    over(a,TK,4,49)
    a.part([(7.6,77),(13,76.4),(24.6,76),(24,80),(20.6,83),(12.6,83)],F[2],[([(6,74,1),(13,74,1),(12,80),(13,84,1),(6,84,1)],F[3]),([(21,75,1),(28,75,1),(28,85,1),(12,85,1),(19,80.6)],F[1])])
    toe(a,22.4,79,25.4,68.6,r=2.6)
    for x in(8.6,13.6,18.6): a.part(limb(a,x,70.4,x,76.6,2.7,2.6),F[2],[(limb(a,x-.9,70,x-.9,75,1,.9),F[3]),(limb(a,x+1.7,71,x+1.7,76.6,.7,.7),F[1])]);a.put(F[4],(int(x-1),69))
TK=None
# ---- the far side, the plunger
def sleeve_far(a):
    s=a.part([(94,73),(104,76),(113,81.6),(120.6,90),(126.8,100),(129,106.6),(127.4,111),(121,113),(113,110.4),(106,104),(100,95),(94,84)],K[1],[([(92,71,1),(106,75,1),(116,83,1),(119,88,1),(111,85),(104,82),(93,79,1)],K[2]),([(94,86,1),(101,97),(108,105),(116,109),(127,107,1),(130,115,1),(106,115,1)],K[0])])
    for q in((103,80),(106,93)): daisy(a,*q,s)
    strokes(a,s,K[0],[(106,82),(108.6,87)])
    f=a.part([(127.4,107),(123,111),(117,109.4),(113.4,104),(112.8,98,1),(125,98,1),(127.6,102)],K[1],[([(111,97,1),(117,97,1),(117,104),(119,109,1),(112,108,1)],K[2]),([(122.4,97,1),(130,97,1),(130,112,1),(121,112,1),(123.6,105)],K[0])])
def glove_far(a):
    """over the end of the sleeve, in at the wrist, the fist round the stick"""
    g=a.part([(112,98.6,1),(113.4,92),(114.2,86),(114,80,1),(124.4,80,1),(124.4,86),(125.2,92),(126.6,98.6,1)],Y[2],[([(110,100,1),(112,80,1),(117,80,1),(116.6,100,1)],Y[3]),([(121.6,79,1),(128,79,1),(128,100,1),(122,100,1)],Y[1])])
    strokes(a,g,Y[1],[(116,88),(119,89)],[(120,91),(122,90)])
    a.part([(110.6,97.4,1),(111,93.6),(119,94.8),(127.2,93.6),(128,97.4,1),(127.4,100.4,1),(119.4,101.8),(111,100.4,1)],Y[3],[([(117,92,1),(130,92,1),(130,103,1),(117,103,1)],Y[2]),([(124,92,1),(130,92,1),(130,103,1),(124,103,1)],Y[1])])
    lou.far_hand(a)
# ---- her, whole
def pose(kind='rest',m='rest',e='rest',rot=3,bow=0):
    a=Art(136,114);coat(a);p=Art(136,114);lou.plunger(p);p.g[100:]=None;over(a,p);sleeve_far(a)
    if kind=='rest': sleeve_down(a)
    else: sleeve_up(a)
    glove_far(a);lou.head(a,rot,0,0,0,m,e)
    lou.rolls(a,51,106);a.g[110:114,34:68]=a.g[109,34:68]        # it goes on down out of the picture
    if kind=='rest': lou.spider(a,61,106)
    if kind=='rest': o=sub(a,0,0,0,-3,4);hand_flat(a);cuff_near(a);a.tf=o
    else: {'point':hand_point,'ticket':hand_ticket}[kind](a);cuff_up(a)
    if kind!='rest': lou.spider(a,53,108)
    return a
ZN=[(62,116),(69,109),(75,103)]        # the gold, now at the front of the bowl, clear of both her hands. As wide as it was
def bowl(z=0):
    """the close-up, upright: she leans on the seat with both hands, as the others lean on their edge. The chain hangs beside her and goes by itself"""
    import close2 as C
    Q=C.LC[1];w,h=Q['wh'];a=Art(w,h);a.g[:]=C.T_[0]
    for r in range(0,h//10+1):
        for c in range(-1,w//10+1): a.part(box(c*10+1+(0 if r%2 else 5),r*10+1,c*10+10+(0 if r%2 else 5),r*10+10),C.T_[1] if (r*3+c*5)%7 else C.T_[2],ol=None)
    a.part(box(0,0,w,100),'#170f28',[(box(0,93,w,100),'#21183a')],ol=None);a.part(box(-2,193,163,308),'#21183a',[(box(-2,193,163,195),'#3a2c58')],ol=L)
    a.zoom(*Q['z']);coat(a);a.zoom()
    mx=lambda P:[(161-p[0],p[1])+tuple(p[2:]) for p in P]
    P=[(46,97.4),(36,100),(26,105.6),(19,114),(16.4,124),(17.4,131,1),(37.6,131,1),(39.6,122),(44,113),(49,106)]
    s=a.part(P,K[2],[([(48,95,1),(34,99),(24,105),(16,115),(14,133,1),(22,133,1),(23,121),(30,111),(44,102,1)],K[3]),([(50,104,1),(42,112),(36,121),(33,133,1),(42,133,1),(46,118,1),(54,108,1)],K[1])])
    for q in((36,105),(25,118)): daisy(a,*q,s)
    strokes(a,s,K[1],[(30,112),(27,119)],[(25,125),(31,127)])
    P[0:2]=[(43,92),(35,96.4)]
    s=a.part(mx(P),K[1],[(mx([(50,94,1),(36,98),(38,103),(46,104,1)]),K[2]),(mx([(14,133,1),(14,110,1),(22,104,1),(22,118),(23,133,1)]),K[0])])
    for q in((126,106),(133,118)): daisy(a,*q,s)
    strokes(a,s,K[0],[(131,112),(134,119)],[(129,126),(135,125)])
    a.zoom(*Q['z']);lou.head(a,rot=1,down=1);a.zoom()
    cx,cy=Q['c'];sx,sy=Q['seat'];k=sx/84;A=['#7c88ac','#b4c4dc','#dfeaf2','#ffffff'];b=lou.B
    a.part(a.ell(cx,cy+3*k,sx+2,sy+2),'#1a1228',ol=None)
    s=a.part(a.ell(cx,cy,sx,sy),b[2],[(a.ell(cx-3*k,cy-3*k,81*k,39*k),b[3]),(a.ell(cx-k,cy-k,78*k,37.6*k),b[2]),(a.ell(cx+4*k,cy+3*k,80*k,39*k)&~a.ell(cx,cy,78*k,37.6*k),b[1])])
    for i,(r1,r2) in enumerate(((75,36.6),(71,34.4))):
        for t0,t1 in((20,64),(110,150)): a.line([(cx+math.cos(math.radians(t))*r1*k,cy+math.sin(math.radians(t))*r2*k) for t in range(t0+i*7,t1-i*5,6)],b[1],on=s)
    for q in(-28,28): X=cx+q*k;y=cy-42*k;a.part(box(X-5*k,y,X+5*k,y+6),'#8a94a8',[(box(X-5*k,y,X+5*k,y+2),'#d4dce4')])
    a.part(a.ell(cx,cy,66*k,31.4*k),A[1],[(a.ell(cx,cy+3.2*k,65*k,29.6*k),A[2]),(a.ell(cx,cy+5.6*k,62*k,26.8*k),A[3]),(a.ell(cx,cy+2.4*k,60.4*k,26.6*k),A[0])]);C.water(1,0,a)
    o=C.ZN;C.ZN=ZN;over(a,C.zone(1,z));C.ZN=o;seat_hand(a,mx,0);seat_hand(a,mx,1)
    # the chain, its wooden pull at the end
    x=139;gy=78
    for y in range(-1,gy,4): a.stamp_raw(x-1,y,[".ll.","l..d","l..d",".dd."] if (y//4)%2 else ["....",".ld.",".ld.","...."],{'l':'#d4dce4','d':'#8a94a8'})
    a.part(box(x-2.6,gy-3,x+2.6,gy+1),'#8a94a8',[(box(x-2.6,gy-3,x,gy+1),'#d4dce4')]);a.part([(x-3,gy+1,1),(x+3,gy+1,1),(x+4.6,gy+13),(x+3,gy+17,1),(x-3,gy+17,1),(x-4.6,gy+13)],'#c8362e',[(box(x-7,gy,x-1.8,gy+20),'#ee7650'),(box(x+1.8,gy,x+7,gy+20),'#8a1a24')])
    for q in Q['rolls']: C.loo(a,*q,0)
    C.speech(a,25,216,111,38)
    a.zoom(1.25,0,-77);lou.spider(a,22,205);a.zoom();return a
def seat_hand(a,mx,far):
    """wrist, cuff, the back of the hand on the wood, four fingers over the edge of it into the bowl"""
    c=(F[1],F[2],F[3],F[4]) if not far else (Y[1],Y[2],Y[3],Y[3]);X=mx if far else (lambda P:P);li,da=(c[2],c[0]) if not far else (c[0],c[2])
    a.part(X([(19.6,129,1),(20,134),(18.6,139),(21,144),(28,146),(37,144.6),(41,140.6),(39,136),(35.6,133.6),(35.4,129,1)]),c[1],[(X([(17,128,1),(25,128,1),(25,136),(22.6,146,1),(16,146,1)]),li),(X([(33.4,128,1),(44,128,1),(44,147,1),(34,147,1),(36.4,140)]),da)])
    for q in((21.4,142.6,20.6,151),(27.6,144,28.4,153.4),(33.4,143,34.8,151.8),(38.4,140.4,43,146.4)):
        p=X([q[:2],q[2:]]);toe(a,*p[0],*p[1],r=2.7,C=c[:3],hi=c[3] if not far else None)
    if not far: a.part([(15.4,128.4,1),(26,129.4),(38.6,128.4,1),(39,133.6,1),(26,135),(15.2,133.6,1)],K[3],[([(25,127,1),(41,127,1),(41,137,1),(25,137,1)],K[2]),([(34,127,1),(41,127,1),(41,137,1),(34,137,1)],K[1])])
    else: a.part(X([(14.6,127,1),(26,128.4),(39.4,127,1),(38.6,134,1),(26,135.6),(15.6,134,1)]),Y[3],[(X([(27,126,1),(12,126,1),(12,137,1),(27,137,1)]),Y[2]),(X([(20,126,1),(12,126,1),(12,137,1),(20,137,1)]),Y[1])])
def final_bowl(k=6):
    """with the curse in it, the words and the buttons, as the clip shows it"""
    import close2 as C
    from ui import button,final,GREEN,CREAM
    a=bowl();an=24;x,y=C.place(1,an);p=C.pip(1,an);over(a,C.pin(),int(p[0]-4),int(p[1]-4));over(a,C.icon('pest'),int(x-12),int(y-17));over(a,C.foam(0),int(x-15),int(y));button(a,78,269,28,16);button(a,111,269,19,16,CREAM);C.frame2(a,1)
    return a,[(29,218.6,7.4,'#6b3fb0','Curse: Pest'),(29,227,6.9,'#2a1a3a','Pull on the gold.'),(29,235.6,6.5,'#8a5a10','Nothing yet.'),(92,277,8.4,'#102a14','Pull','mm'),(120.5,277,6.8,'#3a2432','Leave','mm')]
if __name__=='__main__':
    import lou_poses
    TK=lou_poses.sheet()
    o=sys.argv[1];k=8
    for n,a in(('1-resting',pose()),('2-ticket',pose('ticket','grin',rot=1)),('3-pointing',pose('point','a',rot=0))): img(a,k,'#5a4a60').save(o+'/lou-arms-%s.png'%n)
    from ui import final
    a,T=final_bowl();final(a,T,o+'/lou-arms-4-bowl.png')
    D=json.load(open(sys.argv[2]))
    def other(n):
        b=Art(136,114)
        for y,q in enumerate(D[n]['rest']):
            for x,c in enumerate(q): b.g[y,x]=c or None
        return b
    from ui import font
    L_=[(pose(),'Lou'),(other('tygar'),'Tygar'),(other('spanna'),'Spanna')];S=Image.new('RGB',(3*144*5+20,132*5),'#2a203c');d=ImageDraw.Draw(S);d.fontmode='1'
    for i,(b,n) in enumerate(L_): S.paste(img(b,5,'#2a203c'),(20+i*720,75));d.text((24+i*720,18),n,fill='#ffe680',font=font(40))
    S.save(o+'/lou-arms-5-beside-tygar.png')
