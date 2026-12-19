from lib import *
E={}
def fruit(cx,cy,r,fill,shade,light,shape=None):
    g=G(); g.blob(shape or circ(cx,cy,r),fill,shade,light,cx,cy); return g

# 1 Cheers: a cherry pair, happy faces; they lean in and clink, and a sparkle pops between them
def cherries(lean=0,spark=0):
    g=G()
    for i,cx in enumerate((4+lean,12-lean)):
        g.blob(circ(cx,11.5,3.6),'r','R','a',cx,11.5)
        g.p(cx-2,10,'w'); g.pts('k',(cx-2,11),(cx+1,11)); g.pts('k',(cx-1,13),(cx,13)); g.pts('p',(cx-3,12),(cx+2,12))
    L=lean
    g.pts('k',(3+L,7),(4+L,6),(5,5),(6,4),(7,3),(12-L,7),(11-L,6),(10,5),(9,4),(8,3),(8,2),(7,2))
    g.pts('k',(8,1),(9,1),(10,1),(11,2),(10,3),(9,2)); g.pts('G',(9,2),(10,2)); g.p(9,2,'g')
    if spark:
        g.pts('y',(8,5),(7,6),(9,6),(8,7)); g.p(8,6,'w')
        if spark>1: g.pts('h',(8,4),(6,6),(10,6)); 
    return g
E['cheers']=pack([(cherries(),{}),(cherries(),{}),(cherries(1,2),{}),(cherries(0,1),{})],160,'Cheers')

# 2 LOL: the Lemon laughing so hard it cries, rocking side to side
def lemon(f):
    g=G(); sx=[0,-1,0,1][f]; cx=8+sx
    g.blob(ell(cx,9,6.3,5.2),'y','Y','h',cx,9)
    g.pts('k',(cx-7,9),(cx+6,9)) if False else None
    g.pts('k',(cx-1,3),(cx,3)); g.pts('G',(cx,2),(cx+1,2)); g.pts('k',(cx,1),(cx+1,1),(cx+2,2),(cx-1,2)); g.p(cx,2,'g')
    g.pts('k',(cx-4,7),(cx-3,8),(cx-4,9),(cx+3,7),(cx+2,8),(cx+3,9))
    g.row(10,cx-3,'kkkkkk'); g.row(11,cx-3,'kRRRRk'); g.row(12,cx-2,'kmmk'); g.row(13,cx-1,'kk')
    g.pts('p',(cx-5,11),(cx+4,11))
    T=[[(1,6),(0,5)],[(0,7),(1,8)],[(1,5),(2,4)],[(0,8),(1,7)]][f]
    for x,y in T: g.p(x,y,'b'); g.p(15-x,y,'b')
    g.p(T[0][0],T[0][1],'w'); g.p(15-T[0][0],T[0][1],'w')
    return g
E['lol']=pack([(lemon(f),{}) for f in range(4)],110,'LOL')

# 3 Hype: the Orange grinning with its eyes squeezed shut, bouncing
def orange(f):
    g=G(); cy=[9.5,8.5,9.5,9.5][f]; up=int(cy==8.5)
    if f==3: g.blob(ell(8,10,7,5.6),'o','O','A',8,10)
    else: g.blob(circ(8,cy,6.2),'o','O','A',8,cy)
    o=-up+ (1 if f==3 else 0)
    g.p(5,5+o+ (0 if f!=3 else 0),'w')
    g.pts('k',(8,3+o),(8,2+o)); g.pts('G',(9,2+o),(10,2+o),(10,1+o)); g.pts('k',(9,1+o),(11,1+o),(11,2+o),(9,3+o),(10,3+o),(10,0+o)); g.p(10,2+o,'g')
    e=8+o
    g.pts('k',(4,e+1),(5,e),(6,e+1),(9,e+1),(10,e),(11,e+1))
    g.row(e+3,4,'kkkkkkkk'); g.row(e+4,4,'kwwwwwwk'); g.row(e+5,5,'kRRRRk'); g.row(e+6,6,'kkkk')
    g.pts('a',(3,e+3),(12,e+3))
    if up: g.pts('y',(1,4),(14,4),(2,2),(13,2)); g.pts('h',(1,3),(14,3))
    return g
E['hype']=pack([(orange(0),{}),(orange(1),{}),(orange(2),{}),(orange(3),{})],120,'Hype')

