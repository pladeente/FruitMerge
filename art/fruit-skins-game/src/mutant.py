"""Mutant: whatever was in the water. Every fruit gone green and wrong in its own way: spare eyes, boils, stitches, tentacles, glowing slime"""
from mat import *
K='#0b2712';W='#ffffff'
R=['#efffa8','#b9f24a','#77d42c','#3f9f24','#1f6a22','#12441c']
G=['#fdffd0','#e4ff5a','#a8e81e'] # what glows
V=['#f2b4ff','#c860dc','#8a34a8','#521a6c'] # the purple flesh under the skin
T5=(.96,.76,.4,.08,-.2)
def eye(s,x,y,r,px=0,py=0,ring=R[1],slit=1,iris='#ffd43b'):
    """a spare eye: yellow, a slit for a pupil"""
    e=ell(x,y,r);s.put(grow(e)-e,K);s.put(e,'#fff7b0');s.put({q for q in e if q[0]+q[1]+1>x+y+r*.7},'#e8c94a');i=ell(x+px,y+py,max(.9,r*.62));s.put(i&e,'#f08a1e' if iris is None else iris)
    s.put({q for q in e if abs(q[0]+.5-x-px)<(.6 if r<3 else .8) and abs(q[1]+.5-y-py)<r*.72} if slit else ell(x+px,y+py,r*.4),K);s.put([(int(x-r*.45),int(y-r*.6))],W);return e
def drip(s,a,x,y0,y1,w,pal=G):
    d=taper(bz((x,y0),(x,y1)),w,w*.9)|ell(x,y1,w*.62);return a|(d&s.n)
def goo(s,a,pal=G,ol=K):
    s.put(grow(a)-a,ol);s.put(a,pal[1]);s.put({q for q in a if (q[0]+1,q[1]) not in a or (q[0],q[1]+1) not in a},pal[2]);s.put({q for q in a if (q[0]-1,q[1]) not in a and (q[0]+1,q[1]) in a},pal[0]);return a
def cherry(): # a third eye on the brow
    return raw(0,"""
.....ag.....
...aabbca...
..abkYykca..
.abbkyKkKwa.
.abcckkcKKa.
adKwcccccdea
acKKccccKdea
.acgcccKdea.
.addKKKdeea.
..adddgdea..
...aadeaa...
.....aa.....""",dict(a=K,b='#d4ff70',c='#77d42c',d='#3f9f24',e='#1f6a22',g=G[1],k='#1f6a22',y='#ffd43b',Y='#fff7b0',w=W,K=K))
def straw(): # every seed has opened into an eye
    return raw(1,"""
......aaaa......
....aaVvVvaa....
...avVuvVuvVa...
..avVuvaVuavva..
.aavaVabVabavda.
.abaKaccaccKada.
accKcKcccdKcKdda
acWkcccWkcccckea
ackKcccKKcccWKea
accKcccccccKKeea
.accKKccccKKeea.
.acWkKKKKKKkWea.
..adKdKKKKeKKa..
...accWkddeea...
....aadKeeaa....
......aaaa......""",dict(a=K,V=V[0],v=V[1],u=V[2],b='#b9f24a',c='#8fe03a',d='#4fb02a',e='#2a7a24',W='#fff7b0',k='#e8c94a',K=K))
def grape(): # budding: small grapes swelling out of it, sharp little teeth
    s=S(2);s.ball(s.n,R,t=T5);b=face(2)
    for x,y,r in((4,3.6,2.2),(9.6,2.4,1.6),(17,9.6,1.8),(3.4,13.4,1.7),(14.4,17,1.8),(8.6,17.6,1.3),(17.4,13.6,1.3)):
        e=ell(x,y,r)&s.n;s.put(grow(e)-e,R[5]);s.put(e,G[2]);s.put(ell(x-.3,y-.3,r*.66)&s.n,G[1]);s.put([(int(x-.8),int(y-.8))],G[0])
    s.put(grow(b['m'])-b['m'],R[4]);s.put(b['m'],K)
    for x,y in((6,12),(9,12),(12,11),(14,10)):s.st(x,y,'tt/.t' if x>9 else 'tt/t.',{'t':'#f6ffd0'})
    s.st(8,14,'uvv',{'u':V[1],'v':V[2]});ew(s,2,K);s.put(P('5:4;6:3'),R[0])
    s.out(K);s.st(8,0,'Vu/Vu',{'V':V[1],'u':V[2]},0);return s.img()
