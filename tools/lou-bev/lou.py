"""Lou, the green tree frog who minds the public dunny: her portrait, 136x114, back to front. Second look (1 Jan): built like the other four, a hunched bust at three quarters, a sly grin with bad teeth, worn clothes"""
from base import *
F=['#1d3836','#33583f','#568046','#87a850','#c3d07c']   # skin: muddy green, shadows to blue
C=['#8a6c66','#c0a080','#e4d0a0','#fbf0cc']             # throat and lip
S=['#4a1020','#8c1f2c','#c93a36','#ea6a50']             # headscarf
K=['#4a2040','#84405c','#b86a78','#dc9c94']             # housecoat, washed too often
Y=['#6e4a14','#b07c20','#dcae38','#f6dc7c']             # rubber gloves
W=['#7a7096','#b4acc8','#dcd6e6','#faf6fc']             # paper, collar
B=['#4a2418','#7c4626','#b27038','#dca460']             # wood
R=['#3c0a1c','#6a1428','#c8404e','#ee7a78']             # mouth
RB=['#4a0c1c','#7c1c26','#b43a34','#dc6c50']            # the cup of the plunger
P=['#123c48','#22686c','#459a8c','#94d0b0']             # glasses
I=['#7a4a10','#b8841c','#e8bc44','#fbe89c']             # iris
T=['#a8905c','#dcc88c','#fff2c8']                       # her false teeth
G=['#7a4210','#c8860f','#f2bd2c','#ffe680']
def daisy(a,x,y,on):
    x,y=(int(v) for v in a.at(x,y))
    if not(0<y<a.h-1 and 0<x<a.w-1): return
    for dx,dy in((0,-1),(0,1),(-1,0),(1,0)):
        if on[y+dy,x+dx]: a.g[y+dy,x+dx]=W[3] if dy<1 and dx<1 else W[1]
    if on[y,x]: a.g[y,x]=Y[2]
def strokes(a,on,c,*Q):
    for q in Q: a.line(q,c,on=on)
def rolls(a,x=51,y=106):
    """a fat loo roll, its end hanging, x the middle"""
    m=a.part([(x-15,y-13),(x-15,y+6,1),(x+15,y+6,1),(x+15,y-13,1),(x,y-9)],W[2],[(box(x-17,y-20,x-7,y+8),W[3]),(box(x+6,y-20,x+17,y+8),W[1])])
    a.part(a.ell(x,y-13,15,5.2),W[3],[(a.ell(x+2.4,y-11.8,14,4.5),W[2]),(a.ell(x-.5,y-13.3,12.6,4),W[3])]);a.part(a.ell(x,y-13,4.6,2.1),B[2],[(a.ell(x+.6,y-12.2,4,1.6),B[0])])
    strokes(a,m,W[1],[(x-14,y-3),(x-5,y-.6),(x+6,y-.6)]);a.put(W[0],(x+9,y-4),(x+10,y-4),(x+9,y+1),(x+10,y+1))
    if a.h==114: a.g[110:114,x-16:x+17]=a.g[109,x-16:x+17]        # it goes on down out of the picture
def spider(a,x,y,up=0,blink=0):
    """a redback: a shiny black pea with a red stripe, legs up and over"""
    N='#120a1c'
    for s in(-1,1):
        for q in([(x+s*1,y-2),(x+s*5,y-7),(x+s*8,y-1)] if up!=s and up!=2 else [(x+s*1,y-2),(x+s*6,y-6),(x+s*(8 if up!=2 else 6),y-13)],[(x+s*1,y-1),(x+s*6,y-4.4),(x+s*10,y+2)],[(x+s*1,y),(x+s*4,y+1),(x+s*6,y+4)]): a.line(q,N,smooth=False)
    a.part(a.ell(x,y-2.4,3.7,3.5),'#1c1230',[(a.ell(x-1.2,y-3.6,1.1,.9),'#8c7cb4')],ol=N);a.part(box(x-.9,y-5,x+.6,y+.4),'#e0362e',ol=None);a.part(a.ell(x,y+1.9,1.9,1.5),'#1c1230',ol=N)
    if not blink: a.put('#ffffff',(int(x-1),int(y+1)),(int(x+1),int(y+1)))
