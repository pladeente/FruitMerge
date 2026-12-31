from brush import *
P=dict(a='#6e2e22',b='#b4621e',c='#eaa42a',d='#ffd050',e='#fff0a6',
 j='#12483e',J='#1f7a4a',g='#4cb84a',l='#a8e860',
 r='#8a1440',R='#de2c48',q='#ff7a6c',
 s='#7480a4',S='#c4cee4',w='#f4f8ff',
 h='#241c34',H='#4a4460',o='#ffe9c4',m='#a02048')
RARE=1;CX,GY=39.5,59;NAME='pina-rocks';SIZE=(90,90)
HOLD=[(0,2),(1,2),(2,2),(3,2)]*2+[(4,1),(0,2),(1,2),(5,6),(0,2),(6,3),(7,2),(8,1),(9,2),(10,2),(11,7),(12,4)]
SK='abcde'
def scales(turn=0,plate=0):
    """his skin: rows of diamonds, a light tip in each, quiet behind the face"""
    def t(u,v,L):
        k=sqrt(max(.05,1-v*v*.8));a=asin(max(-1,min(1,u/k)))/.62+turn;b=v/.5;p,q=(a+b)%1,(a-b)%1
        calm=abs(u-plate)<.64 and -.62<v<.3
        if calm: return max(1,min(3,L))
        if p<.19 or q<.19: return max(0,L-2)
        if p>.75 and q<.45: return min(4,L+1)
        return L
    return t
