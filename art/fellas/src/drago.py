from brush import *
P=dict(a='#7a1450',b='#b81e68',c='#ee3f8a',d='#ff80ae',e='#ffc0cf',
 j='#164a40',J='#2a7c44',g='#5cba48',l='#b4e868',
 p='#c0a8c4',P='#ece0e6',o='#fbf6ee',
 m='#5a1038',r='#e0405c',y='#ffc23c',Y='#ffe88a')
RARE=1;CX,GY=39.5,59;NAME='drago';SIZE=(90,90)
HOLD=[(0,2),(1,2),(2,2),(3,2)]*2+[(4,1),(0,2),(1,2),(5,6),(0,2),(6,3),(7,2),(8,1),(9,2),(10,4),(9,1),(10,1),(11,3),(12,4)]
PINK='abcde';GREEN='jJgl'
SEEDS=[(-3,-4),(1,-3),(-1,-1),(3,-1),(-4,0),(1,1),(-2,3),(3,3)]
def fig(hx=0,hy=0,bx=0,by=0,bw=0,bh=0,tail=((51,55),(59,56),(65,52),(65,47)),tip=(64,41),wing=((61,32),(60,41)),crest=((36,20),(43,20),(49,24),(52,31)),arm=((33.5,48),(31,50)),arm2=((44,50),(41,52)),feet=((37,57),(47,57))):
    """tail, wings, body, feet, crest, head, arms: back to front. Gives back the middle of the head"""
    f=F(*SIZE,P);BX,BY=43+bx,49+by;HX,HY=36.5+hx,34+hy
    leaf(f,tail[-1][0],tail[-1][1],tip[0],tip[1],5.5,GREEN,.6)
    tube(f,[(BX+3,BY+4)]+list(tail),4,1.4,PINK)
    for i,(x,y) in enumerate(wing): leaf(f,BX+4,BY-4+i*3,x,y,7.6-i*1.4,GREEN,-1.6+i)
    ell(f,feet[0][0],feet[0][1],4,2.3,'abcd')
    ell(f,BX,BY,9+bw,8.8+bh,PINK)
    leaf(f,BX+7+bw,BY+3,BX+12+bw,BY+1,3.6,'Jgl',0,0)
    S={(round(BX-3+u),round(BY+1+v)) for u,v in SEEDS}
    ell(f,BX-3,BY+1.2,5.9+bw,6.9+bh,'pPo',th=(-.1,.35))
    for x,y in S:
        if (x,y) in f.m and f.m[x,y]!=K: f.m[x,y]=K
    ell(f,feet[1][0],feet[1][1],4.6,2.5,'abcd')
    for (x,y),n in((feet[0],2),(feet[1],3)):
        for k in range(n): f.m[int(x-3+k*2),int(y+1)]=P['Y' if k<n-1 else 'y']
    for i,(x,y) in list(enumerate(crest))[::-1]: leaf(f,HX+i*2.5,HY-6+i*2.2,x+hx,y+hy,5.6,GREEN,.8)
    tube(f,[(BX-6,BY-4),arm[0],arm[1]],1.9,1.5,'bcd')
    ell(f,HX,HY,10.3,8.8,PINK)
    tube(f,[(BX+1,BY-3),arm2[0],arm2[1]],1.9,1.5,'bcd')
    return f,HX,HY
LOOK=['KKK..','WWWKK','WKKWW','WKKWW','.WWW.'];LOOK2=['..KKK','KKWWW','WKKWW','WKKWW','.WWW.']
BACK=['.KKK.','WWWWW','WWKKW','WWKKW','.WWW.']
SHUT=['.....','.....','KKKKK','.KKK.','.....'];TIGHT=['K....','.KK..','...KK','.KK..','K....'];TIGHT2=['....K','..KK.','KK...','..KK.','....K']
WIDE=['.WWW.','WWWWW','WKKWW','WKKWW','.WWW.'];HAPPY=['..K..','.K.K.','K...K','.....','.....']
def eyes(f,HX,HY,a,b,ln=1): f.st(int(HX-8.5),int(HY-6),a,ln);f.st(int(HX+.5),int(HY-6),b,ln)
def snout(f,HX,HY,puff=0,smile=1,dx=0):
    x,y=HX-5+dx,HY+4.4
    ell(f,x,y,6.4+puff,4.1+puff*.5,PINK)
    f.m[int(x-4),int(y-2)]=K;f.m[int(x),int(y-2)]=K
    if smile==1: stroke(f,[(x-5,y+.4),(x-1,y+2),(x+4,y)],'K');f.m[int(x-3),int(y+2)]=P['o']
    if smile==2: stroke(f,[(x-3,y+1.4),(x+1,y+1.4)],'K',0)
