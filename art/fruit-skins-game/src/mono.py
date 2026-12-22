"""Black and White: the silent picture. Ink, hatching and pie-cut eyes, every fruit cast in a part"""
from mat import *
K='#0e0d10';W='#ffffff'
R=['#ffffff','#e9e8ea','#bdbbc0','#86848b','#4c4a51','#26242a']
def pie(s,x,y,rx,ry,a=-45,white=1,wd=24):
    """a pie-cut eye: a tall black oval with a slice out of it, on a white"""
    if white:
        w=ell(x,y,rx+1.5,ry+1.5);s.put(grow(w)-w,K);s.put(w,W)
    e=ell(x,y,rx,ry)
    for q in e:
        t=math.degrees(math.atan2(q[1]+.5-y,q[0]+.5-x));d=(t-a+180)%360-180;r=math.hypot((q[0]+.5-x)/rx,(q[1]+.5-y)/ry);s.put([q],W if abs(d)<wd and r>.12 else K)
    return e
def hatch(s,a,col,f=lambda q:1,k=4,d=1):
    """ink hatching, one stroke in k along the diagonal, only where f holds"""
    s.put({q for q in a if (q[0]-d*q[1])%k==0 and f(q)},col);return a
def body(s,tones,t,k=4,c2=R[4]):
    s.ball(s.n,tones,t=t,dw=0);return s
def cherry(): # the ingenue
    return raw(0,"""
.....aa.....
...aagWaa...
..abKggKba..
.abWbKKWKca.
.abbbbcKKca.
aWKWbbbbbdca
abKKbbbbKcda
.abbbbbKcda.
.accKKKcdda.
..acccddda..
...aaddaa...
.....aa.....""",dict(a=K,W=W,b='#bdbbc0',c='#86848b',d='#4c4a51',g='#e9e8ea',K=K))
def straw(): # a bow in her hair
    return raw(1,"""
......aaaa......
....aahKKhaa....
...ahhhKKhhha...
..aKhhgKKghhKa..
.aWKhhKWWKhhKca.
.aWWKKWWWWKKcca.
aWWWKWWWWWWKccda
aWWKWKWWWWKWKcda
aWKWWWWKWWWWccda
aWWWKWWWWWWKccda
.aWWKKWWWcKKcda.
.aWKWKKKKKKcKda.
..aWWWKKKKccda..
...aWKccccKda...
....aaccddaa....
......aaaa......""",dict(a=K,W=W,c='#bdbbc0',d='#86848b',h='#86848b',g='#4c4a51',K=K))
def grape(): # the big laugh, black as ink with a white face
    s=S(2);s.put(s.n,'#2c2a30');b=face(2)
    f=(ell(4.8,8,4.2,5,0)|ell(14.6,7.4,3.8,4.8,0)|ell(9.6,12.6,8,5.4,-12))&s.n;s.put(f,W);s.put({q for q in f if (q[0]+1,q[1]+1) not in f},R[2])
    hatch(s,s.n-f,'#6a686f',lambda q:q[0]+q[1]<14,3);s.put(P('2:5,6;3:4'),W)
    s.put(b['m'],K);t=ell(8.6,15,3.6,2)&b['m'];s.put(t,R[3]);s.put({q for q in t if (q[0],q[1]-1) not in t},R[2])
    for x,y in((4.9,6.4),(14.6,5.6)):pie(s,x,y,1.4,2.2,-40,0)
    s.out(K);s.st(8,0,'gK/gK/.g',{'g':R[2],'K':K},0);return s.img()