def lemon(): # it sweats acid, and the acid is winning
    s=S(3);s.ball(s.n,R,t=(.95,.7,.3,.0,-.24));b=face(3)
    # pits eaten into the skin
    for x,y,r in((4.6,15.6,1.6),(8.6,19.6,1.8),(18.6,18.6,1.4),(3.4,8,1),(12.4,20.8,1),(20.6,13,1.1),(10,15.4,1)):
        e=ell(x,y,r)&s.n;s.put({(a+1,c+1) for a,c in e}&s.n,R[1]);s.put(e,R[5]);s.put({q for q in e if (q[0]+1,q[1]+1) not in e},R[4])
    a={q for q in s.n if q[1]<4}
    for x,y,w in((7.4,6.4,2.2),(13.4,9.4,2.6),(18.4,5,1.8)):a=drip(s,a,x,3,y-1,w)
    goo(s,a-near(3,0),ol=R[4]);ew(s,3,K);s.put(b['m'],K);s.put(P('12:13;13:12;14:12;15:12;16:13;17:13'),R[4])
    s.st(14,16,'VvU/.vU',{'V':V[0],'v':V[1],'U':V[2]})
    s.put(P('19:16;20:16'),G[1]);s.put(P('21:16'),G[0])
    s.out(K);s.st(11,0,'Vv/vu',{'V':V[0],'v':V[1],'u':V[2]},0);return s.img()
def orange(): # split and sewn back up, still glowing at the seam
    s=S(4);s.ball(s.n,R,t=T5);b=face(4)
    for x,y in((4,9),(6,13),(24,20),(20,23),(10,23),(15,25),(5,20),(17,3),(22,6)):s.put([(x,y)],R[4]);s.put([(x+1,y+1)],R[1])
    c=path([(5.4,3.6),(7,6),(5.6,8.4),(8.6,10)]+[(8.6,10)]);c2=path([(16,1),(18.4,3.4),(17,5.4),(20.4,8)]);c3=path([(12,21.4),(14,23.4),(12.8,25),(14.6,27)])
    for p in(c2,c3):
        s.put(grow(p),R[5]);s.put(p,G[1])
    for x,y in((16,3),(18,6),(11,23),(12,25)):s.st(x,y,'kkkk',{'k':K})
    s.put(grow(b['m'])-b['m'],R[4]);s.put({(x,y+1) for x,y in b['m']}-b['m'],R[1]);ew(s,4,K);s.put(b['m'],K)
    for x,y in((8,17),(11,18),(14,18),(17,17),(20,16)):s.put([(x,y),(x,y+1),(x,y+2),(x,y+3),(x,y+4)][(0 if x>8 else 0):],K) # sewn along the smile
    for e in b['e']: # one eye bigger, lit from inside
        pass
    s.put(P('13:9;14:9'),G[2]);s.put(P('12:20;13:19'),G[2])
    s.out(K);t=taper(bz((11,1),(13,4),(16.4,7)),2.2,1);t={q for q in t};
    l=P('3:11,12;4:11-13;5:12-14;6:13-15;7:14,15');s.put(grow(l)-l,K);s.put(l,V[1]);s.put(P('3:11;4:12;5:13'),V[0]);s.put(P('5:12;6:13;7:14'),V[2]);return s.img()
def tent(s,pts,w0,w1,suck=1,side=1):
    """a tentacle: purple, a pale row of suckers along one side"""
    a=taper(pts,w0,w1);s.put({q for q in grow(a)-a},K,0);s.put(a,V[1],0)
    s.put({q for q in a if (q[0]-1,q[1]) not in a or (q[0],q[1]-1) not in a},V[0],0);s.put({q for q in a if (q[0]+1,q[1]) not in a or (q[0],q[1]+1) not in a},V[2],0);return a
