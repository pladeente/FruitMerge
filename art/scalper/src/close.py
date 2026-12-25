import hens as HH
from opened import *
import json
SK='#fff3df'
EB=["LLLL........................",   # near eye, twice the size, drawn for the close-up
    "LLLLLLLL....................",
    "LLLLLLLLLLLL................",
    "LLLLLLLLLLLLLLL.............",
    "..LLssbbbLLLLLLLLL..........",
    "..LLsbyyigkLLLLLLLLL........",
    "..LLwbyyigkkkiLLLLLLLL......",
    "...LLwbyyikkkkiibLLLLLLL....",
    "...LLwbyyikkkkiiibsLLLLLLLL.",
    "....LLwbyyikkkkiiibwsLLLLLLL",
    "....LLwbyyiikkkkiibwwssLLLLL",
    ".....LLwbbyiikkkiibwwssLLL..",
    "......LLsbbiiikiibbwwssLL...",
    ".......LLssbbbbbbbsssLLL....",
    ".........LLLLLLLLLLLLL......",
    "............LLLLLL.........."]
FB=["................LLLL",
    ".............LLLLLLL",
    "..........LLLLLLLLLL",
    ".......LLLLLLLLLLLL.",
    ".....LLLLLLLgkkLLL..",
    "...LLLLLLbyykkkiLL..",
    "..LLLLLLbyyykkkiiLL.",
    "LLLLLLsbyyyikkkiibLL",
    "LLLLLLwbyyyikkkiibLL",
    "LLL..LLwbyyikkkibsLL",
    ".LL...LLwbbyikkbsLL.",
    "........LLssbbbsLL..",
    "..........LLLLLL...."]
EY={'sly':(EB,FB),
'left':(EB[:4]+["..LLsbyyigkLLLLLLL..........","..LbyyigkkkiiLLLLLLL........","..LbyyikkkkiibLLLLLLLL......","...LbyikkkkiibwsLLLLLLLL....","...LbyikkkkiibwwwsLLLLLLLLL.","....LbyikkkiibwwwwssLLLLLLLL","....LbyiikkiibwwwwwssLLLLLLL",".....LbyiikiibwwwwwssLLLL...","......LbbiiibwwwwwssLLL.....",".......LLbbbwwwwsssLLL......",".........LLLLLLLLLLLLL......","............LLLLLL.........."],
        FB[:4]+[".....LLLLgkkLLLLL...","...LLLLbyykkkiwLLL..","..LLLLbyyykkkiiwLL..","LLLLLbyyyikkkiiwwsLL","LLLLLbyyyikkkiiwwsLL","LLL..LbyyikkkibwssLL",".LL...LbbyikkbwssLL.","........LbbbbwssLL..","..........LLLLLL...."]),
'right':(EB[:4]+["..LLsswwwLLLLLLLL...........","..LLsswwwwwLLLLLLLL.........","..LLswwwwwbyyLLLLLLLLL......","...LLswwwbyyigkLLLLLLLLL....","...LLswwwbyyigkkkiLLLLLLLLL.","....LLswwbyyikkkkiibLLLLLLLL","....LLswwbyyikkkkiiibsLLLLLL",".....LLswwbyiikkkiibsLLLL...","......LLsswbbiikiibbsLL.....",".......LLssssbbbbbssLLL.....",".........LLLLLLLLLLLLL......","............LLLLLL.........."],
        FB[:4]+[".....LLLLLLLLLgkLL..","...LLLLLLwwbyykkkLL.","..LLLLLwwwbyyykkkiL.","LLLLLLswwbyyyikkkiLL","LLLLLLswwbyyyikkkiLL","LLL..LLswwbyyikkkbLL",".LL...LLswwbbyikkLL.","........LLsswbbbLL..","..........LLLLLL...."]),
'blink':(EB[:3]+["LLLLLLLLLLLLLLL.............","..dddddddddLLLLLL...........","..dddddddddddddLLLL.........","...ddddooooooddddddLL.......","...oooooooooooooooddddL.....","...ooooooooooooooooooodd....","...LoooooooooooooooooooooLL.","....LLoooooooooooooooooLLLLL","....LLLLooooooooooooLLLLLLL.",".....LLLLLLooooooLLLLLLL....",".......LLLLLLLLLLLLLLL......","..........LLLLLLLLL.........","............................"],
        FB[:3]+[".......LLLLLLLLLLLLL",".....LLLLDDDDDDDDDL.","...LLLDDDDDDDDDDDDD.","..DDDDDDDDdddddddDD.","..DDDddddddddddddddL","L.ddddddddddddddddLL","LLddddddddddddddLLLL",".LLLLddddddddLLLLLL.","....LLLLLLLLLLLLL...","......LLLLLLLLL....."])}