def body(a):
    """hunched: round shoulders, the coat pulled on crooked, a pocket, a name on her chest"""
    b=a.part([(43,70),(36,73),(30,79),(28,90),(28,115,1),(108,115,1),(108,92),(106,82),(100,75),(94,72),(86,68)],K[2],
      [([(18,70,1),(45,68,1),(36,82),(33,98),(37,116,1),(18,116,1)],K[3]),([(90,66,1),(114,72,1),(114,116,1),(93,116,1),(97,98),(94,80)],K[1])])
    # throat, loose skin in the collar
    t=a.part([(44,66,1),(92,66,1),(88,78),(80,88),(69,97,1),(58,88),(49,78)],C[2],[([(44,64,1),(60,64,1),(63,94,1),(48,80,1)],C[3]),([(78,64,1),(94,64,1),(70,98,1),(74,84)],C[1]),([(44,64,1),(94,64,1),(90,73),(76,78.6),(62,79),(48,73)],C[0])])
    strokes(a,t,C[1],[(54,81),(60,84.6),(68,86)],[(60,89),(68,90.6)],[(80,80),(77,85)])
    a.line([(69,97),(70,106),(71,114)],L);strokes(a,b,K[3],[(68,98),(69,106),(70,114)])
    for y in(101,109): a.stamp(73,y,["LLL","LwL","LLL"],{'L':L,'w':W[2]})
    for x,y in((28,88),(39,86),(30,104),(46,92),(43,104),(56,97),(62,108),(84,93),(97,86),(99,98),(88,110)): daisy(a,x,y,b)
    # creases, a stain, the pocket
    strokes(a,b,K[1],[(50,110),(56,106),(64,104)],[(36,80),(34,86)],[(47,98),(52,103)]);strokes(a,b,K[0],[(92,84),(96,92)],[(100,90),(99,96)],[(82,112),(87,106)])
    a.part([(52,90),(55,88.6),(58,90.4),(57.4,94),(56,96,1),(54,93.6)],'#8a5c48',[([(51,87,1),(56,87,1),(54,91),(52,93,1)],'#b08458')],ol=None,cut=~b)
    # collar: two points, one turned up
    a.part([(46,67,1),(40,72),(41,80),(50,87),(62,93,1),(57,82)],W[2],[([(42,68,1),(50,70,1),(56,82),(61,92,1),(48,82)],W[3]),([(44,79,1),(54,85),(62,93,1),(48,90,1),(40,83,1)],W[1])]);a.part([(91,67,1),(97,69),(99,77),(91,85),(77,92.6,1),(83,81)],W[1],[([(97,68,1),(101,78,1),(78,95,1),(90,82)],W[0]),([(90,66,1),(94,68,1),(84,82),(79,91,1)],W[2])])
    # her badge, pinned on crooked
    o=sub(a,-7,88,99);a.part(box(80,95,97,104),'#f2e6c8',[(box(80,102,97,104),'#c8b08c')]);a.stamp(82,97,["d...ddd.d.d","d...d.d.d.d","d...d.d.d.d","ddd.ddd.ddd"],{'d':'#84283a'});a.tf=o
SL=(K[1],K[2],K[3]);SK=(F[1],F[2],F[3]);GL=(Y[1],Y[2],Y[3])
def toe(a,x0,y0,x1,y1,r=2.2,C=SK,hi=F[4]):
    """a toe, its round pad at x1, y1"""
    a.part(limb(a,x0,y0,x1,y1,r,r*.75)|a.ell(x1,y1+.3,r*1.4,r*1.25),C[1],[(limb(a,x0+r*.7,y0,x1+r*.7,y1+1,.6,.6)|a.ell(x1+r*.65,y1+r*.75,r*.75,r*.6),C[0]),(limb(a,x0-r*.4,y0-.6,x1-r*.4,y1-.6,r*.42,r*.34)|a.ell(x1-r*.45,y1-.4,r*.7,r*.55),C[2])])
    if hi: a.put(hi,(int(x1-r*.6),int(y1-r*.4)))
PX=117          # the stick
def plunger(a,x=PX,poly=0):
    """held up like a sceptre, the red cup at the top, chewed at the lip"""
    import math
    E=(lambda cx,cy,rx,ry:a.mask([(cx+math.cos(t*.3927)*rx,cy+math.sin(t*.3927)*ry) for t in range(16)])) if poly else a.ell
    m=a.part([(x-2,40,1),(x+2,40,1),(x+2,135,1),(x-2,135,1)],B[2],[(box(x-3,30,x-.6,130),B[3]),(box(x+1,30,x+3,130),B[1])]);strokes(a,m,B[1],[(x-1,52),(x-1,58)],[(x,63),(x,67)])
    c=a.part([(x-3.6,42,1),(x-4.4,38.6),(x-8.6,35.6),(x-11.6,29),(x-12,23,1),(x+12,23,1),(x+11.6,29),(x+8.6,35.6),(x+4.4,38.6),(x+3.6,42,1)],RB[2],[([(x-14,20,1),(x-5,20,1),(x-4.6,30),(x-2,43,1),(x-10,43,1),(x-14,30,1)],RB[3]),([(x+4.4,20,1),(x+14,20,1),(x+12,34,1),(x+4,44,1),(x+1,44,1),(x+5,32)],RB[1])])
    a.part(E(x,23,12,3.5),RB[2],[(E(x-3,22.3,7.6,2.2),RB[3]),(E(x+.4,23.4,9.2,2.2),RB[0])]);a.line([(x-8.6,29),(x-7.6,33)],'#ffc8a8',on=c);strokes(a,c,RB[0],[(x+7,28),(x+5.6,33)],[(x-1,33),(x,36)])
