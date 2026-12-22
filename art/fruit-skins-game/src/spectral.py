"""Spectral: see-through. The stone, the pips and the core show inside like bones, the lower edge has come away in tatters, the faces are lit from within"""
from mat import *
W='#ffffff';K='#35277a';KA='#3a2a7aeb';Cy='#7ff0ff';Cd='#2fb8e0'
B=['#f6fcffdc','#d6e8ffcd','#aac6fabe','#8199e4b4','#6169c4aa'] # the body, thinner as it darkens
I=['#e8f6ff','#8fb0f0','#5a62c0'] # what is inside
def ghost(s,n,dep,ph=0,t=(.93,.56,.12,-.16)):
    """the body with its tattered hem: n tails, dep deep; the outline follows the tails"""
    b={};m=set(s.m)
    for x in range(s.w):
        ys=[y for X,y in s.m if X==x]
        if not ys:continue
        yb=max(ys);k=(x+.5)/s.w;u=math.cos(k*n*2*math.pi+ph);cut=dep*(.5+.5*u);cut*=min(1,max(0,(yb/s.w-.5)*3.2))
        for y in range(int(round(yb-cut))+1,yb+1):m.discard((x,y))
    s.m0=set(s.m);s.m=m;s.rim={(x,y) for x,y in m if any((x+i,y+j) not in m for i,j in N4)};s.n=m-s.rim
    s.ball(s.n,B,t=t,dw=.05)
    # it fades toward the tails
    f=lambda q:q[1]>s.w*.8
    for q in s.n:
        if f(q):s.p[q]=B[3 if (q[0]+q[1])&1 else 2] if q[1]<s.w*.86 else '#aac6fa96'
    return s
def close(s):
    """outline, a rim of light inside its upper left, and the mist it leaves under the tails"""
    for q in s.rim:s.p[q]=KA
    for x,y in s.m0-s.m:
        if (x+y)&1 and any((x+i,y+j) in s.m for i,j in((0,-1),(0,-2),(1,-1),(-1,-1))):s.p[(x,y)]='#b8d8ff5a'
    return s.img()
def lit(s,a,core=None,halo=1):
    """a lit hole: a violet edge, cyan inside, white where it is hottest"""
    if halo:s.put({q for q in grow(grow(a)) if (q[0]+q[1])&1 and q in s.n}-a,'#d8fbffdc')
    s.put(a,K);inn=shrink(a)
    s.put(inn or set(),Cd);s.put(shrink(inn) if len(shrink(inn))>2 else inn,Cy)
    if core:s.put(core,W)
def eyes(s,l,wide=()):
    f=face(l)
    for e in f['e']:
        s.put({q for q in grow(e)-e if (q[0]+q[1])&1},'#d8fbffdc');s.put(e,K)
    for g in f.get('g',[]):s.put(g,Cy)
def pip(s,x,y,a=90,l=3,w=2):
    t=math.radians(a);p=taper(bz((x-math.cos(t)*l/2,y-math.sin(t)*l/2),(x+math.cos(t)*l/2,y+math.sin(t)*l/2)),w*.6,w);s.put(p,I[2]);s.put({q for q in p if (q[0]-1,q[1]) not in p},I[1]);return p
def cherry(): # a will-o'-the-wisp
    return raw(0,"""
.....af.....
...aafya....
..aWWcfya...
.aWccccKya..
.abccccKKda.
abKycsscbdda
abKKcsscKdda
.abcccbKdda.
.acbKKKbdda.
..adcbdcda..
...ada.ad...
....a...a...""",dict(a=KA,W=B[0],c=B[1],b=B[2],d=B[3],s=I[1],f=Cd,y=Cy,K=K))
def straw(): # its seeds are stars
    return raw(1,"""
......aaaa......
....aayffyaa....
...afyfaafyfa...
..afyaWfyaayfa..
.aaWabWaayabfda.
.aWbKbcbbcaKada.
abcKbKcsbbKcKdda
abbcccccccccccda
abscbbsccccsbcda
acbcKccccbccKdea
.abcKKcccsKKdda.
.acscKKKKKKcsda.
..abbbKKKKbdda..
..aacbsccbdcda..
...ada.aca.aa...
....a...a.......""",dict(a=KA,W=B[0],b=B[1],c=B[2],d=B[3],e=B[4],f=Cd,y=Cy,s=W,K=K))
def grape(): # small souls going up through it
    s=S(2);ghost(s,4,3.4,.4)
    s.put(face(2)['m'],K);m=face(2)['m'];s.put({q for q in m if q[1]>=12 and shrink(m)&{q}},Cd);s.put({q for q in shrink(shrink(m)) if q[1]>=12},Cy)
    for x,y in((10,5),(6,2),(12,2),(17,9),(2,9)):s.st(x,y,'w' if y<3 else 'wy/yd',{'w':W,'y':Cy,'d':Cd})
    eyes(s,2);im=close(s);s.st(8,0,'yf/yf/.f',{'y':Cy,'f':Cd},0);return s.img()