def face2(a,cx,cy,mouth='grin',eye='sly'):
    """his face from the peak of the cap down, twice the size of the portrait and drawn for it: cx the chin's middle, cy the chin"""
    T=lambda P:[((p[0]-68)*2+cx,(p[1]-66)*2+cy)+tuple(p[2:]) for p in P]
    M=lambda P:a.mask(T(P))
    X=lambda x,y:(int((x-68)*2+cx),int((y-66)*2+cy))
    H=[(46,22),(41,33),(38,38),(34,40.6),(31,42,1),(35,43),(36.5,44.5),(34,47),(32,49,1),(36,49.4),(38.5,50),(37,53),(36,55,1),(40,54.6),(43,54.5),(42,58,1),(46,56.8),(50,57.5),(58,60.5),(66,65),(73,66.5),(80,64.5),(84,59),(87,53),(93,50,1),(90,46),(96,42,1),(91.5,36),(90,28),(82,20),(60,17)]
    h=a.part(M(H),O[2],[
        (T([(40,20,1),(57,20,1),(53,32),(47,42),(30,46,1),(34,30)]),O[3]),
        (T([(36,37,1),(41,36),(45,38),(41,41),(33,43,1)]),O[4]),
        (T([(84,20,1),(100,20,1),(100,50,1),(91,46),(88,40)]),O[1])])
    a.part(M([(44,28,1),(60,30),(78,31),(94,30,1),(94,33.6,1),(80,36.4),(62,35),(50,33),(43,32,1)])&h,O[1],ol=None)
    a.part(M([(28,44,1),(36,43),(38,45,1),(43,44.6),(45,46.6,1),(50,48.5),(58,47.5),(66,46.5),(74,50),(84,50),(88,45),(98,43,1),(98,70,1),(28,70,1)])&h,C[3],[
        (T([(28,48,1),(36,49.6),(40,51,1),(48,53.5),(58,56.5),(66,60),(74,61.5),(82,58),(90,49),(98,46,1),(98,80,1),(28,80,1)]),C[2]),
        (T([(34,53,1),(42,53.5),(52,57),(62,61.2),(70,64),(78,63.5),(86,57),(90,53,1),(98,80,1),(30,80,1)]),C[1])],ol=None)
    a.part(M([(66,30,1),(67,40),(70,46),(76,50),(86,48),(84,42),(82,30,1)])&h,O[2],[
        (T([(69,30,1),(77,30,1),(78,40),(81,48,1),(76,48),(71,42)]),O[3]),(T([(72,34,1),(75,34,1),(77,43),(76,46,1),(73,41)]),O[4]),(T([(82,30,1),(92,30,1),(92,50,1),(85,46),(83,41)]),O[1])],ol=None)
    a.line(T([(65,41),(68,44.5),(73,49)]),O[1]);a.line(T([(65.5,41),(68.5,44.5),(73.5,49)]),O[1])
    # fur: a few strokes where the planes meet
    for p in(((40,46.5),(44,47.6)),((42,49.5),(47,51)),((37,40),(41,39.4)),((47,36.5),(48.5,40))): a.line(T(list(p)),C[1] if p[0][1]>45 else O[2],on=h)
    if mouth=='grin':
        # open mouth
        a.part(M([(84,55,1),(81,60),(74,63),(66,62.5),(58,58),(54,53,1),(60,63),(68,67.6),(75,68.4),(81,65),(86,57,1)])&(h|M([(60,60,1),(86,57,1),(81,66),(74,68.4),(66,66.8)])),C[2],[(T([(68,68.4,1),(80,64),(86,58,1),(88,72,1),(64,72,1)]),C[1])])
        g=M([(51,43.6,1),(54.5,48.6),(61,52),(68,54.4),(76,55.2),(84,53.6,1),(82,58),(76,61.6),(68,61.6),(60,58),(54,52)]);a.part(g,'#4a1020',ol=L)
        a.part(M([(60.5,56.6),(68,57.4),(76,58.4),(80,59.4),(76,62.4),(68,62.4),(61,59.4)])&g,'#c8404e',[(T([(60,55,1),(76,55,1),(73,59.6),(62,59,1)]),'#ee7a78'),(T([(63,57.2),(68,57.8),(66,58.6),(63,58.2)]),'#ffb0a4')],ol=None)
        a.line(T([(66,58),(70,60),(73,61.4)]),'#92203a',on=g)
        x=X(52.5,0)[0]
        teeth(a,g,x,[[1,3,3,1],[3,5,5,3,1],[4,6,6,5,2],[4,6,6,5,3],[5,8,11,9,6,3],[5,7,7,6,3],[5,6,6,5,3],[5,6,6,5,3],[5,6,6,5,3],[5,6,6,5,3],[5,6,5,4,2],[4,5,4,2]],(5,))
    elif mouth=='talk':
        a.part(M([(84,55,1),(81.5,61.5),(75,65),(66,63.5),(59,57),(56,52.5,1),(60,62.5),(67,68.5),(75,69.6),(82,66),(86,57,1)]),C[2],[(T([(68,69,1),(80,65),(86,58,1),(88,72,1),(64,73,1)]),C[1])])
        for d in(0,.5): a.line(T([(60,54+d),(56,50.4+d),(53+d,45.4)]),L)
        g=M([(58.4,53,1),(63,54),(69,55.4),(76,55.8),(84,53.6,1),(81.4,60.6),(75,64),(67,62.4),(61,57)]);a.part(g,'#4a1020',ol=L)
        a.part(M([(65,60),(71,59.6),(78,61.4),(76,65),(67,64)])&g,'#c8404e',[(T([(64,58,1),(73,58,1),(72,61.4),(64,62,1)]),'#ee7a78'),(T([(66,60.6),(70,60.4),(69,61.4),(66,61.6)]),'#ffb0a4')],ol=None);a.line(T([(71,60.6),(73.6,62.4),(74.6,63.6)]),'#92203a',on=g)
        teeth(a,g,X(60,0)[0],[[2,3,2],[3,5,8,6,3],[4,5,5,4,2],[4,5,5,4,2],[4,5,5,4,2],[4,5,5,4,2],[4,5,5,4,2],[4,5,4,2],[3,4,3]],(2,))
    else:
        a.part(M([(83,55,1),(80,58),(73,60),(66,59.5),(57,55),(61,59),(68,62.6),(74,64),(80,61.5),(84,57,1)])&h,C[2],[(T([(70,64.4,1),(82,57,1),(84,66,1),(66,67,1)]),C[1])],ol=None)
        for d in(0,.5): a.line(T([(83,53.6+d),(81,56.2+d),(76,57.6+d),(69,57.2+d),(62,54.2+d),(56,49.8+d),(52,44.8+d)]),L)
        x,y=X(60.5,54);a.stamp(x,y,[".LLL.....","LwwwLL...","LwwwwwL..",".LwwwwL..",".LwwwsL..","..LwwsL..","..LwsL...","...LsL...","....L...."],E)
        x,y=X(66,57.4);a.stamp(x,y,["LLLLLLL.","LhyyyiL.","LyyyyiL.",".LyyiiL.",".LLiiL..","..LLL..."],{'L':L,'h':G[3],'y':G[2],'i':G[1]})
    a.line(T([(84,50.5),(83.6,52),(84,53.6)]),L);a.line(T([(84,53.6),(86.6,55),(89.5,51.5)]),L)
    a.line(T([(49,46.6),(49.6,44),(53,42.2)]),O[1]);a.line(T([(49.5,46.6),(50.1,44),(53,42.7)]),O[1]);a.line(T([(54,43),(59,44.5),(65,43.5)]),O[1]);a.line(T([(56,45),(60,46),(63.5,45.4)]),O[1])
    a.line(T([(82,41.5),(86,42),(89,40)]),O[0])
    # nose, with nostrils and a wet shine
    n=M([(77.5,45.5,1),(80,43.6),(84.5,43.6),(87.5,45.5),(86.5,49),(83.5,51.5),(79.5,49.5)])
    a.part(n,D[1],[(T([(77,43,1),(88,43,1),(84,47),(79,47.6,1)]),D[2]),(T([(79,44,1),(84,44,1),(82,46),(79,46.4,1)]),D[3]),(T([(80,48),(81.4,47.4),(82,48.6),(81,49.4)]),D[0]),(T([(84.4,48.6),(85.6,47.6),(86,48.8),(84.8,49.8)]),D[0])],ol=L)
    x,y=X(80,44.6);a.put('#c8b8d0',(x,y),(x+1,y),(x+2,y),(x,y+1))
    for q in((70,52),(73,54),(66.5,53),(76,52),(70.5,49.8)): x,y=X(*q);a.put(C[0],(x,y),(x+1,y))
    x,y=X(52,33);a.stamp(x,y,EY[eye][0],E);x,y=X(80.4,33.4);a.stamp(x,y,EY[eye][1],E)
    # feather
    f=a.part(M([(86,53.6,1),(90,51.4),(97,51.2),(104,54.5),(108.5,60.5),(109.5,65,1),(106,64),(104.5,66,1),(101.5,63.6),(100,65,1),(97,61.5),(95.5,62.6,1),(91,58),(87.5,55.6,1)]),'#ffffff',[(T([(87,54.6,1),(95,55),(103,59),(109.6,65.4,1),(104,68,1),(88,62,1)]),'#ddd3ea'),(T([(92,59,1),(98,60.5),(104,64),(109,66,1),(100,70,1)]),'#b9a9cc')])
    for q in((96,51.6,98.6,55.6),(99,52,101,56.6),(102,53.6,103.4,58.4),(105,56,105.5,60.6),(91,57.6,93.6,55.4),(94.6,60.8,97.4,57),(98.6,62.6,101,59.4),(102.6,64,104.4,61.6)): a.line(T([q[:2],q[2:]]),'#b9a9cc',on=f)
    a.line(T([(85,53.5),(92,54.4),(100,57.5),(107,63.5)]),'#8c7aa4');a.line(T([(85,54),(92,54.9),(98,57)]),'#8c7aa4')
    # peak and band of the cap
    pk=M([(47,27,1),(58,23),(74,22.5),(90,24.5),(101,31,1),(92,32),(78,33.5),(62,32),(51,30)])
    cr=M([(45,27,1),(43,19),(48,11),(58,7),(70,6),(83,8.5),(93,15),(97,23),(93,29,1),(70,27)])
    a.part(cr,K[2],[(T([(40,20,1),(46,10),(56,4),(76,2,1),(69,11),(60,19),(44,23,1)]),K[3]),(T([(86,4,1),(100,10,1),(100,32,1),(84,30,1),(90,20)]),K[1])])
    a.part(pk,K[1],[(T([(44,20,1),(76,20,1),(92,22),(102,31,1),(90,29),(74,29.5),(58,28.5),(46,28,1)]),K[2]),(T([(50,20,1),(74,20,1),(72,25),(58,26),(48,28,1)]),K[3])])
    a.line(T([(53,29.4),(63,30.6),(78,32),(94,30.8)]),K[2],on=pk)
    # root of the near ear
    e=M([(38.5,36,1),(34,23),(33,3,1),(44,10),(52,21),(52,30,1),(46,33)])
    a.part(e,O[2],[(T([(28,13,1),(38,13),(39,38,1),(28,38,1)]),O[3])])
    i=M([(41,33,1),(37.5,22),(37.2,10,1),(43,15),(48.5,23.5,1),(48,31,1)])
    a.part(i,O[0],[(T([(38.5,30,1),(39,21,1),(41.4,27,1),(42.6,17,1),(44.6,26,1),(47,21,1),(47,28,1),(50,27,1),(49,35,1),(40,35,1)]),C[1]),(T([(40,30,1),(41,28,1),(42.2,31,1),(43.2,24,1),(44.5,31,1),(46,28,1),(47,35,1),(41,35,1)]),C[2])],ol=None)
