"""Eden: left alone in the garden. Every fruit keeps its own colours, and a different plant has grown over it"""
from mat import *
W='#ffffff';G=['#a8e07c','#5fb84a','#2f7a2a','#1d4a1c']
def lf(s,x,y,a,l=4,w=2.6,g=G,ol=1,clip=0):
    """one leaf from (x,y) at angle a"""
    t=math.radians(a);p=bz((x,y),(x+math.cos(t)*l*.5-math.sin(t)*.5,y+math.sin(t)*l*.5+math.cos(t)*.5),(x+math.cos(t)*l,y+math.sin(t)*l));b=taper(p,1,1,w)
    b={q for q in b if q in s.n or clip}
    if ol:s.put((grow(b)-b)&s.n,g[3],0)
    s.put(b,g[1],0);s.put({q for q in b if (q[0],q[1]-1) not in b or (q[0]-1,q[1]) not in b},g[0],0);s.put({q for q in b if (q[0]+1,q[1]) not in b or (q[0],q[1]+1) not in b},g[2],0);return b
def fl(s,x,y,r=2,n=5,pet=('#ffffff','#ffd3e0','#e79ab8'),eye='#ffd43b',K='#7a3a5a',rot0=-90,c=1):
    """a blossom: n round petals, a gold heart"""
    P=[ell(x+math.cos(math.radians(rot0+k*360/n))*r,y+math.sin(math.radians(rot0+k*360/n))*r,r*.72) for k in range(n)];A=set().union(*P)&s.n
    s.put((grow(A)-A)&s.n,K)
    for k,p in enumerate(P):
        p&=s.n;s.put(p,pet[1]);s.put({q for q in p if q[0]+q[1]+1<x+y+math.cos(math.radians(rot0+k*360/n))*r*1+math.sin(math.radians(rot0+k*360/n))*r},pet[0])
        s.put({q for q in p if (q[0]+1,q[1]) not in A or (q[0],q[1]+1) not in A},pet[2] if r>1.6 else pet[1])
    s.put(ell(x,y,c)&s.n,eye);return A
def vine(s,pts,leaves=(),col='#2f7a2a',dk='#1d4a1c',w=1,off=()):
    p=path(pts)&s.n;p-=set(off)
    if w>1:p=taper(pts,w,w)&s.n
    s.put({(x,y+1) for x,y in p}&s.n-p-set(off),dk);s.put(p,col);
    if w>1:s.put({q for q in p if (q[0],q[1]-1) not in p},G[1])
    for i,a,l,wd in leaves:x,y=pts[int(i*(len(pts)-1))];lf(s,x,y,a,l,wd)
    return p
def cherry(): # one blossom, tucked behind the ear
    return raw(0,"""
.....aL.....
...aaLmWa...
..abdWpYWa..
.abbbmWpKwa.
.abbbbcmKKa.
aeKwccccgdla
acKKccccKLma
.adccccKdma.
.addKKKddda.
..adddddda..
...aaddaa...
.....aa.....""",dict(a='#752c4c',b='#ff93a9',c='#ff5f7d',d='#d84a68',e='#ff7f96',g='#ff5f7d',L=G[0],m='#3f9a34',l=G[1],W=W,p='#ffc0d4',Y='#ffd43b',w=W,K='#752c4c'))
def straw(): # in flower and in fruit at once
    return raw(1,"""
......gggg......
....gGLWWLGg....
...gLWWYYWWLg...
..gGmWWYYWWmGg..
.jLmbGWWWmbLmGj.
.jhKbamLGaacKGj.
jbKbKafmaKaKamGj
jbbbbaaaaaaaaaGj
jbyaaaayaaaayamj
jbbaKaaaaaaKacGj
.jbbKKaaaaKKacj.
.jWpaKKKKKKaacj.
..jYWaKKKKaycj..
...jpaaaaaccj...
....jjycccjj....
......jjjj......""",dict(j='#754362',g='#2f4e26',G=G[2],m=G[1],L=G[0],W=W,Y='#ffd43b',p='#ffd3e0',a='#ff8fab',b='#ffb0c6',c='#d8708f',h='#ffd6e4',f='#ffd43b',y='#fff0aa',K='#754362'))
def grape(): # on the vine: a curl of tendril and two real leaves
    s=S(2);K='#5a4078';s.ball(s.n,['#e6d2ff','#b88df0','#9b6fd4','#7c54b0'],t=(.93,.46,.04),dw=.05)
    b=face(2);s.put(b['m'],K);s.put(P('13:6,7;14:6-8;15:7,8'),'#d4577a');s.put(P('13:7'),'#ff8fab');s.put(b['m']-ell(7.6,14.6,2.6,1.8),K);ew(s,2,K)
    for x,y,a in((3.6,2.8,0),(12.4,2.2,20)):lf(s,x,y,a,5,3.6)
    s.put(path(bz((9,3),(8,6.4),(11.6,7),(11,4.6)))-near(2,0),G[2]);s.put(path(bz((17,10),(19,12),(17,14.6),(15.6,12.8)))&s.n-near(2,0),G[2]);
    for x,y in((2,15),(4,17)):s.st(x,y,'.L/Lm',{'L':G[0],'m':G[2]})
    s.out(K);s.st(8,0,'tT/tT/.t',{'t':'#6e4420','T':'#9b6b34'},0);return s.img()
