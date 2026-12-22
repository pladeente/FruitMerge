"""The approved watermelon's rind, as a set: whole wavy stripes down the sides, the middle ones stopping short of the face (the numbers are melon.py's in fruit-skins)"""
from kit import *
RIND=((-22.4,4,20,3.2,3,2.2,(0,1)),(22.4,4,17,3.2,9,2.2,(0,1)),(-22.6,35,56,3.4,2,2.4,(1,0)),(22.6,33,56,3.4,9,2.4,(1,0)),(-30,15,44,2.6,4,1,(1,1)),(30,15,44,2.6,8,1,(1,1)),
 (-11.6,2,17,3.5,2,2.2,(0,1)),(0,2,26,3.7,9,3,(0,1)),(11.6,2,15,3.5,5,2.2,(0,1)),(-11.4,50,58,3.2,1,1.6,(1,0)),(0,53,59,3.4,6,1.2,(1,0)),(11.4,50,58,3.2,8,1.6,(1,0)))
def tongue(s,o,y0,y1,w,ph=0,am=1.9,pt=(0,0)):
    r=set()
    for y in range(y0,y1+1):
        v=max(0,1-((y+.5-31)/32)**2);z=((y+ph)%14)/7;z=z if z<1 else 2-z
        x=30+o*math.sqrt(v)+(z-.5)*2*am*(1-abs(o)/40);W2=w*(.62+.38*math.sqrt(v))*(1-abs(o)/90)
        if pt[0]:W2*=min(1,(y-y0+1)/6)
        if pt[1]:W2*=min(1,(y1-y+1)/7)
        r|={q for q in s.n if q[1]==y and abs(q[0]+.5-x)<=max(.5,W2)}
    return r
def each(s):return [tongue(s,*a) for a in RIND]
def stripes(s):
    o=set()
    for a in each(s):o|=a
    return o