def scarf(a):
    """tied up over the back of her head, faded, a patch sewn on, a loo roll tube for a curler at the front"""
    m=a.part([(35,36,1),(34,27),(38,17),(46,10),(57,7),(70,8),(81,12),(88,19),(92,28,1),(93,36,1),(62,42,1)],S[2],[([(30,38,1),(30,8,1),(60,4,1),(52,14),(46,24),(44,40,1)],S[3]),([(80,8,1),(98,8,1),(98,42,1),(78,42,1),(83,26)],S[1]),([(32,31,1),(50,27),(72,26.6),(94,31,1),(94,44,1),(32,44,1)],S[0])])
    for x,y in((41,20),(48,13),(52,22),(61,12),(67,20),(75,14),(84,20),(39,29),(60,25)):
        for dx,dy in((0,0),(1,0),(0,1),(1,1)):
            if m[y+dy,x+dx]: a.g[y+dy,x+dx]=W[3] if x<70 else W[1]
    strokes(a,m,S[0],[(64,18),(54,22),(46,29)],[(74,19),(80,24),(84,30)],[(70,12),(76,12.6)]);strokes(a,m,S[1],[(40,16),(44,21)],[(56,10),(52,16)])
    q=a.part([(76,19,1),(83,20.6,1),(82,27.6,1),(75,26,1)],'#4c6a8c',[([(76,19,1),(79,19,1),(78,28,1),(75,27,1)],'#7494ac')],ol=S[0]);a.put('#dcd6e6',(75,20),(84,22),(81,28),(75,25))
    # the knot: two frayed ears and a middle
    o=sub(a,0,0,0,0,3)
    a.part([(66,13,1),(59,10),(51.4,4.6,1),(53,3,1),(51.6,.6,1),(60,1),(68,7,1)],S[2],[([(49,-2,1),(58,-1,1),(64,6),(56,6)],S[3]),([(55,8,1),(68,10,1),(66,16,1)],S[1])]);a.part([(69,13,1),(78,10.6),(85,6.6,1),(83.6,4.4,1),(86,1.6,1),(77,2),(69,7,1)],S[2],[([(69,3,1),(87,0,1),(79,5)],S[3]),([(71,11,1),(87,5,1),(85,13,1),(71,16,1)],S[1])])
    a.part(a.ell(68,10.6,4,3.9),S[2],[(a.ell(66.8,9.2,2.4,2),S[3]),(a.ell(70,12.6,2.4,2.2),S[1])]);a.put(W[2],(57,4),(61,6),(78,5),(75,8));a.tf=o
def eye(a,cx,cy,rx,ry,far=0,down=0,e='rest'):
    """gold, the pupil lying flat, in its own bump. A heavy lid, a fold over it, a bag under it"""
    bm=a.ell(cx,cy-.4,rx+2.8,ry+2.8);a.part(bm,F[2] if not far else F[1],[(a.ell(cx-2,cy-3,rx+1,ry+.4),F[3] if not far else F[2])],ol=None);yq=np.mgrid[0:a.h,0:a.w][0];zx,zy=a.at(cx,cy);q=grow(bm)&~bm&(yq<zy-ry*.2);a.g[q]=L
    b=a.part(a.ell(cx,cy+.6,rx,ry),I[1],[(a.ell(cx-.6,cy+1.4,rx-1.2,ry-1.4),I[2]),(a.ell(cx-rx*.3,cy+ry*.5,rx*.55,ry*.36),I[3])],ol=L)
    px={'left':-3.4,'right':2.6}.get(e,0)*(.7 if far else 1);py={'wide':-1.6,'up':-2.6}.get(e,0);a.part(a.ell(cx+1.2+px,cy+1.2+down*2.4+py,rx*(.56 if e!='wide' else .4),ry*(.34 if e!='wide' else .3))&b,'#120a14',ol=None);a.part(a.ell(cx-rx*.2+px,cy+down*2.4+py,1.1,.9)&b,'#ffffff',ol=None)
    y,x=np.mgrid[0:a.h,0:a.w];
    if e in('blink','happy'):
        q=a.k;t=zy+(ry*.5*q-((x-zx)/(rx*q))**2*3*q if e=='blink' else -ry*.1*q+((x-zx)/(rx*q))**2*4*q);a.g[b]=F[3] if not far else F[2];a.g[b&(y<t-4*q)]=F[4] if not far else F[3];a.g[b&(y>=t)&(y<t+max(1,q))]=L
        if e=='happy': a.g[b&(y>=t+1.2*q)]=F[2] if not far else F[1]
        return
    t=zy-.2+down*1.4+(x-zx)*(.2 if not far else -.16)+{'wide':-ry*.62,'up':-ry*.5,'mad':1}.get(e,0)*a.k;l=b&(y<t);a.g[l]=F[3] if not far else F[2];a.g[b&(y<t-3)]=F[4] if not far else F[3];a.g[b&(y>=t-1)&(y<t)]=L;a.g[b&(y>=t)&(y<t+1)]=I[0]