def jaws(f,HX,HY,g):
    """mouth wide open to the left: jaw, red inside, tongue, snout"""
    x,y=HX-6,HY+3
    ell(f,x+1,y+g+1.6,5.4,2.8,'abcd');blob(f,[(x-5.5,y),(x-5,y+g+1),(x+3,y+g+1.5),(x+5,y)],'mm',1,0)
    ell(f,x,y+g,3.6,1.5,'rr',ln=0);ell(f,x,y-1.6,6.6,3.6,PINK)
    f.m[int(x-4),int(y-3)]=K;f.m[int(x),int(y-3)]=K
    for a in(-4,3): f.m[int(x+a),int(y+2)]=P['o']
    return x-5,y+g*.5+1
def jet(f,x,y,L,w,bits,ph=0):
    """juice and black seeds, straight out"""
    n=6;T=[(x-L*k/n,y-1-w*(k/n)-(1.3 if (k+int(ph*2))%2 else -.3)) for k in range(n+1)];B=[(x-L*k/n,y+1+w*(k/n)+(1.2 if (k+int(ph*2))%2 else -.4)) for k in range(n,-1,-1)]
    e=x-L;tip=[(e-3.5,y-w*.8),(e-1,y-w*.3),(e-5,y+ph*.5),(e-1,y+w*.4),(e-3,y+w)]
    blob(f,T+tip+B,'pPo',1,0,1,1)
    for k in range(int(L/2.6)):
        q=(k+.7+ph*.3)/(L/2.6);a=int(x-L*q);b=int(y+((k*7+int(ph*3))%5-2)/2*w*q*.8)
        for u in(0,1): f.m[a+u,b]=K
        if q>.45: f.m[a,b+1]=f.m[a+1,b+1]=K
    for a,b in bits: f.st(a,b,['.oo.','oKoP','oKPP','.Pp.'],1)
