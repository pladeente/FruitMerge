"""Past It: the back of the fruit bowl. Every fruit has gone off the way that fruit really does"""
from mat import *
K='#2b1b14';W='#ffffff'
FZ=['#ffffff','#e4e6da','#b9bfae','#8b9483'] # fuzz
GM=['#c3d6b4','#7fa38a','#557a68','#355246'] # blue-green mould
def fuzz(s,x,y,rx,ry=None,a=0,seed=1,core=GM,rim=FZ,clip=None,k=1):
    """a patch of mould: spored in the middle, a white furry edge with hairs standing off it"""
    ry=ry or rx;rd=random.Random(seed);N=clip if clip is not None else s.n
    def bl(m):
        o=set();C,Sn=math.cos(math.radians(a)),math.sin(math.radians(a));p1,p2=rd.uniform(0,6),rd.uniform(0,6)
        for q in N:
            dx,dy=q[0]+.5-x,q[1]+.5-y;u,v=(dx*C+dy*Sn)/(rx*m),(-dx*Sn+dy*C)/(ry*m);t=math.atan2(v,u)
            if math.hypot(u,v)<1+.1*math.sin(t*5+p1)+.07*math.sin(t*3+p2):o.add(q)
        return o
    st=rd.getstate();A=bl(1);rd.setstate(st);B=bl(.72 if rx>3 else .55);rd.setstate(st);C2=bl(.4)
    h=(grow(A)-A)&N;s.put({q for q in h if (q[0]*3+q[1]*5)%7<3},rim[1])
    s.put(A,rim[1]);s.put({q for q in A if (q[0]+.5-x)+(q[1]+.5-y)<-rx*.35},rim[0]);s.put({q for q in A if (q[0]+1,q[1]) not in A or (q[0],q[1]+1) not in A},rim[2])
    if core:
        s.put(B,core[1]);s.put({q for q in B if (q[0]+.5-x)+(q[1]+.5-y)<-rx*.2 and (q[0]+q[1])&1},core[0]);s.put(C2,core[2])
        for q in B:
            if rd.random()<.16*k:s.p[q]=core[3] if q in C2 else core[2]
    return A
def fly(s,x,y,f=1):
    X=lambda v:x+v*f
    g={'k':'#1c1420','r':'#c8323c','w':'#cfe4ee','b':'#4a4a6a'}
    rows=['.ww..','wwwk.','.kbkr','kkkkr','.k.k.']
    for j,r in enumerate(rows):
        for i,c in enumerate(r):
            if c in g:s.put([(X(i),y+j)],g[c],0)
def cherry(): # shrivelled on the stalk
    return raw(0,"""
.....af.....
...aafea....
..aRcbbda...
.aRcbdccKwa.
.acbdccdKKa.
adKwcccRcdea
acKKdcccKdea
.adccccKcea.
.accKKKccea.
..aedcdeea..
...aaeeaa...
.....aa.....""",dict(a=K,R='#d99a86',b='#a9534c',c='#c06e62',d='#8a3e3e',e='#6a2c30',f='#6b4a2a',w='#f3e6d8',K='#2b1014'))
def straw(): # wearing a grey fur hat
    return raw(1,"""
......abaa......
....abcbdbaa....
...abacdcabea...
..aebdeabdeaea..
.aRReFFaRcFWFWa.
.aRcKRRccKFWWFW.
aRcKcKccFFWWgWFa
aRccccccFWgWWWFa
acsccsccFFWWFgea
acccKccccFFFcKea
.adcKKcsccsKKea.
.adsdKKKKKKdsea.
..aedcKKKKddea..
...aedsddsdea...
....aaeedeaa....
......aaaa......""",dict(a=K,b='#a08a4a',c='#7d6a38',d='#5c4a28',e='#6e3038',R='#dba0a0',F=FZ[2],W=FZ[1],g=FZ[3],s='#8a6a3a',K='#3a1a24')|{'c':'#b8727a','b':'#a08a4a','d':'#94505c'})
def grape(): # a raisin
    s=S(2);k='#22121f';P=['#c9a3b4','#94697f','#6e4660','#4c2c46','#341c32'];s.ball(s.n,P,t=(.94,.6,.16,-.12))
    for p in(((2,5),(5,3),(7,6),(9,3)),((11,2),(12,5),(15,4),(16,7)),((1,9),(4,9.6),(6,8),(9,9)),((11,8),(12,6.6),(13.6,8.6),(18,8)),((2,14),(3.6,15),(4,17),(7,17)),((8,17),(11,16.4),(12,18),(14,16)),((15,13),(17,14),(15,16),(17,16)),((17,10),(18,11.4),(17,12.6),(18.4,13))):
        g=path(bz(*p))-near(2,0);s.put({(x,y+1) for x,y in g}-near(2,0),P[1]);s.put(g,P[4])
    s.put(face(2)['m'],k);s.put(P_('11:10,11;10:12'),P[3]);ew(s,2,k,'#f3e6d8')
    s.out(k);s.st(8,0,'ts/st/.t',{'t':'#6b4a2a','s':'#9a7444'},0);return s.img()
