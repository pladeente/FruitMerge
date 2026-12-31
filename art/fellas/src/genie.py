from brush import *
P=dict(a='#8c2a1c',b='#d4541a',c='#ff8c1e',d='#ffb53c',e='#ffe28a',
 t='#1c4a78',T='#3a86b8',u='#86d0ea',U='#d6f4fc',
 y='#a8661c',Y='#ffd23e',z='#fff4b4',
 p='#7a5230',o='#e8b878',
 g='#2c7a40',G='#7cd050',
 m='#7a1838',M='#ff6a5c',w='#fbf8ff',v='#8a5cd8')
RARE=1;CX,GY=39.5,59;NAME='juice-genie';SIZE=(90,90)
HOLD=[(0,2),(1,2),(2,2),(3,2)]*2+[(4,1),(0,2),(1,2),(5,6),(0,2),(6,3),(7,3),(8,2),(9,3),(10,5),(11,5),(12,4)]
J='abcde'
def bottle(f,lv=0):
    """a small round juice bottle with a little juice left in it"""
    blob(f,[(36.8,49.6),(36.6,51.6),(33,53.4),(31.8,57),(33.4,60),(45.6,60),(47.2,57),(46,53.4),(42.4,51.6),(42.2,49.6)],'tTuU',1,1,1,2)
    C={}
    for (x,y),c in list(f.m.items()):
        if 32<x<46 and y>=55+lv and c!=K: C[x,y]='b' if x>43 or y>58 else 'c' if x>35 else 'd'
    put(f,C,0)
    for y in(54,55): f.m[34,y]=P['U']
    f.st(35,48,['uUUUUuTt','tTTTTTTt'],1)
def tail(f,pts,w=1): tube(f,[(39.5,50)]+pts,2.2,6*w,J)
def cuff(f,p,q):
    n=hypot(q[0]-p[0],q[1]-p[1]) or 1;x,y=q[0]-(q[0]-p[0])/n*3,q[1]-(q[1]-p[1])/n*3;ell(f,x,y,2.7,2.5,'yYz')
def arm(f,p,w=2.5):
    tube(f,p,w+.5,w-.5,'abcd');cuff(f,p[-2],p[-1]);ell(f,p[-1][0],p[-1][1],2.8,2.6,'bcde')
