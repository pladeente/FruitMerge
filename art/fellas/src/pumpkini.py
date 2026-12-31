from brush import *
P=dict(a='#7c2430',b='#bc461c',c='#f07c1c',d='#ffa83a',e='#ffd884',
 h='#241a48',H='#3c2c74',i='#6048a8',I='#9484dc',
 r='#8c1840',R='#d42c48',q='#ff7468',
 p='#b49cb8',o='#fdf0dc',
 g='#2c6e38',G='#68b43c',
 y='#ffb41e',Y='#ffe04a',z='#fff8b0')
RARE=1;CX,GY=39.5,59;NAME='the-great-pumpkini';SIZE=(90,90)
HOLD=[(0,2),(1,2),(2,2),(3,2)]*2+[(4,1),(0,2),(1,2),(5,6),(0,2),(6,2),(7,3),(8,2),(9,3),(10,6),(9,2),(10,4),(11,2),(12,5)]
ORG='abcde';HAT='hHiI'
def ribs(turn=0,n=1.75):
    """the pumpkin's ribs: a dark groove between them, each a little rounder than the last"""
    def t(u,v,L):
        k=sqrt(max(.02,1-v*v*.86));a=asin(max(-1,min(1,u/k)))+turn;q=(a/pi*n*2+.5)%1
        if q<.1: return max(0,L-2)
        if q>.88: return max(0,L-1)
        return L
    return t
def cape(f,l,r,ph=0,top=38):
    """a wide cape behind him, purple outside, its red lining towards you. l and r: how far its corners reach"""
    blob(f,[(32,top),(l+4,45),(l,53),(l+1,58.4),(l+7,57-ph),(31,59),(48,59),(r-7,57+ph),(r-1,58.4),(r,53),(r-4,45),(47,top)],'hHiI',1,1,1,2)
    blob(f,[(33,top+2),(l+6,48),(l+3.5,56),(l+8,55-ph),(33,57),(46,57),(r-8,55+ph),(r-3.5,56),(r-6,48),(46,top+2)],'rRq',1,1,1,2)
def collar(f,y,s=0):
    blob(f,[(27-s,y-5),(33,y+5),(37,y+2)],HAT,1,0,1,1);blob(f,[(52+s,y-5),(46,y+5),(42,y+2)],'hHi',1,0,0,1)
def bow(f,x,y):
    blob(f,[(x-6,y-3),(x-6,y+3),(x,y)],'rRq',1,0,1,1);blob(f,[(x+6,y-3),(x+6,y+3),(x,y)],'rRq',1,0,1,1);f.st(int(x)-1,int(y)-1,['qR','RR','Rr'],1)
def pump(f,x,y,rx,ry,turn=0): ell(f,x,y,rx,ry,ORG,tex=ribs(turn))
def hat(f,x,y,tilt=0,s=1,squash=0):
    """top hat, foot of the crown at x,y"""
    c,n=cos(radians(tilt)),sin(radians(tilt));q=lambda u,v:(x+u*c-v*n,y+u*n+v*c);H=11.5-squash
    ell(f,*q(0,0),13.4,2.7,'hHiI',rot=tilt,tex=lambda u,v,L:3 if v<-.25 and u<.5 else 2 if v<.62 and u<.8 else 1)
    blob(f,[q(-7.2,-.5),q(-8.4,-H),q(-4,-H-1.2),q(4,-H-1.2),q(8.4,-H),q(7.2,-.5),q(4,1),q(-4,1)],'hHiI',1,0,2,4)
    blob(f,[q(-7.5,-1.2),q(-7.9,-4.6),q(7.9,-4.6),q(7.5,-1.2)],'rRq',1,0,1,2)