def glasses(a,n,f):
    """cat's eye frames, swept up at the corners, one lens cracked, tape round the bridge"""
    (x,y,rx,ry),(X,Y_,RX,RY)=n,f
    def ring(cx,cy,rx,ry,s):
        o=a.mask([(cx+s*(rx+6.4),cy-ry-3,1),(cx+s*(rx*.3),cy-ry-1.4),(cx-s*(rx+.8),cy-ry*.62,1),(cx-s*(rx+1.2),cy+ry*.3),(cx-s*rx*.3,cy+ry+2),(cx+s*rx*.6,cy+ry+.8),(cx+s*(rx+2.4),cy)])
        i=a.mask([(cx+s*(rx+1.4),cy-ry*.7,1),(cx,cy-ry*.9),(cx-s*(rx-1.2),cy-ry*.5),(cx-s*(rx-1),cy+ry*.3),(cx-s*rx*.3,cy+ry-.2),(cx+s*rx*.5,cy+ry-1),(cx+s*(rx-.2),cy+.4)])
        m=o&~i;a.g[grow(o)&~o]=L;yy=np.mgrid[0:a.h,0:a.w][0];zy=a.at(cx,cy)[1];a.g[m]=P[2];a.g[m&(yy<zy-ry*.55)]=P[3] if s<0 else P[2];a.g[m&(yy>zy+ry*.4)]=P[1] if s<0 else P[0]
    ring(x,y,rx,ry,-1);ring(X,Y_,RX,RY,1)
    a.part([(x+rx,y-2.4,1),(X-RX,Y_-1.6,1),(X-RX,Y_+1.2,1),(x+rx,y+1,1)],P[2],[(box(x,y-4,X,y-.8),P[3])]);m=(x+rx+X-RX)/2
    a.part([(m-3,y-4,1),(m+2.4,y-4.4,1),(m+3,y+1,1),(m-2.6,y+1.6,1)],W[2],[([(m+.6,y-5,1),(m+4,y-5,1),(m+4,y+3,1),(m+.4,y+3,1)],W[1])])
    a.line([(x-rx*.9,y+2.4),(x-rx*.5,y+3.6),(x-rx*.5,y+6.4)],'#f4fff4',smooth=False)
def teeth(a,g,Q):
    """false teeth, too many and too square: [x0, x1, how long, colour], hung along the top of the mouth"""
    for x0,x1,h,c in Q:
        xa,xb=(a.at(v,60)[0] for v in(x0,x1));q=c or T
        for x in range(int(round(xa)),int(round(xb))):
            ys=np.nonzero(g[:,x])[0] if 0<=x<a.w else ()
            if not len(ys): continue
            n=min(int(round(h*a.k)),len(ys))
            for j in range(n): a.g[ys[0]+j,x]=L if x==int(round(xb))-1 or (j==n-1) else q[2] if x<int(round(xb))-2 or x1-x0<4 else q[1]
JAW={'a':7,'o':4,'shut':-2,'frown':-1,'puff':-1,'spit':8,'grin':2}
def tooth(a,x,y,w,h,c=T):
    """one tooth over a shut lip"""
    a.part([(x,y,1),(x+w,y+.2,1),(x+w-.4,y+h,1),(x+.4,y+h,1)],c[2],[([(x+w-1.6,y-1,1),(x+w+2,y-1,1),(x+w+2,y+h+1,1),(x+w-1.6,y+h+1,1)],c[1])],ol=L)
def mouth(a,m,h):
    TT=[(42,47,3,0),(47,52,5,0),(52,57,5,0),(57,63,6,0),(68,74,6,[G[1],G[2],G[3]]),(74,80,6,0),(80,85,5,0),(85,90,4,0)]
    if m in('rest','grin','a','spit'):      # a sly one, right up the near cheek; a: talking; spit: wide open
        j={'grin':2,'a':7,'spit':8}.get(m,0);J=lambda P:[(p[0],p[1]+(j if p[1]>64 else j*.5 if p[1]>=60 and p[0]<50 or p[1]==60 else 0))+tuple(p[2:]) for p in P]
        g=a.part([(37.6,48.6,1),(43,55),(51,59.9),(62,62.6),(74,62.6),(86,59.6),(97,52.4,1)]+J([(95,60),(88,67.6),(77,72),(64,72.4),(52,68.4),(43,60.4)]),R[0],ol=L)
        a.part(J([(54,69),(61,66.4),(70,67.6),(78,66),(86,68,1),(78,74,1),(58,74,1)]),R[2],[(J([(52,64.5,1),(69,64.5,1),(67,69),(58,71,1)]),R[3])],ol=None,cut=~g)
        teeth(a,g,TT)
        if j>4: teeth_low(a,g,[(53,58,3),(58,63,3.4),(76,81,3.4),(81,85,3)])
        a.line([(35.4,52),(35,48),(38.6,45.4)],F[0],on=h);a.line([(33.4,50),(33.6,46.6)],F[1],on=h)
    elif m=='o':
        g=a.part([(50,64),(54,59.4),(64,58.4),(76,58.6),(83,61.6),(84,67),(79,73),(68,75.4),(57,73.4),(51,69)],R[0],ol=L);a.part([(57,74),(63,70),(70,71),(77,70),(80,74,1),(68,78,1)],R[2],[([(56,69,1),(67,69,1),(65,73),(58,76,1)],R[3])],ol=None,cut=~g)
        teeth(a,g,[(56,61,3,0),(61,66,4,0),(70,75,4,[G[1],G[2],G[3]]),(75,79,3,0)]);strokes(a,h,F[1],[(44,56),(46,61),(46,66)],[(88,58),(89,63)])
    elif m=='shut':
        a.line([(36.6,48.6),(43,55.4),(52,60.4),(63,63),(75,63),(87,60),(97,53)],L,on=h);a.line([(45,58.6),(53,62.4),(63,64.8),(75,64.8),(86,62)],C[0],on=h)
        tooth(a,68,63,5,4,[G[1],G[2],G[3]]);tooth(a,54,61.6,4,3.4);a.line([(34.6,51),(34.6,47),(38,44.6)],F[0],on=h)
    elif m=='frown':
        a.line([(44,64.4),(49,61.6),(57,60),(68,59.4),(79,60),(87,61.8),(92,65)],L,on=h);a.line([(50,63.4),(58,61.8),(68,61.2),(80,62.2),(87,64.6)],C[0],on=h);tooth(a,69,60,5,3.6,[G[1],G[2],G[3]]);strokes(a,h,F[0],[(41.4,61),(42,65),(44.6,67.6)],[(93.4,61.6),(94.4,65)])
    elif m=='puff':
        a.line([(56,63),(62,61.4),(70,61),(78,62),(82,64)],L,on=h);a.line([(60,64),(68,63),(76,64)],C[0],on=h);strokes(a,h,F[1],[(50,58),(51,64)],[(86,57),(86,63)])