def lemon(): # lemon blossom, white with purple backs, the way it really comes
    s=S(3);K='#755127';s.ball(s.n,['#ffe25a','#ffc935','#f2ac10','#cc8a0a'],t=(.93,.52,.06),dw=.05);b=face(3)
    for x,y in((4,14),(8,20),(12,21),(5,17)):s.st(x,y,'d',{'d':'#b8780c'})
    ew(s,3,K);s.put(b['m'],K)
    vine(s,bz((2,7),(6,2.6),(12,5),(20,3)),((.25,-60,3,2),(.72,70,3.4,2.2)))
    fl(s,6.4,5,1.7,5,(W,'#f4f0ff','#c9b0e0'),'#ffb703','#6e5a8a',c=.9)
    vine(s,bz((2,17),(5,21),(10,20),(13,22)),((.3,-70,3,2),(.75,-60,2.6,1.8)));fl(s,20,17.6,1.5,5,(W,'#f4f0ff','#c9b0e0'),'#ffb703','#6e5a8a',c=.8);lf(s,18.6,20,150,3,2)
    s.out(K);l=P('1:12,13;2:11-13;3:11,12');s.put(l,G[1]);s.put(P('2:11;1:12'),G[0]);return s.img()
def orange(): # a bee has found it
    s=S(4);K='#733f26';s.ball(s.n,['#ffb75a','#ff9a1a','#f07f00','#c9660a'],t=(.93,.52,.06),dw=.05);b=face(4)
    for x,y in((3,13),(5,17),(9,23),(14,25),(21,22),(24,18)):s.st(x,y,'d',{'d':'#b35708'})
    ew(s,4,K);s.put(b['m'],K);s.put({(x,y+1) for x,y in b['m']}-b['m'],'#ffb75a')
    vine(s,bz((1,11),(5,5),(11,7),(16,3),(23,6)),((.12,-80,3,2.2),(.3,80,3,2),(.86,-60,3,2)))
    fl(s,7.6,7,2.1,5,(W,'#fff6e6','#f0cfa0'),'#ffd43b','#8a5a2a',c=1.1);lf(s,13,4.4,-20,5.4,3.2);lf(s,12.4,5.4,60,4,2.4)
    vine(s,bz((3,18),(5,24),(12,22.6),(19,25.6)),((.35,-60,3,2),(.6,70,3,2)));fl(s,21.6,22.4,1.6,5,(W,'#fff6e6','#f0cfa0'),'#ffd43b','#8a5a2a',c=.9)
    # the bee
    s.st(17,3,'.ww../.wWw./KyKyK/yKyKk/.KyK.',{'w':'#d8f0ff','W':W,'K':'#2a1a10','y':'#ffd43b','k':'#2a1a10'})
    s.out(K);return s.img()