def place(a,x,y,st='empty'):
    """one 28x28 place in the lining: a darker piece of velvet, tacked down with gold thread. An icon of 24 sits 2 in."""
    m=np.zeros((a.h,a.w),bool);m[y:y+28,x:x+28]=1
    for i,j in((0,0),(27,0),(0,27),(27,27)): m[y+j,x+i]=0
    r=grow(m)&~m
    a.g[r]={'chosen':G[2]}.get(st,V[0])
    if st=='chosen': a.g[grow(grow(m)|m)&~grow(m)]=G[0]
    a.g[m]='#170c2e'
    a.g[y:y+2,x+1:x+27]='#0f0720';a.g[y+1:y+27,x:x+2]='#0f0720'
    a.g[y+27,x+1:x+27]=V[1];a.g[y+1:y+27,x+27]=V[1]
    a.g[y+26,x+3:x+27]='#1f1240';a.g[y+3:y+27,x+26]='#1f1240'
    if st=='sold':
        # bare velvet, a thread hanging loose where the thing was tied on
        a.line([(x+13,y+5),(x+15,y+9),(x+12,y+13),(x+14,y+18),(x+11,y+22)],G[1]);a.put(G[2],(x+13,y+5),(x+14,y+7),(x+13,y+15));a.put(G[3],(x+13,y+4),(x+14,y+4));a.line([(x+3,y+29),(x+4,y+33),(x+3,y+38)],C[2]);a.put(C[1],(x+2,y+39),(x+4,y+39))
    if st!='chosen':
        for k in range(-1,29,4):
            for i,j in((k,-3),(k,30),(-3,k),(30,k)):
                for d in(0,1):
                    X,Y=(x+i+d,y+j) if j in(-3,30) else (x+i,y+j+d)
                    if a.g[Y,X] in V: a.g[Y,X]=G[1]