P_=P
def lemon(): # the green one, from the bottom of the bag
    s=S(3);s.ball(s.n,['#f0dc90','#dcb84e','#bd9234','#8f6a26','#6b4c1e'],t=(.94,.55,.1,-.16));b=face(3)
    for x,y in((4,14),(7,16),(9,19),(12,21),(4,7),(8,4)):s.st(x,y,'s',{'s':'#8f6a26'})
    fuzz(s,18.4,3.6,6.6,5,30,5,['#c9d88a','#8fa84a','#66803a','#45592a']);fuzz(s,4.6,18.6,3.4,3,0,8,['#c9d88a','#8fa84a','#66803a','#45592a'])
    s.put((grow(b['e'][1])-b['e'][1])&s.n,'#8f9a72');ew(s,3,K,'#fff6dc');s.put(b['m'],K);s.put(P('11:14,15;12:13,16;13:12;14:12'),'#8f6a26')
    s.put(P('12:6-9;13:8,9'),'#a87c2c')
    s.out(K);s.st(11,0,'ts/st',{'t':'#6b4a2a','s':'#8a6a3a'},0);return s.img()
def orange(): # gone soft and blue down one side
    s=S(4);C=['#eebc84','#cf8440','#a9602a','#7d421f','#5c2f1a'];s.ball(s.n,C,t=(.93,.55,.12,-.14));b=face(4)
    for x,y in((5,8),(8,5),(11,7),(3,13),(6,15),(19,3),(22,6),(12,23),(18,24),(24,14)):s.put([(x,y)],C[3]);s.put([(x+1,y+1)],C[1])
    # the side that fell in: puckered folds
    for p in(((3,10),(6,12),(5,15),(3,17)),((17,1.6),(18,4),(21,4),(24,7)),((20,22),(22,21),(24,22),(25,19))):g=path(bz(*p));s.put({(x+1,y+1) for x,y in g}&s.n,C[1]);s.put(g&s.n,C[4])
    A=fuzz(s,7.4,22.6,6.6,4.6,24,3);fuzz(s,21.6,5,2.4,2,0,9);fuzz(s,3.4,11,1.5,1.8,0,4,None)
    s.put((grow(b['m'])-b['m'])&A,GM[2]);ew(s,4,K,'#fff0d8');s.put(b['m'],K)
    for e in b['e']:s.put({(x,y+1) for x,y in e}-e,C[3])
    s.out(K);l=P('3:11-13;4:11-14;5:12-15;6:13-15;7:15');s.put(grow(l)-l,K);s.put(l,'#7d6a38');s.put(P('3:11;4:12,13;5:14'),'#b09a58');s.put(P('5:12;6:13;7:15'),'#544523');return s.img()
