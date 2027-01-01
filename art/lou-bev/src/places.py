"""where they are met: Lou's dunny out the back of beyond, Bev's rainforest. 270x144, 12 spare cells every side"""
from base import *
import random
def bands(a,y0,Cs,hs):
    """flat bands of sky, one row of checker where two meet"""
    y=y0
    for i,(c,h) in enumerate(zip(Cs,hs)):
        a.g[y:y+h]=c
        if i:
            for r in(0,1): a.g[y+r,(r+np.arange(a.w))%2==0]=Cs[i-1]
        y+=h
# ---- Lou
Z=['#1c1238','#2e1a4c','#4c2660','#74346c','#a24a6c','#cc6a62','#e8946a']
def dunny(a,x,y,shut=0):
    """a corrugated iron dunny, its door open on a warm light. x, y: the left of its foot. 50 wide, 66 high"""
    T=['#2a2238','#453a54','#685a74','#94849a','#c4b4bc'];RU=['#5a2a2a','#8a4430']
    # the back wall seen past the front, the roof
    b=a.part([(x+50,y-54,1),(x+62,y-50,1),(x+62,y-3,1),(x+50,y,1)],T[1])
    for i in range(3,12,3): a.line([(x+50+i,y-54+i*.33),(x+50+i,y)],T[0],on=b,smooth=False)
    f=a.part([(x,y-54,1),(x+50,y-54,1),(x+50,y,1),(x,y,1)],T[2])
    for i in range(0,50,4): a.g[f&(np.mgrid[0:a.h,0:a.w][1]==x+i)]=T[3];a.g[f&(np.mgrid[0:a.h,0:a.w][1]==x+i+2)]=T[1]
    for q in([(x,y-8),(x+6,y-6),(x+10,y-3),(x+10,y+1,1),(x,y+1,1)],[(x+43,y-10,1),(x+50,y-16),(x+51,y+1,1),(x+42,y+1,1)],[(x+46,y-54,1),(x+51,y-54,1),(x+51,y-40,1)]): a.part(q,RU[1],[(q[:2]+[(q[1][0],y+2,1)],RU[0])],ol=None,cut=~f)
    if shut:
        o=a.part(box(x+9,y-46,x+33,y+1),'#3f8a84',[(box(x+9,y-46,x+14,y+2),'#62b4a4'),(box(x+29,y-46,x+34,y+2),'#2a5c64')])
        for q in(x+16,x+22,x+28): a.line([(q,y-45),(q,y)],'#2a5c64',on=o,smooth=False)
        for q in(y-40,y-8): a.part(box(x+9,q,x+33,q+3),'#4fa096',ol=None,cut=~o)
        a.part(a.ell(x+20,y-31,3.6,4.6)&~a.ell(x+22,y-32,3,3.8),'#ffd070',ol='#1c3c48');a.part(box(x+28,y-23,x+30,y-20),'#d4dce4');a.g[y-0:y+1,x+9:x+33]='#f0b04a';roof(a,x,y,T);return
    # the doorway, lit from inside
    d=a.part(box(x+9,y-46,x+33,y+1),'#f0b04a',[(box(x+9,y-46,x+33,y-38),'#c8742e'),(box(x+27,y-46,x+34,y+2),'#d68a36'),([(x+9,y-9,1),(x+33,y-9,1),(x+33,y+2,1),(x+9,y+2,1)],'#8a4a30')])
    a.line([(x+21,y-46),(x+21,y-42)],L,smooth=False);a.part(a.ell(x+21.4,y-39.6,2.6,2.6),'#fff6c4',[(a.ell(x+22,y-38.6,2,1.6),'#ffe07a')],ol='#8a4a1c')
    # the throne: cistern, chain, bowl, seat up
    W=['#8a7c9c','#c4bccc','#f2eef2'];a.part(box(x+14,y-35,x+28,y-27),W[1],[(box(x+14,y-35,x+20,y-27),W[2]),(box(x+14,y-29,x+28,y-27),W[0])]);a.line([(x+21,y-27),(x+21,y-17)],W[0],smooth=False);a.line([(x+27,y-27),(x+27,y-20)],'#8a4a1c',smooth=False);a.put('#c8362e',(x+27,y-19),(x+27,y-18))
    a.part(a.ell(x+21,y-16.4,6.2,6.4),'#8a4a28',[(a.ell(x+19.6,y-17.6,4.4,4.6),'#b8703c'),(a.ell(x+21,y-16,3.6,3.8),'#e8a048')]);a.part([(x+13.6,y-11,1),(x+28.4,y-11,1),(x+26,y-5),(x+24.4,y-1,1),(x+17.6,y-1,1),(x+16,y-5)],W[2],[([(x+22,y-12,1),(x+30,y-12,1),(x+27,y,1),(x+22,y,1)],W[1])]);a.part(a.ell(x+21,y-11,7.6,2),W[1],[(a.ell(x+21,y-10.6,5.6,1.2),'#4a3a5c')])
    # the door, open to us, a crescent cut in it
    o=a.part([(x+33.6,y-46,1),(x+45,y-49.6,1),(x+45,y+4,1),(x+33.6,y+1,1)],'#3f8a84',[([(x+33,y-50,1),(x+37,y-50,1),(x+37,y+5,1),(x+33,y+5,1)],'#62b4a4')]);a.line([(x+41,y-48),(x+41,y+3)],'#2a5c64',on=o,smooth=False)
    a.part(a.ell(x+39.4,y-36,3,4.2)&~a.ell(x+41,y-37,2.6,3.6),'#f0b04a',ol='#1c3c48')
    roof(a,x,y,T)
