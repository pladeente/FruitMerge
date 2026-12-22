"""The watermelon proposal, second draft: Dee's shut, lashed eyes with their sweep of pink, his freckles and tilt, and a grin
in one flat dark shape with a glint, the way his grape and apple are drawn. No lips, no separate teeth"""
from kit import *
W='#ffffff';K='#12330f'
def tongue(s,o,y0,y1,w,ph=0,am=1.9,pt=(0,0),c=('#267b24','#1a5418','#1d471f')):
    """one rind stripe down a meridian from y0 to y1: a bold zigzag like Dee's, tapering to a point at the ends named in pt"""
    for y in range(y0,y1+1):
        v=max(0,1-((y+.5-31)/32)**2);z=((y+ph)%14)/7;z=z if z<1 else 2-z
        x=30+o*math.sqrt(v)+(z-.5)*2*am*(1-abs(o)/40);W2=w*(.62+.38*math.sqrt(v))*(1-abs(o)/90)
        if pt[0]:W2*=min(1,(y-y0+1)/6)
        if pt[1]:W2*=min(1,(y1-y+1)/7)
        for q in s.n:
            if q[1]==y and abs(q[0]+.5-x)<=max(.5,W2):
                u=q[0]+q[1];s.p[q]=c[0] if u<38 or (u<42 and u&1) else c[1] if u<82 or (u<86 and u&1) else c[2]
def body(s):
    s.ball(s.n,['#70c647','#38b000','#358f0d'],t=(.9,.2),dw=.05)
    # whole wavy stripes down the sides, as on Dee's; the middle ones break for the face
    for a in((-22.4,4,20,3.2,3,2.2,(0,1)),(22.4,4,17,3.2,9,2.2,(0,1)),(-22.6,35,56,3.4,2,2.4,(1,0)),(22.6,33,56,3.4,9,2.4,(1,0)),(-30,15,44,2.6,4,1,(1,1)),(30,15,44,2.6,8,1,(1,1)),
        (-11.6,2,17,3.5,2,2.2,(0,1)),(0,2,26,3.7,9,3,(0,1)),(11.6,2,15,3.5,5,2.2,(0,1)),(-11.4,50,58,3.2,1,1.6,(1,0)),(0,53,59,3.4,6,1.2,(1,0)),(11.4,50,58,3.2,8,1.6,(1,0))):tongue(s,*a)
def stalk(s):
    """a stub of stalk and one leaf hanging off it, the size and slant of the peach's and the orange's"""
    l=poly(bz((29.6,2.6),(36.6,1.6),(39,6),(38,12))+bz((38,12),(32.4,11),(30.4,7.4),(29.6,2.6)));s.put(grow(l)&s.n,'#1d471f');s.put(l,'#7bc950')
    s.put({q for q in l if (q[0]+.5-29.6)*9.4-(q[1]+.5-2.6)*8.4>0},'#38862a');s.put({q for q in l if (q[0]-1,q[1]) not in l},'#a8e07c')
    st=line([(29.4,1),(29,5)],2);s.put(grow(st)&s.n,'#1d471f');s.put(st&s.n,'#9b6b34');s.put({q for q in st&s.n if (q[0]-1,q[1]) not in st},'#c99a4a')
def shut(s,x,y,w,h,f,K=K,pk='#ff8fab'):
    """a happy shut eye: an arch, its painted lid, three lashes fanned off the outer end"""
    pts=bz((x,y),(x+w*.16,y-h*1.35),(x+w*.84,y-h*1.35),(x+w,y));lid={q for q in poly(pts+[(x+w,y),(x,y)])}
    s.put({(q[0],q[1]+1) for q in taper(pts,2,2,3)},pk) # a sweep of pink under the arch, the skin showing below it
    s.put(taper(pts,2,2,3),K);ex=x if f<0 else x+w
    for (ox,oy),(dx,dy) in(((-.3,-.8),(4.4,.2)),((-.9,-2.6),(4.2,-2.4)),((-2.4,-4),(3.4,-4.4))):s.put(taper(bz((ex+ox*f,y+oy),(ex+(ox+dx*.6)*f,y+oy+dy*.3),(ex+(ox+dx)*f,y+oy+dy)),1.5,1),K)
def freck(s,ps,c='#ffe9b8'):
    for q in ps:s.put({q},c)
def mouth(s,p,g,K=K):
    m=poly(p);s.put(m,K);s.st(g[0],g[1],'.w./www/.w.',{'w':W});return m
def grin(dx=0,dy=0,k=1):
    """the grin's outline, moved by dx, dy and flattened by k"""
    f=lambda x,y:(x+dx,36+(y-36)*k+dy);P=lambda *a:bz(*[f(*q) for q in a])
    return P((19,36),(27,39.4),(37,38),(44,33))+P((44,33),(45.4,43),(38,49.4),(30.6,48.8))+P((30.6,48.8),(22.6,48.2),(18.4,42.6),(19,36))
def new(): # shut arches, solid open grin, a gentle tilt
    s=S(10);body(s)
    shut(s,11.4,28.4,11.4,5.2,-1);shut(s,36,25.4,12.4,5.6,1)
    mouth(s,bz((19,36),(27,39.4),(37,38),(44,33))+bz((44,33),(45.4,43),(38,49.4),(30.6,48.8))+bz((30.6,48.8),(22.6,48.2),(18.4,42.6),(19,36)),(23,41))
    freck(s,((10,34),(13,36),(9,38),(51,30),(53,34),(50,35)));s.out('#1d471f','#2f5a22','#0e2e0d');stalk(s);return s.img()
F={10:new}