def lemon(): # the villain: a monocle and a waxed moustache
    s=S(3);s.ball(s.n,[W,R[1],R[2],R[3]],t=(.7,.2,-.1),dw=0);hatch(s,s.n,R[4],lambda q:lat(s,*q)<-.06,3);b=face(3)
    for x,y in((5,5),(9,3),(3,15),(7,20),(12,5)):s.put([(x,y)],R[3])
    s.put(grow(b['e'][0]|b['g'][0]),W);s.put(b['e'][0],K);s.put(b['g'][0],W);s.put(taper(bz((4,7.6),(7,6),(11.6,8)),1,1,1.6),K)
    m=ell(18,9.4,3.7);s.put(grow(m)&s.n,K);s.put(m&s.n,W);s.put({q for q in m if q[0]+q[1]>30}&s.n,R[2]);e=P('8:17-20;9:16-20;10:18-20');s.put(e&s.n,K);s.put(P('8:17;9:16'),W)
    s.put(P('13:20;14:21;15:21;16:20;17:20'),K) # its cord
    mt=taper(bz((13.6,14.4),(10,17.6),(5.6,17),(5,13.6)),2.8,1,2.2)|taper(bz((13.6,14.4),(16,16),(18.4,15.4),(18.6,13.4)),2.6,1);s.put((grow(mt)-mt)&s.n,W);s.put(mt&s.n,K)
    o=P('17:14,15;18:13-16;19:14,15');s.put(o,K)
    s.out(K);l=P('1:12,13;2:11-13;3:11,12');s.put(grow(l)-l,K);s.put(l,R[3]);s.put(P('2:11;1:12'),W);return s.img()
def orange(): # the funny one, in round spectacles
    s=S(4);s.ball(s.n,[W,R[1],R[2],R[3]],t=(.94,.5,.02),dw=0);hatch(s,s.n,R[4],lambda q:lat(s,*q)<0,3);b=face(4)
    for x,y in((4,8),(8,4),(5,20),(8,22),(13,23),(18,23),(22,20),(3,13),(18,3)):s.put([(x,y)],R[4])
    for x,y in((11.8,13.2),(21.4,11.8)):
        e=ell(x,y,4.9);s.put(grow(e)&s.n,K);s.put(e&s.n,W);s.put({q for q in e if q[0]+q[1]>x+y+3.6}&s.n,R[1])
    ew(s,4,K);s.put(P('11:16;10:17')|P('13:5,6;14:4;14:3'),K)
    s.put({(x,y+1) for x,y in b['m']}-b['m'],W);s.put(b['m'],K)
    s.out(K);l=P('3:11-13;4:11-14;5:12-15;6:13-15;7:15');s.put(grow(l)-l,K);s.put(l,R[3]);s.put(P('3:11,12;4:13;5:14;6:15'),W);s.put(P('5:12;6:13'),R[4]);return s.img()
def apple(): # film noir: the light comes through the blind
    s=S(5);b=face(5);C=['#ffffff','#cfcdd2','#6a686f','#2c2a30']
    for q in s.n:
        dx,dy=(q[0]+.5-17)/17,(q[1]+.5-17)/17;v=lat(s,*q);u=(q[1]+.5)+.32*(q[0]+.5)+3*dx*dx;on=(u%6.2)<3.6;k=v+(0 if on else -.62)
        s.p[q]=C[0] if k>.6 else C[1] if k>.1 else C[2] if k>-.34 else C[3]
    for (x,y),(rx,ry),a in(((12.4,7),(2.7,3.1),-35),((22.9,24),(3.1,3.4),-35)):pie(s,x,y,rx,ry,a,1,22)
    m=b['m'];s.put(grow(m)-m,W);s.put(m,K)
    t=poly(bz((9.6,24.4),(13,22.6),(18,26),(17.6,27.6))+bz((17.6,27.6),(13,29),(10,27),(9.6,24.4)))&m;s.put(t,R[3]);s.put({q for q in t if (q[0],q[1]-1) not in t},R[2]);s.put(b['t'],W)
    s.out(K);l=poly([(27,8.6),(27.6,5),(31,3),(32,4.4),(30.6,8)]);s.put(grow(l)-l,K,0);s.put(l,R[3],0);s.put({q for q in l if (q[0]-1,q[1]) not in l},W,0);s.put(P('8:26,27;9:27'),K);return s.img()