def roof(a,x,y,T):
    r=a.part([(x-5,y-53,1),(x-2,y-60,1),(x+52,y-60,1),(x+66,y-52,1),(x+54,y-52,1)],T[3],[([(x-5,y-55.4,1),(x+66,y-54,1),(x+66,y-50,1),(x-6,y-50,1)],T[1])])
    for i in range(0,60,5): a.line([(x+i,y-60),(x+i-3+i*.14,y-54)],T[2],on=r,smooth=False)
    a.part([(x+54,y-58,1),(x+57,y-58,1),(x+57,y-66,1),(x+54,y-66,1)],T[2],[(box(x+56,y-67,x+58,y-57),T[1])]);a.part(box(x+53,y-68,x+58,y-66),T[3])
def lou_place(hut=1):
    a=Art(270,144);R_=random.Random(9);bands(a,0,Z,[34,18,16,14,12,8,60])
    for _ in range(40):
        x,y=R_.randrange(270),R_.randrange(12,56);a.put('#a88cb8' if R_.random()<.7 else '#f4dcd0',(x,y))
    # far hills and a windmill
    a.part([(0,104,1),(24,98),(60,101),(96,95),(136,100),(180,96),(226,101),(270,96,1),(270,120,1),(0,120,1)],'#6a2c58',ol=None)
    a.part([(-2,110,1),(40,105),(100,108),(150,104),(210,108),(272,104,1),(272,124,1),(-2,124,1)],'#4c2050',ol=None)
    c='#32183e';x,y=250,70
    for s in(-1,1): a.line([(x,y),(x+s*7,110)],c,smooth=False)
    for i in(8,18,28): a.line([(x-i*.18,y+i),(x+i*.18+2,y+i+6)],c,smooth=False);a.line([(x+i*.18,y+i),(x-i*.18-2,y+i+6)],c,smooth=False)
    import math
    for k in range(10):
        t=k*math.pi/5+.2;a.line([(x+math.cos(t)*2.4,y+math.sin(t)*2.4),(x+math.cos(t)*9,y+math.sin(t)*9)],c,smooth=False);a.line([(x+math.cos(t+.16)*3,y+math.sin(t+.16)*3),(x+math.cos(t+.16)*9,y+math.sin(t+.16)*9)],c,smooth=False)
    a.part([(x+2,y-1,1),(x+15,y-5,1),(x+15,y+4,1),(x+2,y+1,1)],c,ol=None)
    # red earth
    G_=['#3c1434','#5c1f38','#86303a','#b04a3e'];a.part([(-2,116,1),(70,113),(150,115),(272,112,1),(272,146,1),(-2,146,1)],G_[2],[([(-2,128,1),(120,126),(272,130,1),(272,146,1),(-2,146,1)],G_[1])],ol=None)
    for _ in range(46):
        x,y=R_.randrange(270),R_.randrange(118,142);a.line([(x,y),(x+R_.choice((3,5,8)),y)],R_.choice((G_[1],G_[3],G_[0])) if y<128 else R_.choice((G_[0],G_[2])),smooth=False)
    # the light from the door on the ground, then the dunny
    yy,xx=np.mgrid[0:144,0:270];q=a.mask([(188,125,1),(212,125,1),(206,142,1),(166,142,1)]);e=grow(grow(q))&~q
    if hut: a.g[q]='#e08a48';a.g[e&((xx+yy)%2==0)]='#c8643e';dunny(a,178,125)
    def tuft(x,y,n=7,c=('#5a5a30','#8c8a3e','#c4b45a')):
        for i in range(n):
            t=(i/(n-1)-.5)*2;a.line([(x+t*3,y),(x+t*6,y-5-3*(1-abs(t))),(x+t*9,y-7-6*(1-abs(t))+abs(t)*4)],L);
        for i in range(n):
            t=(i/(n-1)-.5)*2;a.line([(x+t*3+1,y),(x+t*6+1,y-5-3*(1-abs(t))),(x+t*9+1,y-6-6*(1-abs(t))+abs(t)*4)],c[i%3])
    for x,y in((170,127),(246,129),(156,134),(226,138)): tuft(x,y)
    return a
