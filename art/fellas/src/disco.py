from brush import *
P=dict(a='#8a4a20',b='#c98f1a',c='#f3d02a',d='#fff07a',e='#fffbd6',
 k='#ff72b8',q='#5fd8f2',w='#f2f8ff',
 v='#3c2476',V='#7046c0',x='#b08cf4',
 s='#8a94b8',S='#dfe6f6',
 m='#a02048',M='#ff6a6a',g='#2f7a3c',G='#86cc48')
RARE=1;CX,GY=39.5,59;NAME='disco-lemon';SIZE=(90,90)
HOLD=[(0,2),(1,2),(2,2),(3,2)]*2+[(4,1),(0,2),(1,2),(5,6),(0,2),(6,3),(7,1),(8,1),(9,1),(10,2),(11,8),(12,4)]
LEM='abcde'
def tiles(turn,flash,plate=None):
    """mirror tiles in rows round him. flash(i,j) gives a colour to a tile that catches the light"""
    def t(u,v,L):
        k=sqrt(max(.03,1-v*v));a=asin(max(-1,min(1,u/k)))+turn;b=asin(max(-1,min(1,v)))
        calm=plate is not None and abs(u-plate)<.62 and -.56<v<.5   # quiet behind the face
        q=a/.44+40;r=b/.36+20;i,j=floor(q),floor(r)
        if q-i<.2 and k>.3 or r-j<.24: return max(1,L-1) if calm else max(0,L-2)
        if calm: return max(1,min(3,L))
        c=flash(i,j)
        if c: return c
        return max(1,min(4,L+((i*3+j*5)%4==0)-((i*5+j*3)%7==0)))
    return t
def lemon(f,x,y,rx,ry,turn,flash,lean=0,plate=0):
    leaf(f,x+lean*1.2+1,y-ry-2,x+lean*1.2+8,y-ry-5.5,4.4,'gGG',0,0)
    ell(f,x+lean*1.1,y-ry-.6,3.8,2.8,'abcd')
    ell(f,x-lean*.6,y+ry+.2,4,2.2,'abc')
    ell(f,x,y,rx,ry,LEM,rot=lean*2.2,tex=tiles(turn,flash,plate))
def leg(f,hx,hy,fx,fy,kx=0,toe=1):
    """a flared trouser leg and a platform boot"""
    f.st(int(fx-3+(toe>0)),int(fy-2),['.SSSs.','SSSSSs','wkkkkk'] if toe>0 else ['.SSSs.','SSSSss','kkkkkw'],1)
    mx=(hx+fx)/2+kx;my=(hy+fy)/2
    blob(f,[(hx-2.2,hy),(mx-1.9,my),(fx-3.9,fy-2.3),(fx+3.9,fy-2.3),(mx+1.9,my),(hx+2.2,hy)],'vVx',1,0,1,1)
def arm(f,p,hand='fist'):
    tube(f,p,1.8,1.6,'bcd');x,y=p[-1]
    if hand=='fist': ell(f,x,y,2.6,2.5,'bcde')
    if hand=='up': f.st(int(x-2),int(y-7),['.dc..','.dc..','.dc..','.dc..','ddcc.','dcccc','dcccb','.cbb.'],1)
    if hand=='down': f.st(int(x-2),int(y-2),['.ddc.','dcccb','dcccb','.ccb.','.cb..','.cb..'],1)