def apple(): # something has moved in: a tentacle where the stalk was, needles in the grin
    s=S(5);s.ball(s.n,R,t=T5);b=face(5)
    # veins, purple, creeping off the hole
    for p in(((26,9),(20,10),(19,15),(14,14)),((27,11),(24,16),(28,19),(27,22)),((29,12),(32,16),(30,20),(31,24)),((20,10.6),(17,6),(18,3),(16,1.6))):s.put(path(bz(*p))-near(5,1),V[2])
    h=ell(26.6,9,3.8,3.2,-30);s.put(grow(h),R[5]);s.put(h,V[3]);s.put(ell(27,8.4,2.6,2,-30),K)
    s.put(grow(b['m'])-b['m'],R[5]);s.put({(x+1,y-1) for x,y in grow(b['m'])}-grow(b['m']),R[1]);s.put(b['m'],K)
    for x,y in((10,14),(12,18),(15,21),(18,24)):s.st(x-2,y,'.tt/tt./t..',{'t':'#f6ffd0'}) # needles off the upper lip
    for x,y in((7,18),(9,23),(13,26)):s.st(x,y,'t./tt/.t' if y<25 else '.t/tt',{'t':'#f6ffd0'})
    for (x,y),r in(((12.4,7),4),((22.9,24),4.4)):
        eye(s,x,y,r,.3,.2);s.put({q for q in grow(grow(ell(x,y,r)))-grow(ell(x,y,r)) if q[0]+q[1]<x+y},R[1])
    s.out(K);tent(s,bz((26.4,9),(25,3),(31.4,1),(31.4,5))+bz((31.4,5),(31,6.6),(29.4,6.2)),3.6,1.4);return s.img()
def pear(): # four tired eyes instead of two, and none of them sleeping
    s=S(6);s.ball(s.n,['#e2ffa0','#bdee6a','#93d048','#619f36','#3a6e2c','#214a20'],t=(.94,.6,.22,-.04,-.26),dw=.05);b=face(6);T='#619f36';D='#3a6e2c'
    z=b['z'];s.put(z,T);s.put({(x,y-1) for x,y in z}-z,'#d4f88a')
    # warts
    for x,y,r in((23,7,1.8),(6,14,1.5),(31.4,30,1.7),(9.6,31,1.4),(19,14.6,1.2),(34,17,1.3),(28,5.6,1.1)):
        e=ell(x,y,r)&s.n;s.put({(a+1,c+1) for a,c in e}&s.n,D);s.put(e,G[2]);s.put([(int(x-.6),int(y-.6))],G[0])
    # the two that belong, and the two that came later
    for g in b['b']:s.put(g,'#7a4a8a');s.put({(x,y+1) for x,y in g}-g,T)
    for x,y in((9,11),(24,10)):
        s.st(x,y,'.kkkk./klllLk/kKKwLk/.KKKK./.uuuu./..uu..',{'k':D,'l':'#93d048','L':T,'K':K,'w':W,'u':'#7a4a8a'})
    for l in(line([(6,18.4),(10,17.6)]),line([(27,16.8),(31,17.8)])):s.put(l,D)
    s.put(b['m'],K);ew(s,6,K)
    s.st(29,24,'g/G/g',{'g':G[1],'G':G[0]}) # one glowing tear
    s.out(K);tent(s,bz((16,7.6),(15.6,4.6),(12,4.6),(13,2.4)),2.6,1.2);return s.img()