def apple(): # the serpent, naturally
    s=S(5);K='#6c253e';s.ball(s.n,['#f58088','#e63946','#c42f42','#93253a'],t=(.95,.44,.0),dw=.05);b=face(5)
    s.put(taper(bz((3.4,14),(4,8),(8.4,4)),1,1,1.8),'#ffc9cd')
    for e,r in zip(b['e'],b['r']):s.put(r,'#f58088');s.put(e,K)
    for g in b['g']:s.put(g,W)
    s.put(b['m'],K);s.put(b['t'],W)
    s.out(K)
    # it comes round from behind, over the shoulder and down across the front to see who is there
    V=['#d8f59a','#7fc83a','#3f8a2a','#1f4a1c']
    def snake(pts,w0,w1):
        a={q for q in taper(pts,w0,w1) if q in s.m};s.put((grow(a)-a)&s.m,V[3],0);s.put(a,V[1],0)
        s.put({q for q in a if (q[0],q[1]-1) not in a or (q[0]-1,q[1]) not in a},V[0],0);s.put({q for q in a if (q[0]+1,q[1]) not in a or (q[0],q[1]+1) not in a},V[2],0)
        n=len(pts)
        for k in range(5,n-4,6):
            x,y=pts[k];X,Y=int(x),int(y);s.put({q for q in((X,Y),(X-1,Y),(X,Y-1),(X,Y+1),(X+1,Y)) if q in a},'#ffd43b',0);s.put({q for q in((X,Y),) if q in a},'#c2562a',0)
        return a
    snake(bz((33.6,14.6),(29.6,21.4),(26,8),(18.4,15.2)),4.4,3.4)
    snake(bz((33,24),(31.4,29),(25,31.4),(19,30.6)),3.4,1.2)
    h=ell(17.4,15.6,3.2,2.5,-24);s.put(grow(h)-{q for q in h},V[3],0);s.put(h,V[1],0);s.put({q for q in h if (q[0],q[1]-1) not in h or (q[0]-1,q[1]) not in h},V[0],0);s.put({q for q in h if (q[0],q[1]+1) not in h},V[2],0)
    s.st(16,14,'yk',{'y':'#ffd43b','k':'#1a1408'});s.st(11,17,'..tt/.t../t.t.' if 0 else '.ttt/t.../.t..',{'t':'#ff5f7d'},0)
    l=poly([(27,8.6),(27.6,5),(31,3),(32,4.4),(30.6,8)]);s.put(grow(l)-l,'#2f4e26',0);s.put(l,'#38b000',0);s.put({q for q in l if (q[0]-1,q[1]) not in l},G[0],0);s.put({q for q in l if (q[0]+1,q[1]) not in l},'#358f0d',0);s.put(P('8:26,27;9:27'),K);return s.img()
def pear(): # so still that moss and mushrooms took it for a log
    s=S(6);K='#755c5f';s.ball(s.n,['#ffe8cc','#ffd3a0','#dfb48a','#b08c72'],t=(.93,.44,.02),dw=.05);b=face(6)
    for x,y in((19,12),(25,9),(13,20),(22,23),(5,26),(30,28)):s.st(x,y,'g',{'g':'#a9713a'})
    z=b['z'];s.put(z,'#c9a283');s.put({(x,y-1) for x,y in z}-z,'#ffe8cc')
    for g in b['b']:s.put(g,'#b39673')
    s.put(line([(6,18.4),(10,17.6)]),'#b08c72');s.put(line([(27,16.8),(31,17.8)]),'#b08c72');s.put(b['m'],K);ew(s,6,K)
    # moss: a cushion over the top, creeping down the right, and along the bottom
    M=['#c3e07a','#8dbb4a','#5f8f36','#3a5f2a']
    A={q for q in s.n if q[1]+.5<7.6+1.7*math.sin(q[0]*.62)+max(0,(q[0]-24)*.62)-max(0,(12-q[0])*.35)}|{q for q in s.n if q[1]+.5>32.6+1.2*math.sin(q[0]*.7)+max(0,(q[0]-22)*-.0)-max(0,(10-q[0])*.8)}
    A-=near(6,1);s.put((grow(A)-A)&s.n,M[3])
    for q in A:
        v=lat(s,*q);k=1 if v>.3 else 2;h=(q[0]*7+q[1]*13)%11;s.p[q]=M[k-1] if h<3 else M[k+1] if h>8 else M[k]
    s.put({q for q in A if (q[0],q[1]-1) not in A and q[1]>12},M[0]);s.put({q for q in A if (q[0],q[1]+1) not in A and (q[0]*5)%3},M[3])
    def mush(x,y,r,c,hh=4):
        st={(x+i,y+j) for i in(-1,0,1) for j in range(0,hh)};s.put(grow(st)&s.n,'#5a3a34');s.put(st&s.n,'#f6e6cc');s.put({(x+1,y+j) for j in range(hh)}&s.n,'#d3b492')
        cp={q for q in ell(x+.5,y+.6,r,r*.86) if q[1]<=y};s.put(grow(cp)&s.n,'#5a1f2a');s.ball(cp&s.n,[c[0],c[1],c[2]],t=(.82,.3),c=(x+.5,y+.6),r=r)
        for dx,dy in((-r*.5,-r*.35),(r*.35,-r*.5),(0,-r*.15 if r>3 else 9)):s.put({(int(x+.5+dx),int(y+dy))}&cp,W);
    mush(23,7,4.4,('#ff8f7f','#e0463f','#a82a34'));mush(30,11,2.8,('#ff8f7f','#e0463f','#a82a34'),3);mush(17,9,2.2,('#ff8f7f','#e0463f','#a82a34'),2)
    s.st(28,34,'',{});fl(s,8,33,1.3,5,(W,W,'#dfe8ff'),'#ffd43b',M[3],c=.7)
    s.out(K);st=line(bz((11.6,3),(12.4,5),(14,7.6)),2);s.put(grow(st)&s.n,M[3]);s.put(st,'#733f26');s.put({q for q in st if (q[0]-1,q[1]) not in st},'#9b6b34');return s.img()