def seg(s,cx,cy,r0,r1,n,ph=0,keep=set()):
    """the segments of a cut citrus, showing through"""
    for q in s.n:
        dx,dy=q[0]+.5-cx,q[1]+.5-cy;r=math.hypot(dx,dy);a=(math.degrees(math.atan2(dy,dx))+ph)%(360/n)
        if q in keep or not r0<r<r1:continue
        e=min(a,360/n-a)*math.pi/180*r
        if e<.62 or r>r1-1:s.p[q]='#e8f6ffd2'
        elif e<1.6 or r>r1-2:s.p[q]=B[3]
def lemon(): # its segments show like ribs
    s=S(3);ghost(s,4,3.6,2);seg(s,12,12,1.6,9.4,9,12,near(3,0));ew(s,3,K,Cy);s.put({q for e in face(3)['e'] for q in shrink(e)},Cd)
    m=face(3)['m'];lit(s,m,P('15:15;16:15'))
    for x,y in((8,16),(9,14)):pip(s,x+.5,y+1,60,2.4,1.6)
    close(s);l=P('1:12,13;2:11-13;3:11,12');s.put(l,Cd);s.put(P('2:11;1:12'),Cy);return s.img()
def orange(): # a lantern of itself: something is burning behind the smile
    s=S(4);ghost(s,5,4,1);b=face(4);seg(s,14,13.4,1.6,11.4,10,8,near(4,0))
    g=ell(15,17.6,8.4,4.4)&s.n;s.dith(g-b['m'],'#c9f8ffdc')
    for e in b['e']:s.put(grow(e)-e,'#e8fbffe6');s.put(e,K);s.put({q for q in e if (q[0],q[1]-1) in e and (q[0],q[1]+1) in e and (q[0]-1,q[1]) in e and (q[0]+1,q[1]) in e},Cd)
    s.put(b['g'][0]|b['g'][1],Cy)
    m=b['m'];s.put({(x,y-1) for x,y in m}-m,Cy);s.put(m,K);s.put({(x,y+1) for x,y in m}-m,W)
    close(s);l=P('3:11-13;4:11-14;5:12-15;6:13-15;7:15');s.put(grow(l)-l,K);s.put(l,Cd);s.put(P('3:11,12;4:13;5:14;6:15'),Cy);return s.img()
def apple(): # the core and its pips, plain to see
    s=S(5);ghost(s,5,5,.6);b=face(5)
    # the core, tilted with the stalk
    c1=poly(bz((27,9),(20,8),(16,13),(15.6,19))+bz((15.6,19),(21,20.6),(27.6,17),(27,9)));s.put((grow(c1)-c1)&s.n,'#e8f6ffdc');s.put(c1,'#8199e4d2');s.dith({q for q in c1 if q[0]+q[1]<32},'#aac6fadc');s.put(line(bz((26.6,9),(23,12),(19,16),(16,18.6))),'#e8f6ffdc')
    pip(s,20.4,12.8,150,4.4,2.8);pip(s,23.4,15.6,120,4.4,2.8)
    s.put(taper(bz((3.4,14),(4,8),(8.6,4)),1,1,2),'#ffffffeb')
    for e,r,g in zip(b['e'],b['r'],b['g']):s.put(grow(r),'#e8fbffe6');s.put(r,K);s.put(e,Cd);s.put(shrink(e),Cy);s.put(g,W)
    m=b['m'];s.put({q for q in grow(grow(m))-m if (q[0]+q[1])&1},'#d8fbffdc');s.put(m,K);s.put(shrink(m),'#2a7fc8');s.put(shrink(shrink(m)),Cd);s.put(shrink(shrink(shrink(m))),Cy);s.put(b['t'],W)
    close(s);l=poly([(27,8.6),(27.6,5),(31,3),(32,4.4),(30.6,8)]);s.put(grow(l)-l,KA,0);s.put(l,Cd,0);s.put({q for q in l if (q[0]-1,q[1]) not in l},Cy,0);s.put([(29,5)],W,0);return s.img()