FACE=dict(
 idle=['.KKK......KKK.','K...K....K...K','.WWWW....WWWW.','.WWKK....WWKK.','.WWKK....WWKK.','..............','..............','..KKKKKKKKKK..','...KSSSSSSK...','....KMMMMK....','.....KKKK.....'],
 blink=['..............','.KKK......KKK.','K...K....K...K','..............','.KKKK....KKKK.','..............','..............','..KKKKKKKKKK..','...KSSSSSSK...','....KMMMMK....','.....KKKK.....'],
 look=['.KKK..........','K...K.....KKK.','.WWWW....KWWWK','.KKWW....KKWW.','.KKWW....KKWW.','..............','..............','..............','...KKKKKKK....','....KSSSK.....','.....KKK......'],
 low=['..............','KKKK......KKKK','...KKK..KKK...','.WWWW....WWWW.','.WKKW....WKKW.','.WKKW....WKKW.','..............','..............','....KKKKKK....','..............','..............'],
 cool=['..KK......KK..','.K..K....K..K.','..............','..KK......KK..','.K..K....K..K.','..............','.KKKKKKKKKKKK.','..KSSSSSSSSK..','..KmMMMMMMmK..','...KmMMMMmK...','....KKKKKK....'],
 star=['..............','KKKK......KKKK','...KK....KK...','.WWWW....WWWW.','.KKWW....KKWW.','.KKWW....KKWW.','..............','..KKKKKKKKKK..','...KSSSSSSK...','....KMMMMK....','.....KKKK.....'])
SIDE_R=['.....KKK','....K...','.....WWW','.....WKK','.....WKK','........','........','..KKKKKK','...KSSSS','....KMMM','.....KKK'];SIDE_L=['KKK.....','...K....','WWW.....','KKW.....','KKW.....','........','........','KKKKKK..','SSSSK...','MMMK....','KKK.....']
def face(f,x,y,g):
    """a dark line round the eyes and teeth only, so the face stays light"""
    x,y=int(x),int(y);f.st(x,y,[''.join(c if c not in 'K' else '.' for c in r) for r in g],1);f.st(x,y,g,0)
def done(f): return ground(f,59).line().tidy(2,[(26,24,54,54)])
def swirl(f,y,l,r,c='S',h=2):
    """a line of speed round him, only outside his body"""
    for x in range(int(l),int(r)):
        yy=int(y+h*sin((x-l)/(r-l)*pi)+.5)
        for q in((x,yy),(x,yy+1)):
            if q not in f.m: f.m[q]=f.P[c]