def done(f): return ground(f,59).line().tidy(3,[(0,18,27,58)])
def frames():
    o=[]
    def stand(a=LOOK,b=LOOK2,sm=1,ln=1,**k):
        f,x,y=fig(**k);snout(f,x,y,0,sm);eyes(f,x,y,a,b,ln);return done(f)
    # 1 to 4 standing: breathes, tail, wings and crest never still
    o.append(stand())
    o.append(stand(bh=.4,hy=-.7,tail=((51,55),(58,56.5),(65,53),(66,48)),tip=(66,42),wing=((60,30),(60,39)),crest=((37,20),(44,20),(50,25),(53,32))))
    o.append(stand(bw=.4,hy=.4,tail=((51,55),(58,56.5),(66,53),(68,49)),tip=(69,43),wing=((62,34),(61,43)),crest=((36,20),(42,19),(48,23),(52,29))))
    o.append(stand(bw=.2,hy=.2,tail=((51,55),(58,56),(66,52),(67,47)),tip=(67,41),wing=((62,33),(61,42)),crest=((35,20),(42,20),(48,24),(51,30))))
    # 5 blink
    o.append(stand(SHUT,SHUT,1,0,tail=((51,55),(58,56),(65,52),(64,47)),tip=(62,41),wing=((61,32),(60,41))))
    # 6 looks back over his shoulder at his tail
    o.append(stand(BACK,BACK,2,1,hx=2,tail=((51,55),(59,56),(66,52),(67,46)),tip=(68,40),wing=((62,31),(62,40)),crest=((39,20),(46,21),(51,26),(53,33))))
    # 7 ready: goes down low and draws breath
    f,x,y=fig(hx=2,hy=5,by=1.6,bw=1.4,bh=-1.6,tail=((52,56),(60,57),(65,55),(68,51)),tip=(71,46),wing=((66,38),(66,46)),crest=((41,21),(47,22),(52,26),(54,32)),arm=((34,53),(31,56)),arm2=((44,53),(42,57)),feet=((38,57),(48,57)))
    snout(f,x,y,.4,2);eyes(f,x,y,LOOK,LOOK2);o.append(done(f))
    # 8 ready: cheeks full to bursting
    f,x,y=fig(hx=3,hy=2,by=.6,bw=1,tail=((52,56),(60,57),(66,53),(67,47)),tip=(68,40),wing=((64,28),(67,38)),crest=((44,20),(50,22),(54,27),(55,34)),arm=((34,50),(32,48)),arm2=((45,51),(43,49)),feet=((37,57),(47,57)))
    snout(f,x,y,2.2,2,-1);eyes(f,x,y,TIGHT,TIGHT2,0);o.append(done(f))
    # 9 the trick: rears up, wings wide, the first seeds are out
    up=dict(by=-2.5,bh=2.2,bw=-.6,bx=2)
    f,x,y=fig(hx=2,hy=-5,tail=((53,56),(60,57),(66,54),(68,48)),tip=(69,41),wing=((66,20),(71,33)),crest=((43,20),(50,22),(55,28),(56,35)),arm=((36,42),(31,40)),arm2=((44,46),(39,44)),feet=((40,57),(49,57)),**up)
    m=jaws(f,x,y,3);jet(f,m[0],m[1],7,2,[(16,28),(14,35)]);eyes(f,x,y-1,WIDE,WIDE);o.append(done(f))
    # 10 the trick: a full jet
    f,x,y=fig(hx=3,hy=-5.6,tail=((53,56),(61,57),(67,53),(69,46)),tip=(72,40),wing=((67,18),(72,31)),crest=((46,20),(52,23),(56,29),(57,36)),arm=((36,41),(31,38)),arm2=((44,45),(39,42)),feet=((40,57),(49,57)),**up)
    m=jaws(f,x,y,4);jet(f,m[0],m[1],17,4.4,[(9,24),(6,38)],.4);eyes(f,x,y-1,LOOK,LOOK2);o.append(done(f))
    # 11 the trick: still going, further
    f,x,y=fig(hx=3.4,hy=-5,tail=((53,56),(61,57),(66,53),(67,46)),tip=(68,39),wing=((67,21),(72,34)),crest=((45,20),(52,22),(57,27),(58,34)),arm=((36,42),(32,38)),arm2=((44,45),(40,41)),feet=((40,57),(49,57)),**up)
    m=jaws(f,x,y,4.4);jet(f,m[0],m[1],19,5,[(10,41),(8,22)],1.2);eyes(f,x,y-1,LOOK,LOOK2);o.append(done(f))
    # 12 the trick: the last few drop out
    f,x,y=fig(hx=1,hy=-3,by=-1.4,bh=1.2,bx=1,tail=((52,56),(60,57),(65,53),(65,47)),tip=(63,41),wing=((64,27),(67,37)),crest=((40,20),(47,20),(53,25),(55,32)),arm=((35,45),(31,45)),arm2=((44,48),(40,48)),feet=((39,57),(48,57)))
    m=jaws(f,x,y,2.6)
    for a,b in((21,39),(16,45),(20,51),(11,53)): f.st(a,b,['.oo.','oKoP','oKPP','.Pp.'],1)
    eyes(f,x,y-1,WIDE,WIDE);o.append(done(f))
    # 13 settles back, very pleased
    o.append(stand(HAPPY,HAPPY,1,0,hy=.4,bw=.4,tail=((51,55),(58,56),(66,52),(67,47)),tip=(68,41),wing=((62,32),(61,41)),crest=((37,20),(44,20),(50,24),(53,31))))
    return fit(o,CX,None)