def pear(): # even now, no rest: it drags a chain
    s=S(6);ghost(s,6,5.4,2.4);b=face(6)
    c1=ell(19.4,14.6,4.4,5.6);s.put(grow(c1)-c1,'#e8f6ffd2');s.put(c1,'#8199e4c8');s.dith({q for q in c1 if q[0]+q[1]<33},'#aac6fad2');pip(s,17.8,15,96,4.6,2.6);pip(s,21.2,15,84,4.6,2.6)
    s.put(taper(bz((4.4,16),(6,9),(12,4.4)),1,1,2),'#ffffffe6')
    z=b['z'];s.put(z,'#6169c4c8');s.put({(x,y-1) for x,y in z}-z,'#f6fcffe6')
    for g in b['b']:s.put(g,'#5a4fb0dc');s.put({(x,y+1) for x,y in g}-g,'#e8f6ffdc')
    s.put(line([(5.6,18.6),(10,17)]),K);s.put(line([(27,16.2),(31.6,18)]),K)
    for x,y in((6,19),(27,18)):s.st(x,y,'kkkk/kcyk/kCck',{'k':K,'c':Cd,'y':W,'C':Cy})
    s.put(P('29:15-19'),K);s.put(P('30:16-18'),Cy)
    # the chain, slung across under the chin and up over one shoulder
    p=bz((1,24.6),(5,34),(24,37),(36.6,21.4));last=None;k=0
    for q in p:
        if last is None or math.hypot(q[0]-last[0],q[1]-last[1])>=3.1:
            last=q;x,y=int(q[0]),int(q[1]);k+=1
            a={(x-1,y-1),(x,y-1),(x+1,y),(x-1,y),(x,y+1),(x+1,y+1)} if k%2 else {(x,y),(x+1,y),(x-1,y),(x,y-1)};a&=s.n
            s.put((grow(a)-a)&s.n,K);s.put(a,'#c9d6f6');s.put({(x-1,y-1),(x,y-1)}&a,W);s.put({(x,y)}&s.n,K if k%2 else '#8f9fd8')
    close(s);st=line(bz((13.6,3),(14.4,5),(16,7.6)),2);s.put(grow(st)&s.n,K);s.put(st,Cd);s.put({q for q in st if (q[0]-1,q[1]) not in st},Cy);return s.img()
def pine(): # cold fire for a crown, a light at every crossing of the net
    s=S(7);ghost(s,6,6,.2);c=22;p=7;b=face(7)
    for q in s.n:
        dx,dy=(q[0]+.5-c)/22.6,(q[1]+.5-c)/22.6;r=min(.985,math.hypot(dx,dy));k=math.asin(r)/max(r,1e-6)*13.6;X,Y=dx*k,dy*k*.86
        u,v=(X+Y)/p+.5,(X-Y)/p+.5;a,d=u%1-.5,v%1-.5
        if abs(a)>.42 and abs(d)>.42:s.p[q]=W
        elif abs(a)>.44 or abs(d)>.44:s.p[q]='#6169c4c8' if lat(s,*q)<.7 else '#8199e4d2'
    s.put(grow(b['r']),'#8199e4dc');s.put(b['r'],'#d6e8ffe6');lit(s,b['m']|grow(b['m']),ell(22,32,1.8,1.8))
    for x in(11.5,32.5):
        X=int(x);e=ell(x,20.8,4.2,3.2);s.put(grow(e),K);s.put(e,'#d6e8ff');s.put({q for q in e if q[1]<20},'#f6fcff');s.put({(X+i,22) for i in range(-2,3)}|{(X-3,21),(X+3,21)},K);s.put({(X+i,23) for i in range(-2,3)},Cy);s.put({(X+i,24) for i in range(-1,2)},Cd)
    close(s)
    # flames in the shape of his crown
    A=set();T=[]
    for q,w in((((22,10),(19,6),(17,4),(15.4,2.6)),4),(((22,10),(25,6),(28,4),(30,2.6)),4),(((22,10),(17,10),(12,10),(9,6.6)),4),(((22,10),(28,10),(32,11),(35,8)),4),(((21,9),(17,12),(15,13),(13.4,17)),3.4),(((23,9),(26,12),(24,15),(26.6,18)),3.4),(((22,10),(20,6),(24,4),(22.4,1)),4.6)):
        a=taper(bz(*q),w,.9);T.append((a,bz(*q),w));A|=a
    s.put({q for q in grow(A)-A if q in s.n},K);s.put(A,Cd,2)
    for a,q,w in T:s.put(taper(q[:30],w*.62,.8),Cy,2)
    for a,q,w in T:s.put(taper(q[:18],w*.34,.6),W,2)
    return s.img()
