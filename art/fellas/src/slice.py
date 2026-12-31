from kit import *
from math import asin,sqrt,hypot,floor
P=dict(j='#0f3b3a',J='#1c6a3c',g='#3da23c',l='#8ed24c',L='#d8f48e',
 p='#a3b886',P='#dcecb8',o='#f8fade',
 a='#64123c',b='#a81c42',r='#e63a4a',s='#ff7264',t='#ffb79c',
 u='#48527a',U='#8290b6',S='#c0cde4',w='#eff5ff',
 y='#a65a1a',Y='#ffc436',z='#fff0a0')
NAME='sir-slice';RARE=1;SIZE=(80,54);HOLD=[(0,2),(1,2),(2,2),(3,2)]*2+[(4,1),(0,2),(1,2),(5,6),(0,2),(6,2),(7,2),(8,1),(9,2),(10,8),(11,4),(12,3)]
G='jJglL'
CX=39.5
def helm(f,cy,turn=0,dx=0,ry=9.6):
    """the melon helmet: stripes run pole to pole, turn swings them round"""
    cx=CX+dx;rx=13.2
    for y in range(int(cy-ry)-1,int(cy+ry)+2):
        for x in range(int(cx-rx)-1,int(cx+rx)+2):
            nx=(x-cx)/rx;ny=(y-cy)/ry;d=nx*nx+ny*ny
            if d>1: continue
            nz=sqrt(1-d);k=sqrt(max(1e-6,1-ny*ny));lon=asin(max(-1,min(1,nx/k)))+turn
            wob=0 if ny<-.6 else (.10 if int(y-cy+40)%4<2 else -.06)
            q=(lon/.62+.5)%1;st=abs(q-.5)<.2+wob*.8
            li=-.52*nx-.66*ny+.54*nz
            v=1 if li<.02 else 2 if li<.62 else 3
            if k<.62: st=False         # the pole is plain, stripes would crowd there
            if li>.9 and not st and nx<-.2: v=4
            if st: v=0 if li<.02 else 1
            if li<-.38: v=0
            f.m[x,y]=f.P[G[v]]
def cape(f,L,R,hem,top,ph,seeds):
    """L,R: the edges as (y,x) points, hem: (x,y) points of the bottom edge. The hem is rind: green, then pale, then flesh"""
    def at(p,v):
        for (a,b),(c,d) in zip(p,p[1:]):
            if a<=v<=c: return b+(d-b)*(v-a)/(c-a)
        return p[0][1] if v<p[0][0] else p[-1][1]
    for x in range(0,f.w):
        h=round(at(hem,x))
        for y in range(top,h+1):
            l,r=at(L,y),at(R,y)
            if not l<=x<=r: continue
            e=h-y;t=(x-l)/(r-l+.01);q=(t*5+ph)%1
            c=('g' if q<.6 else 'J') if e==0 else ('P' if q<.6 else 'p') if e==1 else 's' if q<.16 else 'r' if q<.62 else 'b' if q<.88 else 'a'
            f.m[x,y]=f.P[c]
    for x,y in seeds:
        for j in(0,1):
            if (x,y+j) in f.m: f.m[x,y+j]=K
def blade(f,x0,y0,x1,y1,w=1.5,ln=1):
    """a straight blade from the guard to the point: light edge, flat, dark edge"""
    n=hypot(x1-x0,y1-y0);ux,uy=(x1-x0)/n,(y1-y0)/n;px,py=-uy,ux
    if px+py*1.01>0: px,py=-px,-py          # px,py points to the light
    C={}
    for y in range(int(min(y0,y1))-3,int(max(y0,y1))+4):
        for x in range(int(min(x0,x1))-3,int(max(x0,x1))+4):
            t=(x-x0)*ux+(y-y0)*uy;d=(x-x0)*px+(y-y0)*py
            ww=w if t<n-3 else w*(n-t)/3
            if -.2<=t<=n and abs(d)<=ww+.05: C[x,y]='w' if d>.6 else 'S' if d>-.6 else 'U'
    if ln:
        for x,y in C:
            for a,b in((1,0),(-1,0),(0,1),(0,-1)):
                if (x+a,y+b) in f.m and (x+a,y+b) not in C: f.m[x+a,y+b]=K
    for q,c in C.items(): f.m[q]=f.P[c]