# ---- Bev
V=['#06141c','#0c2428','#143a36','#1f5444','#34744e','#5a9a58']
def fan(a,x,y,r,deg,c,n=9,ol='#06141c'):
    """a fan palm leaf: wedges round a stalk, cut square at the end"""
    import math
    for i in range(n):
        t0=math.radians(deg-100+i*200/n);t1=math.radians(deg-100+(i+1)*200/n-2);tm=(t0+t1)/2
        m=a.part([(x,y,1),(x+math.cos(t0)*r,y+math.sin(t0)*r,1),(x+math.cos(tm)*r*.95,y+math.sin(tm)*r*.95,1),(x+math.cos(t1)*r,y+math.sin(t1)*r,1)],c[0] if i%2 else c[1],ol=ol)
        a.line([(x,y),(x+math.cos(tm)*r*.9,y+math.sin(tm)*r*.9)],c[2],on=m,smooth=False)
def chick(a,x,y,f=1):
    """striped brown and cream, as they are for their first months"""
    P=["....LLLL..","...LcbbkLL","...LbbbbYL","...LccbLL.","LLLLbbcL..","LcbbbccbL.","LbcccbbbL.","LbbbbcccL.",".LcccbbL..","..LLoLoL..","...LoLo...","...oo.oo.."]
    a.stamp_raw(x,y,[r[::f] for r in P],{'L':L,'c':'#f2dcaa','b':'#8a5428','k':'#120818','Y':'#d8a04a','o':'#a07c50'})
DAD=["......LLLL..........",
".....LhhhHL.........",
"....LhhhHHL.........",
"....LhhHHHLL........",
"....LccccccLLL......",
"....LcckeccKkkLL....",
"....LcccccnKKkkkL...",
"....LnccnnLLLLLL....",
"....rnnnnL..........",
"...LrnnnNrL.........",
"...LrrnnNrL.........",
"...LrrnnNrL.........",
"...LLrnnNrL.........",
"..LqqqnNNLL.........",
".LqqqqqqqqL.........",
"LqqpqqqqqqqL........",
"LqpqqpqqqoqqL.......",
"LqpqpqqqoqqoL.......",
"LqqpqqpqqoqoL.......",
"LpqqpqqqoqqoL.......",
"LpqqpqqqoqqoL.......",
".LpqqqqqoqoL........",
".LLqpqqoqqoL........",
"..LLqLqLqLL.........",
"....LgL.LgL.........",
"....LgL.LgL.........",
"....LgL.LgL.........",
"....LgL.LgL.........",
"....LggLLggL........",
"...LggggLggggL......",
"...LLLLLLLLLLL......"]
def dad(a,x,y):
    """her husband: in this family he sits on the eggs and minds the chicks. Smaller, a stub of a casque"""
    D={'L':L,'h':'#94795a','H':'#64503f','c':'#62b4f6','n':'#2f7ce4','N':'#1c46b0','k':'#120818','e':'#f09a2c','K':'#4c4458','r':'#dc3a3a','q':'#322a4a','p':'#50466e','o':'#1d1830','g':'#7a7468'}
    a.stamp_raw(x,y,[r[::-1] for r in DAD],D)
