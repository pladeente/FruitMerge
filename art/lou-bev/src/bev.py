"""Big Bev, the southern cassowary: her portrait, 150x132, bigger than the others on purpose. Back to front"""
from base import *
Q=['#0d0a18','#1d1830','#322a4a','#50466e','#7a6e98']    # her feathers, a black fur coat
N=['#0e2468','#1c46b0','#2f7ce4','#62b4f6','#b0e4fc']    # neck, cobalt, and the pale blue face
R=['#5a0c22','#a01c30','#dc3a3a','#f8785c','#ffb89a']    # wattles, nape
H=['#3a2c2c','#64503f','#94795a','#c4a87e','#e8d6ac']    # the casque, horn
K=['#120e1a','#2c2636','#4c4458','#7c7288']              # bill
G=['#7a4210','#c8860f','#f2bd2c','#ffe680','#fffbd8']
E_=['#6a2408','#c05a10','#f09a2c','#ffd870']             # eye
B_='#7c4626'
PR=('#9c8ca8','#e6dee8','#ffffff')
def lock(a,x,y,l,lean,w,c,cl=None):
    """one long loose feather, hanging to a point, lit along its left edge"""
    tx,ty=x+lean,y+l
    m=a.part([(x,y-7,1),(x-w,y+1),(x-w*.9+lean*.3,y+l*.45),(tx,ty,1),(x+w*.9+lean*.5,y+l*.5),(x+w,y+1)],Q[c],ol=Q[0],cut=cl)
    a.line([(x-w*.5,y-1),(x-w*.5+lean*.35,y+l*.45),(tx-.4,ty-3)],Q[min(4,c+1)],on=m)
    return m
def coat(a):
    """long loose feathers that hang like hair: worn like a fur coat, its collar round her shoulders"""
    b=a.part([(44,84),(32,86),(20,94),(10,106),(4,120),(2,135,1),(134,135,1),(131,120),(122,106),(110,95),(98,87),(84,84)],Q[1])
    yy,xx=np.mgrid[0:a.h,0:a.w];out=~(b|(yy>100))
    for r,(y0,n) in enumerate(((116,15),(107,14),(98,12),(90,10),(84,7))):
        for i in range(n):
            t=(i+(.5 if r%2 else 0))/(n-1)*2-1;half=[67,63,55,45,31][r];x=68+t*half;y=y0+t*t*[14,12,11,11,7][r]
            if abs(t)>1.02: continue
            sh=3 if t<-.45 else 2 if t<.25 else 1;sh=min(3,sh+(1 if r>2 and sh<3 and t<0 else 0));lock(a,x,y,24+(i*7+r*3)%5,t*9,4.6,sh)
def neck(a):
    """long and bare, cobalt, red down the back of it"""
    n=a.part([(45,44),(41,54),(39.4,66),(39.4,80),(42.4,93,1),(56,99),(74,99),(90,92,1),(88,78),(86,66),(86,54),(84,44)],N[1],[([(36,40,1),(56,40,1),(52,60),(54,80),(60,100,1),(36,100,1)],N[2]),([(80,40,1),(94,40,1),(94,100,1),(78,100,1),(80,76)],N[0])])
    # the red nape: loose folds
    m=a.part([(30,48,1),(46,46,1),(42,58),(44,70),(45,82),(50,98,1),(30,98,1)],R[2],[([(28,44,1),(40,46,1),(38,64),(38,84),(42,98,1),(28,98,1)],R[3])],ol=None,cut=~n)
    for q in([(41,60),(42.6,61.6)],[(41,68),(43.6,69.6)],[(41,76),(44,78)],[(42,85),(45,86.6)]): a.line(q,R[1],on=n)
    for q in([(52,62),(58,65),(66,65)],[(52,71),(60,74),(70,74)],[(54,80),(62,83),(72,83)]): a.line(q,N[0],on=n);a.line([(x,y+1) for x,y in q],N[3],on=n)