def limb(f,pts,w=2.1,C='wSUu',ln=1):
    """a steel arm through the points, lit on its upper left side"""
    D={}
    for (x0,y0),(x1,y1) in zip(pts,pts[1:]):
        n=hypot(x1-x0,y1-y0) or 1;ux,uy=(x1-x0)/n,(y1-y0)/n
        for y in range(int(min(y0,y1)-w)-1,int(max(y0,y1)+w)+2):
            for x in range(int(min(x0,x1)-w)-1,int(max(x0,x1)+w)+2):
                t=max(0,min(n,(x-x0)*ux+(y-y0)*uy));ax,ay=x-(x0+ux*t),y-(y0+uy*t)
                if hypot(ax,ay)<=w:
                    v=(ax*.6+ay*.8)/w;c=C[0] if v<-.55 else C[1] if v<.1 else C[2] if v<.62 else C[3]
                    if (x,y) not in D or C.index(c)<C.index(D[x,y]): D[x,y]=c
    if ln:
        for x,y in D:
            for a,b in((1,0),(-1,0),(0,1),(0,-1)):
                if (x+a,y+b) in f.m and (x+a,y+b) not in D: f.m[x+a,y+b]=K
    for q,c in D.items(): f.m[q]=f.P[c]
VISOR=['....wwSSSSSSSSUU....',
       '..wwSKSSKSSKSSKUUu..',
       '.wSSSKSSKSUKUUKUUUu.',
       'YzSSSKSUKUUKUUKUuuYy',
       'YYUUUUUUUUUUUUuuuuyy']
def opening(f,x,y):
    """where the slice is cut out of the melon: pale rind round red flesh, 20 wide 10 high"""
    f.st(x,y,['..PPPPPPPPPPPPPPPp..',
              '.PoossssrrrrrrrrPPp.',
              'PosssssrrrrrrrrrrbPp',
              'PossssrrrrrrrrrrrbPp',
              'PosssrrrrrrrrrrrbbPp',
              'PossrrrrrrrrrrrrbbPp',
              'PosrrrrrrrrrrrrbbbPp',
              'PPorrrrrrrrrrrbbbPpp',
              '.PPorrrrrrrrbbbbPpp.',
              '..pPPPPPPPPPPPPppp..'],1,n=20)
def head(f,dy,face,turn=0,dx=0,fdx=0,ry=11.6):
    helm(f,28.5+dy,turn,dx,ry)
    x=30+dx+fdx;y=28+dy
    opening(f,x,y)
    f.st(x,23+dy,VISOR,1,n=20)
    f.st(x+2,y+1,face,n=16)