def pine(): # orchids in its hair
    s=S(7);K='#6b5846';C=['#fff0b0','#f8da62','#e3bd4a','#b8923c'];c=22;p=7;b=face(7)
    for q in s.n:
        dx,dy=(q[0]+.5-c)/22.6,(q[1]+.5-c)/22.6;r=min(.985,math.hypot(dx,dy));k=math.asin(r)/max(r,1e-6)*13.6;X,Y=dx*k,dy*k*.86
        u,v=(X+Y)/p+.5,(X-Y)/p+.5;a,d=u%1-.5,v%1-.5;L=lat(s,*q);n=0 if L>.74 else 1 if L>.12 else 2
        if abs(a)>.43 or abs(d)>.43:s.p[q]='#b89a4e' if L>.12 else '#94753a'
        elif abs(a)<.1 and abs(d)<.1:s.p[q]='#b8923c'
        else:s.p[q]=C[n] if a<.22 and d>-.22 else C[n+1]
    s.put(grow(b['r']),'#b8923c');s.put(b['r'],C[1]);s.put({q for q in b['r'] if q[1]<27},C[0]);s.put(grow(b['m']),'#94753a');s.put(b['m'],K);s.put(ell(22,36.2,3.6,1.8)&b['m'],'#e07a86');s.put(ell(21.6,35.8,2.4,.8)&b['m'],'#ff9fae')
    for x in(11.5,32.5):
        X=int(x);e=ell(x,20.8,4.2,3.2);s.put(grow(e),'#b8923c');s.put(e,C[1]);s.put({q for q in e if q[1]<20},C[0]);s.put({(X+i,22) for i in range(-2,3)}|{(X-3,21),(X+3,21)},K)
    s.out(K);crown(s,'#1d4a1c',('#8fd85e','#3f9a34','#28601e'),th=1.15)
    # a fern frond each side, then the orchids
    for sx in(1,-1):
        pts=[(22+sx*(a-22),q) for a,q in bz((41.6,18),(42.6,27),(39,34),(31,40))]
        s.put(path(pts)&s.n,G[3])
        for k in range(3,38,5):
            x,y=pts[k]
            for a in((200,120) if sx>0 else (-20,60)):lf(s,x,y,a-(k-20)*(-1 if sx>0 else 1)*.8,3.6,1.7)
    def orch(x,y,z=1):
        A=set()
        for a,r,rr in((-90,3,1.7),(-20,3.3,2.1),(200,3.3,2.1),(55,2.8,1.5),(125,2.8,1.5)):t=math.radians(a);A|=ell(x+math.cos(t)*r*z,y+math.sin(t)*r*z,rr*z)
        A&=s.n;s.put((grow(A)-A)&s.n,'#7a2a6a');s.put(A,'#f59ad8');s.put({q for q in A if q[0]+q[1]<x+y-2},'#ffd3f2');s.put({q for q in A if (q[0]+1,q[1]) not in A or (q[0],q[1]+1) not in A},'#d060b0')
        l=ell(x,y+1.2*z,1.5*z,1.9*z);s.put(l&s.n,'#c2255c');s.put({(int(x),int(y+.4*z)),(int(x-1),int(y+.4*z))}&s.n,'#ffd43b')
    orch(33.4,10,1.1);orch(10.4,11.4,.9);orch(37.8,17.6,.72)
    return s.img()
