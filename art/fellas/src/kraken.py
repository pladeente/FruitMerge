from brush import *
P=dict(a='#6a102e',b='#b01c38',c='#f24646',d='#ff7c64',e='#ffc4a4',
 h='#2a1250',H='#46207a',i='#683092',I='#9a58c0',J='#cc94e0',
 y='#a8700e',Y='#f2c23c',z='#fff2a0',
 o='#f4decc',p='#9a4668',
 g='#2c6e38',G='#74c44c',t='#fbf4e6')
RARE=1;CX,GY=39.5,59;NAME='cherry-kraken';SIZE=(90,90)
HOLD=[(0,2),(1,2),(2,2),(3,2)]*2+[(4,1),(0,2),(1,2),(5,6),(0,2),(6,3),(7,2),(8,2),(9,2),(8,1),(9,2),(10,4),(11,5),(12,5)]
KR='hHiIJ';CH='abcde'
def arm(f,p,w0=3,w1=1.3,side=1,gap=2):
    """a stuffed felt tentacle, two shades of sucker sewn along one side"""
    M=tube(f,p,w0,w1,KR);n=0
    for k in range(3,len(M)-1,3):
        x,y,dx,dy,w,t=M[k];q=(floor(x-dy*side*w*.55+.5),floor(y+dx*side*w*.55+.5))
        if f.m.get(q,K)!=K: f.m[q]=P['o' if n%2==0 else 'p'];n+=1
def shoe(f,x,y,d=1): f.st(int(x-3),int(y-2),['.bccb..','bcddccb','aaaaaaa'] if d>0 else ['..bccb.','bcddccb','aaaaaaa'],1)
def felteye(f,x,y,s=1,lid=1):
    """one of the costume's eyes: gold felt, a flat pupil like the boss, a heavy lid. It never blinks"""
    ell(f,x,y,4.7,4.4,KR);ell(f,x,y+.6,3.3,2.7,'yYz',ln=1)
    f.st(int(x-1.5),int(y+.6),['KKKK'],0)
    for k in range(-3,4):
        for j in range(lid):
            q=(int(x+k+.5),int(y-1.6+j))
            if q in f.m: f.m[q]=P['H']
def hood(f,x,y,slip=0,lean=0,top=0,mid=0):
    """the front of the hood: the Kraken's great bulb, open over the face. slip pulls it down over the eyes"""
    e=y-7+slip
    blob(f,[(x-13.4,y+1+slip*.6),(x-14,y-6+slip*.4),(x-9.6+lean*.4,y-14+top),(x-7.6+lean,y-21+top),(x+lean*1.2,y-25+top),(x+7.6+lean,y-21+top),(x+9.6+lean*.4,y-14+top),(x+14,y-6+slip*.4),(x+13.4,y+1+slip*.6),(x+10.4,y-1+slip*.8),(x+8,e+.6),(x,e-1),(x-8,e+.6),(x-10.4,y-1+slip*.8)],KR,1,1,2,4)
    # spots like the boss has, and the seam up the middle
    for u,v in((-4,-19),(4.4,-17),(-6,-15),(6.4,-20.4)): 
        q=(int(x+u+lean),int(y+v+top))
        if f.m.get(q,K)!=K: f.m[q]=f.m[q[0]+1,q[1]]=P['H']
    for k in range(5):
        q=(int(x+lean*(1-k*.2)),int(y-22.4+top+k*2.8))
        if f.m.get(q,K)!=K: f.m[q]=P['J']
    felteye(f,x-7.6+lean*.3,y-10.4+slip*.6);felteye(f,x+7.6+lean*.3,y-10.4+slip*.6)
def stem(f,x,y,b=0):
    """his own stalk comes out through a hole in the top"""
    tube(f,[(x,y+3),(x+.4,y-1),(x+3+b,y-4.6)],1.1,1,'gG');leaf(f,x+1,y-.6,x-6,y-4,3.8,'gGG',0,0)
def cherry(f,x,y,rx=11.2,ry=9.8): ell(f,x,y-1.4,13.4,11.6,'hhHi');ell(f,x,y,rx,ry,CH)
FACE=dict(
 idle=['KKK........KKK','..KK......KK..','..............','.WWWW....WWWW.','.WKKW....WKKW.','.WKKW....WKKW.','..............','...K......K...','....KKKKKK....','.....t........'],
 blink=['..............','KKK........KKK','..KK......KK..','..............','.KKKK....KKKK.','..............','..............','...K......K...','....KKKKKK....','.....t........'],
 look=['.KKK..........','K.........KKK.','..............','.WWWW....WWWW.','.KKWW....KKWW.','.KKWW....KKWW.','..............','..............','....KKKKK.....','..............'],
 sly=['..............','KKKK......KKKK','...KK....KK...','.WWWWK..KWWWW.','.WWKKW..WKKWW.','.WWKKW..WKKWW.','..............','..K........K..','...KKKKKKKK...','.....t..t.....'],
 puff=['..............','KKKK......KKKK','...KK....KK...','..............','.KKKK....KKKK.','..............','..............','.....KKKK.....','..............','..............'],
 roar=['KKK........KKK','..KK......KK..','.WWWW....WWWW.','.WKKW....WKKW.','.WWWW....WWWW.','...KKKKKKKK...','..KtKtKKtKtK..','..KaaaaaaaaK..','..KabbbbbbaK..','...KKKKKKKK...'],
 under=['..............','..............','..............','..............','..............','..............','.....KKKK.....','.....KaaK.....','.....KKKK.....','..............'],
 wavy=['..............','..............','..............','..............','..............','..............','..............','...KK..KK..K..','..K..KK..KK...','..............'],
 peek=['..............','..............','.........KKK..','.........WWWW.','.........WKKW.','.........WKKW.','..............','....K.....K...','.....KKKKK....','.......t......'])