# 4 OMG: the Apple, eyes wide, mouth wide open
def apple(f):
    g=G(); g.blob(lambda x,y:circ(5.6,9.3,5.3)(x,y) or circ(10.4,9.3,5.3)(x,y) or ell(8,12,6,3.4)(x,y),'r','R','a',8,9)
    g.p(7,3,'k'); g.p(8,4,'R'); 
    g.pts('k',(8,1),(8,2),(8,3)); g.pts('G',(9,1),(10,1),(10,2)); g.pts('k',(9,0),(10,0),(11,1),(11,2),(10,3),(9,2)); g.p(9,1,'g')
    g.p(3,6,'w'); g.p(2,7,'a')
    # big round eyes
    for ex in (4,10):
        g.spr(ex,6,['kkk' if f!=2 else '   ','kwk' if f!=2 else 'kkk','kkk' if f!=2 else '   '])
        if f!=2: g.p(ex+1,7,'w'); g.p(ex+1,7,'w')
    g.spr(4,6,[' kk ','kwwk','kwkk',' kk '] if f!=2 else ['    ','    ','kkkk','    '])
    g.spr(9,6,[' kk ','kwwk','kkwk',' kk '] if f!=2 else ['    ','    ','kkkk','    '])
    # O mouth
    g.spr(6,11,[' kkk','kzzzk','kzzzk',' kkk'] if f!=1 else [' kkk ','kzzzk','kzmzk','kzzzk',' kkk '])
    return g
E['omg']=pack([(apple(0),{}),(apple(1),{}),(apple(0),{}),(apple(0),{}),(apple(2),{}),(apple(0),{})],140,'OMG')

# 5 Zzz: the Pear asleep, a bubble swelling at its nose, Zs drifting up
def pear(f):
    g=G(); g.blob(circ(7.5,9.5,6.2),'f','F','c',7.5,9.5)
    g.pts('e',(5,12),(10,6),(11,11),(3,9)); g.p(4,6,'w')
    g.pts('k',(7,3),(7,2),(8,1)); g.pts('N',(7,3)); 
    g.pts('k',(3,9),(4,10),(5,10),(6,9)); g.pts('k',(9,9),(10,10),(11,10),(12,9))
    g.row(12,6,'kkk'); g.p(7,12,'k')
    g.pts('a',(2,11),(13,11))
    B=[[(9,12)],[(9,12),(10,12),(9,13),(10,13)],[],[]][f]
    if f==0: g.p(9,12,'i')
    if f==1: g.spr(9,11,['_kk','kiik','kijk',' kk'])
    if f==2: g.spr(9,10,[' kkk','kiwik','kiiik','kijjk',' kkk'])
    if f==3: g.pts('i',(9,11),(11,10),(10,13),(12,12))
    Z=[(12,4,'b'),(13,2,'b')] if f in(0,1) else [(13,3,'b'),(12,0,'b')]
    zs=['bbb',' b ','bbb']
    zz=[[(11,4)],[(12,3)],[(12,2),(10,5)],[(13,1),(11,4)]][f]
    for x,y in zz: g.spr(x,y,zs)
    return g
E['zzz']=pack([(pear(f),{}) for f in range(4)],300,'Zzz')

# 6 Wow: the Pineapple, mouth falling open wider and wider, its crown springing up
def pine(f):
    g=G(); g.blob(ell(8,10.5,5.6,5.3),'y','Y','h',8,10.5)
    for y in range(5,16):
        for x in range(16):
            if g.get(x,y) in 'yh' and ((x+y)%4==0 or (x-y)%4==0): g.p(x,y,'Y')
    for (x,y) in [(5,7),(9,7),(7,9),(11,9),(5,11),(9,13)]:
        if g.get(x,y)=='y': g.p(x,y,'h')
    up=[0,1,1,0][f]
    cr=['  g  g  ',' gGkgGk ','kgGkgHGk',' kgGHk  ']
    g.spr(4,1-up,['k  k  k ','gk kgkgk','Ggkggkgk',' kGgHgk '])
    g.pts('k',(3,4),(12,4)) if False else None
    g.pts('k',(4,9),(5,9),(10,9),(11,9))
    M=[[' kk ','kNNk',' kk '],[' kk ','kNNk','kNNk',' kk '],[' kkk ','kNNNk','kNmNk',' kkk '],[' kkk ','kNNNk','kNmNk','kNNNk',' kkk ']][f]
    g.spr(6 if len(M[0])==4 else 6,11,M)
    if f>=2: g.pts('w',(14,7),(1,7)); g.pts('h',(14,6),(1,6))
    return g
E['wow']=pack([(pine(f),{}) for f in range(4)],150,'Wow')