def pear(): # the tragedian, one glycerine tear
    s=S(6);s.ball(s.n,[W,'#f3f2f4',R[2],R[3]],t=(.7,.1,-.16),dw=.0);hatch(s,s.n,R[3],lambda q:-.02<lat(s,*q)<.12,4);hatch(s,s.n,R[4],lambda q:lat(s,*q)<-.14,3);b=face(6)
    for x,y in((9,9),(13,12),(20,7),(25,11),(22,17),(6,26),(12,33)):s.put([(x,y)],R[3])
    # brows run up to the middle, eyes in shadow
    for p in(((4.6,17.6),(8,15.6),(11,12.6)),((32.6,16.4),(29,14.8),(25.4,12)),):s.put(taper(bz(*p),1,2.4,2),K)
    for x,y in((8.2,20.6),(28.8,19.6)):
        e=ell(x,y+.6,3.6,3.6);s.put(grow(e),R[3]);s.put(e,W);p=pie(s,x,y+.6,1.7,2.5,-55,0,26);s.put({q for q in grow(e) if q[1]<y-1.6},K);s.put({q for q in e if q[1]>y+3},R[2])
    z=b['z'];s.put(z,R[2]);s.put({q for q in z if (q[0]+q[1])%3==0},R[3]);s.put({(x,y-1) for x,y in z}-z,K);s.put(P('29:15-19;30:15,19'),K)
    d=ell(7.6,27.6,1.6)|{(7,25),(7,24),(7,26)};s.put(grow(d)-d,K);s.put(d,W)
    s.out(K);st=line(bz((13.6,3),(14.4,5),(16,7.6)),2);s.put(st,K);s.put({q for q in st if (q[0]-1,q[1]) not in st},R[3]);return s.img()
def pine(): # the tenor, mid-aria
    s=S(7);c=22;p=7;b=face(7)
    for q in s.n:
        dx,dy=(q[0]+.5-c)/22.6,(q[1]+.5-c)/22.6;r=min(.985,math.hypot(dx,dy));k=math.asin(r)/max(r,1e-6)*13.6;X,Y=dx*k,dy*k*.86
        u,v=(X+Y)/p+.5,(X-Y)/p+.5;a,d=u%1-.5,v%1-.5;L=lat(s,*q);n=0 if L>.56 else 1 if L>.16 else 2 if L>-.12 else 3
        if abs(a)>.43 or abs(d)>.43:s.p[q]=R[4] if L<.2 else R[3]
        elif abs(a)<.1 and abs(d)<.1:s.p[q]=K
        else:s.p[q]=R[n]
    s.put(grow(b['r']),K);s.put(b['r'],W);s.put({q for q in b['r'] if q[1]>35},R[2]);s.put(grow(b['m']),K);s.put(b['m'],K)
    t=ell(22,36.4,3.8,2.6)&b['m'];s.put(t,R[3]);s.put({q for q in t if (q[0],q[1]-1) not in t},R[2]);s.st(21,27,'ww/ww/.w' if 0 else 'gg/gg/g.',{'g':R[3]})
    for x in(11.5,32.5):
        X=int(x);e=ell(x,20.6,4.8,4);s.put(grow(e),K);s.put(e,W);s.put({q for q in e if q[1]<20},R[2]);s.put(taper(bz((x-4,21),(x-2,23.4),(x+2,23.4),(x+4,21)),1.2,1.2,2),K)
        for dx in(-3,0,3):s.put([(X+dx,24)],K)
    s.out(K);crown(s,W,('#6a686f',K,K),th=1.35)
    return s.img()