def frames():
    o=[];X=39.5
    def flick(n): return lambda i,j:'w' if (i+j*2+n)%9==0 else 'e' if (i*2+j+n)%7==0 else None
    # 1 to 4 standing: his hip never stops, one foot taps, the light walks over the tiles
    for n,(hx,ln,yy,tap,face_) in enumerate(((0,0,39,0,'idle'),(-.8,-.8,38.6,1,'idle'),(0,0,39.4,0,'idle'),(.8,.8,39,0,'idle'))):
        f=F(*SIZE,P);leg(f,35+hx,50,33.5,59,-.6,-1);leg(f,44+hx,50,46.5,59-tap,.6,1)
        arm(f,[(29+hx,40),(24+hx*1.5,44),(27+hx,48)])
        lemon(f,X+hx,yy,12.2,12.6,0,flick(n),ln);arm(f,[(50.6+hx,40),(55.6+hx*1.5,43.6+hx),(55+hx,48.5)])
        face(f,33+round(hx),33+(n==2),FACE[face_]);o.append(done(f))
    # 5 blink
    f=F(*SIZE,P);leg(f,35,50,33.5,59,-.6,-1);leg(f,44,50,46.5,59,.6,1);arm(f,[(29,40),(24,44),(27,48)]);lemon(f,X,39,12.2,12.6,0,flick(4));arm(f,[(50.6,40),(55.6,44),(55,48.5)]);face(f,33,33,FACE['blink']);o.append(done(f))
    # 6 looks to his right, tiles and all
    f=F(*SIZE,P);leg(f,35,50,33.5,59,-.6,-1);leg(f,44,50,46.5,59,.6,1);arm(f,[(29,40),(23.4,43),(25,48)]);lemon(f,X-.4,39,12.2,12.6,.24,flick(5),-.5,-.15);arm(f,[(50.6,40),(55.6,44),(54,48.5)]);face(f,31,33,FACE['look']);o.append(done(f))
    # 7 ready: winds himself up, low, both arms to one side
    f=F(*SIZE,P);leg(f,35,53,32.5,59,-1.4,-1);leg(f,44,53,48,59,1.4,1);arm(f,[(50,42),(56,46),(60,43)]);lemon(f,X+.5,41.6,12.8,11.8,-.3,flick(6),1);arm(f,[(30,44),(39,50.5),(49,49)]);face(f,35,36,FACE['low']);o.append(done(f))
    # 8 ready: goes up on one toe and starts to turn, his face slips round the side
    f=F(*SIZE,P);leg(f,38,50,37,59,-.4,-1);leg(f,43,49,50,55,1.6,1);arm(f,[(50,37),(57,35),(62,37)]);lemon(f,X,37.6,11.6,13,-1,lambda i,j:'q' if (i+j)%5==0 else 'w' if (i+j)%5==1 else None,0,.75);arm(f,[(29,38),(23,36),(18,39)]);face(f,43,32,SIDE_R);swirl(f,50,22,34);swirl(f,30,50,62,'x');o.append(done(f))
    # 9 the trick: his back, a band of light runs over the tiles
    f=F(*SIZE,P);leg(f,41,50,42,59,.4,1);leg(f,36,49,29,54,-1.6,-1);lemon(f,X,37,11.4,13.2,3,lambda i,j:'k' if (i-j)%6==0 else 'w' if (i-j)%6==1 else 'q' if (i-j)%6==2 else None,0,None);arm(f,[(30,37),(22,34),(17,36)]);arm(f,[(49,37),(57,34),(62,36)]);swirl(f,44,14,66,'S',4);swirl(f,29,16,28,'x');swirl(f,52,48,62,'x');o.append(done(f))
    # 10 the trick: comes round the other side, the light goes with him
    f=F(*SIZE,P);leg(f,38.5,50,38,59,0,-1);leg(f,43,49,50,56,1.6,1);arm(f,[(29,37),(23,33),(18,31)]);lemon(f,X,37.4,11.6,13,1,lambda i,j:'q' if (i+j)%6==0 else 'w' if (i+j)%6==1 else 'k' if (i+j)%6==2 else None,0,-.75);arm(f,[(50,37),(56,33),(61,31)]);face(f,28,32,SIDE_L);swirl(f,46,48,64);swirl(f,48,14,28,'x');o.append(done(f))
    # 11 the trick: stops dead, facing you
    f=F(*SIZE,P);leg(f,34.6,51,30.5,59,-.6,-1);leg(f,44.6,51,49,59,.6,1);arm(f,[(29,40),(21,38),(16,43)]);lemon(f,X,39,12.4,12.4,0,lambda i,j:'w' if j%3==0 else 'q' if j%3==1 and i%2 else None);arm(f,[(50,40),(58,38),(63,43)]);face(f,33,33,FACE['cool']);o.append(done(f))
    # 12 the trick: one finger to the sky, hip out, every tile lit
    f=F(*SIZE,P);leg(f,36,51,29.5,59,-1.2,-1);leg(f,45.6,50.6,47.5,59,2,1);arm(f,[(30,42),(24.6,46),(27.4,49.6)]);lemon(f,X+1,39,12.3,12.6,.1,lambda i,j:('w','k','q',None,'e')[(i*2+j*3)%5],1.6);arm(f,[(50,37),(57,30),(60.5,22)],'up');face(f,34,33,FACE['star'])
    star(f,22,29,3,'w','q');star(f,66,39,2,'w','k');star(f,31,18,2,'w','k');o.append(done(f))
    # 13 settles back into the beat
    f=F(*SIZE,P);leg(f,35.6,50,33.5,59,-.6,-1);leg(f,44.6,50,46.5,59,.8,1);arm(f,[(29.4,40),(24,44),(27,48.4)]);lemon(f,X+.5,39.2,12.2,12.6,.06,flick(8),.6);arm(f,[(51,40),(57,37),(59.6,31.6)]);face(f,33,33,FACE['cool']);star(f,65,26,2,'w','q');o.append(done(f))
    return fit(o,CX,None)
