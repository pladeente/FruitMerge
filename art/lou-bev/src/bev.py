"""Big Bev, the southern cassowary: her portrait, 136x114, back to front. Second look (1 Jan): built like the other four, a hunched bust at three quarters, a sly grin, two hands that want their dinner"""
import math
from base import *
Q=['#14101f','#2a2440','#443a5e','#6a5c84','#9a8cae']    # her feathers, worn as a fur coat
N=['#1a2650','#2c4a86','#4678b0','#78aaca','#b4d4d8']    # bare skin: dusty blue
R=['#3c0a1c','#7c1c30','#b83a3e','#e06c58','#f6a888']    # wattles, nape
H=['#3a2c2c','#64503f','#94795a','#c4a87e','#e8d6ac']    # the casque, horn
K=['#1a1626','#332c42','#544a62','#82768c','#b0a6b0']    # bill
G=['#7a4210','#c8860f','#f2bd2c','#ffe680','#fffbd8']
A=['#3a3440','#625866','#8c8086','#b8aca8','#dcd4c4']    # scaly hands
W=['#7a7096','#b4acc8','#dcd6e6','#faf6fc']              # cloth, napkin
E_=['#6a2408','#c06a14','#eca63a','#ffdc84']
M_=['#3c0a1c','#6a1428','#c8404e','#ee7a78']
GR=['#1c4a3c','#2f7454','#5ea470']                       # the check of the cloth
def strokes(a,on,c,*P):
    for q in P: a.line(q,c,on=on)
def lock(a,x,y,l,lean,w,c,cl=None):
    """one long loose feather, hanging to a point, lit along its left edge"""
    tx,ty=x+lean,y+l
    m=a.part([(x,y-6,1),(x-w,y+1),(x-w*.9+lean*.3,y+l*.45),(tx,ty,1),(x+w*.9+lean*.5,y+l*.5),(x+w,y+1)],Q[c],ol=Q[0],cut=cl)
    a.line([(x-w*.5,y-1),(x-w*.5+lean*.35,y+l*.45),(tx-.4,ty-3)],Q[min(4,c+1)],on=m)
def coat(a):
    """long loose feathers, worn like an old fur coat: huge round shoulders, a bald patch"""
    a.part([(44,68),(30,70),(18,77),(10,88),(7,100),(8,115,1),(128,115,1),(128,100),(124,88),(115,78),(103,71),(88,67)],Q[1])
    for r,(y0,n,half) in enumerate(((104,14,58),(96,13,57),(88,12,54),(80,10,46),(73,8,33))):
        for i in range(n):
            t=(i+(.5 if r%2 else 0))/(n-1)*2-1
            if abs(t)>1.02: continue
            x=67+t*half;y=y0+t*t*[10,9,9,8,5][r];sh=3 if t<-.2 else 2 if t<.7 else 1;lock(a,x,y,18+(i*7+r*3)%5,t*8,4.5,sh)
    strokes(a,None,A[1],[(104,88),(107,91)],[(106,85),(110,89)])
def neck(a):
    n=a.part([(45,58),(42,66),(43,76),(50,84,1),(66,88),(84,84,1),(90,76),(90,66),(88,58)],N[1],[([(40,56,1),(58,56,1),(56,72),(60,90,1),(40,90,1)],N[2]),([(80,56,1),(94,56,1),(94,90,1),(76,90,1)],N[0])])
    a.part([(38,56,1),(48,56,1),(46,68),(50,86,1),(38,86,1)],R[2],[([(38,56,1),(44,56,1),(42,70),(45,86,1),(38,86,1)],R[3])],ol=None,cut=~n)
    strokes(a,n,R[1],[(43,68),(47,70)],[(43,75),(48,78)])