def pine(): # a crown of tentacles, lit pits in every scale, a tongue in the yawn
    s=S(7);c=22;p=7;b=face(7)
    for q in s.n:
        dx,dy=(q[0]+.5-c)/22.6,(q[1]+.5-c)/22.6;r=min(.985,math.hypot(dx,dy));k=math.asin(r)/max(r,1e-6)*13.6;X,Y=dx*k,dy*k*.86
        u,v=(X+Y)/p+.5,(X-Y)/p+.5;a,d=u%1-.5,v%1-.5;L=lat(s,*q);n=1 if L>.62 else 2 if L>.2 else 3
        if abs(a)>.42 or abs(d)>.42:s.p[q]=R[5]
        elif abs(a)<.17 and abs(d)<.17:s.p[q]=G[1] if L>.1 else G[2]
        elif abs(a)+abs(d)<.42 and max(abs(a),abs(d))<.27:s.p[q]=R[n+1]
        else:s.p[q]=R[n-1] if a<0 and a<-abs(d)*.6 else R[n]
    s.put(grow(b['r']),K);s.ball(b['r'],[V[0],V[1],V[2]],t=(.86,.4),c=(22,31.6),r=8);s.put(grow(b['m']),V[3]);s.put(b['m'],K)
    t=ell(22.6,35.6,3.4,2.8)&b['m'];s.put(t,V[1]);s.put({q for q in t if (q[0],q[1]-1) not in t},V[0]);s.put({(22,y) for y in(35,36)}&t,V[2])
    for x in(19,24):s.st(x,27,'tt/t.' if x<20 else 'tt/.t',{'t':'#f6ffd0'})
    for x in(11.5,32.5):
        X=int(x);e=ell(x,20.8,4.6,3.4);s.put(grow(e),K);s.put(e,R[2]);s.put({q for q in e if q[1]<20},R[1]);s.put({(X+i,22) for i in range(-3,4)}|{(X-4,21),(X+4,21)},K);s.put({(X+i,23) for i in range(-2,3)},G[1])
    s.out(K)
    for q in(((22,9),(17,5),(13,9.6),(9.4,7.4)),((22,9),(28,5),(30.6,10),(34.4,8)),((22,8),(19,3),(15,5),(14,2.8)),((22,8),(26,3),(29,5),(31,3)),((21,9),(17,11),(17.4,15),(13.6,16)),((23,9),(26.6,11),(26,15),(29.6,16.4)),((22,9),(21,5),(24,3),(22,1))):
        a=taper(bz(*q),3.2,1);s.put({v for v in grow(a)-a if v in s.n},K);s.put(a,V[1],2);s.put({v for v in a if (v[0]-1,v[1]) not in a or (v[0],v[1]-1) not in a},V[0],2);s.put({v for v in a if (v[0]+1,v[1]) not in a or (v[0],v[1]+1) not in a},V[2],2)
    s.ball(ell(22,9,2.4),[V[0],V[1],V[2]],t=(.8,.3),c=(22,9),r=2.4);return s.img()
def peach(): # peeled back on one side: it has grown a brain
    s=S(8);c=23;s.ball(s.n,R,t=(.95,.66,.28,-.02,-.24),dw=.05);b=face(8);f=b['f']
    # the skin's torn edge, then the folds
    br={q for q in s.n if q[0]>14 and (q[0]+.5-31)**2/17.2**2+(q[1]+.5-7)**2/13.4**2<1+.07*math.sin(q[0]*1.1)}
    s.put(grow(grow(br)),R[1]);s.put(grow(br),K);s.ball(br,['#ffd0f4','#f08ad8','#cc5cc0','#96389a'],t=(.9,.5,.12),dw=.04)
    for p in(((15,9),(19,7),(17,3),(21,3)),((17,13),(21,13),(23,9),(20,7)),((23,2),(27,4),(25,8),(28,9)),((21,17),(25,17),(26,12),(23,12)),((28,9),(32,9),(33,4),(29,3)),((27,19),(31,18),(31,13),(27,13)),((33,18),(36,17),(37,12),(33,12)),((31,13),(33,12),(34,10),(37,9)),((37,9),(39,7),(37,4),(34,4)),((39,18),(43,17),(42,12),(39,13)),((40,11),(42,10),(42,8),(40,7)),((26,1),(28,1),(30,2),(31,1))):
        g=path(bz(*p))&br;s.put({(x+1,y+1) for x,y in g}&br,'#ffd0f4');s.put(g,'#7a2888')
    for k,cl in((1,R[4]),(2,R[3])):s.put({(x+k,y) for x,y in f}-br,cl)
    s.put(f-br,K);s.put({(x-1,y) for x,y in f}-f-br,R[0])
    # veins on the cheek
    for p in(((44,27),(37,28),(36,33),(30,33)),((37,30),(34,37),(36,40),(33,43)),((3,33),(6,36),(6,40),(9,42))):s.put(path(bz(*p))&s.n,R[4])
    y0=3 # the shut eye sits lower than the tear
    e=b['e'][1];e={(x,y+y0+1) for x,y in e};h={(x,y+y0+1) for x,y in b['h']};s.put(grow(h|e)-e,R[1]);s.put(h,R[4]);s.put(e,K)
    x,y=6,16.4;eye(s,x,y,2.6,-.4,.2);s.put({(q[0],q[1]) for q in ell(x,y,2.6) if q[1]<15},R[3]);s.put(line([(3,15),(9,15)]),K)
    s.put(grow(b['m']|b['k'])-(b['m']|b['k']),R[5]);s.put(b['m']|b['k'],V[1]);s.put(b['k'],V[3]);s.put(P('27:8,9;31:9;32:9'),V[0])
    for x,y0,y1 in((10,35,38),):s.put({(x,y) for y in range(y0,y1)},G[1])
    s.out(K);return s.img()