def apple(): # brown under the thumb, and somebody lives here
    s=S(5);C=['#dba08c','#b06052','#8d423e','#692c30','#4a1e26'];s.ball(s.n,C,t=(.94,.6,.14,-.14));b=face(5);k='#2b0f18'
    # the big bruise, in rings
    for r,cl in((9.4,'#7d4a34'),(8,'#8f5c3c'),(5.4,'#6e4028'),(3,'#54301f')):
        e={q for q in s.n if math.hypot((q[0]+.5-24.4),(q[1]+.5-14)*1.1)<r+.6*math.sin(math.atan2(q[1]-14,q[0]-24.4)*4+r)};s.put(e,cl);
        if r>8:s.dith((grow(e)-e)&s.n,cl)
    for p in(((17,14),(19,12),(18,9),(21,7)),((29,20),(31,18),(31,14),(33,13)),((20,22),(24,20),(27,20.6),(29,19))):g=path(bz(*p))&s.n;s.put(g,C[4])
    # wrinkles by the chin
    for p in(((13,31),(17,29.6),(20,31),(23,30)),((22,30),(26,29),(27,27),(30,26))):g=path(bz(*p))&s.n;s.put({(x,y+1) for x,y in g}&s.n,C[2]);s.put(g,C[4])
    for e,r in zip(b['e'],b['r']):s.put(grow(r),C[3]);s.put(r,C[1]);s.put(e,k)
    for g in b['g']:s.put(g,'#f3e6d8')
    s.put({(x+1,y-1) for x,y in grow(b['m'])}-b['m'],C[1]);s.put(b['m'],k);s.put(b['t'],'#e0c878')
    # the worm, out for a look
    h=ell(25,13.4,3.4,2.8);s.put(h,'#24100e');s.put({q for q in grow(h)-h if q[1]>13},'#b58050')
    w=taper(bz((25,14.6),(23.4,10),(26,8),(29.4,9)),3.6,3.6);s.put(grow(w)-w-{q for q in h if q[1]>14},'#24100e');s.put(w,'#b7cf6a');s.put({q for q in w if (q[0]-1,q[1]) not in w or (q[0],q[1]-1) not in w},'#e2efa0');s.put({q for q in w if (q[0]+1,q[1]) not in w or (q[0],q[1]+1) not in w},'#86a044')
    s.st(28,8,'k/./k' if 0 else 'k.k',{'k':'#1c1420'});s.st(28,10,'.m',{'m':'#5c7030'})
    s.out(K);st=line([(27.6,8),(29,5.4),(31.6,4)],2);
    st={(29,5),(30,4),(31,4),(30,5),(29,6),(32,3)};s.put(grow(st)-st,K,0);s.put(st,'#7d5a34',0);s.put({(30,4),(31,4)},'#a87c4c',0);return s.img()
def pear(): # it was tired before any of this
    s=S(6);C=['#eedcb0','#d4b47c','#b08c58','#86643e','#5e4430','#432f26'];s.ball(s.n,C,t=(.93,.58,.2,-.04,-.24));b=face(6)
    for x,y,a,c,r in((31,9.4,5,5.6,-30),(6.4,29.4,4,4.6,30),(17.6,12.4,2.6,1.8,20),(33.4,24,2.2,4,10),(19,34.6,6,1.6,0)): # soft brown spots
        e=ell(x,y,a,c,r)&s.n;s.put((grow(e)-e)&s.n&{q for q in s.n if (q[0]+q[1])&1},'#86643e');s.put(e,'#86643e');s.put(ell(x+.4,y+.4,a*.66,c*.66,r)&s.n,'#664428');s.put(ell(x+.6,y+.6,a*.3,c*.3,r)&s.n,'#4a3020')
    for x,y in((9,10),(12,16),(21,8),(25,17),(23,20),(5,16),(10,27),(27,29),(22,34),(15,8),(29,31)):s.st(x,y,'s',{'s':'#6b4a2a'})
    z=b['z'];s.put(z,'#94704a');s.put({(x,y-1) for x,y in z}-z,C[0]);s.put({(x,y+1) for x,y in z}-z,'#6b4a30')
    # bags that reach the mouth
    for g,x in zip(b['b'],(7,28)):
        g=g|{(x+i,24) for i in range(0,3)}|{(x+i,25) for i in range(0,2)};s.put({(p,q+1) for p,q in g}-g,C[1]);s.put(g,'#6e4a52');s.put({q for q in g if q[1]>23},'#8a6460')
    for l in(line([(5,18.6),(10,17.4)]),line([(27,16.8),(32,18.2)])):s.put(l,C[4])
    s.put(b['m'],K);s.put({(15,30),(19,30)},K);ew(s,6,K,'#fff0d8')
    # juice
    s.st(17,30,'j/j/J/j',{'j':'#d9a85a','J':'#f3d490'})
    s.out(K);st=line(bz((13.6,3),(14.4,5),(16,7.6)),2);s.put(grow(st)&s.n,K);s.put(st,'#5e4430');s.put({q for q in st if (q[0]-1,q[1]) not in st},'#86643e')
    fly(s,21,5);return s.img()