def tag(a,x,y):
    """the price tag under a place, 28x12, hung from the place on a string. The coin is drawn, the number goes to its right: 14 wide, 8 high, at x+12"""
    a.line([(x+3,y-3),(x+4,y+4)],C[1],smooth=False)
    m=a.mask([(x+3,y,1),(x+27,y,1),(x+27,y+11,1),(x+3,y+11,1),(x,y+8,1),(x,y+3,1)])
    a.part(m,'#fff3df',[(a.mask([(x,y+9,1),(x+28,y+9,1),(x+28,y+12,1),(x,y+12,1)]),'#ecd4ba'),(a.mask([(x+26,y,1),(x+28,y,1),(x+28,y+12,1),(x+26,y+12,1)]),'#ecd4ba')])
    a.put(L,(x+2,y+5),(x+2,y+6))
    a.stamp(x+4,y+2,[".LLLL..","LhhyyL.","LhyyoL.","LhyooL.","LyyooL.","LyoOOL.",".LLLL.."] if 0 else ["..ooo..",".ohhyo.","ohyyyyO","ohyoyyO","oyyoyOO",".oyyOO.","..OOO.."],{'o':G[1],'h':'#fffbd8','y':G[2],'O':G[0]})
def bigpaw(a,x,y,k):
    """close-up paw closed on the edge of the jacket: k -1 his paw on the left of the screen, 1 on the right"""
    X=lambda v:x+(v if k<0 else -v)
    p=a.mask([(X(-12),y-9),(X(-2),y-13),(X(8),y-11),(X(13),y-4),(X(13),y+8),(X(4),y+13),(X(-10),y+11),(X(-16),y)])
    a.part(p,B[2] if k<0 else B[1],[(a.mask([(X(-14),y-10,1),(X(-2),y-14,1),(X(10),y-12,1),(X(8),y-8),(X(-3),y-9),(X(-14),y-4,1)]),B[3] if k<0 else B[2])],ol=B[0])
    for o in(10.4,4.4,-1.6,-7.4):
        x0,y0,x1,y1=X(0),y+o,X(14-abs(o-1)*.35),y+o+2.4
        m=cap(a,x0,y0,x1,y1,3.5,3.1)
        a.part(m,B[2],[(cap(a,x0+.6,y0+2.6,x1+.6,y1+2.6,3.4,3.2),B[1]),(cap(a,X(2),y0-1.7,X(10),y1-2.2,1,.9),B[3])],ol=B[0])
        c=a.mask([(x1+(-k)*1.2,y1-1.6,1),(x1+(-k)*4.6,y1+1.2,1),(x1+(-k)*1.2,y1+1.8,1)]);a.part(c&~m if 0 else c,C[2],[(a.mask([(x1-9,y1+.6,1),(x1+9,y1+.6,1),(x1+9,y1+4,1),(x1-9,y1+4,1)]),C[1])],ol=B[0])