def peach(): # peach blossom, a whole branch of it
    s=S(8);K='#754e6d';c=23;s.ball(s.n,['#ffd6e4','#ffb4ce','#f29bbb','#c87fa2'],t=(.93,.42,-.0),dw=.05);b=face(8);f=b['f']
    for k,cl in((1,'#c87fa2'),(2,'#e08fb2')):s.put({(x+k,y) for x,y in f},cl)
    s.put(f,K);s.put({(x-1,y) for x,y in f}-f,'#ffe6ef')
    s.dith(ell(27,24.6,3.6,2)&s.n,'#ff8fab');s.put(b['h'],'#c87fa2');ew(s,8,K);s.put(b['c'],'#ff8fab')
    s.put(b['m'],'#ed606f');s.put(b['k'],K);s.put(P('27:8;31:9'),'#ffb0b8');s.put(P('29:11;33:11'),'#b83a55')
    B=['#a8764a','#7d5236','#54342a']
    def br(p,w0,w1):
        a=taper(bz(*p),w0,w1)&s.n;s.put((grow(a)-a)&s.n,'#4a2a30');s.put(a,B[1]);s.put({q for q in a if (q[0],q[1]-1) not in a},B[0]);s.put({q for q in a if (q[0],q[1]+1) not in a},B[2])
    br(((44.6,31),(37,34),(34,38),(23,41)),3.4,1.4);br(((36,35.4),(37,29),(35,28),(36,24.6)),1.8,1);br(((30,39),(28,35),(25,35),(24,33)),1.5,1)
    br(((44,14),(38,12),(35,6),(28,6)),2.6,1)
    P1=(W,'#ffd3e2','#ff9dbd')
    for x,y,a in((41,29.6,-60),(33,33.6,-120),(27,41,40),(38,9,-60),(32,9.6,100),(39.4,16,90)):lf(s,x,y,a,4,2.2)
    for x,y,r in((36.4,22.6,2.2),(39.6,34.6,2.4),(31.4,38.4,2.2),(23.4,32.6,1.6),(37,12,2.4),(29,5.6,2),(20.6,40.6,1.5),(42,20,1.3)):fl(s,x,y,r,5,P1,'#d8385a' if r>2 else '#ffd43b','#8a3a62',-90+x*7,c=1 if r>1.7 else .8)
    for x,y in((5,38),(9,36),(16,26),(4,23)):s.st(x,y,'wp/.p' if x%2 else 'pw',{'w':W,'p':'#ffd3e2'}) # petals coming down
    s.out(K);l=leafy(s,bz((23.6,1),(27,3),(27,8.6)),3,K,(G[0],'#38b000','#38862a'));return s.img()