PL={
 1:['........lll.....','.....lLLLllgg...','...lLLlgglgggJ..','..lLlglgggJggJJ.','.gLlggJJJJ.JgJJj','.glgJJ......JJJj','.gJJ.........Jj.','YzYy............'],
 2:['.......lLLll....','.....lLLlllggg..','...lLLlgglggJgJ.','..lLlglggJgggJJj','.gLlggJJJJ.JJJj.','.glgJJ..........','.gJJ............','YzYy............'],
 3:['................','......llll......','....lLLllggg....','...lLllgglgggJ..','..lLgglggJJggJJ.','.gLlgJJJ...JgJJj','.ggJJ.......JJJj','YzYy.........jj.'],
 4:['.......llll.....','.....lLLllgg....','...lLLlgglggJ...','..lLlglggJJggJ..','.gLlgJJJJ..JgJJ.','.glgJ.......JJJj','.gJJ........JJj.','YzYy.........j..'],
 'back':['................','................','....llLLll......','..lLLlllggggg...','.gLllgglggggJJJ.','.glggJJggJJJJJJj','.gJJ.......JJj..','YzYy............'],
 'up':['....lll.........','..lLLllg........','.lLLlgggJ.......','.lLlglggJJ......','.lLggJggJJj.....','.glgJ.JgJJj.....','.gJJ...JJJj.....','YzYy....jj......'],
 'high':['.....llll.......','...lLLlllg......','..lLLlgglggJ....','.lLLlglggJgJJ...','.lLlggJJggJJJj..','.glgJ...JgJJj...','.gJJ.....JJj....','YzYy............'],
 'swing':['..........lll...','.......lLLllgg..','....lLLllgglggJ.','..lLLlglggJggJJj','.gLlggggJJJ.JJj.','.glgJJJ.........','.gJJ............','YzYy............']}
FA=dict(
 idle=['................','..KKKK....KKKK..','...KKKK..KKKK...','..WWWW....WWWW..','..WKKW....WKKW..','..WKKW....WKKW..','..........K.....','......KKKK......'],
 blink=['................','..KKKK....KKKK..','...KKKK..KKKK...','..bbbb....bbbb..','..bbbb....bbbb..','..KKKK....KKKK..','..........K.....','......KKKK......'],
 look=['................','.KKKKK.....KKK..','.........KKKKKK.','..WWWW....WWWW..','..KKWW....KKWW..','..KKWW....KKWW..','................','.....KKKK.......'],
 grit=['................','.KKKK......KKKK.','..KKKKK..KKKKK..','..WWWWK..KWWWW..','..WWKK....WWKK..','..WWKK....WWKK..','......KKKKK.....','......KoKoK.....'],
 pull=['................','.KKKK......KKKK.','..KKKKK..KKKKK..','..WWWWK..KWWWW..','..WKKW....WKKW..','..WKKW....WKKW..','.....KKKKKK.....','.....KoKoKK.....'],
 yell=['................','.KKKK......KKKK.','..WWWW....WWWW..','..KKWW....KKWW..','..KKWW....KKWW..','.....KKKKKK.....','.....KaaaaK.....','......KbbK......'],
 solemn=['................','.KKK........KKK.','KKK..........KKK','................','.K..K......K..K.','..KK........KK..','................','.....KKKKKK.....'],
 proud=['................','.KKKK......KKKK.','................','.WWWW......WWWW.','.WKKW......WKKW.','.WKKW......WKKW.','....K......K....','.....KKKKKK.....'],
 happy=['................','..KKK......KKK..','................','...KK......KK...','..KKKK....KKKK..','..K..K....K..K..','.....KKKKKK.....','.....KooooK.....'],
 down=['................','..KKK......KKK..','................','..KKKK....KKKK..','..WWKK....WWKK..','..WWKK....WWKK..','.........K......','.....KKKK.......'])
CHEST=['...PooooooooooPPp...',
       '..PPooooooooooPPPp..',
       '..gPPPPooooPPPPpJJ..',
       '.llgJgPPPPPPpJggJJj.',
       '.llgJggKllKggJggJJj.',
       '.lggJggKggKggJgJJjj.',
       '..lgJggggggggJgJjj..',
       '..YYYYYzKKzYYYyyyy..',
       '..yYYYYzzYYYYYyyyy..',
       '..lgJgKlgggKJgJJjj..']