def teeth_low(a,g,Q):
    """the bottom ones, when she opens up"""
    for x0,x1,h in Q:
        xa,xb=(a.at(v,60)[0] for v in(x0,x1))
        for x in range(int(round(xa)),int(round(xb))):
            ys=np.nonzero(g[:,x])[0] if 0<=x<a.w else ()
            if not len(ys): continue
            n=int(round(h*a.k))
            for j in range(n):
                if 0<=ys[-1]-j: a.g[ys[-1]-j,x]=L if j==n-1 or x==int(round(xb))-1 else T[1]
def head(a,rot=3,down=0,dx=0,dy=0,m='rest',e='rest'):
    a.turn(rot,66,60,dx,dy);j=JAW.get(m,0)
    scarf(a)
    hm=a.mask([(35,37),(30.6,43,1),(31.6,47),(28.6,52),(31,59,1),(35.6,62+j*.3),(41,69+j*.7),(50,73.4+j,1),(60,76.6+j),(72,77+j),(83,74.6+j,1),(93,69+j*.7),(99.6,61+j*.2),(101.6,53,1),(99.4,46),(95,39,1),(88,34),(76,32),(54,32),(43,33)])
    if m=='puff': hm=hm|a.ell(38,61,14,12)|a.ell(94,59,12,11)
    h=a.part(hm,F[2],
      [([(26,32,1),(60,29,1),(50,39),(42,46),(38,56),(42,66,1),(38,76,1),(24,76,1)],F[3]),([(91,34,1),(106,38,1),(106,72,1),(91,72,1),(95,60),(94,46)],F[1]),([(26,56,1),(34,60),(44,69),(50,76,1),(28,76,1)],F[1])])
    # the blunt snout between the eyes, flat on top
    a.part([(60,40),(66,36.4),(78,36),(88,40),(93,47),(88,52.6),(76,55),(65,53),(59,47)],F[3],[([(62,40),(68,37),(78,37,1),(72,42),(65,45,1)],F[4]),([(84,38,1),(96,44,1),(92,54,1),(76,57,1),(86,49)],F[2])],ol=None,cut=~h)
    strokes(a,h,F[1],[(60,50),(64,54.6),(72,56.6)],[(90,52),(86,55)])
    # the pale jaw, the lip over the teeth
    a.part([(28,56,1),(36,58),(46,64),(58,67.6),(74,68),(88,64),(98,55,1),(110,52,1),(110,94,1),(20,94,1)],C[2],[([(20,58,1),(38,62),(50,70+j*.8),(62,73+j),(60,80+j,1),(20,80+j,1)],C[3]),([(50,73+j,1),(64,74+j),(78,73+j),(92,66+j),(104,56,1),(110,94,1),(46,94,1)],C[1]),([(86,70+j,1),(98,60+j,1),(110,54,1),(110,94,1),(84,94,1)],C[0])],ol=None,cut=~h)
    mouth(a,m,h)
    a.line([(42,55.4),(50,59.6),(62,61.6),(74,61.6),(86,58.4)],F[4],on=h) if 0 else None
    # nostrils, folds, a few flecks and bumps
    a.part([(71,49.6,1),(73.6,47.8),(76.4,49,1),(74,50.8,1)],L,ol=None);a.part([(84.4,47.6,1),(86.6,46),(88.6,47.2,1),(86.6,48.8,1)],L,ol=None)
    strokes(a,h,F[1],[(40,49),(43,51)],[(46,53),(50,55)],[(66,58),(70,59)],[(80,58),(83,57)]);a.put(F[4],(44,48),(54,54),(56,56),(81,41),(85,43));a.put(W[3],(48,57),(52,58))
    a.part([(60,59),(61.4,57.6),(63,59),(61.4,60.2)],F[3],ol=F[1]) if 0 else None
    # the eardrum and the fold of fat over it: the mark of her kind
    a.part(a.ell(36.4,43,2.9,3.3),F[1],[(a.ell(36,43.2,1.9,2.2),'#9a8c5c')],ol=F[0]);strokes(a,h,F[0],[(32,41.6),(34.6,38.4),(39,38),(42,41)])
    N=(53,40.4,8.2,7.4);X=(87,37.4,5.8,6.2)
    eye(a,*X,far=1,down=down,e=e);eye(a,*N,down=down,e=e)
    strokes(a,h,F[1],[(45,50.6),(52,52),(59,50.4)]);glasses(a,N,X)
    c=curve([(37,31),(28.6,35),(23.6,44),(23,55),(27,65),(35,72)],False,14);d=0;px=None
    for x,y in c:
        x,y=a.at(x,y);q=(int(x),int(y))
        if px is None or max(abs(q[0]-px[0]),abs(q[1]-px[1]))>=3: a.stamp_raw(q[0]-1,q[1]-1,['.L.','LpL','.L.'],{'L':L,'p':[P[3],Y[3]][d%2]});px=q;d+=1
    a.tf=None