def pine(): # weeping at the eyes, black in the cells, the crown gone to straw
    s=S(7);C=['#efd894','#d6b258','#b0863a','#80592a','#5a3c22'];c=22;p=7;b=face(7);bad={(-1,2),(2,3),(-2,-1),(1,-2),(3,0),(0,3),(-3,1),(2,-1),(3,2),(-1,-2)}
    for q in s.n:
        dx,dy=(q[0]+.5-c)/22.6,(q[1]+.5-c)/22.6;r=min(.985,math.hypot(dx,dy));k=math.asin(r)/max(r,1e-6)*13.6;X,Y=dx*k,dy*k*.86
        u,v=(X+Y)/p+.5,(X-Y)/p+.5;a,d=u%1-.5,v%1-.5;L=lat(s,*q);n=0 if L>.8 else 1 if L>.42 else 2 if L>.02 else 3;j=(math.floor(u),math.floor(v))
        if abs(a)>.42 or abs(d)>.42:s.p[q]='#80592a' if L>.3 else '#5a3c22'
        elif j in bad:s.p[q]='#4a2f1c' if abs(a)<.25 and abs(d)<.25 else '#6b4726'
        elif abs(a)<.13 and abs(d)<.13:s.p[q]=C[min(4,n+2)]
        else:s.p[q]=C[n] if a<0 else C[min(4,n+(1 if d<0 else 0))]
    s.put(grow(b['r']),C[3]);s.put(b['r'],C[2]);s.put({q for q in b['r'] if q[1]<27},C[1]);s.put(grow(b['m']),K);s.put(b['m'],K)
    fuzz(s,22.4,35,4.6,2.6,0,2,GM,FZ,b['m'])
    for x in(11.5,32.5):
        X=int(x);e=ell(x,20.8,4.2,3.2);s.put(grow(e),C[3]);s.put(e,C[1]);s.put({q for q in e if q[1]>=21},C[2]);s.put({(X+i,22) for i in range(-2,3)}|{(X-3,21),(X+3,21)},K);s.put({(X+i,23) for i in range(-2,3)},'#6b4a52')
        s.st(X+(1 if x<20 else -2),24,'jj/Jj/Jj/jj/.j' if x<20 else 'jj/Jj/jj/j.',{'j':'#d99a3a','J':'#ffd98a'})
    fuzz(s,37,30,4.4,4,0,6);fuzz(s,8,35,3.6,3,30,12)
    s.out(K);D=['#d0b070','#9a7a44','#5e4628']
    for q,w in(((22,8),(17,5),(12,8),(11,13)),2.8),(((22,8),(28,5),(32,9),(32.6,14)),2.8),(((22,8),(19,2),(15,2),(13.4,5)),2.2),(((22,8),(26,2),(30,3),(31,6)),2.2),(((21,9),(18,10),(18.6,14),(16,17)),2.6),(((23,9),(26,11),(24.6,15),(26,18)),2.6),(((22,8),(21,4),(24,2),(23,1)),2.2):
        a=taper(bz(*q),w,1);s.put({v for v in grow(a)-a if v in s.n},K);s.put(a,D[1],2);s.put({v for v in a if (v[0]-1,v[1]) not in a or (v[0],v[1]-1) not in a},D[0],2);s.put({v for v in a if (v[0]+1,v[1]) not in a or (v[0],v[1]+1) not in a},D[2],2)
    return s.img()