def hair(f,x,y,tips,w=4.6):
    """the mohawk: tall leaves, back ones first"""
    n=len(tips)
    for i in sorted(range(n),key=lambda i:-abs(i-n//2)): leaf(f,x+(i-n//2)*1.9,y,tips[i][0],tips[i][1],w,'jJgl',(i-n//2)*-.5)
def boot(f,x,y,d=1): f.st(int(x-3),int(y-4),['.sHHh.','.sHHh.','SSSSss','HHHHhh','hhhhhh'] if d<0 else ['..sHHh','..sHHh','.SSSss','HHHHHh','hhhhhh'],1)
def leg(f,hx,hy,fx,fy,d): tube(f,[(hx,hy),((hx+fx)/2+d*.6,(hy+fy-4)/2),(fx,fy-4)],2.1,1.9,'hHs');boot(f,fx,fy,d)
def guitar(f,x,y,ang,n=24):
    """a red flying V, neck out to the right. x,y the bridge"""
    c,s=cos(radians(ang)),sin(radians(ang));q=lambda u,v:(x+u*c-v*s,y+u*s+v*c)
    tube(f,[q(4,0),q(n,0)],1.3,1.2,'aab');blob(f,[q(n-1,-2),q(n+5,-2.6),q(n+4,0),q(n+5,2),q(n-1,1.8)],'rRq',1,0,1,1)
    blob(f,[q(6,-1.8),q(-7,-6.6),q(-9,-4),q(-3.6,0),q(-9,4.4),q(-7,7),q(6,1.8)],'rRq',1,0,1,2)
    C={}
    for k in range(int(n)+3):
        a,b=q(k-1.5,-.2);C[int(a+.5),int(b+.5)]='w' if k%4 else 'S'
    put(f,C,0)
    for u in(-1,2): 
        a,b=q(u,0)
        for d in(-1,0,1): i,j=q(u,d*1.1);f.m[int(i+.5),int(j+.5)]=P['H']
    return q
def arm(f,p,hand=1):
    tube(f,p,1.9,1.7,'bcd');x,y=p[-1];i=p[-2];n=hypot(x-i[0],y-i[1]) or 1;a,b=x-(x-i[0])/n*2.8,y-(y-i[1])/n*2.8
    ell(f,a,b,2.3,2.2,'sSw')
    if hand==1: ell(f,x,y,2.5,2.4,'bcde')
    if hand==2: f.st(int(x-2),int(y-5),['d...c','d...c','d...c','ddddc','ddccc','dccc.','.cb..'],1)
FACE=dict(
 idle=['KKK........KKK','.KKKKK..KKKKK.','.WWWWK..KWWWW.','.WKKW....WKKW.','.WKKW....WKKW.','..............','..........KK..','...KKKKKKKK...','....KwwwwK....','.....KKKK.....'],
 blink=['..............','KKK........KKK','..KKK....KKK..','..............','.KKKK....KKKK.','..............','..........KK..','...KKKKKKKK...','....KwwwwK....','.....KKKK.....'],
 look=['KKK........KKK','.KKKKK..KKKKK.','.WWWWK..KWWWW.','.KKWW....KKWW.','.KKWW....KKWW.','..............','..............','...KKKKKK.....','.........K....','..............'],
 grit=['..............','KKKK......KKKK','..KKKK..KKKK..','.WWWWK..KWWWW.','.WWKKW..WWKKW.','.WWKKW..WWKKW.','...KKKKKKKK...','..KwwKwwKwwK..','..KwwKwwKwwK..','...KKKKKKKK...'],
 yell=['.KKK......KKK.','K..KK....KK..K','.WWWW....WWWW.','.WKKW....WKKW.','.WKKW....WKKW.','...KKKKKKKK...','..KwwwwwwwwK..','..KmmmmmmmmK..','..KmmRRRRmmK..','...KKKKKKKK...'],
 bliss=['..............','.KKK......KKK.','..............','..KK......KK..','.K..K....K..K.','K....K..K....K','...KKKKKKKK...','...KwwwwwwK...','....KmRRmK....','.....KKKK.....'])
def face(f,x,y,g):
    x,y=int(x),int(y);f.st(x,y,[r.replace('K','.') for r in g],1);f.st(x,y,g,0)
def body(f,x,y,rx=10.4,ry=11.2,turn=0,lean=0,plate=0): ell(f,x,y,rx,ry,SK,rot=lean,tex=scales(turn,plate))
def done(f): return ground(f,59).line().tidy(2,[(28,28,52,50)])
def note(f,x,y,c='w'): f.st(x,y,['..'+c*3,'..'+c+'.'+c,'..'+c+'..',c*3+'..',c*3+'..'],1)
def bolt(f,x,y,fl=0): f.st(x,y,['..ee','.ee.','eeee','.ee.','.e..'] if not fl else ['ee..','.ee.','eeee','.ee.','..e.'],1)
def arc(f,cx,cy,r,a0,a1,c='S'):
    """the path of his hand, solid, only where nothing is"""
    for k in range(int((a1-a0)/2)):
        a=radians(a0+k*2);t=k*2/(a1-a0)
        for w in range(1+int(t*2.2)):
            q=(int(cx+(r-w)*cos(a)+.5),int(cy-(r-w)*sin(a)+.5))
            if q not in f.m: f.m[q]=f.P[c]
def frames():
    o=[];X=39.5
    # 1 to 4 standing: nods to a beat in his head, the hair a step behind, his hand brushes the strings
    for hx,by,tips,ang,hand,ga in((0,48,((31,25),(35,20),(39.5,17.5),(44,20),(48,25)),0,(34,51),-14),(.6,47.6,((31,24),(36,19),(41,17),(46,20),(50,26)),0,(34,53),-14.6),(0,48.6,((31,26),(36,21),(41,18.5),(45.6,21.6),(49.6,27)),0,(33.4,54),-13),(-.5,48.3,((29.6,26),(34,21),(38.5,18.3),(43,20.4),(47.4,25.4)),0,(33.6,52),-13.4)):
        f=F(*SIZE,P);hair(f,X+hx,by-10,tips);leg(f,35.6,56,33.4,60,-1);leg(f,43.4,56,45.6,60,1);body(f,X+hx,by-1.6)
        face(f,33+round(hx),37+(by>48.2),FACE['idle']);guitar(f,37.6,by+5.4,ga,19);arm(f,[(49.6,by-1),(54.6,by+2.6),(53.4,by+.8)]);arm(f,[(29.8,by-1),(26,by+3),hand]);o.append(done(f))
    # 5 blink
    f=F(*SIZE,P);hair(f,X,38,((30.6,25),(35,20),(39.8,17.5),(44.4,20),(48.6,25)));leg(f,35.6,56,33.4,60,-1);leg(f,43.4,56,45.6,60,1);body(f,X,46.4);face(f,33,37,FACE['blink']);guitar(f,38,53,-14,19);arm(f,[(49.6,47),(54.6,50.6),(53.4,48.8)]);arm(f,[(29.8,47),(26,51),(34,52)]);o.append(done(f))
    # 6 looks to his right, too cool
    f=F(*SIZE,P);hair(f,X-.6,38,((31,26),(36,21),(41,18),(46,20.4),(50.4,26)));leg(f,35.6,56,33.4,60,-1);leg(f,43.4,56,45.6,60,1);body(f,X-.4,46.4,turn=.3,plate=-.12);face(f,31,37,FACE['look']);guitar(f,38,53,-13,19);arm(f,[(49.4,47),(54.4,50.8),(53.4,49)]);arm(f,[(29.6,47),(25.6,51),(33.6,53)]);o.append(done(f))
    # 7 ready: knees bent, his arm goes right back
    f=F(*SIZE,P);hair(f,X+.6,43,((34,28),(39.6,23.6),(45,22),(50,25),(53.6,31)));leg(f,35,56,30.4,60,-1);leg(f,44,56,48.6,60,1);arm(f,[(30.6,50),(23.6,53),(18,56)]);body(f,X+.5,50,10.8,9.4,lean=3);face(f,34,42,FACE['grit']);guitar(f,39.6,54.6,-10,19);arm(f,[(50.4,49.4),(56,54),(55.4,52)]);o.append(done(f))
    # 8 ready: up on his toes, the arm straight up over his head
    f=F(*SIZE,P);hair(f,X,38,((29,24),(34,18.6),(39,16),(44,18),(48.4,23.4)));leg(f,36.4,55,35,60,-1);leg(f,42.6,55,44,60,1);body(f,X,45.6,9.8,11);arc(f,30,43,21,118,200);arm(f,[(30,43),(24,33),(25,22)]);face(f,33,36,FACE['grit']);guitar(f,38.6,51.6,-18,19);arm(f,[(49.4,45),(55,48.6),(53.6,46)]);o.append(done(f))
    # 9 the trick: off the ground, the arm comes round
    f=F(*SIZE,P);hair(f,X,34,((32,23),(36.6,16.6),(41,13.6),(45.6,16),(49,21.6)));leg(f,36,51,30.6,56.6,-1);leg(f,43,51,49,55,1);body(f,X,41.6,10,10.8,lean=-4);arc(f,30,40,19,112,210,'w');arm(f,[(30,40),(22,38),(14.6,43)]);face(f,33,32,FACE['yell']);guitar(f,39,47.4,-22,19);arm(f,[(49.6,41),(56,43),(54.6,40.4)]);bolt(f,58,46);o.append(done(f))
    # 10 the trick: the top of the jump, legs kicked wide, the hand hits the strings
    f=F(*SIZE,P);hair(f,X,30,((28,24),(32,16.6),(38,12),(44.6,13),(51,19)));leg(f,35,47,24.6,51.6,-1);leg(f,44,47,54.4,51.6,1);body(f,X,38,10.6,10.2,lean=-3);face(f,33,28,FACE['yell']);guitar(f,39,43.6,-26,19);arm(f,[(49.8,37),(56.6,38),(55,35)]);arc(f,30,37,16,186,290,'w');arm(f,[(30,37),(26.6,44),(36.6,45)])
    bolt(f,19,30,1);bolt(f,60,41);note(f,17,40,'w');star(f,41,57,2,'w','e');o.append(done(f))
    # 11 the trick: coming down, the hand follows through
    f=F(*SIZE,P);hair(f,X,33,((30,18.6),(34.6,13.4),(39.5,11.4),(44.4,13.4),(49,18.6)));leg(f,35.6,50,29.6,56,-1);leg(f,43.4,50,49.4,56,1);body(f,X,41,10,10.8);face(f,33,31,FACE['bliss']);guitar(f,38.6,46.6,-18,19);arm(f,[(49.6,40),(55.6,43),(54,40.4)]);arm(f,[(30,40),(33,48),(43,51)])
    bolt(f,17,26,1);note(f,60,24,'w');note(f,14,38,'q');o.append(done(f))
    # 12 the trick: lands wide, horns in the air
    f=F(*SIZE,P);hair(f,X,42,((28.6,28.6),(33.6,23),(38.6,20),(44,22),(49,27)));leg(f,34.4,56,27.6,60,-1);leg(f,44.6,56,51.6,60,1);body(f,X,49.6,11,9.6,lean=-3);face(f,33,41,FACE['yell']);guitar(f,38.6,54.4,-15,19);arm(f,[(50.2,48),(56,52.6),(54.6,50)]);arm(f,[(30,48),(22,42),(21,32)],2);bolt(f,60,30);bolt(f,12,40,1);o.append(done(f))
    # 13 settles back, eyes shut, still hears the crowd
    f=F(*SIZE,P);hair(f,X,38,((31,25.4),(36,20.4),(40.6,17.8),(45,20.4),(49,25.6)));leg(f,35.6,56,33,60,-1);leg(f,43.4,56,46,60,1);body(f,X,46.6);face(f,33,37,FACE['bliss']);guitar(f,38,53.2,-14,19);arm(f,[(49.6,47),(54.6,50.8),(53.4,49)]);arm(f,[(29.8,47),(25,50.6),(33.6,54)]);o.append(done(f))
    return fit(o,CX,None)