def peach(): # the flapper: a feathered headband, a kiss curl, a beauty spot
    s=S(8);b=face(8);s.ball(s.n,[W,'#f3f2f4',R[2],R[3]],t=(.6,.06,-.2),dw=0);hatch(s,s.n,R[3],lambda q:.0<lat(s,*q)<.12 and q[0]>20,4);hatch(s,s.n,R[4],lambda q:lat(s,*q)<-.18,3);f=b['f']
    s.put(f,K);s.put({(x+1,y) for x,y in f if y>10},R[2])
    # bobbed hair over the crown, with its shine, and the curl on the cheek
    h={q for q in s.n if q[1]+.5<9.4+2.6*math.sin((q[0]+4)*.13)+ (0 if q[0]<34 else (q[0]-34)*1.5)};s.put(h,K);s.put(taper(bz((9,8.4),(16,3.6),(24,3)),1,1,1.8)&h,R[4]);
    for p in(((36,14),(41,20),(40,27),(35,25)),((35,25),(33.4,23.4),(35.4,22),(36.6,23.4))):s.put(taper(bz(*p),3 if p[0][0]==36 else 1.6,1.6 if p[0][0]==36 else 1),K)
    hb={q for q in s.n if 9.4+2.6*math.sin((q[0]+4)*.13)-1<=q[1]+.5<9.4+2.6*math.sin((q[0]+4)*.13)+2.8 and q[0]<39};s.put(grow(hb)&s.n,K);s.put(hb,W);s.put({q for q in hb if (q[0]//2)%2==0 and (q[0],q[1]+1) in hb and (q[0],q[1]-1) in hb},R[3])
    ft=taper(bz((29,12),(28,6),(32,2),(37,1)),1.6,1.6,5);s.put(grow(ft)&s.m,K);s.put(ft&s.n,W);s.put(path(bz((29,12),(28,6),(32,2),(37,1)))&s.n,R[3]);[s.put(line([(x,y),(x+3,y+1.6)])&ft&s.n,R[2]) for x,y in((29,8),(30,5),(32,3.4))]
    j=ell(29,12.4,2);s.put(grow(j),K);s.put(j,W);s.put([(29,12)],R[3])
    # painted eyes
    s.put({(x,y+2) for x,y in b['e'][0]|b['c']|b['g'][0]},K);s.put(P('17:4,5;18:4'),W);s.put(taper(bz((3,17.4),(5.6,15.6),(8.6,17.4)),1,1,1.8),K);s.put(P('16:3;15:5;15:7'),K)
    s.put({(x,y+2) for x,y in b['e'][1]},K);s.put(P('21:22-27;22:21,28'),K);s.put(P('23:20,29;24:22,27;24:24'),K);s.put(taper(bz((20.6,18.6),(24.6,16),(29,18.4)),1,1,1.8),K)
    L=b['m']|b['k'];s.put(L,K);s.put(P('27:8;31:9'),W);s.put(P('27:9;32:9'),R[3]);s.put([(18,33)],K);s.put([(19,33),(18,34)],K)
    s.out(K);return s.img()
def rock(): # the gangster: a tipped fedora, a scar, printed in newspaper dots
    s=S(9);b=face(9);c=26;s.put(s.n,W)
    for j in range(-2,34):
        for i in range(-2,34):
            x,y=i*3.4+(1.7 if j%2 else 0)-4,j*1.9-4
            L=lat(s,x,y);r=.0 if L>.86 else .55 if L>.66 else .8 if L>.4 else 1.15 if L>.1 else 1.5
            if r and s.d(x,y)<26:s.put(ell(x,y,r) if r>.6 else {(int(x),int(y))},R[3] if L>.1 else R[4])
    m=b['m'];s.put(grow(grow(grow(m))),W);s.put(m,K);s.put(line([(36,45.6),(39,43)]),K)
    # a toothpick in the corner
    for (x,y) in((9.5,12.5),(40.5,36.5)):
        e=ell(x,y,4.6);s.put(grow(e),K);s.put(e,W);pie(s,x,y,2.6,3.2,-30,0,24);h={q for q in grow(e) if (q[0]+.5-x)-(q[1]+.5-y)>1.8};s.put(h&e,R[2]);s.put({q for q in e if 1.0<(q[0]+.5-x)-(q[1]+.5-y)<=2.6},K)
    # the scar, stitched
    sc=path([(14,18),(20,24)]);s.put(grow(sc),W);s.put(sc,K)
    for x,y in((15,20),(17,22),(19,24)):s.put(line([(x-1,y+1),(x+2,y-2)]),K)
    # the hat sits square to his slant: brim, band, pinched crown
    def T(u,v):return (c+(u+v)/1.414,c+(u-v)/1.414) # u along the smile's slant, v up and to the right
    cr=poly([T(-14.6,12),T(-13,19),T(-8,24.6),T(-1,22.4),T(6,25.4),T(12.4,20),T(14.6,12)]);bd=poly([T(-14.8,12),T(-14,15.6),T(14,15.6),T(14.8,12)])
    br=poly([T(*p) for p in bz((-24,7.4),(-12,14),(12,14),(24,7.4))+bz((24,7.4),(14,6),(-14,6),(-24,7.4))])
    s.put(grow(cr|br)&s.n,K);s.put(cr&s.n,'#6a686f');s.put({q for q in cr&s.n if q[0]+q[1]>58},'#4c4a51');hatch(s,cr&s.n,K,lambda q:q[0]+q[1]>62,3)
    s.put(taper([T(-10,17.4),T(-8,21)],1.6,1)&s.n,R[2]);s.put(taper(bz(T(-1,17.6),T(-1.4,20),T(-1,23)),1,2)&s.n,K)
    s.put(bd&s.n,W);s.put({q for q in grow(bd) if q not in bd and q in cr},K);s.put(grow(br)&s.n,K);s.put(br&s.n,'#6a686f');s.put({q for q in br&s.n if (q[0]+1,q[1]) not in br or (q[0],q[1]-1) not in br},R[2]);s.put({q for q in br&s.n if (q[0]-1,q[1]) not in br or (q[0],q[1]+1) not in br},'#2c2a30')
    s.out(K);return s.img()
def melon(): # top of the bill: greasepaint stripes, a bow tie, all the lights
    s=S(10);c=30;s.ball(s.n,[W,R[1],R[2]],t=(.2,-.16),dw=0);b=face(10)
    from melon_rind import each
    a=set().union(*[t for i,t in enumerate(each(s))]);s.put(a,K);s.put({(x+1,y+0) for x,y in a if (x-1,y) not in a and lat(s,x,y)>.3 and (x+2,y) in a},R[4])
    hatch(s,s.n-a,R[3],lambda q:lat(s,*q)<.06,4)
    for e,l,p in zip(b['e'],b['l'],b['a']):s.put(grow(e)&s.n,W);s.put(l,R[2]);s.put(e,K)
    m=b['m'];s.put(grow(m),W);s.put(m,K);t=ell(33,47.6,8,4.6,-8)&m;s.put(t,R[3]);s.put({q for q in t if (q[0],q[1]-1) not in t},R[2]);s.put(path(bz((32.4,44.6),(33,46),(32.4,48)))&t,R[4]);s.put(b['g'][0],W)
    for q in b['q']:s.put([q],R[4])
    for x,y in((10,33),(49,31)):s.dith(ell(x+.5,y+4.5,3.4,2.2),R[2])
    # the tie
    L=poly([(30,54),(19.6,49.6),(18.4,53.4),(19.6,58.6),(30,55.6)]);Q=poly([(30,54),(41,49),(42.4,53),(41.4,58.4),(30,55.6)])
    for w in(L,Q):
        w&=s.n;s.put(grow(w)&s.n,W);s.put(w,K)
        for x in range(18,44,4):
            for y in range(50,59,4):s.put(({(x,y),(x+1,y),(x,y+1),(x+1,y+1)})&shrink(w),W)
    k=ell(30,54.8,2.8,2.8);s.put(grow(k)&s.n,W);s.put(k&s.n,K);s.put([(29,53)],W)
    s.out(K)
    leafy(s,bz((30.6,4),(37,2.4),(38,11.4)),5,K,(W,R[2],R[3]));st=line([(29.4,1),(29,5)],2);s.put(grow(st)&s.n,K);s.put(st&s.n,R[3]);s.put({q for q in st&s.n if (q[0]-1,q[1]) not in st},W);return s.img()
F={0:cherry,1:straw,2:grape,3:lemon,4:orange,5:apple,6:pear,7:pine,8:peach,9:rock,10:melon}