def torso(f,x,y,s=1): blob(f,[(x-9.4*s,y-4.6*s),(x-5*s,y-7*s),(x+5*s,y-7*s),(x+9.4*s,y-4.6*s),(x+7.6*s,y+2*s),(x+4.4*s,y+6*s),(x-4.4*s,y+6*s),(x-7.6*s,y+2*s)],J,1,1,1,3)
def straw(f,x,y,bend=0):
    """his topknot is a striped straw"""
    C={}
    for i in range(4):
        for k in(0,1): C[int(x)+k,int(y)-i]='M' if (i//2)%2 else 'w'
    for i in range(5+int(bend)):
        for k in(0,1): C[int(x)+1+i,int(y)-4-k-(1 if i>2 else 0)]='M' if (i//2)%2 else 'w'
    put(f,C,1)
def head(f,x,y,g,s=1,fx=0,st=0):
    ell(f,x,y,8.6*s,7.6*s,J)
    # orange wheels for earrings, a gold band round the straw
    for d in(-1,1): ell(f,x+d*8.4*s,y+4.4*s,2.6,2.6,'cde',tex=lambda u,v,L:'c' if u*u+v*v>.55 else 'o' if abs(u)<.2 or abs(v)<.2 else 'e')
    straw(f,x-1,y-7.4*s,st);f.st(int(x-2),int(y-8*s),['YzYy'],1)
    f.st(int(round(x-6.5+fx)),int(round(y-4)),[r.replace('K','.') for r in g],1);f.st(int(round(x-6.5+fx)),int(round(y-4)),g,0)
FACE=dict(
 idle=['.KKK......KKK.','K..KK....KK..K','..WWWW..WWWW..','..WKKW..WKKW..','..WKKW..WKKW..','..............','...KKKKKKKK...','....KwwwwK....','.....KKKK.....'],
 blink=['..............','.KKK......KKK.','K..KK....KK..K','..............','..KKKK..KKKK..','..............','...KKKKKKKK...','....KwwwwK....','.....KKKK.....'],
 look=['.KKKK.........','K...K.....KKK.','..WWWW...KWWWK','..KKWW..KKWW..','..KKWW..KKWW..','..............','..............','....KKKKKK....','..........K...'],
 calm=['..............','.KKKK....KKKK.','..............','..............','..KKKK..KKKK..','...KK....KK...','..............','...K......K...','....KKKKKK....'],
 big=['KKK........KKK','..KKKK..KKKK..','..WWWW..WWWW..','..WKKW..WKKW..','..WKKW..WKKW..','..............','..KKKKKKKKKK..','..KwwwwwwwwK..','...KmMMMMmK...','....KKKKKK....'],
 wink=['.KKK..........','K..KK....KKKK.','..WWWW..K....K','..WKKW........','..WKKW..KKKKK.','..............','...KKKKKKKKK..','....KwwwwwK...','.....KMMMK....','......KKK.....'])
def fold(f,x,y,s=1,up=0):
    """arms folded over his chest"""
    arm(f,[(x+8.4*s,y-3*s),(x+9.4*s,y+2*s),(x-3*s,y+1.4*s)],2.4*s);arm(f,[(x-8.4*s,y-3*s),(x-9.4*s,y+3*s),(x+3.4*s,y+3.6*s-up)],2.5*s)
def drip(f,x,y): f.st(x,y,['.d.','dcb','.b.'],1)
def done(f): return ground(f,59).line().tidy(2,[(26,2,54,44)])
def frames():
    o=[]
    def hang(dx,dy,tl,g='idle',al=None,ar=None,st=0,fx=0,dr=None,lv=0,hd=0):
        """he floats: arms open, waiting for a wish"""
        f=F(*SIZE,P);X,Y=39.5+dx,40.6+dy;tail(f,tl,.8);bottle(f,lv);s=.86
        torso(f,X,Y,s);arm(f,al or [(X-7,Y-3),(X-12,Y+.6),(X-9,Y+4)],2.1);arm(f,ar or [(X+7,Y-3),(X+12,Y+.6),(X+9,Y+4)],2.1)
        head(f,X+hd,Y-10.4,FACE[g],.93,fx,st)
        if dr: drip(f,*dr)
        return done(f)
    # 1 to 4 standing: sways over the bottle, his tail winds, a drip falls
    o.append(hang(0,0,[(38.4,48.6),(40.8,46.6),(39.5,43.6)]))
    o.append(hang(.8,-.8,[(40.6,48.4),(38.6,46.4),(40.3,43)],st=1,dr=(50,51)))
    o.append(hang(0,-1.2,[(41,48.2),(38.2,46),(39.5,42.6)],dr=(51,55)))
    o.append(hang(-.8,-.4,[(39.4,48.4),(40.8,46.2),(38.7,43)],st=-1))
    # 5 blink
    o.append(hang(0,0,[(38.4,48.6),(40.8,46.6),(39.5,43.6)],'blink'))
    # 6 looks to his right
    o.append(hang(-.4,-.4,[(38.4,48.4),(40.8,46.4),(39,43)],'look',al=[(32,37.2),(26.4,40.2),(29.6,44.6)],ar=[(46,37.2),(51.6,39.6),(48.6,44.2)],fx=-1,hd=-.6))
    # 7 ready: folds his arms, shuts his eyes
    f=F(*SIZE,P);tail(f,[(38.4,48.8),(40.6,47),(39.5,45)],.8);bottle(f);torso(f,39.5,41.4,.86);head(f,39.5,31,FACE['calm'],.93);fold(f,39.5,41.6,.86);o.append(done(f))
    # 8 ready: sinks down and gathers himself, the juice in the bottle rises
    f=F(*SIZE,P);tail(f,[(37.6,51),(41.6,50),(39.5,48)],1);bottle(f,-1);torso(f,39.5,45.4,.96);head(f,39.5,35,FACE['calm'],.98,st=-1);fold(f,39.5,45.4,.96);drip(f,23,49);drip(f,55,47);o.append(done(f))
    # 9 the trick: shoots up out of the bottle and swells
    f=F(*SIZE,P);tail(f,[(41.6,48),(37.8,43),(39.5,38)],1.1);bottle(f,-2);torso(f,39.5,34.6,1.1);head(f,39.5,20.8,FACE['calm'],1.08,st=1);fold(f,39.5,34.8,1.08);drip(f,27,49);drip(f,51,46);drip(f,21,42);o.append(done(f))
    # 10 the trick: enormous now, he opens his eyes and grins, arms still folded
    f=F(*SIZE,P);tail(f,[(37.6,48),(42,42),(39.5,36)],1.3);bottle(f,1);torso(f,39.5,32,1.32);head(f,39.5,16.4,FACE['big'],1.2);fold(f,39.5,32.6,1.26);o.append(done(f))
    # 11 the trick: one finger goes up, a spark sits on it
    f=F(*SIZE,P);tail(f,[(41.4,48),(37.6,42),(39.5,36)],1.3);bottle(f,1);torso(f,39.5,32,1.3);head(f,39.5,16.6,FACE['big'],1.2,st=1)
    arm(f,[(50,28.6),(53,35.6),(38,35.4)],3);arm(f,[(28.4,28.4),(20.4,30),(17.6,22.6)],2.9);f.st(16,16,['dc','dc','dc','dc','cb'],1);star(f,17,11,3,'z','Y');o.append(done(f))
    # 12 the trick: it jumps away as a big sparkle, he winks after it
    f=F(*SIZE,P);tail(f,[(38,48.4),(41.6,43),(39.5,37)],1.25);bottle(f,1);torso(f,39.5,33.4,1.24);head(f,39.5,18.6,FACE['wink'],1.16)
    arm(f,[(49.4,30),(52.4,36.6),(38,36.4)],2.9);arm(f,[(29,30),(21,33),(17,26.6)],2.8);f.st(14,20,['dc..','ddc.','.dc.','.dcb'],1)
    star(f,10,12,5,'z','Y');star(f,21,8,2,'w','Y');star(f,6,24,2,'w','v');star(f,16,17,1,'z','Y');o.append(done(f))
    # 13 settles back: shrinks to his own size, dusts off his hands
    f=F(*SIZE,P);tail(f,[(38.8,50),(40.6,48),(39.5,44.4)],.85);bottle(f);torso(f,39.5,41.6,.9);head(f,39.5,30.8,FACE['idle'],.95,st=1);arm(f,[(47,38.6),(51,43.8),(43,46)],2.1);arm(f,[(32,38.6),(28,43.4),(36.4,44.8)],2.1);star(f,24,33,2,'z','Y');o.append(done(f))
    return fit(o,CX,None)