def hen2(a,x,y,blink=0):
    P={'L':L,'w':'#ffffff','s':'#ddd3ea','S':'#b9a9cc','r':'#cc3a4c','R':'#92203a','q':'#f0706c','y':'#f2bd2c','o':'#c8860f','k':'#120818','e':'#ffb03a','E':'#c9500e','h':'#ffe680'}
    a.stamp(x,y,["..........LLL..LLL.......",
                 ".........LqrrLLqrrL.LL...",
                 ".........LqrrrLrrrRLrrL..",
                 "........LqrrrrrrrrRrrRL..",
                 "........LrrrrrrrrRRrRRL..",
                 "........LRrrrrrrRRRRRL...",
                 ".......LLwwwwwwwwLLLL....",
                 "......LwwwwwwwwwwwsL.....",
                 ".....LwwwwwwwwwwwwssL....",
                 ".....LwwLLLLwwwwwwssL....",
                 "....LwwLeeeELwwwwwssSL...",
                 "....LwwLekkhLwwwwwssSL...",
                 "..LLLwwLekkeLwwwwwwsSL...",
                 "LLhyyLwLEeeELwwwwwwssSL..",
                 "LhyyyyLwLLLLwwwwwwwssSL..",
                 "LyyyyoLwwwwwwwwwwwwssSL..",
                 ".LLLLooLrLwwwwwwwwwsssSL.",
                 "..LoooLrrRLwwwwwwwwsssSL.",
                 "...LLLqrrRLwwwwwwswwssSL.",
                 ".....LqrrRLwwwswwwswssSSL",
                 ".....LrrRRLwwwwswwwsssSSL",
                 "......LRRLwwwwwwwwwswsSSL",
                 ".......LLwwwswwwwswwssSSL",
                 "......LwwwwwwswwwwswssSSL"],P)