def wattles(a):
    """two, long, from the front of her throat: no other bird here wears them"""
    for k in(0,1):
        X=lambda P:[((p[0]-5.6 if not k else p[0]*.94-14),(p[1] if not k else p[1]*1.02+1))+tuple(p[2:]) for p in P]
        w=a.part(X([(76,62,1),(83,61,1),(84,69),(83,77),(86,87),(86.6,96),(83,102.6),(78,103.4),(73.8,98),(74,88),(76.6,78),(75,69)]),R[2] if k else R[1],[(X([(70,60,1),(78.4,60,1),(77.6,70),(79.6,79),(77,90),(77.4,105,1),(70,105,1)]),R[3] if k else R[2]),(X([(82,60,1),(90,60,1),(90,106,1),(81,106,1),(84,96),(83,86),(80.4,77),(82,68)]),R[1] if k else R[0])])
        for q in([(75.6,72),(78.6,73.4),(82,72.4)],[(76.6,80),(79.4,81.4),(82.6,80.4)],[(75.6,88),(79,89.6),(84,88.6)]): a.line(X(q),R[0] if not k else R[1],on=w)
        a.line(X([(76,92),(75.8,98)]),R[4] if k else R[3],on=w)
def pearls(a):
    c=curve([(41,80),(46,89),(55,96.6),(67,100.4),(79,98.6),(89,91)],False,20);P=[]
    for q in c:
        if not P or (q[0]-P[-1][0])**2+(q[1]-P[-1][1])**2>=29: P.append(q)
    for x,y in P:
        if 62<a.at(x,y)[0]-(a.zm[1] if a.zm else 0)<80: continue      # behind the wattles
        a.stamp_raw(int(a.at(x,y)[0])-3,int(a.at(x,y)[1])-3,["..LLL..",".LwwpL.","LwWwpqL","LwwppqL","LppqqqL",".LqqqL.","..LLL.."],{'L':L,'W':'#ffffff','w':'#fff8f0','p':'#dccfdc','q':'#a894b4'})
def casque(a):
    """tall, a hen's is taller than his: a blade of horn, worn and split along its keel"""
    c=a.part([(42,38,1),(39,28),(39,18),(43,8),(50,2),(58,1),(66,5),(73,13),(79,23),(85,33,1),(78,40,1),(58,42,1)],H[2],[([(36,40,1),(36,0,1),(54,-2,1),(48,10),(47,24),(50,42,1)],H[3]),([(60,-2,1),(74,8,1),(90,34,1),(74,42,1),(72,28),(66,14)],H[1])])
    a.line([(44,12),(48,6),(55,3.4)],H[4],on=c);a.line([(42,18),(41.6,26)],H[4],on=c)
    for q in([(55,8),(54,18),(57,30)],[(63,12),(65,22),(70,32)],[(49,20),(49.6,30),(52,38)]): a.line(q,H[1] if q[0][0]<60 else H[0],on=c)
    a.line([(70,13),(75,21),(80,30)],H[0],on=c);a.line([(59,20),(60,26)],H[4],on=c)
def eye(a,x,y,e='rest'):
    """amber, out of the corner of it at you"""
    b=a.part([(x-9,y-.6,1),(x-4,y-5.4),(x+2,y-6),(x+7.4,y-3,1),(x+8.4,y+1.4),(x+4,y+5.6),(x-3,y+6),(x-7.6,y+3.4)],E_[2],[(a.ell(x-2,y+3,5.6,3),E_[3]),(box(x-10,y-8,x+10,y-2.4),E_[1]),([(x+5,y-6,1),(x+10,y-6,1),(x+10,y+7,1),(x+3,y+7,1)],E_[1])])
    a.part(a.ell(x-1.4,y+.4,3.2,3.4)&b,'#120a14',ol=None);a.put('#ffffff',(int(x-3),int(y-1)),(int(x-2),int(y-1)),(int(x-3),int(y)))
    # a heavy lid, then a hard brow that slants down to the bill
    a.part([(x-11.4,y-2.4,1),(x-6,y-8),(x+2,y-8.6),(x+10.4,y-3,1),(x+9.4,y-.4,1),(x+2,y-3),(x-4,y-3),(x-9.6,y-.2,1)],N[3],[([(x-12,y-10,1),(x+5,y-10,1),(x-1,y-6),(x-10,y-3,1)],N[4])])
    a.part([(x-8,y-10.6,1),(x-1,y-12.4),(x+6,y-9.6),(x+13,y-4,1),(x+12,y-2.4,1),(x+5,y-6.6),(x-2,y-9)],N[0],ol=None)
    a.line([(x-8,y+6.6),(x-3,y+8.6),(x+3,y+8.2)],N[2])