def rock(): # ivy on an old wall, a snail on the ivy
    s=S(9);K='#5b6157';c=26;b=face(9);C=['#f3fbe2','#def3cb','#c3e6a4','#9fc584']
    for q in s.n:
        dx,dy=(q[0]+.5-c)/26.6,(q[1]+.5-c)/26.6;r=min(.985,math.hypot(dx,dy));k=math.asin(r)/max(r,1e-6)*18.5;X,Y=dx*k,dy*k
        u,v=(X+Y*.35)/5.4+.8*math.sin(Y*.3)*.2,(Y-X*.25)/5+.8*math.sin(X*.33)*.2;L=lat(s,*q);a,d=u%1,v%1;n=0 if L>.78 else 1 if L>.3 else 2
        s.p[q]=C[n] if a<.3 or d<.32 else C[min(3,n+(1 if L>.12 else 1))]
        if (a<.3 or d<.32) and L<-.02:s.p[q]=C[2]
        elif not(a<.3 or d<.32) and L<-.02:s.p[q]='#86ad6e'
    m=b['m'];s.put(grow(m),C[0]);s.put(m,K)
    for x,y in((9.5,12.5),(40.5,36.5)):s.put(ell(x,y,3.6),C[0])
    ew(s,9,K)
    def ivy(x,y,a,z=1):
        """a five-pointed ivy leaf with pale veins"""
        t=math.radians(a);p=[]
        for k,(ang,r) in enumerate(((0,4.2),(28,2.3),(58,3.6),(95,1.8),(130,2.6),(180,.8),(230,2.6),(265,1.8),(302,3.6),(332,2.3))):
            q=t+math.radians(ang);p.append((x+math.cos(q)*r*z,y+math.sin(q)*r*z))
        A=poly(p)&s.n;s.put((grow(A)-A)&s.n,G[3]);s.put(A,G[1]);s.put({q for q in A if q[0]+q[1]+1<x+y-1},G[0]);s.put({q for q in A if q[0]+q[1]>x+y+2.4},G[2])
        s.put(path([(x-math.cos(t)*1,y-math.sin(t)*1),(x+math.cos(t)*2.6*z,y+math.sin(t)*2.6*z)])&A,'#d3f0a8')
    p1=bz((21,1),(26,9),(21,14),(30,20),(28,26));p2=bz((26,9),(33,9),(38,14),(48,17));p3=bz((30,20),(37,24),(42,24),(50,28));p4=bz((4,33),(9,41),(15,44),(20,50))
    for p in(p1,p2,p3,p4):g=taper(p,1.6,1)&s.n;s.put({(x,y+1) for x,y in g}&s.n,C[3]);s.put(g,'#5c7a34')
    for x,y,a,z in((18,5,150,1),(27,6,10,1),(19,12,170,1),(28.6,13,60,1),(35,9,-50,1.05),(24,18.6,160,.95),(41,13,-40,1),(38,18.6,80,.95),(46,18.6,70,.95),(34,25,100,.95),(28,26.6,110,.9),(43,26.6,-60,.95),(8,38,100,.9),(14,43.4,-60,.9),(18,48,140,.8)):ivy(x,y,a,z)
    # the snail, on its way up between the eyes
    sh=ell(27.4,31.4,3.6);bd={(x,y) for y in(34,35) for x in range(20,31)}|{(20,33),(19,33),(19,34),(20,32),(19,32)}
    s.put(grow(bd|sh),'#5a3a34');s.put(bd,'#f0c890');s.put({q for q in bd if q[1]==35},'#c9965c');s.put({(18,30),(18,31),(21,30),(21,31)},'#5a3a34')
    s.ball(sh,['#ffc98a','#e08a4a','#a8562f'],t=(.8,.2),c=(27.4,31.4),r=3.6);s.put(path([(27,31),(28,30),(29,31),(29,33),(27,33),(25,32),(25,30)]+[(26,29),(28,28)]),'#7a3a28')
    s.out(K);return s.img()