# 7 Shy: the Peach, eyes turned down, blush deepening, a heart floating up
def peach(f):
    g=G(); g.blob(circ(8,9.5,6.2),'Q','p','w',8,9.5)
    g.pts('W',(8,5),(8,6),(9,7)); g.pts('k',(8,3),(8,2)); g.pts('g',(9,2),(10,2),(10,1)); g.pts('k',(9,1),(11,1),(11,2),(9,3),(10,3),(10,0)) ; g.p(10,2,'G')
    g.pts('k',(5,9),(5,10),(10,9),(10,10)); g.pts('w',(5,9)) if False else None
    bl='m' if f in(1,2) else 'p'
    g.pts(bl,(3,11),(4,11),(11,11),(12,11))
    g.pts('k',(7,12),(8,12))
    H=[None,(13,4),(13,2),(14,0)][f]
    if H: g.spr(H[0]-1,H[1],['m_m',' m '] if f<3 else ['m_m',' m '])
    return g
E['shy']=pack([(peach(f),{}) for f in range(4)],220,'Shy')

# 8 Smug: the Watermelon with long lashes, a sly smile, and a wink
def wmel(f,crown=False):
    g=G(); g.blob(circ(8,9,6.6),'g','G','l',8,9)
    for y in range(2,16):
        for x0 in (2,5,8,11,14):
            x=x0+(1 if (y//2)%2 else 0)
            face=4<=x<=11 and 7<=y<=13
            if g.get(x,y) in 'gl' and not face: g.p(x,y,'G')
    g.p(5,4,'w'); g.p(4,5,'l')
    return g
def smug(f):
    g=wmel(f)
    wink=f==2
    g.row(8,3,'kkk'); g.pts('k',(3,7),(5,7)); g.pts('m',(3,9),(4,9),(5,9))
    if wink: g.pts('k',(10,8),(11,9),(12,8))
    else: g.row(8,10,'kkk'); g.pts('k',(10,7),(12,7)); g.pts('m',(10,9),(11,9),(12,9))
    g.row(11,5,'kkkkk'); g.row(12,6,'www'); g.pts('k',(5,12),(9,12),(10,11),(11,10)); g.row(13,6,'kkk')
    return g
E['smug']=pack([(smug(0),{}),(smug(0),{}),(smug(2),{}),(smug(0),{})],220,'Smug')

# 9 Love: the Strawberry with heart eyes, hearts floating up
def straw(f):
    g=G(); g.blob(lambda x,y: ell(8,8.6,6.6,4.4)(x,y) if y<9 else abs(x-8)<6.6-(y-9)**1.25*.62,'r','R','a',8,9)
    for x,y in [(3,11),(12,11),(5,13),(10,13),(8,14),(13,7),(2,7)]:
        if g.get(x,y) in 'raR': g.p(x,y,'y')
    g.spr(3,2,['  k k  k ','kkgkGkgkk','kgGgGgGgk',' kkgkgkk '])
    big=f in(1,2)
    H=['QQ QQ','QQQQQ',' QQQ ','  Q  '] if not big else ['mQ Qm','QQQQQ','mQQQm',' mQm ','  m  ']
    for x0 in (2,9): g.spr(x0,7 if not big else 6,H); g.p(x0,7 if not big else 7,'w')
    g.pts('k',(6,11),(7,12),(8,12),(9,11))
    for (x,y) in [[(13,3)],[(13,1)],[(14,0),(2,3)],[(2,1)]][f]:
        g.spr(x-1,y,['m_m',' m '])
    return g
E['love']=pack([(straw(f),{}) for f in range(4)],200,'Love')

# 10 Sad: the Grape, eyes brimming, a tear running down
def grape(f):
    g=G(); g.blob(circ(8,9.5,6),'P','V','L',8,9.5); g.p(5,6,'w')
    g.pts('k',(8,3),(8,2)); g.pts('k',(9,2),(10,2),(11,3)) if False else None; g.pts('G',(9,2)); g.pts('k',(9,1),(10,2),(9,3)) 
    g.spr(4,8,['wk','kk']); g.spr(10,8,['wk','kk']); g.pts('k',(4,6),(5,6),(6,5)) if False else None; g.pts('k',(3,7),(4,6),(5,6)); g.pts('k',(10,6),(11,6),(12,7))
    g.pts('k',(3,7),(4,6)) if False else None
    g.pts('k',(6,13),(7,12),(8,12),(9,13))
    T=[[(4,10)],[(4,11)],[(3,12)],[(3,13),(3,14)]][f]
    for x,y in T: g.p(x,y,'b')
    if f==0: g.p(5,9,'b')
    return g
E['sad']=pack([(grape(f),{}) for f in range(4)],240,'Sad')

# 11 Rage: a cherry boiling over, brows down, teeth gritted, steam puffing
def rage(f):
    g=G(); fill='a' if f%2 else 'r'
    sx=[0,1,0,-1][f]; cx=8+sx
    g.blob(circ(cx,10,5.6),fill,'R','a' if fill=='r' else 'h',cx,10)
    g.pts('k',(cx,4),(cx,3),(cx+1,2)); g.pts('G',(cx+2,2)); g.pts('k',(cx+2,1),(cx+3,2),(cx+2,3)) 
    g.pts('k',(cx-4,7),(cx-3,8),(cx-2,8),(cx+3,7),(cx+2,8),(cx+1,8))
    g.pts('k',(cx-3,9),(cx+2,9)); g.p(cx-2,9,'w') if False else None
    g.row(12,cx-3,'kkkkkk'); g.row(13,cx-3,'kwkwkk'); g.row(13,cx-3,'kwwwwk'); g.row(14,cx-2,'kkkk')
    g.pts('k',(cx-1,13),(cx+1,13))
    P=[[(2,2),(13,3)],[(1,1),(14,2),(2,4)],[(1,0),(14,1),(13,4)],[(2,3),(14,0)]][f]
    for x,y in P: g.spr(x-1,y,[' s ','sws',' s '] if y>1 else ['sws'])
    return g
E['rage']=pack([(rage(f),{}) for f in range(4)],100,'Rage')

# 12 Hmm: the Rockmelon thinking, eyes up and to the side, a question mark bobbing
def rockm(f):
    g=G(); g.blob(circ(7.5,9.5,6.2),'l','g','h',7.5,9.5)
    for x,y in [(4,6),(5,7),(6,8),(9,6),(10,5),(8,7),(3,11),(4,12),(11,10),(12,9),(10,13),(7,13),(6,12)]:
        if g.get(x,y) in 'lq': g.p(x,y,'g')
    g.p(4,5,'w')
    g.pts('k',(7,3),(7,2))
    lk=[0,1,1,0][f]
    o=1 if lk else 0
    g.pts('k',(4+o,8-o),(4+o,9-o),(9+o,8-o),(9+o,9-o)); g.pts('k',(3,6),(4,6),(9,5),(10,5))
    g.pts('k',(4,6),(5,6)) if False else None
    g.pts('k',(5,12),(6,12),(7,12),(8,11))
    Q=[1,0,0,1][f]
    g.spr(12,0+Q,['yyy','  y',' yy',' y ','   ',' y '])
    return g
E['hmm']=pack([(rockm(f),{}) for f in range(4)],220,'Hmm')

# 13 Rock: deadpan, blinks once, a drop of sweat sliding
def rock(f):
    g=G(); g.blob(lambda x,y: ell(8,9.5,7,5.8)(x,y) and not (x<3 and y<7) and not (x>13.5 and y>12),'s','d','w',8,9.5)
    g.pts('d',(5,6),(6,7),(11,11),(12,12),(10,6)) ; g.pts('D',(6,8)) if False else None
    e='k'
    if f==2: g.row(8,4,'kk'); g.row(8,10,'kk')
    else: g.row(8,4,'kk'); g.row(8,10,'kk'); g.pts('D',(4,7),(5,7),(10,7),(11,7))
    g.row(12,6,'kkkk')
    S=[None,(13,6),(13,7),(13,9)][f]
    if S: g.p(S[0],S[1],'b'); g.p(S[0],S[1]-1,'i') if f==1 else g.p(S[0],S[1]+1,'b') if f==3 else None
    return g
E['rock']=pack([(rock(f),{}) for f in range(4)],260,'Rock')

# 14 Merge: two cherries roll together, flash, and pop into a Strawberry
def mini_cherry(g,cx,cy):
    g.blob(circ(cx,cy,3.1),'r','R','a',cx,cy); g.p(cx-1,cy-1,'w'); g.pts('k',(cx,cy-4),(cx,cy-5),(cx+1,cy-6)); g.pts('G',(cx+1,cy-5)); g.pts('k',(cx+2,cy-5),(cx+2,cy-6))
def merge(f):
    g=G()
    if f<=2:
        d=[3,1,0][f]
        mini_cherry(g,8-d-2,11); mini_cherry(g,8+d+1,11)
        if f==2: g.pts('h',(8,4),(7,5),(9,5),(8,6)); g.p(8,5,'w')
    elif f==3:
        g.spr(2,4,['    w    ','  w h w  ','   hyh   ',' whyywyhw','   hyh   ','  w h w  ','    w    '])
        g.spr(3,4,['     ']) 
    else:
        g.blob(lambda x,y: ell(8,8.6,5.4,3.8)(x,y) if y<9 else abs(x-8)<5.4-(y-9)**1.25*.6,'r','R','a',8,9)
        for x,y in [(5,9),(10,9),(8,11),(6,12),(9,13),(4,7),(11,7)]:
            if g.get(x,y) in 'raR': g.p(x,y,'y')
        g.spr(4,3,[' k kk k','kgkGkgk',' kgGgk '])
        g.pts('k',(6,8),(9,8),(7,10),(8,10)) 
        if f==4: g.pts('y',(1,3),(14,3),(2,12),(13,12)); g.pts('w',(1,2),(14,2))
        if f==5: g.pts('h',(0,5),(15,5)); 
    return g
E['merge']=pack([(merge(f),{}) for f in range(7)][:6]+[(merge(6),{})],150,'Merge')

# 15 Golden: a gold melon, a shine sweeping across it, a star twinkling
def gold(f):
    g=G(); S=g.blob(circ(8,8.5,6.6),'y','Y','h',8,8.5)
    for y in range(2,16):
        for x0 in (3,8,13):
            x=x0+(1 if (y//2)%2 else 0)
            if g.get(x,y) in 'yh': g.p(x,y,'Y')
    sw=[5,9,13,17,21,60][f]
    for (x,y) in list(S):
        if 0<=x+y-sw<2 and g.get(x,y)!='k': g.p(x,y,'w' if x+y-sw<1 else 'h')
    g.p(5,4,'w')
    st=[None,None,None,(13,2,1),(13,2,2),(13,2,1)][f]
    if st:
        x,y,a=st; g.p(x,y,'w')
        g.pts('h',(x-1,y),(x+1,y),(x,y-1),(x,y+1))
        if a==2: g.pts('y',(x-2,y),(x+2,y),(x,y-2),(x,y+2))
    return g
E['golden']=pack([(gold(f),{}) for f in range(6)],120,'Golden')

# 16 Overripe: a fruit gone soft and brown, dizzy, a fly buzzing round it, a stink rising
def rotten(f):
    g=G(); g.blob(lambda x,y: ell(8,10.5,6.4,5)(x,y) or ell(8,13,7,2.6)(x,y),'E','n','e',8,10)
    for x,y in [(4,7),(5,7),(12,12),(11,13),(3,13),(10,6),(13,10)]: g.p(x,y,'N')
    for x,y in [(3,10),(12,9),(9,6),(6,14)]: g.p(x,y,'l')
    g.pts('k',(8,5),(8,4),(7,3)); g.p(5,6,'e') 
    g.pts('k',(4,9),(5,9),(6,9),(9,9),(10,9),(11,9)); g.pts('n',(5,10),(10,10)) 
    g.pts('k',(6,12),(7,11),(8,12),(9,11)); g.pts('p',(9,12)); g.pts('k',(10,12),(9,13))
    F=[(2,3),(5,1),(11,1),(14,4)][f]
    x,y=F; g.p(x,y,'k'); g.p(x-1,y-1,'i'); g.p(x+1,y-1,'i')
    W=[[(12,4),(13,3)],[(12,3),(13,2)],[(13,3),(12,2)],[(12,2),(13,3)]][f]
    for x,y in W: g.p(x,y,'l')
    return g
E['overripe']=pack([(rotten(f),{}) for f in range(4)],140,'Overripe')

# 17 Coin: a gold coin spinning
def coin(f):
    g=G()
    rx=[5.6,4,1.4,4][f]
    g.blob(ell(8,8,rx,6.6),'y','Y','h',8,8)
    if f==2:
        for y in range(2,15):
            if g.get(8,y)!='.' and g.get(8,y)!='k': g.p(8,y,'Y')
            if g.get(7,y) not in '.k': g.p(7,y,'h')
    else:
        g.blob(ell(8,8,rx-2,4.6),'y','Y','h',8,8,out='Y')
        if f==0: g.spr(9,4,['h','h','h','h']) ; g.spr(6,6,['YY','YY']) if False else None
        if f in(1,3): g.spr(8 if f==1 else 7,5,['h','h','h'])
    if f==0: g.p(5,4,'w'); g.p(4,5,'w')
    return g
E['coin']=pack([(coin(f),{}) for f in range(4)],110,'Coin')

# 18 Crate: a crate that rattles, then its lid pops and light spills out
def crate(f):
    g=G(); up=[0,0,1,2,1,0][f]; sx=[0,1,0,0,0,-1][f] if f in(1,5) else 0
    y0=5
    g.spr(1+sx,y0,['kkkkkkkkkkkkkk','knnnnnnnnnnnNk','kNNNNNNNNNNNNk','kkkkkkkkkkkkkk','knnNnnnnnNnnNk','knNnnnnnnnNnNk','knnnNnnnNnnnNk','kNnnnNnnNnnnNk','knnnnnNNnnnnNk','knnnnNnnNnnnNk','kNNNNNNNNNNNNk','kkkkkkkkkkkkkk'])
    for x,y in [(2,9),(13,9),(2,14),(13,14)]: g.p(x+sx,y,'s')
    if up:
        ly=y0-up
        for y in range(ly,y0+3): 
            for x in range(1,15): 
                if y<y0+3 and y>=y0 and y<ly+3: pass
        g.spr(1+sx,ly,['kkkkkkkkkkkkkk','knnnnnnnnnnnNk','kNNNNNNNNNNNNk','kkkkkkkkkkkkkk'])
        for y in range(ly+4,y0+4): g.row(y,2+sx,'hyyyyyyyyyyh')
        if up==2: g.pts('h',(4,0),(8,1),(12,0)); g.pts('y',(3,1),(13,1)); g.p(8,0,'w')
        if up==1: g.pts('h',(5,1),(11,1))
    return g
E['crate']=pack([(crate(f),{}) for f in range(6)],130,'Crate')

# 19 Close call: a jar packed to the line, the line flashing red
def jar(f):
    g=G()
    g.spr(2,1,['k          k'.replace(' ','_'),'kkkkkkkkkkkk'])
    for y in range(3,15): g.p(2,y,'k'); g.p(13,y,'k'); 
    g.row(15,2,'kkkkkkkkkkkk')
    for y in range(3,15):
        for x in range(3,13): g.p(x,y,'i' if x<5 else 'j' if x>11 else '.')
    g.row(1,2,'kssssssssssk'); g.row(2,2,'kkkkkkkkkkkk')
    # fruit piled up
    for cx,cy,r,c,sh in [(5,12.5,2.2,'o','O'),(10,12.5,2.2,'g','G'),(7.5,9.2,2.2,'r','R'),(11,8.6,1.6,'y','Y'),(4.2,8.8,1.6,'P','V')]:
        g.blob(circ(cx,cy,r),c,sh,None,cx,cy)
    for y in range(3,15): g.p(2,y,'k'); g.p(13,y,'k')
    g.row(15,2,'kkkkkkkkkkkk')
    ln='r' if f%2==0 else 'a'
    if f!=3:
        for x in range(3,13,2): g.p(x,5,ln); g.p(x+1,5,ln if f==1 else '.' if g.get(x+1,5) in 'ij.' else g.get(x+1,5))
    for y in range(3,15):
        for x in range(3,13):
            if g.get(x,y)=='.': g.p(x,y,'i')
    if f in(0,2): g.pts('b',(0,4),(15,6)) 
    return g
E['close']=pack([(jar(f),{}) for f in range(4)],180,'Close call')

# 20 Combo: a flame flickering
def flame(f):
    g=G()
    F=[
    ['      k        ','     kok  k    ','     kok kok   ','    kooAkkok   ','   kooAAkoAok  ','  kooAyAAoAOk  ','  koAAyyAAAOk  ',' koAAyhyyAAOOk ',' koAyhhhyyAOOk ',' koAyhwhhyAOk  ',' kOAyhhhhyAOk  ','  kOAyhhyAOk   ','   kOAAAAOk    ','    kkkkkk     '],
    ['        k      ','   k   kok     ','  kok kook     ','  kokkooAk  k  ','  kooAoAAok kok','  koAAyAAAokok ',' kooAyyAAAOok  ',' koAAyhyyAAOk  ',' koAyhhhyyAOk  ',' koAyhhwhyAOk  ',' kOAyhhhhyAOk  ','  kOAyhhyAOk   ','   kOAAAAOk    ','    kkkkkk     '],
    ['   k           ','  kok    k     ','  kook  kok    ','   kooAkooAk   ','   kooAAoAok   ','  koAAyAAyAok  ','  koAyyyAAAOk  ',' koAAyhyyAAOk  ',' koAyhhhyyAOk  ',' koAyhwhhyAOk  ',' kOAyhhhhyAOk  ','  kOAyhhyAOk   ','   kOAAAAOk    ','    kkkkkk     ']][f]
    g.spr(1,1,F)
    return g
E['combo']=pack([(flame(f),{}) for f in range(3)],110,'Combo')

# 21 Reaper: hooded skull, eyes flicker, scythe glint
def reaper(f):
    g=G()
    for y in range(4,16): g.p(13,y,'k'); g.p(14,y,'k')
    for y in range(4,15): g.p(13,y,'n' if y%3 else 'N')
    g.spr(4,0,[' kkkkkkkk   ','kssssssssskk ','kkkdddddsssk ','   kkkkkkdsk ','         kk  '])
    g.blob(lambda x,y: ell(7,10,5.2,6.6)(x,y) and y>3.6,'V','x','L',7,9)
    g.blob(ell(7,10.4,3,3.6),'k',None,None,out='x')
    g.spr(5,8,['ccc','ccc','csc'][:0] or [' ccc ','cccc ',' ccc '][:0])
    g.spr(5,8,['ccccc','c___c'.replace('_','k'),'ccscc',' kck '.replace(' ','_'),' ccc '])
    eye='m' if f in(0,1) else 'r' if f==2 else 'k'
    g.p(6,9,eye); g.p(8,9,eye)
    if f==1: g.p(6,9,'w'); g.p(8,9,'w')
    gl=[(6,1),(8,1),(10,1),None][f]
    if gl: g.p(*gl,'w'); g.p(gl[0]+1,gl[1],'w')
    for x in range(13,15): g.p(x,15,'k')
    g.pts('k',(12,10),(12,11)); g.pts('c',(11,10),(11,11)); g.p(10,11,'k'); g.p(10,10,'k'); g.p(11,9,'k'); g.p(11,12,'k')
    return g
E['reaper']=pack([(reaper(f),{}) for f in range(4)],160,'Reaper')

# 22 Twins: two-headed evil cherry, flickering orange eyes, fangs
def twins(f):
    g=G()
    g.pts('k',(4,6),(5,5),(6,4),(7,3),(8,2),(9,3),(10,4),(11,5),(12,6))
    g.pts('G',(5,6),(6,5),(7,4),(8,3),(9,4),(10,5),(11,6))
    g.spr(8,0,[' kkk','kgggk','kGGk'][:0] or ['  kk','kkggk',' kGk'])
    for cx in (4.4,11.6): g.blob(circ(cx,10.6,4.1),'r','R','a',cx,10)
    e='o' if f%2==0 else 'y'
    for ox in (0,7):
        g.pts('k',(2+ox,8),(3+ox,9),(6+ox,8),(5+ox,9))
        g.p(3+ox,10,e); g.p(5+ox,10,e)
        if f==3: g.p(3+ox,10,'k'); g.p(5+ox,10,'k')
        g.pts('k',(2+ox,12),(3+ox,13),(4+ox,13),(5+ox,13),(6+ox,12))
        g.pts('w',(3+ox,12),(5+ox,12))
    g.p(2,10,'w' if f==1 else 'a')
    return g
E['twins']=pack([(twins(f),{}) for f in range(4)],130,'Twins')

# 23 Storm: thundercloud with slit eyes, rain, a bolt
def storm(f):
    g=G(); fl=f==2
    g.blob(lambda x,y: circ(5,6.5,3.2)(x,y) or circ(9.5,5.2,3.8)(x,y) or ell(8,8.6,6.6,2.6)(x,y),'s' if fl else 'u','d' if fl else 'U','c' if fl else 's',8,6)
    for x in range(3,14):
        if g.get(x,10)=='k' and g.get(x,9) in 'uUsdc': g.p(x,9,'D' if not fl else 'd')
    g.pts('k',(5,6),(6,7),(10,6),(9,7)); g.pts('y',(6,6),(9,6)) ; g.pts('h' if fl else 'y',(6,6),(9,6))
    g.pts('k',(6,9),(7,8),(8,8),(9,9))
    drops=[[(3,12),(7,14),(11,12)],[(3,14),(7,12),(11,14)],[(4,12),(8,14),(12,12)],[(4,14),(8,12),(12,14)]][f]
    for x,y in drops: g.p(x,y,'b'); g.p(x,y+1,'B')
    if f==2: g.spr(9,10,['kyk','kyk_'.replace('_',' '),' kyyk','  kyk','  kk'][:0] or ['khk ','khk ','khhk',' kyk',' kk '])
    if f==3: g.p(10,12,'y')
    return g
E['storm']=pack([(storm(f),{}) for f in range(4)],140,'Storm')

# 24 Queen: watermelon head, crown with gems, lashes, lips, sparkle
def queen(f):
    g=G()
    g.blob(circ(8,10,5.4),'g','G','l',8,9)
    import math
    for k in (-4.1,-2.2,2.2,4.1):
        for y in range(5,16):
            if abs(k)<3 and 8<=y<=13: continue
            x=int(round(7.5+k*math.sqrt(max(0,1-((y+.5-10)/5.6)**2))))
            if g.get(x,y) in 'glG': g.p(x,y,'H')
    g.spr(4,1,['k  k  k  k'.replace(' ','_')[:0] or 'k__k__k',][:0] or [' k k k k ','kykYkykYk','kYyyyyyYk','kyrybyryk','kkkkkkkkk'])
    g.pts('k',(5,9),(6,10),(7,10)); g.pts('k',(9,10),(10,10),(11,9))
    if f==2: g.pts('g',(6,10),(10,10)); g.pts('k',(5,10),(6,10),(10,10),(11,10)); g.p(5,9,'G'); g.p(11,9,'G')
    g.pts('k',(4,9),(12,9)) 
    g.pts('m',(7,12),(8,12),(9,12)); g.pts('M',(8,13)); g.pts('k',(6,12),(10,12),(7,13),(9,13))
    g.p(5,11,'p'); g.p(11,11,'p')
    sp=[(13,2),(2,3),(14,5),None][f]
    if sp: g.p(*sp,'w')
    if f==0: g.pts('h',(13,1),(12,2),(14,2),(13,3))
    return g
E['queen']=pack([(queen(f),{}) for f in range(4)],200,'Queen')

# 25 Cold: cherry frozen in an ice cube, teeth chattering
def cold(f):
    g=G(); dx=[0,1,0,-1][f] if f<3 else 0
    for y in range(2,15):
        for x in range(1,15): g.p(x,y,'i')
    for y in range(2,15): g.p(1,y,'k'); g.p(14,y,'k')
    for x in range(1,15): g.p(x,1,'k'); g.p(x,15,'k')
    for y in range(2,15): g.p(13,y,'j'); 
    for x in range(2,14): g.p(x,14,'j')
    g.blob(circ(7.5+dx,9.6,3.6),'r','R','a',7+dx,9)
    g.pts('k',(8+dx,5),(9+dx,4),(10+dx,3)); g.p(11+dx,3,'G')
    g.pts('k',(6+dx,8),(9+dx,8)); g.p(6+dx,7,'b'); g.p(9+dx,7,'b')
    t='ww' if f%2==0 else 'kk'
    g.pts('k',(6+dx,11),(9+dx,11)); g.p(7+dx,11,'w'); g.p(8+dx,11,'w' if f%2==0 else 'k'); g.p(7+dx,12,'k' if f%2 else 'w'); g.p(8+dx,12,'w')
    g.pts('w',(3,3),(4,3),(3,4)); g.p(11,12,'w')
    for x,y in [(2,2),(12,2),(2,13),(12,13)]: g.p(x,y,'b')
    if f==3: g.pts('w',(4,3),(5,4))
    return g
E['cold']=pack([(cold(f),{}) for f in range(4)],120,'Cold')

# 26 RIP: tombstone with a little ghost cherry floating up
def rip(f):
    g=G()
    g.blob(lambda x,y: (1.5<=x<=9.5 and 7<=y<=14) or circ(5.5,7.4,4.1)(x,y) and y<=8,'s','d','c',5,7)
    g.pts('D',(5,6),(5,7),(4,8),(5,8),(6,8),(5,9),(5,10),(5,11))
    for x in range(0,16): g.p(x,15,'G' if x%3 else 'g')
    g.pts('g',(1,14),(10,14),(11,14),(0,14),(14,14))
    gy=[5,4,3,2][f]; gx=9+[0,0,1,0][f]
    g.spr(gx,gy-1,['    k  ','   k   ',' kkkkk ','kwwwwwk','kwkwkwk','kwwwwwk','kwwwwwk','kwkwkwk',' k k k '])
    if f==3: g.pts('_',)  
    return g
E['rip']=pack([(rip(f),{}) for f in range(4)],260,'RIP')