def peach(): # brown rot, spreading in rings of little tufts, as it does on a real one
    s=S(8);C=['#f0c4b0','#d99a86','#b87468','#8a5054','#623a44'];s.ball(s.n,C,t=(.93,.55,.12,-.14));b=face(8);f=b['f'];ox,oy=36.5,29
    def w(q):t=math.atan2(q[1]-oy,q[0]-ox);return math.hypot(q[0]+.5-ox,q[1]+.5-oy)+.9*math.sin(t*4+1)+.6*math.sin(t*7)
    A={q for q in s.n if w(q)<17.4 and q[0]>19};s.dith((grow(A)-A)&s.n,'#7a4a32');s.put(A,'#7a4a32')
    s.put({q for q in A if w(q)>15.6},'#9a6440');s.put({q for q in A if w(q)<9},'#5e3626');s.dith({q for q in A if 9<=w(q)<10},'#5e3626')
    A-=ell(24.5,20,5.4,3.6)
    s.put({q for q in A if 11.6<w(q)<13},'#8f5c3c') # an older ring inside it
    BR=['#f0e6c8','#d6c496','#b39c6a','#8a7448'];fuzz(s,ox,oy,6.8,6,10,5,BR,['#fff8e4','#efe4c4','#c9b88e','#a8946a']);fuzz(s,31.6,38.6,2.6,1.8,20,2,None,['#fff8e4','#efe4c4','#c9b88e','#a8946a']);fuzz(s,40.6,18.6,1.8,1.5,0,7,None,['#fff8e4','#efe4c4','#c9b88e','#a8946a'])
    for k,cl in((1,C[3]),(2,C[2])):s.put({(x+k,y) for x,y in f},cl)
    s.put(f,'#4a2430');s.put({(x-1,y) for x,y in f}-f,C[0])
    for p in(((14,38),(18,40),(20,38),(24,41)),((3,34),(5,36),(4,38),(8,40)),((15,8),(19,7),(20,10),(24,9))):g=path(bz(*p))&s.n;s.put({(x,y+1) for x,y in g}&s.n,C[0] if p[0][1]<20 else C[1]);s.put(g,C[3])
    s.put(b['h'],C[3]);ew(s,8,'#3a1a26','#fff0e4');s.put(b['c'],'#94505c');s.put(P('18:6,7'),'#94505c')
    s.put(b['m'],'#a8484c');s.put(b['k'],'#3a1a26');s.put(P('27:8;31:9'),'#d98a80');s.put(P('29:11;33:11'),'#7a2c3a')
    s.out(K);l=leafy(s,bz((23.6,1),(26,2),(25,5),(28,9)),2.6,K,('#b09a58','#7d6a38','#544523'));return s.img()
def rock(): # the net has cracked, black spots have got in, and it is starting to weep
    s=S(9);c=26;C=['#ece4bc','#cfc48e','#a89a66','#7c6e48','#544a34'];s.ball(s.n,C[1:],t=(.72,.2,-.14));b=face(9);nr=near(9,2)
    rd=random.Random(2)
    for q in s.n: # the netting, corky and raised, with gaps
        dx,dy=(q[0]+.5-c)/26.6,(q[1]+.5-c)/26.6;r=min(.985,math.hypot(dx,dy));k=math.asin(r)/max(r,1e-6)*18.5;X,Y=dx*k,dy*k
        u,v=(X+Y*.35+.9*math.sin(Y*.6))/5.4,(Y-X*.25+.9*math.sin(X*.55))/5;L=lat(s,*q);a,d=u%1,v%1;g=(math.floor(u*2)*7+math.floor(v*2)*5)%6
        if (a<.24 or d<.26) and g:s.p[q]=C[0] if L>.4 else C[1] if L>.05 else C[2]
        elif a<.38 or d<.42:s.p[q]=C[3] if L<.35 else C[2]
    # sunken soft patch
    A={q for q in s.n if math.hypot((q[0]+.5-31.5)/10.4,(q[1]+.5-15.4)/6.6)<1+.13*math.sin(math.atan2(q[1]-15.4,q[0]-31.5)*3+.8)};s.dith((grow(grow(A))-A)&s.n,'#7c6e48')
    for q in A:
        t=(q[0]+.5-31)+(q[1]+.5-16);s.p[q]='#6b5a38' if t<-6 else '#8a7a4c' if t<5 else '#b8a870'
    s.put({q for q in A if (q[0]-1,q[1]) not in A or (q[0],q[1]-1) not in A},'#443824');fuzz(s,37,20.4,4.2,3,30,14);fuzz(s,26,11,1.8,1.5,0,3,None)
    for x,y,r in((20,8.4,1.7),(43,24,2),(24,30,1.6),(12,40,2),(46,30,1.2),(16,24,1.3),(34,29,1.2),(28,48,1.6)): # black spot, each in a pale ring
        e=ell(x,y,r)&s.n;s.put(grow(e)&s.n,C[0]);s.put(e,'#2f2a22');s.put([(int(x-.6),int(y-.6))],'#5e584a')
    cr=path([(35,1.6),(33,4.6),(36,7),(34.4,10)]);cr2=path([(50,20),(46,21),(45,18.6),(41,19)]);
    for g in(cr,cr2):s.put(grow(g)&s.n,C[1]);s.put(g&s.n,K)
    m=b['m'];s.put(grow(grow(m)),C[2]);s.put({(x+1,y-1) for x,y in grow(m)}-grow(m),C[0]);s.put({(x,y+2) for x,y in m}-grow(m),C[0]);s.put(m,K)
    s.st(23,43,'jj/Jj/Jj/jj/Jj/.j' if 0 else 'jj/Jj/Jj/Jj/jj',{'j':'#c9973a','J':'#f3d490'})
    for x,y in((9.5,12.5),(40.5,36.5)):s.put(ell(x,y,4.2),C[3]);s.put(ell(x,y,3.2),C[1]);s.put({q for q in ell(x,y,4.4) if q[1]>y+2},'#6e4a52')
    ew(s,9,K);s.out(K);return s.img()