def glove(f,x,y,g=None): f.st(int(x-2.5),int(y-2),g or ['.ooo.','ooooo','ooopo','.oopp','..pp.'],1)
def arm(f,p,ln=1): tube(f,p,2.3,2,'hHiI',ln)
def feet(f): f.st(29,57,['.HiiH..','HiiHHhh','hhhhhhh'],1);f.st(43,57,['..HiiH.','HiiHHhh','hhhhhhh'],1)
FACE=dict(
 # brows, sly eyes, a curled moustache, a smile with one tooth
 idle=['.KKKK........KKKK.','KK..KKK....KKK..KK','...WWWW....WWWW...','...WKKW....WKKW...','...WKKW....WKKW...','..................','......KK..KK......','.K...KKKKKKKK...K.','..KKKK..KK..KKKK..','.....K......K.....','......KKoKKK......'],
 blink=['..................','.KKKK........KKKK.','KK..KKK....KKK..KK','..................','...KKKK....KKKK...','..................','......KK..KK......','.K...KKKKKKKK...K.','..KKKK..KK..KKKK..','.....K......K.....','......KKoKKK......'],
 look=['.KKKKK............','KK...K......KKKKK.','...WWWW....KWWWW.K','...WWKK....WWKK...','...WWKK....WWKK...','..................','......KK..KK......','.K...KKKKKKKK...K.','..KKKK..KK..KKKK..','..................','.......KKKKK......'],
 up=['...KKK......KKK...','..K...K....K...K..','...WKKW....WKKW...','...WKKW....WKKW...','...WWWW....WWWW...','..................','......KK..KK......','.K...KKKKKKKK...K.','..KKKK..KK..KKKK..','......K....K......','.......KKKK.......'],
 shut=['..................','..KKK........KKK..','..................','..................','...K..K....K..K...','....KK......KK....','......KK..KK......','.K...KKKKKKKK...K.','..KKKK..KK..KKKK..','..................','.......KKKK.......'],
 wink=['.KKKK.............','KK..KK......KKKKK.','...WWWW....KK...KK','...WKKW....K......','...WKKW.....KKKK..','..................','......KK..KK......','.K...KKKKKKKK...K.','..KKKK..KK..KKKK..','....K........K....','.....KKooooKK.....'])
LIT={0:['Y....Y','YY..YY','YzYYzY','......','Y.YY.Y','YYYYYY','.Y..Y.'],
     1:['y....y','YY..YY','YYyyYY','......','YYYYYY','YzYYzY','.YzzY.']}
def inhat(f,x,y,lit=1,wink=0):
    """the hat turned towards you: brim all round, dark inside, his own lit face looking out"""
    blob(f,[(x-8,y-6),(x-7,y-13),(x-1,y-14.5),(x+7,y-13.5),(x+9,y-6)],'hHiI',1,0,1,3)
    blob(f,[(x-8,y-7),(x-7.4,y-9.6),(x+6.6,y-9.8),(x+7.4,y-7)],'rRq',1,0,1,2)
    ell(f,x,y,15,10.5,'hHiI');ell(f,x,y+.4,12.4,8.2,'hh',ln=1)
    if lit:
        ell(f,x,y+.6,10.4,6.8,'abc',th=(-.2,.45),ln=0,tex=ribs(0,2))
        g=['.Y........Y.','YzY......YzY','YzzY....YzzY','YYYYY..YYYYY','............','YY.YY..YY.YY','YzYzzYYzzYzY','.YzzzzzzzzY.','..YY.YY.YY..'] if not wink else ['.Y..........','YzY......YYY','YzzY....YYYY','YYYYY...Y...','............','YYYYYYYYYYYY','YzYzzYYzzYzY','.YzzzzzzzzY.','..YzYzzYzY..']
        f.st(int(x)-6,int(y)-4,g,0)
        C={q for q,c in f.m.items() if c in(P['Y'],P['z']) and abs(q[0]-x)<9 and abs(q[1]-y)<7}
        for a,b in C:
            for u,v in((1,0),(-1,0),(0,1),(0,-1)):
                if (a+u,b+v) not in C and (a+u,b+v) in f.m: f.m[a+u,b+v]=K