def lining(a,m,dark,ox,oy):
    """velvet: quilted in diamonds, wide soft folds"""
    a.part(m,V[1] if dark else V[2])
def closeup(up=0,items=None,sel=None,bg=None,mouth='grin',eye='sly',hen='left',hy=0,st=None):
    B0=12
    if not up: w,h=246,120;cx,cy=125,29;ty=22;hw=25;PL=[(20,38),(58,38),(160,38),(198,38)];py=20
    else: w,h=137,282;cx,cy=70,86;ty=88;hw=13;PL=[(16,113),(92,113),(16,163),(92,163)];py=97
    a=Art(w+2*B0,h+2*B0);W_,H_=w+2*B0,h+2*B0;o=B0;mid=o+w/2
    Q=lambda P:[(p[0]+o,p[1]+o)+tuple(p[2:]) for p in P];M=lambda P:a.mask(Q(P))
    c=w/2
    # behind the head: collar and sleeves
    a.g[:,:]=V[0]
    sl=M([(-20,ty-40,1),(c,ty-46,1),(c,ty+20,1),(-20,ty+20,1)]);a.part(sl,J[3],[(M([(-20,ty-22,1),(c-20,ty-28,1),(c-20,ty-10,1),(-20,ty-6,1)]),J[4]),(M([(-20,ty-22,1),(c-20,ty-28,1),(c-20,ty-24,1),(-20,ty-18,1)]),J[5]),(M([(-20,ty+4,1),(c,ty-2,1),(c,ty+30,1),(-20,ty+30,1)]),J[2])],ol=None)
    sr=M([(w+20,ty-40,1),(c,ty-46,1),(c,ty+20,1),(w+20,ty+20,1)]);a.part(sr,J[2],[(M([(w+20,ty-22,1),(c+20,ty-28,1),(c+20,ty-12,1),(w+20,ty-8,1)]),J[3]),(M([(w+20,ty+3,1),(c,ty-3,1),(c,ty+30,1),(w+20,ty+30,1)]),J[1])],ol=None)
    # above the shoulders it is night
    a.part(M([(-20,-20,1),(w+20,-20,1),(w+20,ty-24,1),(c+20,ty-30,1),(c-20,ty-30,1),(-20,ty-22,1)]),'#1b1430',[(M([(-20,-20,1),(w+20,-20,1),(w+20,ty-70,1),(c,ty-76),(-20,ty-68,1)]),'#231a3c')])
    # the two sides
    f=.55 if up else 1
    pn=M([(c-hw+4,ty-14,1),(c-hw-22*f,ty-4),(40*f,ty+1),(-20,ty-2,1),(-20,h+20,1),(c-hw+3,h+20,1),(c-hw,ty+50),(c-hw,ty+14)])
    pf=M([(c+hw-4,ty-14,1),(c+hw+22*f,ty-4),(w-40*f,ty+1),(w+20,ty-2,1),(w+20,h+20,1),(c+hw-3,h+20,1),(c+hw,ty+50),(c+hw,ty+14)])
    a.part(pn,V[2],[(M([(c-hw+8,ty-16,1),(c-hw-22*f,ty-4),(40*f,ty+1),(-20,ty-2,1),(-20,ty+9,1),(30*f,ty+12),(c-hw-14*f,ty+9),(c+4,ty+4,1)]),V[1]),
        (M([(50*f,ty+13,1),(56*f,ty+13,1),(53*f,ty+60),(55*f,h+20,1),(47*f,h+20,1),(49*f,ty+60)]),V[1]),(M([(8,ty+12,1),(17,ty+12,1),(14,ty+60),(14,h+20,1),(4,h+20,1)]),V[3]),
        (M([(c-hw-7,ty+10,1),(c,ty+8,1),(c,h+20,1),(c-hw-5,h+20,1),(c-hw-9,ty+60)]),V[1])])
    a.part(pf,V[1],[(M([(c+hw-8,ty-16,1),(c+hw+22*f,ty-4),(w-40*f,ty+1),(w+20,ty-2,1),(w+20,ty+9,1),(w-30*f,ty+12),(c+hw+14*f,ty+9),(c-4,ty+4,1)]),V[0]),
        (M([(c+hw+5,ty+16,1),(c+hw+13*f,ty+14,1),(c+hw+11*f,ty+60),(c+hw+14*f,h+20,1),(c+hw+4,h+20,1)]),V[2]),(M([(w-50*f,ty+14,1),(w-40*f,ty+14,1),(w-44*f,ty+60),(w-40*f,h+20,1),(w-52*f,h+20,1)]),V[2]),(M([(w-14,ty+10,1),(w+10,ty+10,1),(w+10,h+20,1),(w-12,h+20,1)]),V[0])])
    # quilting: a stitch where the diamonds cross
    n=nm=0
    for m,cc in((pn,'#371e66'),(pf,'#24133f')):
        ys,xs=np.nonzero(m)
        for x,y in zip(xs,ys):
            if (x+y)%12==0 and (x-y)%12==0:
                for d in((0,0),(1,0),(0,1),(1,1)):
                    if y+d[1]<H_ and x+d[0]<W_ and m[y+d[1],x+d[0]]: a.g[y+d[1],x+d[0]]=cc
    # the front edges, turned back
    for s in(0,1):
        F=lambda P:M([((p[0] if not s else w-p[0]),)+tuple(p[1:]) for p in P])
        e=F([(-20,ty-4,1),(8,ty-2,1),(10,ty+20),(6,ty+60),(3,h+20,1),(-20,h+20,1)])
        a.part(e,J[4-s],[(F([(2,ty-4,1),(12,ty-4,1),(12,h+20,1),(-3,h+20,1),(0,ty+60),(4,ty+20)]),J[3-s]),(F([(-20,ty-4,1),(-6,ty-4,1),(-8,ty+50),(-12,h+20,1),(-20,h+20,1)]),J[5-s])])
        for y in range(ty+2,h+10,5):
            q=[x for x in range(W_) if e[y+o,x]]
            if q: X=(max(q)-2 if not s else min(q)+2);a.g[y+o:y+o+3,X]=J[2-s]
    # waistcoat
    wc=M([(c-hw-4,ty-20,1),(c+hw+4,ty-20,1),(c+hw-3,ty+30),(c+hw-3,h+20,1),(c-hw+3,h+20,1),(c-hw+3,ty+30)])
    a.part(wc,W[2],[(M([(c+3,ty-20,1),(c+hw+6,ty-20,1),(c+hw+6,h+20,1),(c+3,h+20,1)]),W[1]),(M([(c-hw+2,ty,1),(c-hw+8*f,ty,1),(c-hw+9*f,h+20,1),(c-hw,h+20,1)]),W[3]),(M([(c+hw-9*f,ty,1),(c+hw+4,ty,1),(c+hw+4,h+20,1),(c+hw-7*f,h+20,1)]),W[0])])
    a.line(Q([(c+2,ty+10),(c+1,ty+50),(c+2,h+14)]),W[0]);a.line(Q([(c+1,ty+10),(c,ty+50),(c+1,h+14)]),W[1])
    for y in range(ty+44,h+8,20):
        x=int(mid)-5
        a.stamp(x,y+o,[".LLL.","LhyoL","LyooL","LooOL",".LLL."],{'L':W[0],'h':G[3],'y':G[2],'o':G[1],'O':G[0]})
    # watch chain
    if not up:
        P=curve([(c-22,ty+62),(c-10,ty+72),(c+4,ty+74),(c+20,ty+60)],False)
        for k,(x,y) in enumerate(P[::2]): a.put(G[2] if k%2 else G[1],(int(x+o),int(y+o)));a.put(G[0],(int(x+o),int(y+o)+1))
    # ruff
    R_=lambda P:[((p[0]-68)*2*(1 if not up else .74)+cx+o,(p[1]-66)*2+cy+o)+tuple(p[2:]) for p in P]
    ru=a.mask(R_([(46,56,1),(88,56,1),(85,68,1),(82,66.5,1),(80.5,74,1),(77.5,71.5,1),(75.5,78,1),(73,75,1),(69.5,83.5,1),(66,76,1),(63,79,1),(61,72.5,1),(56,75.5,1),(54,69,1),(49.5,70.5,1)]))
    a.part(ru,C[2],[(R_([(46,54,1),(69,54,1),(68.6,72),(66,79,1),(50,78,1)]),C[3]),(R_([(50,60,1),(88,58,1),(88,68,1),(76,73.6),(64,70.6),(56,66)]),C[1])])
    for q in(((60,71),(61.5,75)),((66,73),(67,78)),((72,74),(71,79)),((77,71),(76,75))): a.line(R_(list(q)),C[1] if q[0][0]<68 else C[0],on=ru)
    # collar
    if not up:
        cl=[(c-hw-3,ty-26,1),(c-hw-12,ty-27,1),(c-hw-24,ty-14),(c-hw-32,ty+1,1),(c-hw-14,ty+12),(c-hw+7,ty+30,1),(c-hw+8,ty+8),(c-hw+2,ty-12)]
        hi=[(c-hw-3,ty-30,1),(c-hw-14,ty-30,1),(c-hw-34,ty+1,1),(c-hw-25,ty+5,1),(c-hw-13,ty-12)];lo=[(c-hw+1,ty-26,1),(c-hw-4,ty-8),(c-hw+4,ty+32,1),(c-hw+14,ty+32,1),(c-hw+8,ty-20,1)]
    else:
        cl=[(c-30,ty-30,1),(c-40,ty-28,1),(c-46,ty-14),(c-51,ty-3,1),(c-34,ty+8),(c-8,ty+31,1),(c-11,ty+14),(c-22,ty-8)]
        hi=[(c-30,ty-32,1),(c-42,ty-32,1),(c-54,ty-3,1),(c-43,ty+3,1),(c-34,ty-14)];lo=[(c-26,ty-30,1),(c-27,ty-6),(c-13,ty+24),(c-6,ty+34,1),(c,ty+30,1),(c-14,ty-10,1)]
    mr=lambda P:[(2*c-p[0],)+tuple(p[1:]) for p in P]
    a.part(M(cl),J[4],[(M(hi),J[5]),(M(lo),J[3])]);a.part(M(mr(cl)),J[3],[(M(mr(hi)),J[2])])
    face2(a,cx+o,cy+o,mouth,eye)
    # the hen in her pocket, bottom left
    if not up:
        a.stamp(o+21,o+83+24-len(HH.BH[hen])+hy,HH.BH[hen],HH.HP);m=M([(13,104,1),(33,106.4),(54,104,1),(53,124),(50,136,1),(17,136,1),(14,124)])
    else:
        a.stamp(o+18,o+248+24-len(HH.BH[hen])+hy,HH.BH[hen],HH.HP);m=M([(10,269,1),(31,271.4),(51,269,1),(50,282),(50,300,1),(12,300,1),(11,282)])
    y0=104 if not up else 269;x0,x1=(13,54) if not up else (10,51)
    a.part(m,V[3],[(M([(x0+26,y0-3,1),(x1+4,y0-3,1),(x1+4,y0+60,1),(x0+22,y0+60,1)]),V[2]),(M([(x0,y0-2,1),((x0+x1)/2,y0+1),(x1,y0-2,1),(x1,y0+3,1),((x0+x1)/2,y0+6),(x0,y0+3,1)]),V[4])],ol=V[0])
    for x in range(x0+3,x1-2,4):
        y=int(y0+5+2.6*(1-((x-(x0+x1)/2)/((x1-x0)/2))**2));a.put(G[2],(x+o,y+o),(x+1+o,y+o))
    for k,(x,y) in enumerate(PL):
        sd=st and st[k];place(a,x+o,y+o,'chosen' if sel==k else sd or 'empty')
        if not sd: tag(a,x+o,y+o+32)
        if items: a.stamp(x+o+2,y+o+2,items[0][items[1][k]],items[2])
    # paws last: they hold the edges
    bigpaw(a,o+(1 if up else 2),o+py-(0 if up else 2),-1);bigpaw(a,o+w-(1 if up else 2),o+py-(0 if up else 2),1)
    return a