LEG=['.SSUUu.','.SSUUu.','.wSUUu.','YYYYyyy','wwSSUUu','wSSSUUu']
PAL=['.lLlJ..','lLlgJgJ','llgJggJ','PoPPPpp','.PPppp.']
PAR=['..gJgJ.','lgJggJj','lgJggJj','PPPpPpp','.PPppp.']
FIST=['.wwS.','wSSSU','SSUSU','.UUu.']
CHEST2=['...PooooooooooPPp...',   # breathing in: the plate rises and spreads
        '..PPooooooooooPPPp..',
        '.lgPPPooooooPPPPpJJ.',
        '.llgJPPPPPPPpgggJJj.',
        'lllgJggKllKggJggJJjj',
        'llggJggKggKggJgJJJjj',
        '.lggJgggggggggJgJJj.',
        '..YYYYYzKKzYYYyyyy..',
        '..yYYYYzzYYYYYyyyy..',
        '..lgJgKlgggKJgJJjj..']
BENT=['..SSUUu.','.wSUUu..','.YYYYyy.','wwSSUUu.','wSSSSUUu']
BENTR=['.SSUUu..','..wSUUu.','.YYYYyyy','.wwSSUUu','wwSSSUUu']
SPARK2=['...w...','...w...','..wzw..','wwzwzww','..wzw..','...w...','...w...']
def sheath(f,dy=0):
    limb(f,[(52,47.5+dy),(60,51)],1.5,'lgJj')
    f.st(59,50,['.Yy','YYy'],1)
def hilt(f,x,y):  # in the sheath: pommel, grip, guard
    f.st(x,y,['zY....Y.','YYrrb.Yy','.yarrbYy','....abYy','......y.'],1)
def guard(f,x,y,px,py,n=3.6):  # the gold bar across the blade
    limb(f,[(x-px*n,y-py*n),(x+px*n,y+py*n)],1.05,'zYYy')
def stand(f,dy,face,pl,hem,L,R,ph,sd,chest=CHEST,turn=0,fdx=0):
    cape(f,L,R,hem,39,ph,sd)
    sheath(f)
    f.st(32,47,LEG,1);f.st(41,47,LEG,1)
    f.st(30,38+dy,chest,1,n=20)
    limb(f,[(27,44+dy),(27,47)],1.9);f.st(25,46,FIST,1)
    hilt(f,43,42+dy)
    limb(f,[(52,43+dy),(52,45)],1.7);f.st(50,44+dy,FIST,1)
    f.st(24,39+dy,PAL,1);f.st(49,39+dy,PAR,1)
    f.st(37,13+dy,pl,0,n=16)
    head(f,dy,face,turn,0,fdx)
    f.st(37,13+dy,pl,1,n=16)