def rock(): # crocodile hide, slime showing between the scales, a mouth full of teeth
    s=S(9);c=26;b=face(9);o,C=cells(s,7,23,.8);nr=near(9,2)
    for q,(i,e,d) in o.items():
        cx,cy=C[i];v=lat(s,*q)
        if e<.62:s.p[q]=G[1] if v>.35 else G[2] if v>-.1 else '#5fae1a'
        elif e<1.5:s.p[q]=R[5]
        else:
            n=2 if v>.5 else 3 if v>.1 else 4;h=(q[0]+.5-cx)+(q[1]+.5-cy);s.p[q]=R[n-1] if h<-1.4 else R[min(5,n+1)] if h>2 else R[n]
            if d<1 and v>.1:s.p[q]=R[n-1]
    up=bz((4,20.6),(12,33),(23,40.4),(39,44));dn=bz((39,44),(29,47.4),(12,42.4),(4,20.6))
    m=poly(up+dn)|b['m'];s.put(grow(grow(m)),R[4]);s.put({(x+1,y-1) for x,y in grow(grow(m))}-grow(grow(m)),R[1]);s.put(m,K)
    # teeth, both ways, along the slant
    n=len(up)
    for k in range(3,n-3,4):
        x,y=up[k];dx,dy=up[k+1][0]-up[k-1][0],up[k+1][1]-up[k-1][1];h=math.hypot(dx,dy);dx/=h;dy/=h;l=3.4 if (k//4)%2 else 2.6
        t=poly([(x-dx*1.3,y-dy*1.3),(x+dx*1.3,y+dy*1.3),(x-dy*l,y+dx*l)]);s.put(t&m,'#f6ffd0');s.put({q for q in t&m if (q[0]+1,q[1]) not in t and (q[0]-1,q[1]) in t},'#c9d890')
    n=len(dn)
    for k in range(10,n-8,5):
        x,y=dn[k];dx,dy=dn[k-1][0]-dn[k+1][0],dn[k-1][1]-dn[k+1][1];h=math.hypot(dx,dy) or 1;dx/=h;dy/=h
        t=poly([(x-dx*1.2,y-dy*1.2),(x+dx*1.2,y+dy*1.2),(x+dy*2.6,y-dx*2.6)]);s.put(t&m,'#dfe8b0')
    for x,y in((9.5,12.5),(40.5,36.5)):
        s.put(ell(x,y,5.4),K);s.put(ell(x,y,4.6),R[2]);s.put({q for q in ell(x,y,4.6) if q[0]+q[1]<x+y-1},R[1]);eye(s,x,y,3.4,.3,0)
    s.out(K);return s.img()
def melon(): # the stripes are slime now, and there is an eye that does not smile
    s=S(10);c=30;s.ball(s.n,R,t=(.995,.6,.26,-.04,-.26),dw=.05);b=face(10)
    from melon_rind import each
    # it pours off the top in place of the rind's upper stripes; the lower ones well back up the sides
    a={q for q in s.n if q[1]<8+1.4*math.sin(q[0]*.55+1)}
    for x,y1,w in((8.6,20,3),(15.6,18.4,3.4),(20.4,11,2.6),(37.4,11,2.6),(43.4,15.6,3.4),(50.6,20,3.4),(55,24,2)):a=drip(s,a,x,6,y1,w)
    for k in(2,3,9,10,11):a|=each(s)[k]
    a-=near(10,1);hole=ell(28.6,16.4,8,6.6);a-=hole
    s.put((grow(a)-a)&s.n,R[5])
    for q in a:
        v=lat(s,*q);s.p[q]=G[1] if v>.3 or (v>.22 and (q[0]+q[1])&1) else G[2] if v>-.08 else '#6fbf1a'
    s.put({q for q in a if (q[0]-1,q[1]) not in a and (q[0]+1,q[1]) in a and lat(s,*q)>-.05},G[0]);s.put({q for q in a if (q[0]+1,q[1]) not in a and (q[0]-1,q[1]) in a},'#7fc81a')
    for x,y,r in((15,9,1.3),(45,8,1.4),(51,13,1),(8,46,1.2),(52,46,1.4),(31,57,.8)): # bubbles in it
        e=ell(x,y,r+.4)&s.n;s.put(grow(e)-e,R[4]);s.put(e,G[1]);s.put([(int(x-.5),int(y-.5))],G[0])
    # the one that stays open, on the brow
    e=ell(28.6,16.4,7,5.4);s.put(grow(grow(e)),R[4]);s.put(grow(e),K);s.put(e,'#fff7b0');s.put({q for q in e if q[1]>18 or q[0]>33},'#e8d060');s.put({q for q in e if q[1]<13},'#d8c050')
    for p in(((22.4,16),(24,15.4),(25,16.6)),((34.6,17),(33,18),(32.6,16.8)),((24.6,19.6),(26,18.6),(26.4,19.4))):s.put(path(bz(*p))&e,'#e0563c')
    i=ell(29,16.6,3.8);s.put(grow(i)&e,'#7a2a08');s.ball(i,['#ffb03a','#f07a1a','#b84a10'],t=(.7,.2),c=(29,16.6),r=3.8);s.put({q for q in e if abs(q[0]+.5-29)<1.1 and abs(q[1]+.5-16.6)<4.2-abs(q[0]+.5-29)},K);s.st(26,14,'ww/w.',{'w':W})
    for e2,l in zip(b['e'],b['l']):s.put(l,V[1]);s.put(e2,K)
    m=b['m'];s.put(grow(m)-m,R[5]);s.put(m,K)
    tg=ell(33.6,47.6,8,4.4,-8)&m;s.put(grow(tg)&m,V[3]);s.put(tg,V[1]);s.put({q for q in tg if (q[0],q[1]-1) not in tg},V[0]);s.put(path(bz((33,44.4),(33.4,46),(33,48)))&tg,V[2])
    for x,y in((24,38),(38,37)):s.st(x,y,'tttt/tttt/.tt./.t..' if x<30 else 'tttt/tttt/.tt./..t.',{'t':'#f6ffd0'})
    s.put({q for q in s.n if q in m and q[1]<=min(z[1] for z in m if z[0]==q[0])},K)
    s.st(21,41,'.w./www/.w.',{'w':W})
    for q in b['q']:s.put([q],G[0])
    s.out(K);tent(s,bz((29.8,4.6),(29.6,1),(35,1.6),(36.6,5))+bz((36.6,5),(38,8),(35.6,8.6),(35.4,6.8)),3.4,1.4);return s.img()
F={0:cherry,1:straw,2:grape,3:lemon,4:orange,5:apple,6:pear,7:pine,8:peach,9:rock,10:melon}