def peach(): # the stone, still warm in the middle of it
    s=S(8);ghost(s,6,6,1.6);b=face(8);f=b['f']&s.n;c=23
    st=ell(29.8,31.4,6.8,8,16)
    for k,a in((3,'#c9f8ffc8'),(2,'#d8fbffdc')):
        g=st
        for _ in range(k):g=grow(g)
        s.dith((g-st)&s.n,a,k&1)
    s.put(grow(st)-st,K);s.ball(st,['#e8f6ff','#a3bff5','#6f7fd6','#4a4aa8'],t=(.86,.5,.1),c=(29.8,31.4),r=8.2)
    for p in(((25,28),(28,29),(26,32),(28.6,35)),((30,24.4),(29,28),(32,30),(30,33)),((34.4,27),(33,30),(35,32),(32,36))):g=path(bz(*p))&st;s.put(g,K);s.put({(x+1,y) for x,y in g}&st-g,Cy)
    for k,cl in((1,'#6169c4d2'),(2,'#8199e4c8')):s.put({(x+k,y) for x,y in f},cl)
    s.put(f,K);s.put({(x-1,y) for x,y in f}-f,'#ffffffe6')
    s.put(b['h'],'#6169c4');s.put(b['e'][1],K);s.put({(x,y+1) for x,y in b['e'][1]}-b['e'][1],Cy)
    s.put(P('14:4-7'),K);s.put(P('15:3-7;16:3-7'),Cd);s.put(P('15:4,5'),W);s.put(P('15:6;16:4,5'),Cy);s.put(P('15:8;16:8;17:4-7'),K)
    s.put(b['m'],Cd);s.put(b['k'],K);s.put(P('27:8,9;31:9;32:9'),Cy);s.put(P('27:8;31:9'),W)
    close(s);l=leafy(s,bz((23.6,1),(27,3),(27,8.6)),3,K,(W,Cy,Cd));return s.img()
def rock(): # a web where its net was, and a heap of pale seeds behind it
    s=S(9);ghost(s,7,5.6,.9);c=26;b=face(9);nr=near(9,1)
    # the seed hollow
    h=ell(28.4,21.6,10,6.4,45);s.put((grow(h)-h),K);s.put(h,'#6f7fd6e6');s.put({q for q in h if q[1]-q[0]<-9.4},'#5a62c0e6');s.put({q for q in h if q[1]-q[0]>-4},'#8199e4e6')
    for k in(-1.08,0,1.08): # three of them side by side, like peas
        x,y=28.4+k*4.2,21.6+k*4.2;l=2.5-abs(k)*.5;p=taper(bz((x-l,y+l),(x+l,y-l)),2.4,3.9);s.put(grow(p)&h,K);s.put(p,'#f6fcff');s.put({q for q in p if (q[0],q[1]+1) not in p or (q[0]+1,q[1]) not in p},'#a3bff5')
    # the web, hung from the upper right rim
    o=(40,8);rays=[]
    for a in(170,150,128,106,84,62):
        t=math.radians(a);pt=[(o[0]+math.cos(t)*r,o[1]+math.sin(t)*r) for r in(4,60)];rays.append(t);s.put({q for q in path(pt) if q in s.n and q not in nr and q[0]*-1+q[1]<9},'#ffffffd2')
    for r in(8,14,21,28):
        for t1,t2 in zip(rays,rays[1:]):
            p1=(o[0]+math.cos(t1)*r,o[1]+math.sin(t1)*r);p2=(o[0]+math.cos(t2)*r,o[1]+math.sin(t2)*r);m=((p1[0]+p2[0])/2+(o[0]-(p1[0]+p2[0])/2)*.13,(p1[1]+p2[1])/2+(o[1]-(p1[1]+p2[1])/2)*.13)
            s.put({q for q in path(bz(p1,m,p2)) if q in s.n and q not in nr and -q[0]+q[1]<9},'#ffffffd2')
    s.put(taper(bz((3,22),(4,11),(13,4.6)),1,1,2)-nr,'#ffffffe6')
    m=b['m'];s.put({q for q in grow(grow(grow(m)))-m if (q[0]+q[1])&1},'#d8fbffdc');s.put(grow(m)&s.n,K);s.put(m&s.n,Cd);s.put(taper(bz((6,26),(12.6,35.4),(22,42),(34,44.6)),.8,.8,1.6)&s.n,Cy)
    for x,y in((9.5,12.5),(40.5,36.5)):s.put(ell(x,y,4.4),'#e8fbffe6');s.put(ell(x,y,3.6),K);s.put(ell(x,y,2.5),Cd);s.put(ell(x+.3,y-.3,1.4),Cy);s.st(int(x),int(y)-2,'w./ww',{'w':W})
    return close(s)