PK=['#7a2038','#c8485c','#e8788a','#f8a8b0']             # her tongue
def tongue(a,P,r0,r1,tip=1):
    """a long wet one, along the points P"""
    c=curve(P,False,8);n=len(c)-1;Z=lambda o,k:np.any([limb(a,c[i][0]+o[0],c[i][1]+o[1],c[i+1][0]+o[0],c[i+1][1]+o[1],(r0+(r1-r0)*i/n)*k,(r0+(r1-r0)*(i+1)/n)*k) for i in range(n)],axis=0)
    m=Z((0,0),1);x,y=c[-1]
    if tip: m=m|a.ell(x,y,r1*1.5,r1*1.35)
    a.part(m,PK[1],[(Z((-.8,-.8),.62),PK[2]),(Z((-r1*.5,-r1*.5),.22),PK[3])],ol=L)
    if tip: a.part(a.ell(x-.6,y-.8,r1*.9,r1*.7),PK[2],ol=None)
def fly(a,x,y,w=0):
    x,y=int(x),int(y);a.stamp(x-2,y-2,[["g...g",".gkg.",".kkk.","..k.."],[".....","gk.kg",".kkk.","..k.."]][w],{'g':'#dcd6e6','k':'#120a1c'})
# ---- her arms, built as Tygar's are: the sleeve is the side of her coat, from the collar out and DOWN to a low elbow. Only the forearm and the hand come forward
def bend(a,dx,dy,y0=108,l=26):
    """the elbow stays, the hand end goes by dx, dy"""
    o=a.tf
    def f(x,y): t=min(1,max(0,(y0-y)/l));return x+dx*t,y+dy*t
    a.tf=(lambda x,y:o(*f(x,y))) if o else f
    return o
def sleeve_down(a):
    """down her side, round the elbow, in along the front, turned back above the wrist"""
    s=a.part([(43,73.4),(33,75.6),(23.6,80.6),(16.4,89),(11.4,99),(10.4,106.6),(14,111.6),(23,112),(31,107.4),(37,101.6,1),(31.4,90.6,1),(34.4,88.4),(38,85),(43,81)],K[2],
      [([(44,72,1),(32,75),(22,81),(14,91),(9,102),(10,110,1),(13.6,108,1),(15.6,98),(22,88),(31,80.6),(44,76.4,1)],K[3]),([(44,80,1),(38,85.4),(32,90,1),(26,96),(21,102),(15,107),(12,109,1),(16,115,1),(32,110,1),(39,102,1),(35.6,97,1),(27,101.6),(25,100),(32.4,92,1),(40,87.6,1),(46,84,1)],K[1])])
    strokes(a,s,K[1],[(18,96),(21,99)],[(16.4,101),(19.6,102.4)],[(31,80),(28,85)]);strokes(a,s,K[0],[(24,97),(21.4,101.4)])
    for q in((34,79),(24,86),(15,98)): daisy(a,*q,s)
def cuff_near(a):
    a.part([(29.4,90.6,1),(32.4,88),(35.4,87.6,1),(40.6,99.4,1),(38.4,102.4),(35,103.8,1)],K[3],[([(32,96.4,1),(42,92,1),(44,104,1),(32,106,1)],K[2])])
def hand_flat(a):
    """wrist, the back of the hand on top of the roll, four toes bent over its edge, short of the redback"""
    h=a.part([(35,90.4,1),(39.6,87.4),(45.4,84.4),(52,84.6),(57,87.4),(58,91.4),(54,94.6),(46,95.8),(41,96.4),(38.6,98.4,1)],F[2],[([(34,89,1),(40,86),(46,83,1),(53,84,1),(49,88),(41.4,91.2),(36,94,1)],F[3]),([(59,87,1),(59,97,1),(40,100,1),(43.4,94.6),(53,93)],F[1])])
    a.put(F[4],(46,86),(47,86),(41,89));strokes(a,h,F[1],[(40.6,90.4),(41.6,92.8)])
    for q in((42,93.6,40.6,97.6),(46.8,94,46.2,98.6),(51.6,93.4,52.2,98.4),(55.6,91.4,57.6,96)): toe(a,*q,r=1.9)
def sleeve_up(a):
    """the same shoulder and the same low elbow, the forearm straight up in front of it"""
    s=a.part([(43,73.4),(33,75.6),(24,80.4),(17,88),(10.4,98),(7.6,105.6),(9.4,111),(15,113),(23,110.4),(30,104),(36,95),(43,83)],K[2],
      [([(44,72,1),(32,75),(22,81),(14,91),(16,94,1),(22,88),(31,80.6),(44,76.4,1)],K[3]),([(44,82,1),(36,90),(30,98),(22,105),(12,110),(12,115,1),(26,112,1),(38,98,1),(46,88,1)],K[1])])
    for q in((34,79),(31,90)): daisy(a,*q,s)
    strokes(a,s,K[1],[(33,81),(30,86)])