def bib(a):
    """a tea towel tucked in under the wattles: gingham, and not its first meal"""
    b=a.part([(47,79,1),(56,84),(68,86),(80,84),(88,78,1),(95,84,1),(91,92),(92,104),(90,115,1),(46,115,1),(45,104),(44,92),(40,85,1)],W[2],[([(38,76,1),(56,80,1),(54,98),(56,116,1),(40,116,1)],W[3]),([(82,78,1),(98,80,1),(96,116,1),(80,116,1),(83,96)],W[1])])
    yy,xx=np.mgrid[0:a.h,0:a.w];u=(xx+yy//9)%10<4;v=(yy+((xx-68)//11)**2//2)%10<4
    light=np.isin(a.g,[W[3]]);dark=np.isin(a.g,[W[1]])
    for m,c in((u^v,('#f0b0a0','#dc8c84','#b06c7c')),(u&v,('#dc6454','#c04448','#8c3048'))):
        a.g[b&m&light]=c[0];a.g[b&m&~light&~dark]=c[1];a.g[b&m&dark]=c[2]
    a.part([(58,97),(62,95),(66,97),(65.4,101),(63,103),(61.6,107,1),(60,102),(57,101)],'#4a3a7c',[([(56,94,1),(62,94,1),(61,99),(57,101,1)],'#7468a8')],ol=None,cut=~b)
    strokes(a,b,W[0],[(52,88),(53,96)],[(84,90),(82,98)],[(72,106),(74,112)])
def wattles(a,sw=0,sp=0,dy=0):
    """two, long, from under her bill, over the towel"""
    for k in(1,0):
        X=lambda P:[(p[0]+(13+sp if k else -sp)+sw*max(0,p[1]-70)/30,p[1]-(2 if k else 0)+dy)+tuple(p[2:]) for p in P]
        w=a.part(X([(57,70,1),(65,71,1),(65.6,78),(64.6,84),(67,91),(66,97.4),(62,100),(57.4,97.6),(56,91),(58,84),(56.4,77)]),R[2] if not k else R[1],[(X([(52,68,1),(60,68,1),(59.4,78),(61,85),(59,93),(59.4,101,1),(52,101,1)]),R[3] if not k else R[2]),(X([(63.4,68,1),(70,68,1),(70,101,1),(62,101,1),(64,91),(62,84)]),R[1] if not k else R[0])])
        strokes(a,w,R[1] if not k else R[0],X([(57,78),(60,79.4),(64,78.6)]),X([(58,85),(61,86.4),(64,85.6)]),X([(57,91.6),(61,93),(65,92)]))
        if not k: a.line(X([(58.4,90),(58.6,95)]),R[4],on=w)
def pearls(a):
    c=curve([(43,76),(48,83),(57,88),(68,90),(79,88),(89,80)],False,20);P=[]
    for q in c:
        if not P or (q[0]-P[-1][0])**2+(q[1]-P[-1][1])**2>=27: P.append(q)
    for x,y in P:
        x,y=a.at(x,y);a.stamp_raw(int(x)-2,int(y)-2,[".LLL.","LWwpL","LwwpL","LppqL",".LLL."],{'L':L,'W':'#ffffff','w':'#f0e6e0','p':'#cbbccc','q':'#94809c'})
def casque(a):
    """tall, a hen's is taller than his: a blade of horn swept back, grooved, pieces out of its edge"""
    c=a.part([(50,37,1),(46,30),(42.6,21),(42.4,12),(45.4,6,1),(47.6,6.6,1),(49.4,3.4),(56,1.2),(63,3),(69,7.4,1),(70.6,10.6,1),(74.4,12,1),(79,19),(83,27),(87,35.4,1),(83.6,38.6),(79,41),(76,46.6),(71,46.6),(66.6,42),(60,39),(53,38)],H[2],[([(38,40,1),(38,0,1),(56,-1,1),(52,10),(55,24),(63,36),(70,48,1),(38,48,1)],H[3]),([(63,2,1),(88,8,1),(90,40,1),(76,50,1),(76,36),(73,26),(68,14)],H[1])])
    strokes(a,c,H[4],[(45,20),(44.8,12),(48,7.6)],[(46,24),(48,30)],[(51,5),(55,3.4)]);strokes(a,c,H[1],[(51,10),(51.4,20),(55,32)],[(57,5),(58,16),(62,28),(68,38)],[(47,16),(48,22)],[(64,12),(67,24),(71,34)]);strokes(a,c,H[0],[(70,14),(75,24),(78,33)],[(63,6),(66,12)],[(67,26),(69,34)])
    strokes(a,c,H[3],[(63,18),(65,26),(66,34)])
FL=["....LLL.LLL....","...LbbaLbaaL...","...LbaaLaacL...",".LLLaaacaacLLL.","LbbaLaadaaLbaaL","LbaaaaddcaaaacL","LaaaccdydccaccL",".LLLcddyyddLLL.","..LbaaddddaaL..",".LbaaaLcLaaaaL.",".LaaacL.LaaacL.",".LaccL...LaccL.","..LLL.....LLL.."]
def flower(a,x,y):
    x,y=a.at(x,y);a.stamp_raw(int(x),int(y),FL,{'L':L,'a':'#e8a03c','b':'#ffd070','c':'#b86a24','d':'#8c2a30','y':G[3]})
NEAR=["...............","...............","...LLLLLL......","..LUUUUUuLLL...","..LUuuuuuuuuLLL","..LLLLLLLLLLLLL","..LooIkkkIoowL.","...LoIkgkIowsL.","....LLoIIosLL..","......LLLLL...."]
FAR=["........","........",".LLLLLL.","LUuuuvL.","LLLLLLL.","LoIkkoL.",".LoIksL.","..LLLL.."]
EY={'rest':(NEAR,FAR),
'blink':(["...............","...............","...LLLLLL......","..LUUUUUuLLL...","..LUuuuuuuuuLLL","..LUuuuuuuuuvL.","...Luuuuuuuvv L","...LLuuuuuvLL..",".....LLLLLL....","..............."],["........","........",".LLLLLL.","LUuuuvL.","LUuuuvL.","LuuuvvL.",".LLLLL..","........"]),
'happy':(["...............","...............","...LLLLLL......","..LUUUUUuLLL...","..LUuuuuuuuuLL.","..LuuuLLLLuuvL.","..LuLLvvvvLLvL.","...LvvvvvvvvL..","....LLLLLLLL...","..............."],["........","........",".LLLLLL.","LUuuuvL.","LuLLLvL.","LLvvvLL.",".LLLLL..","........"]),
'left':(["...............","...............","...LLLLLL......","..LUUUUUuLLL...","..LUuuuuuuuuLLL","..LLLLLLLLLLLLL","..LIkkkIooowL..","...LkgkIooIsL..","....LLoIIosLL..","......LLLLL...."],["........","........",".LLLLLL.","LUuuuvL.","LLLLLLL.","LkkIooL.",".LkIosL.","..LLLL.."]),
'right':(["...............","...............","...LLLLLL......","..LUUUUUuLLL...","..LUuuuuuuuuLLL","..LLLLLLLLLLLLL","..LooooIkkkwL..","...LoooIkgksL..","....LLoIkksLL..","......LLLLL...."],["........","........",".LLLLLL.","LUuuuvL.","LLLLLLL.","LooIkkL.",".LoIkgL.","..LLLL.."]),
'wide':(["...............","....LLLLL......","..LLooooo LL...",".LooooooooowL..",".LoooIkkIoooL..",".LooIkkkkIooL..",".LooIkgkkIosL..","..LooIkkIosL...","...LLoooosL....",".....LLLLL....."],["........",".LLLLL..","LooooowL","LoIkIooL","LoIkgIsL","LooIIosL",".LoossL.","..LLLL.."]),
'up':(["...............","....LLLLL......","..LLooIkkILL...",".LoooIkkgkowL..",".LooooIkkIooL..",".LooooooooooL..",".LoooooooossL..","..LoooooossL...","...LLooosLL....",".....LLLLL....."],["........",".LLLLL..","LoIkkIwL","LoIkgIoL","LooIIooL","LooooosL",".LoossL.","..LLLL.."])}
E1={'L':L,'U':N[4],'u':N[3],'v':N[2],'o':E_[2],'I':E_[1],'w':E_[3],'s':E_[1],'k':'#0c0a18','g':'#ffffff'}
BJ={'a':9,'o':5,'shut':-5,'frown':-5,'up':15,'grin':2}
def head(a,rot=0,dx=0,dy=0,m='rest',e='rest'):
    a.turn(rot,66,56,dx,dy);q_=BJ.get(m,0);dr=lambda P:[(p[0]-(max(q_,0)*max(0,p[0]-46)/55*.16),p[1]+(q_*max(0,p[0]-46)/55 if q_>0 else q_))+tuple(p[2:]) for p in P]
    h=a.part([(43,31),(38.6,38),(37,45),(34,49,1),(37,51),(35,57,1),(39.6,58.6),(41,65,1),(46.6,65.6),(51,71,1),(60,73.6),(72,74),(83,72,1),(90,66),(94,58,1),(95,50),(94.6,43),(91,38),(84,36),(66,30)],N[2],
      [([(30,28,1),(60,28,1),(53,38),(46,46),(44,56),(46,68,1),(30,68,1)],N[3]),([(88,28,1),(99,28,1),(99,76,1),(86,76,1),(90,60),(91,44)],N[1])])
    a.part([(38,64,1),(48,66),(60,70),(74,70.6),(88,66,1),(90,78,1),(38,78,1)],N[1],ol=None,cut=~h)
    strokes(a,h,N[1],[(40,47),(43,49)],[(39,54),(42,55.6)],[(43,61),(46,62.4)],[(47,45.6),(44,47)]);strokes(a,h,Q[1],[(40,42),(38,44)],[(42,58),(40,61)],[(46,65),(45,68)]);a.put(N[4],(44,40),(47,42),(42,51))
    # ear: a hole, a few bristles over it
    a.part(a.ell(43,53.4,1.7,1.9),N[0],ol=N[1])
    o=a.ell(41.4,60.4,3.6,4)&~a.ell(41.4,60.2,2.1,2.5);a.g[grow(o)&~o&a.ell(41.4,60.4,5,5.4)]=L;a.g[o]=G[2];yy=np.mgrid[0:a.h,0:a.w][0];a.g[o&(yy<59)]=G[3]
    # the grin: from up the near cheek right along under the bill, the bottom half of the bill slung under it
    if m in('shut','frown'): a.part([(52,58),(66,60),(92,60),(100,61.6,1)]+dr([(94,73),(82,76.6),(66,76),(55,71.6)]),'#1a1020',ol=None)
    d=a.part(dr([(46,57,1),(50,64),(58,69.6),(70,72.6),(83,72),(94,68.6),(101,64.4,1),(99,70),(91,76.6),(78,79.4),(64,78.6),(54,74),(47.6,66)]),K[2],[(dr([(44,56,1),(52,64),(62,72),(66,80,1),(46,78,1)]),K[3]),(dr([(82,70,1),(104,60,1),(100,80,1),(80,82,1)]),K[1]),(dr([(50,72,1),(62,76.6),(78,77.6),(92,73,1),(92,82,1),(50,82,1)]),K[1])])
    if m in('shut','frown'):
        g=None;a.part([(50,57.4),(58,61),(66,62.4),(80,62.6),(92,61),(101,61.6,1)]+dr([(95,67.4),(84,70.6),(70,70.8),(58,67.6)]),'#1a1020',ol=None)
        if m=='shut': a.line([(44,52),(49,58.6),(57,63.4),(68,66)],L);a.line([(42.6,55),(42.4,51),(45.6,48.8)],N[0],on=h)
        else: a.line([(47,65),(50,61.6),(56,61.4),(68,65)],L);a.line([(43.6,66),(44.6,61.6),(48,59)],N[0],on=h)
    else:
        g=a.part([(44.6,51.6,1),(49,57.4),(56,61),(66,63),(80,63),(92,61.6),(101,62,1)]+dr([(95,67.4),(84,70.6),(70,70.8),(58,67.6),(50,62)]),M_[0],ol=L)
        a.part(dr([(58,67.6),(65,65.4),(75,66.4),(84,65.6),(90,67.6,1),(80,72,1),(62,71,1)]),M_[2],[(dr([(56,64,1),(72,64,1),(70,67.6),(60,70,1)]),M_[3])],ol=None,cut=~g)
        a.line([(42.6,55),(42.4,51),(45.6,48.8)],N[0],on=h)
    # the top half: broad between the eyes, hooked, ridged, chipped
    u=a.part([(66,46,1),(72,45),(80,45.4,1),(87,47.6),(95,51.6),(102,56.6),(106.4,63),(106,70.4,1),(101.6,66),(95,63.4,1),(92.6,65,1),(90.4,63,1),(80,63.6),(68,63),(60.4,60),(58.4,55.4),(61,50)],K[2],[
      ([(56,44,1),(74,44,1),(70,51),(68,57),(68,65,1),(56,65,1)],K[3]),([(63,49.6),(67,46.6,1),(71,46,1),(67.4,51),(63.6,56,1),(61.6,54,1)],K[4]),([(88,46,1),(110,52,1),(110,72,1),(98,67,1),(97,60),(91,53)],K[1]),([(56,59,1),(70,61),(86,61),(98,61),(107,67,1),(107,72,1),(56,69,1)],K[1])])
    strokes(a,u,K[1],[(78,48),(79,53),(78.6,57)],[(70,58),(74,58.8)]);strokes(a,u,K[3],[(84,49.6),(90,53),(95,58)],[(100,58),(103,62)])
    a.part([(70.6,53.4,1),(73.4,51),(76.4,52,1),(74.4,54.8,1)],K[0],ol=None);a.part([(86.6,53,1),(88.4,51.6),(91,53.8,1),(89,55,1)],K[0],ol=None)
    # rare as hen's teeth: she has three, one of them gold
    for q,c in(() if g is None and m=='frown' else (([(64,62.8,1),(69,63.2,1),(68.4,67.4,1),(64.8,67,1)],[G[1],G[2],G[3]]),) if g is None else (([(53,59.6,1),(57.4,61.6,1),(56.4,66,1),(53.6,64,1)],T_),([(64,62.8,1),(69,63.2,1),(68.6,68.6,1),(64.6,68,1)],[G[1],G[2],G[3]]),([(84,62.8,1),(88,62.2,1),(87,67,1),(84.6,67,1)],T_))):
        x1=q[1][0];a.part(q,c[2],[([(x1-1.6,50,1),(x1+2,50,1),(x1+2,80,1),(x1-1.6,80,1)],c[1])],ol=L)
    casque(a)
    # a hard brow over each eye, folds of bare skin
    a.part([(41,38,1),(46,35.4),(54,36.6),(61,40),(63.6,44,1),(56,41.6),(48,40),(42,42,1)],N[3],[([(40,34,1),(55,34,1),(50,37.6),(41,40.6,1)],N[4])],ol=L);a.part([(85,42,1),(89,38),(95,37,1),(97,39.6,1),(91,41.4),(86.6,45,1)],N[2],[([(84,38,1),(98,36,1),(91,39.6),(85,43,1)],N[3])],ol=L)
    a.stamp(46,39,EY[e][0],E1);a.stamp(87,39,EY[e][1],E1);strokes(a,h,N[1],[(47,49),(52,50.6),(57,49)]);strokes(a,h,N[0],[(49,52.4),(53,53)])
    flower(a,35,21)
    a.tf=None
T_=['#a8905c','#dcc88c','#fff2c8']
def table(a):
    """a cafe table with a checked cloth"""
    m=a.part([(5,103,1),(131,103,1),(134,112,1),(134,122,1),(2,122,1),(2,112,1)],W[2]);yy,xx=np.mgrid[0:a.h,0:a.w];k=(xx-68)*(1-(yy-103)*.012)+200;u=k%16<8;v=(yy-103)%8<4
    a.g[m&(u^v)]=GR[2];a.g[m&u&v]=GR[1];a.g[m&(xx<30)&~u&~v]=W[3];a.g[m&(xx>104)&~u&~v]=W[1];a.g[m&(xx>104)&(u^v)]=GR[1];a.g[m&(xx>104)&u&v]=GR[0];a.g[m&(yy==103)]=W[3]
def cutlery(a,x,y0,y1,kind):
    S=['#4c5470','#7c88a0','#b0bccc','#eef4f4']
    a.part([(x-1.6,y0+14,1),(x+1.6,y0+14,1),(x+2.2,y1,1),(x-2.2,y1,1)],S[2],[(box(x-3,y0,x-.5,y1+2),S[3]),(box(x+.8,y0,x+3,y1+2),S[1])])
    if kind=='fork':
        m=a.part([(x-5.6,y0,1),(x-3.4,y0,1),(x-3,y0+8,1),(x-1.4,y0+8,1),(x-1.2,y0,1),(x+1.2,y0,1),(x+1.4,y0+8,1),(x+3,y0+8,1),(x+3.4,y0,1),(x+5.6,y0,1),(x+5.4,y0+10),(x+2,y0+15,1),(x-2,y0+15,1),(x-5.4,y0+10)],S[2],[(box(x-7,y0-1,x-2.6,y0+17),S[3]),(box(x+2.4,y0-1,x+7,y0+17),S[1])])
    else: a.part([(x-2,y0+18,1),(x-3,y0+6),(x-1,y0-3),(x+2.6,y0-7,1),(x+3,y0+8),(x+2,y0+18,1)],S[2],[([(x-5,y0+20,1),(x-5,y0-8,1),(x+1,y0-6,1),(x-1,y0+4),(x-.6,y0+20,1)],S[3])])
def fruit(a,x,y,r=8.6):
    """a blue quandong, what her kind live on, run through"""
    a.part(a.ell(x,y,r,r*.96),'#3a5cae',[(a.ell(x-2,y-2,r*.74,r*.7),'#6a92d8'),(a.mask([(x+3,y-10,1),(x+12,y-10,1),(x+12,y+12,1),(x-4,y+12,1),(x+3,y+4)]),'#26397c'),(a.ell(x-3.4,y-3.8,2,1.6),'#cfe2f6')]);a.put('#26397c',(int(x-1),int(y+3)),(int(x-4),int(y+2)))
    a.part([(x+1,y-r+1,1),(x+4,y-r-3),(x+11,y-r-3.6,1),(x+7,y-r+.6)],'#3a6b4a',[([(x+1,y-r,1),(x+5,y-r-4),(x+12,y-r-4,1),(x+6,y-r-1)],'#7ea860')])
def fist(a,x,y,far=0):
    """a scaly fist round the handle: three thick toes laid across it, each with its claw, and the thumb over the top two"""
    c=A if not far else [A[0],A[0],A[1],A[2],A[3]];s=-1 if far else 1;X=lambda P:[(x+p[0]*s,y+p[1])+tuple(p[2:]) for p in P];li,da=(c[3],c[1]) if s>0 else (c[1],c[3]);CL='#1c1424';CH='#9a8c9c'
    a.part(X([(-9.6,2),(-10.4,-4),(-6,-9),(-1,-11),(4,-11),(6,-5),(4.6,3),(-3,5)]),c[2],[(X([(-14,-16,1),(-3,-16,1),(-6,-7),(-8.4,5,1),(-14,5,1)]),li),(X([(2,-16,1),(9,-16,1),(9,6,1),(0,6,1),(3.4,-4)]),da)])
    for k,yy in enumerate((-10.4,-4.6,1.2)):
        # the claw first, hooked down off the end of the toe
        a.part(X([(6,yy-2,1),(9.4,yy-1.6),(12,yy+.8),(12.4,yy+3.8,1),(9,yy+2.4),(6,yy+2.4,1)]),'#54465c',[(X([(6,yy-3,1),(13,yy-3,1),(12,yy+.9,1),(6,yy-.1,1)]),'#a898aa')])
        a.part(limb(a,x-4*s,y+yy,x+5*s,y+yy+.5,3,2.8),c[2],[(limb(a,x-4*s-.6,y+yy-1.5,x+5*s-.6,y+yy-1,1.1,1),c[3] if not far else c[2]),(limb(a,x-4*s,y+yy+1.9,x+5*s,y+yy+2.4,.8,.8),c[1])])
    a.part(box(min(x-.6*s,x+3.4*s),y-1.8,max(x-.6*s,x+3.4*s),y+3.8),G[2],[(box(min(x-.6*s,x+3.4*s)-1,y-3,max(x-.6*s,x+3.4*s)+1,y+.4),G[3])])
    P=[(x-8.4*s,y+.6),(x-7.8*s,y-5.6),(x-2.6*s,y-9.6)];r=[3.6,3.4,2.8]
    a.part(X([(-2,-12,1),(1.4,-11.6),(4,-8.6,1),(3.6,-7.2,1),(-1,-7.6,1)]),'#54465c',[(X([(-2,-13,1),(2,-13,1),(4.6,-9,1),(-2,-10,1)]),'#a898aa')])
    a.part(tube(a,P,r),c[2],[(tube(a,P,r)&~tube(a,P,r,-.3,-.34,.96),c[1]),(tube(a,P,r,-.36,-.42,.36),c[3] if not far else c[2])])
def sleeve(a,far=0,up=0):
    """the arm in its feathers, elbow out on the table"""
    o=a.tf;a.tf=lambda x,y:(x,y+up*min(1,max(0,(y-74)/26)))
    s=-1 if far else 1;X=lambda q:q if not far else 136-q
    P=[(34,74),(22,78),(12,88),(5,100),(7,106.6,1),(22,109,1),(30,104),(37,95),(42,84)];a.part([(X(p[0]),p[1])+tuple(p[2:]) for p in P],Q[2 if not far else 1])
    # ragged rows, the top ones over the edge of her shoulder
    for i,(x,y,l,ln,c) in enumerate(((8,100,9,-4,3),(14,101,8,-3,3),(22,102,7,-3,2),(30,100,8,-3,2),(11,94,12,-6,3),(18,94,12,-5,3),(26,94,11,-4,2),(34,93,11,-4,1),(15,87,13,-7,3),(23,86,14,-6,3),(31,86,13,-4,2),(38,86,12,-3,1),(21,80,13,-7,3),(29,78,14,-5,3),(36,79,13,-3,2),(28,73,12,-6,3),(36,73,12,-4,3))): lock(a,X(x),y,l,ln*s,4.4,c if not far else max(1,c-1))
    a.tf=o
FX,FY=24,85          # her near fist, and the far one the same from the other side (FX2)
FX2=117
def elbow(x,y,far): return ((x-FX)*.25+15.4 if not far else (x-FX2)*.25+121.6),107+min(0,y-FY)*.5
def forearm(a,x,y,far,kind='knife'):
    """scaly, one shape from the elbow on the table to the wrist; the handle comes out below the fist; then the feathers round the elbow"""
    c=(A[1],A[2],A[3]) if not far else (A[0],A[1],A[2]);s=-1 if far else 1;ex,ey=elbow(x,y,far);P=[(ex,ey),(ex+(x-5*s-ex)*.45-.6*s,(ey+y)/2+3),(x-4*s,y+2)];m=arm(a,P,[7.6,6.6,5.8],c)
    q=path(P,[7.6,6.6,5.8]);N_=max(3,int((ey-y)/4.4))
    for i in range(1,N_):
        t=q[int(i*(len(q)-1)/N_)];u=min(len(q)-1,int(i*(len(q)-1)/N_)+1);dx,dy=q[u][0]-t[0]+1e-6,q[u][1]-t[1];l=math.hypot(dx,dy) or 1;nx,ny=-dy/l,dx/l;r=t[2]
        a.line([(t[0]-nx*r*.9,t[1]-ny*r*.9),(t[0]+dx/l*-1.6,t[1]-dy/l*1.6),(t[0]+nx*r*.9,t[1]+ny*r*.9)],c[0] if i%2 else A[0],on=m)
def elbows(a,x,y,far):
    """the feathers of the sleeve hang round the forearm where it comes out"""
    ex,ey=elbow(x,y,far);s=-1 if far else 1
    for dx,dy,l,ln,c in((-7.4,-1.4,8,-2.6,3),(7.4,-1.4,8,2.6,1),(-3.6,-.6,8.6,-1,2),(3.8,-.6,8.6,1.2,2),(0,-.8,9,.3,3)): lock(a,ex+dx*s,ey+dy,l,ln*s,4.2,c if not far else max(1,c-1))
def butt(a,x,y):
    """the end of the handle, under the little toe"""
    a.part([(x-2.2,y+1,1),(x+2.2,y+1,1),(x+2.8,y+10.6),(x,y+13.4),(x-2.8,y+10.6)],'#b0bccc',[(box(x-4,y,x-.7,y+14),'#eef4f4'),(box(x+1,y,x+4,y+14),'#7c88a0')])
def spoon(a,x,y,rot,kind,load,far=0,fh=0):
    """an arm from the elbow up, the fist, and a knife or a fork in it, turned about the fist. load: what is on the fork"""
    forearm(a,x,y,far);o=sub(a,rot,x,y)
    if kind=='knife': cutlery(a,x+2,y-30,y+2,'knife');butt(a,x+2,y)
    else:
        cutlery(a,x,y-38,y+2,'fork');butt(a,x-1,y)
        if load=='fruit': fruit(a,x,y-40)
    a.tf=o;fist(a,x,y,far);elbows(a,x,y,far)
def bulge(a,x,y,rx,ry,c=None):
    """something on its way down"""
    a.part(a.ell(x,y,rx,ry),N[1],[(a.ell(x-rx*.25,y-ry*.2,rx*.66,ry*.7),N[2]),(a.ell(x-rx*.4,y-ry*.45,rx*.26,ry*.24),N[3])],ol=N[0])
def chick(a,x,y,e='rest',bill=0,load=0,face=1):
    """one of the chicks, close: a cream head with brown stripes. x, y: the top of its head"""
    c=['#4a2618','#8a5428','#b47c40','#f2dcaa','#fff4d0'];X=lambda P:[(x+p[0]*face,y+p[1])+tuple(p[2:]) for p in P]
    b=a.part(X([(-9,20),(-13,28),(-14,44,1),(15,44,1),(14,28),(9,20)]),c[3],[(X([(6,18,1),(18,18,1),(18,46,1),(8,46,1)]),'#d0b080')])
    for q in([(-9,24),(-10,34),(-10,45)],[(-3,24),(-3.4,34),(-3,45)],[(4,24),(5,34),(5,45)],[(10,26),(11,34),(11,45)]):
        for d in(0,1): a.line(X([(p[0]+d,p[1]) for p in q]),c[1],on=b)
    h=a.part(X([(-10,13),(-9,5),(-3,.6),(4,.6),(10,5),(11.4,12),(8,19),(0,21.6),(-7,19)]),c[3],[(X([(5,0,1),(14,0,1),(14,24,1),(4,24,1),(9,12)]),'#d8ba88'),(X([(-9,2,1),(0,0,1),(-3,6),(-6,10,1),(-11,10,1)]),c[4])])
    for q in([(-5,2),(-8,8),(-8,15)],[(0,.6),(-2.4,5),(-3,8)],[(4,.8),(4,5)],[(8,4),(9,8)]):
        for d in(0,1): a.line(X([(p[0]+d,p[1]) for p in q]),c[1],on=h)
    # bill, wide at the root, a fringe of down over it
    if bill: a.part(X([(3,14,1),(16,15.6,1),(13,19.6),(5,18.6,1)]),K[1],[(X([(3,13,1),(17,14,1),(12,16.8),(4,16,1)]),'#a04858')])
    a.part(X([(2,9.6,1),(8,8.6),(15,11),(19,14.6,1),(13,15.6),(4,15.4,1)]),K[2],[(X([(2,9,1),(9,8,1),(16,11,1),(8,11.4),(3,12.6,1)]),K[3])]);a.put(K[0],(int(x+12*face),int(y+12)))
    for cx,r in((-2.4,3.1),(7.4,2.5)):
        cx=x+cx*face
        if e=='blink': a.line([(cx-r,y+9),(cx,y+10),(cx+r,y+9)],L)
        else:
            a.part(a.ell(cx,y+8.6,r,r+.2),'#140a14',ol=c[0]);d={'left':-1.2,'right':1}.get(e,-.6);a.put('#ffffff',(int(cx+d),int(y+7.4)))
    if load: fruit(a,x+21*face,y+15,6.4)
def rest(m='rest',e='rest',rot=0,dx=0,dy=0,sw=0,sp=0,n=(0,0,0),f=(0,0,0),load='fruit',sink=0,keep=0,bodyon=1,extra=None,mid=None,tab=0,cut=1):
    """n: the near fist moved and turned (x, y, deg), f: the far one. keep: the table stays as she goes down"""
    a=Art(136,114);b=Art(136,114) if sink else a
    if bodyon:
        coat(b);neck(b)
        if mid: mid(b)
        bib(b);pearls(b);wattles(b,sw,sp);head(b,rot,dx,dy,m,e)
        if keep: sleeve(b,0);sleeve(b,1)
    if keep and sink: over(a,b,0,sink)
    t=a if keep else b
    o=sub(t,0,0,0,0,tab);table(t);t.tf=o
    if bodyon and not keep:
        for (q,far) in((n,0),(f,1)):
            x,y=(FX2 if far else FX)+q[0],FY+q[1];sleeve(b,far,min(0,q[1])*.5);spoon(b,x,y,q[2],'fork' if far else 'knife',load if far else 0,far)
    if extra: extra(a if keep else b)
    if b is not a and not keep: over(a,b,0,sink)
    return a