def melon(): # still laughing. It split a week ago
    s=S(10);c=30;C=['#cfd08c','#a3a656','#7d8440','#5e6234','#454830'];s.ball(s.n,C,t=(.95,.6,.16,-.14));b=face(10)
    from melon_rind import stripes
    a=stripes(s)
    for q in a:
        v=lat(s,*q);s.p[q]='#5c5428' if v>.6 or (v>.54 and (q[0]+q[1])&1) else '#454020' if v>.14 or (v>.08 and (q[0]+q[1])&1) else '#332f1c'
    # soft brown where it lay
    A={q for q in s.n if q[1]>47+2*math.sin(q[0]*.3) and q[0]<34 and q not in near(10,1)};s.dith((grow(A)-A)&s.n,'#6b4c2c');s.put(A,'#6b4c2c');s.put({q for q in A if q[1]>52},'#543a24')
    # the split, pink gone brown, a few seeds hanging on
    P1=[(44,5),(42,9),(46,12),(44,16),(49,19),(47.6,14),(50,12),(47,8)];sp=poly([(41,3),(40.4,8),(43.4,11),(41.6,14),(46,18.4),(47.6,21.4),(48.6,16),(51.4,14.6),(48.4,10.6),(49,7.6)])&s.n
    s.put(grow(grow(sp))&s.n,'#d9d6a0');s.put(grow(sp)&s.n,K);s.ball(sp,['#d98a78','#b0605a','#83403f'],t=(.62,.3),dw=.05)
    for x,y in((43,7),(46,10),(45,14),(48,13),(47,17)):s.st(x,y,'k/k',{'k':'#241016'})
    s.put({(x-1,y) for x,y in sp if (x-1,y) not in sp}&s.n,'#241016')
    fuzz(s,12,14,6.6,4.8,-40,3);fuzz(s,52,43,3.4,4.4,10,8);fuzz(s,21,54,4.4,2.4,10,5)
    for e,l in zip(b['e'],b['l']):s.put(l,'#b5706c');s.put(e,K)
    s.put({(x+1,y+1) for x,y in b['m']}-b['m'],C[1]);s.put(b['m'],K);s.st(37,38,'.tt/.tt/..t' if 0 else 'tt/tt',{'t':'#b89a50'});s.put(b['g'][0],'#f6f0d0')
    top={x:min(y for X,y in b['m'] if X==x) for x in{x for x,_ in b['m']}};s.put({(x,y) for x,y in b['m'] if y<=top[x]},K)
    for q in b['q']:s.put([q],'#4a3a22')
    s.out(K)
    leafy(s,bz((30.6,4),(35,2),(36,7),(40,9)),3.4,K,('#b09a58','#7d6a38','#544523'));st=line([(29.4,1),(29,5)],2);s.put(grow(st)&s.n,K);s.put(st&s.n,'#5e4430');s.put({q for q in st&s.n if (q[0]-1,q[1]) not in st},'#86643e')
    fly(s,14,38);return s.img()
F={0:cherry,1:straw,2:grape,3:lemon,4:orange,5:apple,6:pear,7:pine,8:peach,9:rock,10:melon}