def forearm_up(a):
    f=a.part([(8.4,107.6),(13,111),(19.4,109.4),(23.4,104),(24.2,97),(23.4,90.4,1),(11.4,90.4,1),(9,98)],K[2],[([(8,110,1),(7,98,1),(11,89,1),(15.4,89,1),(13.6,98),(13,107,1)],K[3]),([(20.6,89,1),(26,89,1),(26,106,1),(16,113,1),(13,110.4,1),(19,105)],K[1])])
    daisy(a,17,100,f);strokes(a,f,K[1],[(14,106),(17,106.6)])
def cuff_up(a):
    a.part([(10,92.6,1),(9.6,87.4,1),(17,88.2),(24.6,87.4,1),(24.8,92.4,1),(17,93.6)],K[3],[([(15,86,1),(26,86,1),(26,95,1),(16,95,1)],K[2]),([(21.4,86,1),(26,86,1),(26,95,1),(21.4,95,1)],K[1])])
def wrist_up(a):
    w=a.part([(12.6,89.6,1),(13,84),(12.4,79,1),(21.6,79,1),(21.2,84),(21.8,89.6,1)],F[2],[([(11,78,1),(15.4,78,1),(15.4,91,1),(11,91,1)],F[3]),([(19.4,78,1),(23,78,1),(23,91,1),(19.4,91,1)],F[1])]);return w
def hand_point(a):
    """one finger up, the one beside the thumb; the other two folded down on the palm, the thumb out to the side"""
    wrist_up(a);toe(a,20.4,73,18,58.8,r=2.5)
    a.part([(8.6,79),(7.8,73),(10,68.6),(17,67.6),(23,69),(24.6,74),(23.4,80),(20,82.6),(13,82.6)],F[2],[([(7,66,1),(18,66,1),(13,72),(11,80,1),(7,80,1)],F[3]),([(21.4,66,1),(26,66,1),(26,84,1),(12,84,1),(20,79)],F[1])])
    for x in(10.8,16): a.part(limb(a,x,69.4,x-.2,75,2.7,2.5),F[2],[(limb(a,x-.9,69,x-1,73.6,1,.9),F[3]),(limb(a,x+1.7,70,x+1.5,75,.7,.7),F[1])]);a.put(F[4],(int(x-1),68))
    toe(a,21.6,78.6,29.4,74.4,r=2.5)
    strokes(a,None,F[1],[(12,79.6),(17,79.4)])
def hand_ticket(a):
    """the ticket flat against her palm, three fingers folded over the bottom of it and the thumb up its side"""
    wrist_up(a)
    a.part([(7.6,78),(7.4,73),(10,69),(24,69),(26,73),(24.6,79),(20.6,83),(12.6,83)],F[2],[([(6,66,1),(14,66,1),(11,76),(13,84,1),(6,84,1)],F[3]),([(21.4,68,1),(28,68,1),(28,85,1),(12,85,1),(20,79)],F[1])])
    x,y=a.at(4,49);over(a,TK,int(round(x)),int(round(y)))
    a.part([(7.6,77),(13,76.4),(24.6,76),(24,80),(20.6,83),(12.6,83)],F[2],[([(6,74,1),(13,74,1),(12,80),(13,84,1),(6,84,1)],F[3]),([(21,75,1),(28,75,1),(28,85,1),(12,85,1),(19,80.6)],F[1])])
    toe(a,22.4,79,25.4,68.6,r=2.6)
    for x in(8.6,13.6,18.6): a.part(limb(a,x,70.4,x,76.6,2.7,2.6),F[2],[(limb(a,x-.9,70,x-.9,75,1,.9),F[3]),(limb(a,x+1.7,71,x+1.7,76.6,.7,.7),F[1])]);a.put(F[4],(int(x-1),69))
def hand_wave(a):
    """open, the palm to us: three fingers spread, the thumb out to the side"""
    wrist_up(a)
    for q in((11,71,5.6,62),(15.4,69.6,13.6,58.4),(20,70.6,21.4,60),(21.6,78,29.4,73)): toe(a,*q,r=2.5)
    a.part([(8.6,79),(7.8,73),(10.4,69),(17,68),(22.4,69.6),(24.4,74),(23.4,80),(20,82.6),(13,82.6)],F[2],[([(7,66,1),(18,66,1),(13,73),(11,80,1),(7,80,1)],F[3]),([(21.4,66,1),(26,66,1),(26,84,1),(12,84,1),(20,79)],F[1])])
    strokes(a,None,F[1],[(19.4,73.4),(16.6,75.6),(15.6,79.6)])
TK=None
def near_up(a,kind,hp=(0,0,0)):
    """put up: point, ticket or wave. hp: the hand moved by so much, and turned at the wrist"""
    o=bend(a,hp[0],hp[1]);forearm_up(a);a.tf=o
    o=sub(a,0,0,0,hp[0],hp[1]);p=sub(a,hp[2],17,86);{'point':hand_point,'ticket':hand_ticket,'wave':hand_wave}[kind](a);a.tf=p
    a.tf=o;o=bend(a,hp[0],hp[1]);cuff_up(a);a.tf=o