def head(a,rot=2):
    a.turn(rot,62,50)
    casque(a)
    # skull: pale blue, the cheek runs into the neck
    h=a.part([(41,42),(44,36),(54,33),(68,32.6),(82,33),(93,37,1),(97,44),(95,53),(88,59),(76,62),(62,63),(50,61),(43,54)],N[3],[([(38,30,1),(70,30,1),(58,38),(50,46),(48,62,1),(38,62,1)],N[4]),([(40,52,1),(56,55),(74,56),(92,50),(100,46,1),(100,66,1),(40,66,1)],N[2]),([(44,58,1),(62,60),(80,59),(96,52,1),(98,68,1),(44,68,1)],N[1])])
    # ear: a dark hole with a few bristles
    a.part(a.ell(52,51,2.9,3.1),N[1],[(a.ell(52.4,51.4,1.7,1.9),N[0])],ol=None)
    for q in([(46,57),(44,61)],[(49,59),(48,63)],[(53,46.4),(54,44)]): a.line(q,Q[1],on=h)
    # the bill: long, black, a hook to it, the corner turned down
    a.part([(80,48,1),(104,50,1),(118,56,1),(112,66,1),(96,62),(80,55,1)],'#4a0c24',ol=None)
    a.part([(81,52.6,1),(92,56),(102,60.4),(110,65.4),(114,70.4,1),(107,70.4),(97,67.4),(88,62.6),(81,57.4,1)],K[1],[([(82,52,1),(97,57.4,1),(112,68,1),(101,64.4),(88,58)],K[2])])
    a.line([(118,66),(119.6,71),(123,76)],B_);a.part([(121,73.6,1),(126,71),(132,72.6),(136,77,1),(129,78.4),(124,77)],'#3f8a48',[([(120,73,1),(127,70,1),(134,74,1),(127,74.6)],'#74b85a')])
    a.part(a.ell(116,61.4,7.4,7.2),'#3468e8',[(a.ell(113.8,59,5,4.8),'#6aa4ff'),(a.mask([(119,54,1),(125,54,1),(125,70,1),(112,70,1),(119,66)]),'#1e36a0'),(a.ell(112.4,57.6,1.7,1.5),'#e4f2ff')],ol=L)
    a.part([(81,41.4,1),(88,38.6),(97,39.4),(108,43),(117,47.4),(122.6,53),(123.4,58.6,1),(119.4,56.4),(112,54.6),(103,53.8),(92,53),(82,51.4,1)],K[2],[([(81,37,1),(98,37,1),(111,42),(123,51,1),(113,48),(101,44.6),(88,43)],K[3]),([(82,47.6,1),(98,49.8),(112,52),(124,58,1),(124,62,1),(82,58,1)],K[1])])
    a.part([(96,45.4,1),(100,44),(104.6,46,1),(101.4,47.6,1)],K[0],ol=None)
    a.line([(76,56.4),(79,53),(83,51.6)],L,on=h);a.line([(83,51.4),(90,54)],'#4a0c24');a.line([(75,58.6),(77,60)],N[0],on=h)
    eye(a,71,44.4)
    a.tf=None
FL=[".....LLLLL.......",
"....LbbaaaL.LLL..",
"....LbaaaacLbbaL.",
".LLLLaaaacLbaaaaL",
"LbbaaLaacdLaaaacL",
"LbaaaaLcdyLaaccL.",
"LaaaaccdddyLccL..",
".LaaccdddddyLLL..",
"..LLLLcdddcLbaaL.",
".LbaaaLddcLbaaaaL",
"LbaaaacLLLaaaaacL",
"LaaaaccLbaLaaaccL",
"LaaaccLbaaaLcccL.",
".LcccL.LaaacLLL..",
"..LLL..LaaccL....",
"........LLLL....."]
def flower(a,x,y): a.stamp_raw(x,y,FL,{'L':L,'a':'#f0507c','b':'#ff9cb4','c':'#b82a5c','d':'#7a1240','y':G[3]})
def rest():
    a=Art(138,132);coat(a);neck(a);pearls(a);wattles(a);head(a);flower(a,34,27);return a
if __name__=='__main__':
    import lou
    S_=Image.new('RGB',(138*7+136*7,132*7),'#3a2c50');S_.paste(img(rest(),7,'#24343a'),(0,0));S_.paste(img(lou.rest(1),7,'#3a2c50'),(138*7,0));S_.save('bev-big.png')
