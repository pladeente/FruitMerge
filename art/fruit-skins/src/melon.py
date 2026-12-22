"""The watermelon proposal: Dee's own character (shut painted eyes, lashes, the big toothy smile, the tilt), redrawn"""
from kit import *
W='#ffffff';K='#123512'
def tongue(s,o,y0,y1,w,ph=0,am=1.9,pt=(0,0)):
    """one rind stripe down a meridian from y0 to y1: a bold zigzag like Dee's, tapering to a point at the ends named in pt"""
    for y in range(y0,y1+1):
        v=max(0,1-((y+.5-31)/32)**2);z=((y+ph)%14)/7;z=z if z<1 else 2-z
        x=30+o*math.sqrt(v)+(z-.5)*2*am*(1-abs(o)/40);W2=w*(.62+.38*math.sqrt(v))*(1-abs(o)/90)
        if pt[0]:W2*=min(1,(y-y0+1)/6)
        if pt[1]:W2*=min(1,(y1-y+1)/7)
        for q in s.n:
            if q[1]==y and abs(q[0]+.5-x)<=max(.5,W2):
                u=q[0]+q[1];s.p[q]='#267b24' if u<38 or (u<42 and u&1) else '#1a5418' if u<82 or (u<86 and u&1) else '#1d471f'
def body(s):
    # flat greens with one checker step between them, light on the upper left, as Dee shades
    s.ball(s.n,['#70c647','#38b000','#358f0d'],t=(.9,.2),dw=.05)
    for a in((-24.6,9,33,3.6,3,1.8,(1,1)),(-13.4,2,17,3.8,2,1.8,(0,1)),(0,2,31,3.9,9,2.4,(0,1)),(13.6,2,16,3.8,4,1.8,(0,1)),(25,8,31,3.6,8,1.8,(1,1)),
        (-26,39,55,3.8,1,1.8,(1,0)),(-14,48,58,3.6,1,1.4,(1,0)),(0,51,59,3.4,6,1.2,(1,0)),(13.4,48,58,3.6,2,1.4,(1,0)),(25.6,37,55,3.8,5,1.8,(1,0))):tongue(s,*a)
def face(s):
    R=['#e63946','#ff8fab','#8fdc5a'] # each lid is a little watermelon slice: red, pink, rind
    lid(s,8.5,26.4,14,R,K,'#1d471f',h=4.4,sag=4.4);lid(s,34,23.4,14.6,R,K,'#1d471f',h=4.6,sag=4.6)
    # the cream freckles off Dee's own, under each eye
    for x,y in((10,34),(14,37),(9,38),(49,33),(52,36),(47,36)):s.put({(x,y)},'#ffe9b8')
    # the smile, in the red of the flesh
    up=bz((14,39.4),(20.6,39.4),(26.6,35),(30,37.6))+bz((30,37.6),(35,33.2),(42,34.2),(47.6,33.6));dn=bz((47.6,33.6),(46,46.4),(34,51.4),(26,49.6))+bz((26,49.6),(18.6,48),(15,44),(14,39.4))
    M=poly(up+dn);s.put(grow(M),K);s.ball(M,['#ff7f8a','#e63946','#a92137'],t=(.7,.38),dw=.06)
    t2=poly(bz((17.4,41.4),(25,42),(30,40.6),(44.8,36.6))+bz((44.8,36.6),(42.4,44.6),(34,47.6),(27,46.8))+bz((27,46.8),(20.6,45.8),(17.4,41.4)));s.put(grow(t2)&M,'#5c1024');s.put(t2,W)
    s.put({q for q in t2 if (q[0]-21)%5==0},'#c4c0d2');s.put({q for q in t2 if (q[0],q[1]+1) not in t2 or (q[0],q[1]+2) not in t2},'#dcdce8')
    s.put(line(bz((20,40.8),(25,40),(27.6,38)))&(M-grow(t2)),'#ffc4c9');s.put(line(bz((27,48.6),(31,49),(36,47.6)))&(M-grow(t2)),'#ff9aa6')
def stalk(s):
    """a curled stalk and a small leaf: every other fruit in the set has one, the watermelon never did"""
    a=taper(bz((30,7.6),(29,3.6),(32,2),(35,3.4),(34.6,5.6)),2.8,1.6);s.put(grow(a),'#1d471f');s.put(a,'#8a6a2a');s.put({q for q in a if (q[0]-1,q[1]) not in a},'#c99a4a')
    l=poly(bz((29,6.6),(25,2.2),(19,3),(16,8))+bz((16,8),(21,10.4),(26,10),(29,6.6)));s.put(grow(l)&s.n,'#1d471f');s.put(l,'#7bc950');s.put({q for q in l if q[1]>6.6-(q[0]-22)*.12+.4},'#38862a');s.put({q for q in l if (q[0],q[1]-1) not in l},'#a8e07c')
def new():
    s=S(10);body(s);face(s);s.out('#1d471f','#2f5a22','#0e2e0d');stalk(s);return s.img()
F={10:new}