def sleeve_far(a):
    s=a.part([(94,73),(104,76),(113,81.6),(120.6,90),(126.8,100),(129,106.6),(127.4,111),(121,113),(113,110.4),(106,104),(100,95),(94,84)],K[1],[([(92,71,1),(106,75,1),(116,83,1),(119,88,1),(111,85),(104,82),(93,79,1)],K[2]),([(94,86,1),(101,97),(108,105),(116,109),(127,107,1),(130,115,1),(106,115,1)],K[0])])
    for q in((103,80),(106,93)): daisy(a,*q,s)
    strokes(a,s,K[0],[(106,82),(108.6,87)])
def forearm_far(a):
    f=a.part([(127.4,107),(123,111),(117,109.4),(113.4,104),(112.8,98,1),(125,98,1),(127.6,102)],K[1],[([(111,97,1),(117,97,1),(117,104),(119,109,1),(112,108,1)],K[2]),([(122.4,97,1),(130,97,1),(130,112,1),(121,112,1),(123.6,105)],K[0])])
def glove_far(a):
    """over the end of the sleeve, in at the wrist, the fist round the stick"""
    g=a.part([(112,98.6,1),(113.4,92),(114.2,86),(114,80,1),(124.4,80,1),(124.4,86),(125.2,92),(126.6,98.6,1)],Y[2],[([(110,100,1),(112,80,1),(117,80,1),(116.6,100,1)],Y[3]),([(121.6,79,1),(128,79,1),(128,100,1),(122,100,1)],Y[1])])
    strokes(a,g,Y[1],[(116,88),(119,89)],[(120,91),(122,90)])
    a.part([(110.6,97.4,1),(111,93.6),(119,94.8),(127.2,93.6),(128,97.4,1),(127.4,100.4,1),(119.4,101.8),(111,100.4,1)],Y[3],[([(117,92,1),(130,92,1),(130,103,1),(117,103,1)],Y[2]),([(124,92,1),(130,92,1),(130,103,1),(124,103,1)],Y[1])])
def fist(a):
    """round the stick: the back of the glove, three fingers across"""
    a.part([(111.4,83,1),(110,76),(113,69),(119.6,67.4),(126,70.6),(127.6,77.6),(126,84,1)],Y[2],[([(122.6,66,1),(130,68,1),(130,86,1),(122,86,1)],Y[1])])
    for yy in(70.6,75.4,80.4): a.part(limb(a,123,yy,113.4,yy+.4,2.2,2.2),Y[2],[(limb(a,122,yy-1.2,113,yy-.8,.9,.9),Y[3]),(limb(a,123,yy+1.5,113.6,yy+1.9,.7,.7),Y[1])])
def glove_open(a):
    """let go: the glove wide open in front of the stick, the same hand as hand_wave from the other side"""
    X=lambda P:[(136-p[0],p[1])+tuple(p[2:]) for p in P]
    for q in((11,71,5.6,62),(15.4,69.6,13.6,58.4),(20,70.6,21.4,60),(21.6,78,29.4,73)): p=X([q[:2],q[2:]]);toe(a,*p[0],*p[1],r=2.7,C=GL,hi=None)
    a.part(X([(8.2,79),(7.4,73),(10,68.6),(17,67.6),(22.8,69.2),(25,74),(24,80),(20.4,83.4),(12.6,83.4)]),Y[2],[(X([(20.4,66,1),(27,66,1),(27,85,1),(20,85,1),(21.6,76)]),Y[3]),(X([(6,66,1),(11,66,1),(10.6,76),(14,80),(20,82,1),(20,86,1),(6,86,1)]),Y[1])])
    strokes(a,None,Y[1],X([(19.4,73.4),(16.6,75.6),(15.6,79.6)]))
def rest(m='rest',e='rest',rot=3,dx=0,dy=0,down=0,near='roll',hp=(0,0,0),fy=0,sink=0,keep=0,pl=1,sp=(0,0),extra=None,bodyon=1,plr=0,let=0):
    """fy: the plunger and the fist, up or down. sink: how far she has gone down. keep: the plunger and the roll stay where they are. let: her glove is off the plunger"""
    a=Art(136,114);b=Art(136,114) if sink else a
    def plg(a,y=0): o=sub(a,plr,PX,112,0,y);plunger(a,poly=plr!=0);a.tf=o
    if bodyon:
        body(b)
        if let and pl and not keep: plg(b)
        sleeve_far(b);o=bend(b,0 if let else 2,0 if let else fy);forearm_far(b);glove_far(b);b.tf=o
        if near=='roll': sleeve_down(b)
        if pl and not keep and not let: plg(b,fy)
        o=sub(b,0,0,0,0,0 if let else fy);(glove_open if let else fist)(b);b.tf=o
        if near!='roll': sleeve_up(b)
        head(b,rot,down,dx,dy,m,e)
        if extra: extra(b)
    if not keep: rolls(b);spider(b,54,108,*sp)
    if bodyon:
        if near=='roll': hand_flat(b);cuff_near(b)
        else: near_up(b,near,hp)
    if keep and pl: plg(a)
    if b is not a: over(a,b,0,sink)
    if keep:
        rolls(a);spider(a,54,108,*sp)
        if extra and not bodyon: extra(a)
    return a