def face(f,x,y,g):
    x,y=int(x),int(y);f.st(x,y,[r.replace('K','.') for r in g],1);f.st(x,y,g,0)
def done(f): return ground(f,59).line().tidy(2,[(28,26,51,56)])
def frames():
    o=[];X=39.5
    def stand(dy=0,lean=0,g='idle',l=0,r=0,fl=0,fr=0,fx=0,b=0,hx=0):
        f=F(*SIZE,P);Y=48+dy
        arm(f,[(X-10,Y-3),(X-16,Y+1+l),(X-18.8,Y-5+l),(X-15.6-l*.6,Y-9+l)],3,1.2,-1);arm(f,[(X+10,Y-3),(X+16,Y+1+r),(X+18.8,Y-5+r),(X+15.6+r*.6,Y-9+r)],3,1.2,1)
        shoe(f,35,59,-1);shoe(f,45,59,1);cherry(f,X,Y)
        face(f,33+fx,Y-6,FACE[g]);stem(f,X+lean*1.2+hx,Y-24.4,b);hood(f,X+hx,Y,0,lean)
        arm(f,[(X-11.6,Y-1),(X-13.4,Y+5),(X-11+fl,Y+9),(X-13.6+fl*1.6,Y+10.4)],2.8,1.2,1);arm(f,[(X+11.6,Y-1),(X+13.4,Y+5),(X+11+fr,Y+9),(X+13.6+fr*1.6,Y+10.4)],2.8,1.2,-1)
        return done(f)
    # 1 to 4 standing: proud of the outfit, the stuffed arms wobble
    o.append(stand());o.append(stand(-.6,.7,l=-1,r=.8,fl=.6,fr=.8,b=.6));o.append(stand(.3,0,l=-.4,r=-.4,fl=.9,fr=-.4));o.append(stand(.3,-.7,l=.8,r=-1,fl=-.4,fr=-.9,b=-.6))
    # 5 blink: only his own eyes, the costume's stay open
    o.append(stand(0,.2,'blink',l=.3,r=.3))
    # 6 looks to his right, the hood follows late
    o.append(stand(0,.9,'look',l=-.8,r=.6,fx=-1,b=.8))
    # 7 ready: goes low, arms pulled in, a wicked idea
    f=F(*SIZE,P);Y=51;arm(f,[(X-10,Y-3),(X-15.4,Y+2),(X-20,Y+1),(X-19,Y-3.6)],3.2,1.3,-1);arm(f,[(X+10,Y-3),(X+15.4,Y+2),(X+20,Y+1),(X+19,Y-3.6)],3.2,1.3,1);shoe(f,33.6,59,-1);shoe(f,46.4,59,1);cherry(f,X,Y,12,8.8);face(f,33,Y-5,FACE['sly']);stem(f,X,Y-21.6);hood(f,X,Y,0,0,2.4)
    arm(f,[(X-12,Y-1),(X-12,Y+4),(X-8,Y+6.6),(X-4,Y+5)],2.8,1.2,1);arm(f,[(X+12,Y-1),(X+12,Y+4),(X+8,Y+6.6),(X+4,Y+5)],2.8,1.2,-1);o.append(done(f))
    # 8 ready: a deep breath, cheeks round, arms rising
    f=F(*SIZE,P);Y=48.6;arm(f,[(X-10,Y-3),(X-19,Y-1),(X-23,Y-7),(X-19.6,Y-11)],3.1,1.3,-1);arm(f,[(X+10,Y-3),(X+19,Y-1),(X+23,Y-7),(X+19.6,Y-11)],3.1,1.3,1);shoe(f,35,59,-1);shoe(f,45,59,1);cherry(f,X,Y,12.2,10);face(f,33,Y-6,FACE['puff']);stem(f,X-.6,Y-24.6,-.6);hood(f,X,Y,0,-.5)
    arm(f,[(X-12,Y),(X-17,Y+5),(X-21,Y+3.4),(X-21.6,Y)],2.8,1.2,1);arm(f,[(X+12,Y),(X+17,Y+5),(X+21,Y+3.4),(X+21.6,Y)],2.8,1.2,-1);o.append(done(f))
    # 9 the trick: rears up on his toes, every arm out, and roars
    f=F(*SIZE,P);Y=43.4;arm(f,[(X-9,Y-4),(X-19,Y-6),(X-25,Y-15),(X-20,Y-22),(X-16,Y-18)],3.4,1.3,-1);arm(f,[(X+9,Y-4),(X+19,Y-6),(X+25,Y-15),(X+20,Y-22),(X+16,Y-18)],3.4,1.3,1)
    tube(f,[(36,51),(36,57)],1.6,1.6,'bcd');tube(f,[(43,51),(43,57)],1.6,1.6,'bcd');shoe(f,35,59,-1);shoe(f,44.6,59,1);cherry(f,X,Y,11.6,10.6);face(f,33,Y-5.4,FACE['roar']);stem(f,X+.6,Y-26,1);hood(f,X,Y,-.6,.6,-.8)
    arm(f,[(X-12,Y),(X-20,Y+3),(X-28,Y+1),(X-29,Y-5)],3,1.3,-1);arm(f,[(X+12,Y),(X+20,Y+3),(X+28,Y+1),(X+29,Y-5)],3,1.3,1);o.append(done(f))
    # 10 the trick: shakes them all at you, the hood starts to go
    f=F(*SIZE,P);Y=43.8;arm(f,[(X-9,Y-4),(X-18,Y-8),(X-20.6,Y-17),(X-26,Y-21),(X-28.6,Y-17)],3.4,1.3,1);arm(f,[(X+9,Y-4),(X+18,Y-8),(X+20.6,Y-17),(X+26,Y-21),(X+28.6,Y-17)],3.4,1.3,-1)
    tube(f,[(36,51),(35.6,57)],1.6,1.6,'bcd');tube(f,[(43,51),(43.4,57)],1.6,1.6,'bcd');shoe(f,34.6,59,-1);shoe(f,45,59,1);cherry(f,X,Y,11.8,10.4);face(f,33,Y-5,FACE['roar']);stem(f,X-1.4,Y-24.6,-1);hood(f,X,Y,.8,-1.2,.4)
    arm(f,[(X-12,Y),(X-19,Y-1),(X-25,Y+4),(X-30,Y+2)],3,1.3,1);arm(f,[(X+12,Y),(X+19,Y-1),(X+25,Y+4),(X+30,Y+2)],3,1.3,-1);o.append(done(f))
    # 11 the trick: down it comes, right over his eyes
    f=F(*SIZE,P);Y=47;arm(f,[(X-10,Y-1),(X-18,Y-3),(X-23,Y-8),(X-27,Y-5)],3.2,1.3,1);arm(f,[(X+10,Y-1),(X+18,Y-3),(X+23,Y-8),(X+27,Y-5)],3.2,1.3,-1);shoe(f,35,59,-1);shoe(f,45,59,1);cherry(f,X,Y);face(f,33,Y-3.4,FACE['under']);stem(f,X+.8,Y-18.4,.6);hood(f,X,Y,7.4,.8,6)
    arm(f,[(X-12.6,Y+3),(X-18,Y+6),(X-23,Y+3),(X-26,Y+5)],2.9,1.2,1);arm(f,[(X+12.6,Y+3),(X+18,Y+6),(X+23,Y+3),(X+26,Y+5)],2.9,1.2,-1);o.append(done(f))
    # 12 the trick: stands there in the dark, every arm limp
    f=F(*SIZE,P);Y=48.6;arm(f,[(X-10,Y),(X-16,Y+3),(X-19.6,Y+8),(X-23,Y+9.4)],3.1,1.3,1);arm(f,[(X+10,Y),(X+16,Y+3),(X+19.6,Y+8),(X+23,Y+9.4)],3.1,1.3,-1);shoe(f,36,59,1);shoe(f,44,59,-1);cherry(f,X,Y);face(f,33,Y-3,FACE['wavy']);stem(f,X-2,Y-17.4,-1);hood(f,X,Y,8.4,-1.6,7)
    arm(f,[(X-12.6,Y+4),(X-14,Y+7),(X-12,Y+10),(X-14,Y+11)],2.7,1.2,1);arm(f,[(X+12.6,Y+4),(X+14,Y+7),(X+12,Y+10),(X+14,Y+11)],2.7,1.2,-1);o.append(done(f))
    # 13 settles back: one arm shoves the hood up, one eye peeps out, sorry about that
    f=F(*SIZE,P);Y=48.2;arm(f,[(X-10,Y-3),(X-17,Y+1),(X-20,Y-4),(X-17,Y-8)],3,1.2,-1);shoe(f,35,59,-1);shoe(f,45,59,1);cherry(f,X,Y);face(f,33,Y-6,FACE['peek']);stem(f,X-2.4,Y-21.6,-1);hood(f,X,Y,2.2,-2,3)
    # the hood hangs lower on his right side
    blob(f,[(X-11.4,Y-5),(X-.6,Y-6),(X-1.2,Y-1.4),(X-6,Y+.6),(X-11,Y)],KR,1,1,0,3)
    arm(f,[(X-11.6,Y+1),(X-13.4,Y+6),(X-11,Y+9.6),(X-13.6,Y+10.8)],2.8,1.2,1);arm(f,[(X+10,Y+3),(X+19,Y+2),(X+19.4,Y-7),(X+12,Y-8.4)],2.9,1.4,-1);o.append(done(f))
    return fit(o,CX,None)