def bev_place(kin=1):
    a=Art(270,144);R_=random.Random(5);a.g[:]=V[1];yy,xx=np.mgrid[0:144,0:270]
    # light down through the canopy, a clearing behind
    a.part([(128,-2,1),(232,-2,1),(262,120,1),(110,120,1)],V[2],ol=None);a.part([(160,-2,1),(214,-2,1),(232,120,1),(138,120,1)],V[3],ol=None);a.part([(178,-2,1),(200,-2,1),(214,120,1),(158,120,1)],'#2c6a4c',ol=None)
    for p,q,c in((110,128,V[2]),): pass
    for x0,x1,c,o in((8,20,V[2],V[0]),(60,70,V[2],V[1]),(126,134,V[2],V[1]),(152,158,'#17443c',V[2]),(222,229,'#17443c',V[2])): a.part(box(x0,-2,x1,118),c,[(box(x0,-2,x0+2.6,118),V[3] if c==V[2] else '#2a6248')],ol=o)
    # a big buttressed tree on the right
    t=a.part([(238,-2,1),(262,-2,1),(262,70),(266,96),(272,120,1),(206,124,1),(224,112),(233,92),(238,60)],'#3a2c34',[([(238,-2,1),(244,-2,1),(244,60),(238,96),(218,122,1),(206,124,1),(224,110),(233,90)],'#5c4440'),([(254,-2,1),(273,-2,1),(273,124,1),(258,124,1),(256,80)],'#261c2a')],ol=V[0])
    a.line([(249,10),(248,60),(240,104),(232,122)],'#261c2a',on=t);a.line([(256,40),(256,90),(260,122)],'#1a1220',on=t)
    for x,y in((240,24),(246,44),(241,70),(236,92)): a.part([(x,y,1),(x+5,y-1),(x+6,y+2),(x+1,y+3)],'#4f8a4c',ol=None,cut=~t)
    # ferns and fan palms behind her
    for x,y,r,d,c in((26,44,34,-120,(V[2],V[3],V[1])),(128,18,30,60,(V[2],V[3],V[1])),(214,10,26,110,(V[3],V[4],V[2])),(146,92,26,-60,(V[3],V[4],V[2])),(10,104,32,-70,(V[3],V[4],V[2])),(262,20,26,160,(V[3],V[4],V[2]))): fan(a,x,y,r,d,c)
    # the floor
    a.part([(-2,120,1),(60,117),(140,119),(210,116),(272,119,1),(272,146,1),(-2,146,1)],'#2e2230',[([(-2,120,1),(272,118,1),(272,123,1),(150,124),(-2,124,1)],'#4a3438')],ol=V[0])
    for _ in range(50):
        x,y=R_.randrange(270),R_.randrange(122,142);a.part([(x,y,1),(x+2,y-1.4),(x+5,y,1),(x+2,y+1.2)],R_.choice(('#5c4440','#7a5440','#3c4a38','#1c1624')),ol=None)
    for x,y in((160,136),(236,132),(226,137),(152,128)): a.part(a.ell(x,y,2.6,2.5),'#3468e8',[(a.ell(x-.8,y-.9,1.2,1.1),'#9cc4ff')],ol=L)
    if kin: dad(a,206,97);chick(a,192,115);chick(a,178,117);chick(a,164,114)
    return a
def glow():
    """the light out of her door, on the ground"""
    a=Art(270,144);yy,xx=np.mgrid[0:144,0:270];q=a.mask([(188,125,1),(212,125,1),(206,142,1),(166,142,1)]);e=grow(grow(q))&~q;a.g[q]='#e08a48';a.g[e&((xx+yy)%2==0)]='#c8643e';return a
UX,UY={'lou':109,'bev':109},{'lou':7,'bev':9}         # the upright place is this part of the sideways one, and more ground under it
def upright(a,who):
    o=Art(161,306);x,y=UX[who],UY[who];h=144-y;o.g[:h]=a.g[y:,x:x+161];R_=random.Random(3)
    if who=='lou':
        C=['#3c1434','#5c1f38','#86303a','#4a1836'];o.g[h-4:]=C[1];o.part([(-2,196,1),(50,190),(110,197),(163,191,1),(163,308,1),(-2,308,1)],C[3],ol=None);o.part([(-2,250,1),(60,246),(120,252),(163,247,1),(163,308,1),(-2,308,1)],C[0],ol=None)
        for _ in range(70):
            px,py=R_.randrange(161),R_.randrange(h-6,300);o.line([(px,py),(px+R_.choice((3,5,8)),py)],C[2] if py<190 and R_.random()<.5 else C[0] if py<246 else C[3],smooth=False)
    else:
        o.g[h-3:]='#2e2230';o.part([(-2,200,1),(60,196),(120,202),(163,198,1),(163,308,1),(-2,308,1)],'#241a28',ol=None)
        for _ in range(60):
            px,py=R_.randrange(161),R_.randrange(h-4,300);o.part([(px,py,1),(px+2,py-1.4),(px+5,py,1),(px+2,py+1.2)],R_.choice(('#5c4440','#7a5440','#3c4a38','#1c1624')),ol=None)
    return o