def done(f): return f.line().tidy(3,[(30,26,50,41),(58,47,64,53)])
def frames():
    Z=lambda:F(*SIZE,P);o=[]
    # 1 to 4 standing: one hand on the sheath, breathing; the leaf on his helmet and the cape never stop
    f=Z();stand(f,0,FA['idle'],PL[1],[(19,49),(25,51),(32,50),(40,51),(48,50),(54,51),(60,49)],[(39,29),(44,23),(51,19)],[(39,50),(44,56),(51,60)],.1,[(22,46),(57,45)]);o.append(done(f))
    f=Z();stand(f,0,FA['idle'],PL[2],[(18,50),(24,50),(30,51),(40,51),(48,51),(55,50),(61,50)],[(39,29),(44,24),(51,18)],[(39,50),(44,57),(51,61)],.28,[(22,47),(58,46)],CHEST2);o.append(done(f))
    f=Z();stand(f,1,FA['idle'],PL[3],[(18,51),(23,50),(29,51),(40,51),(48,51),(53,50),(61,51)],[(39,29),(45,24),(51,18)],[(39,50),(45,56),(51,61)],.46,[(22,48),(58,47)]);o.append(done(f))
    f=Z();stand(f,1,FA['idle'],PL[4],[(19,50),(26,51),(31,50),(40,51),(48,50),(56,51),(60,50)],[(39,29),(45,23),(51,19)],[(39,50),(45,57),(51,60)],.64,[(22,47),(57,46)]);o.append(done(f))
    # 5 blink
    f=Z();stand(f,0,FA['blink'],PL[2],[(19,49),(24,51),(32,50),(40,51),(48,50),(55,51),(60,49)],[(39,29),(44,23),(51,19)],[(39,50),(44,57),(51,60)],.82,[(22,46),(57,45)]);o.append(done(f))
    # 6 looks to the left: the helmet turns, its stripes with it
    f=Z();stand(f,0,FA['look'],PL['swing'],[(19,49),(25,50),(32,51),(40,51),(48,51),(54,50),(61,50)],[(39,29),(44,24),(51,19)],[(39,50),(44,57),(51,61)],.4,[(22,46),(58,46)],turn=.45,fdx=-2);o.append(done(f))
    # 7 getting ready: drops low, his hand goes across to the sword
    f=Z();cape(f,[(41,29),(46,20),(51,15)],[(41,50),(46,60),(51,65)],[(14,50),(21,51),(30,50),(40,51),(50,51),(58,50),(66,51)],41,.3,[(20,47),(60,47),(17,49)])
    sheath(f,1);f.st(29,48,BENT,1);f.st(43,48,BENTR,1)
    f.st(30,40,CHEST,1,n=20)
    limb(f,[(53,46),(54,48)],1.7);f.st(52,46,FIST,1);f.st(49,42,PAR,1)
    f.st(37,17,PL['back'],0,n=16);head(f,3,FA['grit'],-.2,0,1);f.st(37,17,PL['back'],1,n=16)
    hilt(f,44,43);limb(f,[(28,46),(33,48),(42,46)],1.6);f.st(43,44,FIST,1);f.st(24,42,PAL,1)
    o.append(done(f))
    # 8 getting ready: the blade slides out
    f=Z();cape(f,[(40,29),(45,19),(51,13)],[(40,50),(45,58),(51,62)],[(12,49),(20,51),(28,50),(40,51),(50,51),(56,50),(63,51)],40,.55,[(19,46),(58,46),(16,48)])
    sheath(f,0);f.st(30,48,BENT,1);f.st(42,48,BENTR,1)
    f.st(30,39,CHEST2,1,n=20)
    limb(f,[(53,44),(54,46)],1.7);f.st(49,40,PAR,1)
    f.st(37,13,PL['swing'],0,n=16);head(f,0,FA['pull'],.12,0,0);f.st(37,13,PL['swing'],1,n=16)
    blade(f,39,43.2,56,49.2,1.5);f.st(51,45,FIST,1)
    guard(f,38.5,43,.33,-.94,2.9);limb(f,[(27,43),(24,46),(31,43)],1.7);limb(f,[(32,40.8),(36,42.2)],1,'rrba');f.st(32,40,FIST,1);f.st(24,39,PAL,1)
    o.append(done(f))
    # 9 the trick: out and up in one sweep
    f=Z();cape(f,[(39,29),(44,25),(51,22)],[(39,51),(44,62),(51,69)],[(22,50),(30,51),(40,51),(50,50),(58,51),(70,48)],39,.1,[(60,45),(64,48),(57,48)])
    sheath(f);f.st(31,47,LEG,1);f.st(42,47,LEG,1)
    f.st(30,38,CHEST2,1,n=20)
    limb(f,[(52,43),(53,46)],1.7);f.st(51,45,FIST,1);f.st(49,39,PAR,1)
    f.st(37,13,PL['back'],0,n=16);head(f,0,FA['yell'],.3,0,-1);f.st(37,13,PL['back'],1,n=16)
    limb(f,[(18.5,34),(15.5,28.5)],1,'rrba');limb(f,[(28,42.5),(22,40),(19,34)],1.9);blade(f,14.5,27.5,3.8,8.5,1.5);guard(f,15,28,.87,-.49,3);f.st(15,30,FIST,1);f.st(24,39,PAL,1)
    o.append(done(f))
    # 10 the trick: the salute, blade upright before his face, eyes shut
    def salute(dy,face,pl,hem,L,R,ph,sd):
        f=Z();cape(f,L,R,hem,39,ph,sd)
        sheath(f);f.st(33,47,LEG,1);f.st(40,47,LEG,1)
        f.st(30,38+dy,CHEST2,1,n=20)
        limb(f,[(52,43+dy),(52,46)],1.7);f.st(50,45,FIST,1);f.st(49,39+dy,PAR,1)
        f.st(37,13+dy,pl,0,n=16);head(f,dy,face);f.st(37,13+dy,pl,1,n=16)
        blade(f,39.5,38+dy,39.5,13+dy,1.5);guard(f,39.5,39+dy,1,0)
        limb(f,[(27,43+dy),(30,46+dy),(37,44+dy)],1.8);f.st(38,40+dy,['rbba','rbba','rbba','rbba','rbba'],1);f.st(37,41+dy,['.wwSS.','wSSSSU','SSUSUU','.UUuu.'],1)
        f.st(38,46+dy,['zYYy','YYyy'],1);f.st(24,39+dy,PAL,1)
        return f
    o.append(done(salute(0,FA['solemn'],PL['up'],[(20,50),(27,51),(40,51),(52,51),(60,49)],[(39,29),(44,24),(51,20)],[(39,50),(44,56),(51,60)],.3,[(23,46),(57,45)])))
    # 11 the trick: chest out, the point catches the light
    f=salute(-1,FA['proud'],PL['high'],[(18,49),(25,51),(40,51),(53,51),(62,49)],[(38,29),(44,22),(51,18)],[(38,50),(44,58),(51,62)],.5,[(22,45),(58,45)])
    f.st(36,6,SPARK2,1);o.append(done(f))
    # 12 the trick: sweeps the sword down to his side and beams
    f=Z();cape(f,[(39,29),(44,25),(51,22)],[(39,50),(44,59),(51,65)],[(22,51),(30,50),(40,51),(50,51),(57,50),(66,49)],39,.7,[(60,46),(56,44)])
    sheath(f);f.st(32,47,LEG,1);f.st(41,47,LEG,1)
    f.st(30,38,CHEST,1,n=20)
    limb(f,[(52,43),(52,46)],1.7);f.st(50,45,FIST,1);f.st(49,39,PAR,1)
    f.st(37,13,PL['swing'],0,n=16);head(f,0,FA['happy'],.25,0,-1);f.st(37,13,PL['swing'],1,n=16)
    f.st(24,39,PAL,1);limb(f,[(22,44),(17,45.5)],1,'rrba');limb(f,[(26,44.5),(22,44)],1.8);blade(f,16,45.8,1.3,50.2,1.5);guard(f,16.3,45.7,.27,.96,2.8);f.st(18,42,FIST,1)
    o.append(done(f))
    # 13 settles back: the sword goes home
    f=Z();cape(f,[(40,29),(45,23),(51,19)],[(40,50),(45,58),(51,62)],[(19,51),(26,50),(33,51),(40,51),(48,50),(55,51),(63,50)],40,.9,[(22,47),(58,47)])
    sheath(f);f.st(32,47,LEG,1);f.st(41,47,LEG,1)
    f.st(30,39,CHEST,1,n=20)
    limb(f,[(53,44),(54,46)],1.7);f.st(49,40,PAR,1)
    f.st(37,14,PL[4],0,n=16);head(f,1,FA['down'],-.3,0,1);f.st(37,14,PL[4],1,n=16)
    blade(f,43,43.8,56,49.4,1.5);f.st(51,45,FIST,1)
    limb(f,[(38,41.8),(41,43)],1,'rrba');guard(f,42.5,43.6,.39,-.92,3);limb(f,[(27,44),(29,48),(36,43)],1.9);f.st(37,40,FIST,1);f.st(24,40,PAL,1)
    o.append(done(f))
    return o