def done(f): return ground(f,59).line().tidy(3,[(20,2,62,56)])
def frames():
    o=[]
    TA=['.o.o.','ooooo','.oooo','ooop.','.pp..']
    def body(l=20,r=59,ph=0,dy=0,rx=14.3,ry=10.6,turn=0,top=39):
        f=F(*SIZE,P);cape(f,l,r,ph,top+dy);feet(f);pump(f,39.5,46.6+dy,rx,ry,turn);return f
    def down(f,dy,w=0):
        """both arms at his sides"""
        arm(f,[(27,46+dy),(22.5-w,49+dy),(24-w,52+dy)]);glove(f,24.5-w,53+dy)
        arm(f,[(52,46+dy),(56.5+w,49+dy),(55+w,52+dy)]);glove(f,55.5+w,53+dy,['.ooo.','ooooo','opooo','ppoo.','.pp..'])
    def stem(f,y):
        """what the hat hides"""
        ell(f,39.5,y+2,7,2.4,'bcd');tube(f,[(39.5,y+2),(39.5,y-1),(42,y-3.5)],1.9,1.4,'gG')
    def stand(face='idle',dy=0,hx=0,tilt=0,w=0,**k):
        f=body(dy=dy,**k);hat(f,39.5+hx,35+dy,tilt);f.st(31,int(41+dy),FACE[face],0);down(f,dy,w);return done(f)
    # 1 to 4 standing: breathes, the cape swings
    o.append(stand());o.append(stand(dy=-.6,l=19,r=60,ph=.8,ry=11));o.append(stand(dy=.4,l=18.6,r=60.4,ph=.3,rx=14.8,w=.6));o.append(stand(dy=.4,l=19,r=60,ph=-.7,rx=14.6))
    # 5 blink
    o.append(stand('blink',l=19.6,r=59.4,ph=.5))
    # 6 looks to his right and lifts a brow
    o.append(stand('look',turn=.22,l=19,r=60,ph=-.4,hx=-.8,tilt=-2))
    # 7 ready: a hand goes up to the brim, eyes on it
    f=body(l=17,r=61,ph=.6,dy=.6);hat(f,39.5,35.6);f.st(31,42,FACE['up'],0)
    arm(f,[(27,46.6),(22.5,49.6),(24,52.6)]);glove(f,24.5,53.6);arm(f,[(52,47),(60,45),(57,38)]);glove(f,55,35.6,TA);o.append(done(f))
    # 8 ready: the hat comes up, his eyes are shut
    f=body(l=16,r=62,ph=-.5,ry=11,dy=-.4);stem(f,35.6);hat(f,40,28,5);f.st(31,41,FACE['shut'],0)
    arm(f,[(27,46),(21,46),(19,42)]);glove(f,19,40,TA);arm(f,[(52,45),(60,40),(57.6,32)]);glove(f,55.6,29,TA);o.append(done(f))
    # 9 the trick: off it goes in a wide sweep, and the face is gone from the pumpkin
    f=body(l=14,r=65,ph=1);stem(f,36);arm(f,[(27,46),(20,48),(17,45)]);glove(f,16.6,43.6,TA);hat(f,52,22,38);arm(f,[(52,46),(61,41),(61.5,33)]);glove(f,61,30.4,TA);o.append(done(f))
    # 10 the trick: he turns the hat round, his own lit face is inside it
    f=body(l=14.5,r=64.5,ph=-1);stem(f,36);arm(f,[(27,46),(20.5,41),(23,33)]);arm(f,[(52,46),(58.5,41),(56,33)]);inhat(f,39.5,20);glove(f,24.6,25,TA);glove(f,54.6,25,TA);o.append(done(f))
    # 11 the trick: the face in the hat laughs and winks
    f=body(l=15.5,r=63.5,ph=.4,dy=.4);stem(f,36.4);arm(f,[(27,46.4),(20,42),(22,34)]);arm(f,[(52,46.4),(58,42),(55,34)]);inhat(f,38.5,21,1,1);glove(f,23.4,26.4,TA);glove(f,53.4,26,TA);o.append(done(f))
    # 12 the trick: hat back on, still in the air a little, the face not awake yet
    f=body(l=15,r=62,ph=-.8,dy=.4,rx=14.8);stem(f,36);hat(f,40,31.6,-7);f.st(31,42,FACE['shut'],0)
    arm(f,[(27,46.4),(20,46),(22,39)]);glove(f,23.6,35.6,TA);arm(f,[(52,46.4),(59,43),(57,36)]);glove(f,55.6,32.6,TA);o.append(done(f))
    # 13 settles back: a wink, the hat a little crooked, both hands out
    f=body(l=15,r=64,ph=.6);hat(f,40.4,35,6);f.st(31,41,FACE['wink'],0)
    arm(f,[(27,46),(21,48),(16.5,45)]);glove(f,16,43,TA);arm(f,[(52,46),(58,48),(62.5,45)]);glove(f,63,43,TA);o.append(done(f))
    return fit(o,CX,None)