def melon(): # smoke for stripes, seeds like a night sky, and all of it laughing
    s=S(10);ghost(s,7,6.4,2.2);c=30;b=face(10)
    from melon_rind import stripes
    a=stripes(s)&s.n
    for q in a:
        v=lat(s,*q);s.p[q]='#8f9ce8d2' if v>.6 or (v>.54 and (q[0]+q[1])&1) else '#6169c4d2' if v>.1 or (v>.02 and (q[0]+q[1])&1) else '#4c4aa8c8'
    s.put({q for q in a if (q[0]-1,q[1]) not in a},'#d6e8ffdc')
    s.put(taper(bz((4,24),(6,12),(16,5.4)),1,1,2.4)-near(10,0),'#ffffffe6')
    nr=near(10,1);rd=random.Random(8)
    for x,y,a2 in((19,11,60),(28.6,12,90),(44.6,13,115),(35.6,19.6,95),(24.6,20.6,70),(9.6,37.6,60),(50.6,39.6,115),(14,45,55),(47.4,49,125)):
        p=taper(bz((x+.5-math.cos(math.radians(a2))*2,y-math.sin(math.radians(a2))*2),(x+.5+math.cos(math.radians(a2))*1.4,y+math.sin(math.radians(a2))*1.4)),1,3.4)
        if p&nr or not p<=s.n:continue
        s.put({(u,v+1) for u,v in p}|{(u+1,v) for u,v in p},'#f6fcffdc');s.put(p,'#443f9c');s.put({q for q in p if (q[0]-1,q[1]) not in p and (q[0]+1,q[1]) in p},'#8f9ce8')
    for e,l in zip(b['e'],b['l']):s.put({q for q in grow(e|l)-e-l if (q[0]+q[1])&1},'#e8fbffe6');s.put(e,K);s.put(l,Cy);s.put({(x,y+1) for x,y in l}-l-e,Cd)
    m=b['m'];s.put({q for q in grow(grow(m))-m if (q[0]+q[1])&1},'#d8fbffe6');s.put(m,K);i=shrink(m);s.put(i,'#2a6fc0');s.put(shrink(i),Cd);j=shrink(shrink(shrink(i)));s.put(j,Cy);s.dith(shrink(shrink(i))-j,Cy);s.put(shrink(shrink(shrink(j))),'#e8ffff');s.put(b['g'][0],W)
    for q in b['q']:s.put([q],Cy)
    close(s);leafy(s,bz((30.6,4),(37,2.4),(38,11.4)),5,K,(W,Cy,Cd));st=line([(29.4,1),(29,5)],2);s.put(grow(st)&s.n,K);s.put(st&s.n,Cd);s.put({q for q in st&s.n if (q[0]-1,q[1]) not in st},Cy);return s.img()
F={0:cherry,1:straw,2:grape,3:lemon,4:orange,5:apple,6:pear,7:pine,8:peach,9:rock,10:melon}