def melon(): # morning glories up the stripes, and a butterfly come to look
    s=S(10);c=30;K='#12330f';s.ball(s.n,['#8edb5a','#4cc41a','#38a510','#2c7f12'],t=(.94,.5,.02),dw=.05);b=face(10)
    from melon_rind import stripes
    a=stripes(s)
    for q in a:
        v=lat(s,*q);s.p[q]='#267b24' if v>.6 or (v>.54 and (q[0]+q[1])&1) else '#1a5a1a' if v>.1 or (v>.04 and (q[0]+q[1])&1) else '#174a1a'
    for e,l in zip(b['e'],b['l']):s.put(l,'#ff8fab');s.put(e,K)
    s.put(b['m'],K);t=ell(33,47.4,8,4.2,-8)&b['m'];s.put(t,'#d8456a');s.put({q for q in t if (q[0],q[1]-1) not in t},'#ff8fab');s.put(b['g'][0],W)
    for q in b['q']:s.put([q],'#ffe9b8')
    # vines: in from both sides, along the brow and under the chin
    def heart(x,y,ang,z=1):
        t=math.radians(ang);C,Sn=math.cos(t),math.sin(t);A=set()
        for (u,v,r) in((-.8,-1.1,1.6),(-.8,1.1,1.6),(.8,0,1.7),(2.4,0,.9)):A|=ell(x+(u*C-v*Sn)*z,y+(u*Sn+v*C)*z,r*z)
        A&=s.n;s.put((grow(A)-A)&s.n,'#0f3a14');s.put(A,'#7fd35a');s.put({q for q in A if q[0]+q[1]+1<x+y-1},'#c3f09a');s.put({q for q in A if (q[0]+1,q[1]) not in A or (q[0],q[1]+1) not in A},'#3f9a34')
        s.put(path([(x-C,y-Sn),(x+2*C*z,y+2*Sn*z)])&A,'#3f9a34')
    V=[bz((2,20),(8,20),(9,11),(20,14)),bz((20,14),(26,16),(26,22),(31,21)),bz((58,38),(52,40),(54,50),(42,53)),bz((42,53),(34,57),(24,53),(17,55)),bz((1.6,40),(8,42),(8,50),(17,55)),bz((49,8),(50,16),(56,17),(58,24))]
    for p in V:g=taper(p,1.7,1.4)&s.n-near(10,0);s.put((grow(g)-g)&s.n-near(10,0),'#0f3a14');s.put(g,'#8fd85e')
    for x,y,a2,z in((5,17,-100,1),(13.6,17.6,80,1),(24,12.6,-60,1),(31,21,30,.9),(54,43,-20,1),(48,54,60,.9),(35,56.4,-20,.8),(24,55.6,200,.9),(6,45,180,1),(12,49,-70,.9),(54,13,10,.9),(56,21,120,.8)):heart(x,y,a2,z)
    def glory(x,y,r,pal=('#e8f0ff','#8fa8ff','#5a6ae0','#3a3a9a')):
        A=ell(x,y,r)&s.n;s.put((grow(A)-A)&s.n,'#1f1a5a');s.ball(A,[pal[1],pal[1],pal[2]],t=(.6,.2),c=(x,y),r=r)
        for k in range(5):t=math.radians(k*72-90);s.put(path([(x+math.cos(t)*1,y+math.sin(t)*1),(x+math.cos(t)*(r-.6),y+math.sin(t)*(r-.6))])&A,pal[0])
        s.put(ell(x,y,r*.36),W);s.put(ell(x,y,.7),'#ffd43b')
    PK=('#fff0f6','#ff9ccf','#e85aa8','#9a2a70')
    glory(10.4,11.6,4.2);glory(18.6,13,3,PK);glory(52,47,4.2);glory(41.6,54,3.2,PK);glory(17.6,54,3.8);glory(4.8,35.6,2.8,PK);glory(51.4,9.4,3.4,PK);glory(29.4,55.8,2.4)
    # the butterfly on the brow
    x,y=29,16
    rows='..KK......KK../.KoOK....KOoK./KoOOOK..KOOOoK/KOwOOKKKKOOwOK/KOOOOOKKOOOOOK/.KOOOKKKKOOOK./..KyyOKKOyyK../..KyoyKKyoyK../...KKK..KKK...'
    s.st(x-7,y-7+0,rows,{'K':'#3a1a14','o':'#ffd98a','O':'#ff8a1f','w':W,'y':'#ffb84a'});s.st(x-2,y-9,'K..K/.KK.',{'K':'#3a1a14'})
    s.out('#1d471f','#2f5a22','#0e2e0d')
    leafy(s,bz((30.6,4),(37,2.4),(38,11.4)),5,'#1d471f',('#a8e07c','#7bc950','#38862a'));st=line([(29.4,1),(29,5)],2);s.put(grow(st)&s.n,'#1d471f');s.put(st&s.n,'#9b6b34');s.put({q for q in st&s.n if (q[0]-1,q[1]) not in st},'#c99a4a');return s.img()
F={0:cherry,1:straw,2:grape,3:lemon,4:orange,5:apple,6:pear,7:pine,8:peach,9:rock,10:melon}
