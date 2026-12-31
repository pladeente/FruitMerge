"""The close-ups: down in his open case, sideways 270x144 and upright 161x306, 12 spare cells every side.
Six windows in the velvet (Dee, 1 Jan: a loan of any size, or one of five items): 0 the loan, 1 to 5 the items. The seagull sits in the coins bottom left"""
from tygar import *
PL=([[38,50],[76,50],[109,50],[142,50],[175,50],[208,50]],[[24,124],[66,124],[108,124],[24,170],[66,170],[108,170]])
RM=([44,132],[40,292])          # the gull: where the coins hide it

def window(a,x,y,st=0,tag=1,mine=0):
    """a 28x28 window with gold piping, st: 0 open, 1 chosen, 2 empty"""
    a.part([(x-1,y-1,1),(x+29,y-1,1),(x+29,y+29,1),(x-1,y+29,1)],G[1] if st!=1 else G[4],[([(x-2,y-2,1),(x+30,y-2,1),(x+30,y,1),(x,y,1),(x,y+30,1),(x-2,y+30,1)],G[3] if st!=1 else '#ffffff')],ol=L if st!=1 else G[2])
    m=a.part([(x+1,y+1,1),(x+27,y+1,1),(x+27,y+27,1),(x+1,y+27,1)],'#1c0812',[([(x,y+22,1),(x+28,y+22,1),(x+28,y+28,1),(x,y+28,1)],'#2e0c1c'),([(x,y,1),(x+28,y,1),(x+28,y+3,1),(x,y+3,1)],'#10040c')],ol=None)
    if mine:   # yours: a stitched place, no gold behind it
        for i in range(2,26,4):
            for q in((x+1+i,y+3),(x+1+i,y+24),(x+3,y+1+i),(x+24,y+1+i)):
                for d in(0,1): a.put('#7a3448',(q[0]+(d if q[1] in(y+3,y+24) else 0),q[1]+(0 if q[1] in(y+3,y+24) else d)))
    if tag:
        t=a.part([(x-1,y+34,1),(x+1,y+32,1),(x+29,y+32,1),(x+29,y+43,1),(x+1,y+43,1),(x-1,y+41,1)],'#fff3df' if st!=2 else '#c8a592',[([(x-2,y+40,1),(x+30,y+40,1),(x+30,y+44,1),(x-2,y+44,1)],'#ecd4ba' if st!=2 else '#a48074')])
        a.put(L,(x+1,y+37))
        if st!=2: coin(a,x+7.5,y+37.5,0,3.6)
        else:
            for d in(0,1): a.line([(x+6,y+35+d),(x+24,y+39+d)],'#98263a',smooth=False)
def arrows(a,x,y,up):
    """one way and the other: a swap"""
    for d,s in((0,1),(10,-1)):
        c=x+9;P=lambda q:[(c+(p[0]-c)*s,p[1]+d)+tuple(p[2:]) for p in q]
        a.part(P([(x,y+2,1),(x+11,y+2,1),(x+11,y-1.4,1),(x+18,y+3.6,1),(x+11,y+8.6,1),(x+11,y+5.2,1),(x,y+5.2,1)]),G[2],[(P([(x-1,y+3.8,1),(x+20,y+3.8,1),(x+20,y+10,1),(x-1,y+10,1)]),G[1]),([(x-3,y+d+1,1),(x+20,y+d+1,1),(x+20,y+d+2.8,1),(x-3,y+d+2.8,1)],G[3])])
def slip(a,x,y):
    """an IOU, pinned to the velvet. The number goes on the line by the coin"""
    a.part([(x+2,y+1,1),(x+37,y-1,1),(x+38,y+30,1),(x+34,y+33,1),(x+3,y+35,1)],'#fff3df',[([(x+34,y-2,1),(x+40,y-2,1),(x+40,y+36,1),(x+2,y+36,1),(x+3,y+31,1),(x+34,y+29,1)],'#ecd4ba')])
    a.part([(x+38,y+29,1),(x+34,y+29.6,1),(x+34,y+33,1)],'#c8a592')
    # I O U
    for i,g in enumerate((["ddd",".d.",".d.",".d.",".d.",".d.","ddd"],[".ddd.","d...d","d...d","d...d","d...d","d...d",".ddd."],["d...d","d...d","d...d","d...d","d...d","d...d",".ddd."])): a.stamp(x+[10,15,22][i],y+5,g,{'d':'#98263a'})
    coin(a,x+9.5,y+20.5,0,3.8);a.line([(x+15,y+25),(x+32,y+24)],'#b89a8a',smooth=False)
    a.part(a.ell(x+19.5,y+.5,2.6,2.6),'#cb4b48',[(a.ell(x+18.6,y-.4,1.1,1.1),'#f08a6c')])
def zrem(a,x,y,st='',turn=0):
    """the seagull, big, sat in the coins with one in its bill. x, y: where the coins hide it. low and duck: it pulls its head in. shock: the coin drops. up: it throws its head back and screams"""
    d={'low':9,'duck':20,'up':-2,'shock':-2}.get(st,0);o=sub(a,0,0,0,0,d);face=-1 if st=='left' else 1;hx=x+(3 if face>0 else -1);hy=y-19
    X=lambda P:[(hx+p[0]*face,hy+p[1])+tuple(p[2:]) for p in P]
    # wing tips and the back
    a.part([(x-8,y-6,1),(x-16,y-5),(x-24,y-11,1),(x-20,y-3),(x-15,y+3),(x-8,y+4,1)],'#1c1828',[([(x-25,y-12,1),(x-18,y-8),(x-12,y-6,1),(x-18,y-6)],'#3c3a50')]);a.put('#ffffff',(int(x-20),int(y-7)),(int(x-19),int(y-6)),(int(x-17),int(y-2)))
    b=a.part([(x-4,y-14),(x-12,y-8),(x-15,y),(x-14,y+20,1),(x+12,y+20,1),(x+12.4,y+2),(x+10,y-8),(x+7,y-15)],GU[3],[([(x+8,y-12,1),(x+14,y-12,1),(x+14,y+20,1),(x+6,y+20,1),(x+9,y)],GU[2]),([(x+11,y-6,1),(x+14,y-6,1),(x+14,y+20,1),(x+9.6,y+20,1),(x+11.6,y+2)],GU[1])])
    w=a.part([(x-5,y-11),(x-12.4,y-7),(x-15,y),(x-14,y+20,1),(x-3,y+20,1),(x-.6,y+4),(x-1.4,y-6)],GW[2],[([(x-6,y-12,1),(x-10,y-4),(x-11,y+20,1),(x-16,y+20,1),(x-16,y-8,1)],GW[3]),([(x-3,y-8,1),(x+1,y-6,1),(x+1,y+20,1),(x-5,y+20,1),(x-2.6,y+4)],GW[1])],cut=~b)
    for q in([(x-9,y-3),(x-6,y+1),(x-2,y+2)],[(x-11,y+3),(x-7,y+7),(x-3,y+8)]): a.line(q,GW[0],on=w)
    if st=='up':
        # head back, bill wide open to the sky
        h=a.part([(x-3,y-10),(x-5,y-18),(x-3,y-26),(x+3,y-29.6),(x+9,y-27),(x+11,y-20),(x+9,y-12)],GU[3],[([(x+7,y-28,1),(x+13,y-28,1),(x+12,y-10,1),(x+7,y-10,1),(x+9,y-20)],GU[2])])
        n=a.mask([(x-3.4,y-15,1),(x+8,y-15,1),(x+8,y-7,1),(x-3.4,y-7,1)]);z=n&(a.g==L);a.g[z]=GU[3]
        # a wide open bill: the top half back over its head, the red gullet, the bottom half
        a.part([(x+5,y-27,1),(x+12,y-33,1),(x+15,y-26,1),(x+9.6,y-21,1)],R[1],[([(x+8,y-26,1),(x+13,y-29,1),(x+13,y-25,1),(x+9.6,y-22,1)],'#b03048')])
        a.part([(x+3.4,y-29,1),(x+6,y-32),(x+11,y-37),(x+14.6,y-38,1),(x+13.6,y-34.6),(x+8.6,y-28),(x+6.6,y-26,1)],GR[1],[([(x+3,y-29,1),(x+6,y-33,1),(x+15,y-39,1),(x+10,y-33),(x+5,y-28,1)],GR[2])])
        a.part([(x+9,y-23.6,1),(x+14,y-26.4),(x+20,y-28.6,1),(x+18,y-24.6),(x+12,y-20),(x+9,y-19.6,1)],GR[1],[([(x+9,y-20.6,1),(x+20,y-27,1),(x+14,y-18,1)],GR[0])])
        a.part(a.ell(x+2.6,y-23,2.7,2.5),GR[1],[(a.ell(x+2.6,y-23,1.8,1.6),'#fff6dc'),(a.ell(x+2.8,y-23,.9,.9),'#120818')])
    else:
        h=a.part(X([(-7,8),(-8.6,0),(-6,-6.4),(0,-9),(6,-7),(8.4,-1.6),(7.4,3.6),(4,8)]),GU[3],[(X([(4,-9,1),(10,-6,1),(10,9,1),(3,9,1),(6,4),(7,-2)]),GU[2]) if face>0 else (X([(-9,-6,1),(-5.6,-6,1),(-6.6,0),(-5,9,1),(-9,9,1)]),GU[2])]);a.g[h&b&(np.mgrid[0:a.h,0:a.w][0]>hy+6)]=GU[3]
        n=a.mask([(x-3,y-14,1),(x+8,y-14,1),(x+8,y-8,1),(x-4,y-8,1)]);z=n&(a.g==L);a.g[z]=GU[3]
        op=st=='shock'
        # bill: red, a hook at the end
        a.part(X([(7.4,-3.4,1),(13,-2.6 if not op else -5.6),(18,-.4 if not op else -4.6,1),(17.4,2.4 if not op else -1.6,1),(14,1.4 if not op else -2),(7,1.4,1)]),GR[1],[(X([(7,-4,1),(13,-3.4 if not op else -6.4,1),(18,-1 if not op else -5,1),(13,-.8 if not op else -3.8,1),(7,-1.6,1)]),GR[2])])
        a.part(X([(7,1.4,1),(14,1.6 if not op else 4.4,1),(15.4,3 if not op else 6.4,1),(11,4.6 if not op else 6.4),(6.4,3.8,1)]),GR[1],[(X([(7,3,1),(16,3 if not op else 6,1),(10,6 if not op else 8,1)]),GR[0])])
        if op: a.part(X([(7.4,1.2,1),(13.6,-1,1),(13,3.6,1)]),R[1],ol=None)
        else: a.put(L,*[(int(q[0]),int(q[1])) for q in X([(9,-.4)])])
        ex,ey=hx+1.6*face,hy-2.6
        if st=='blink': a.line([(ex-2.6,ey),(ex,ey+1.2),(ex+2.6,ey)],L);a.line([(ex-2,ey-1),(ex+2,ey-1)],GU[1])
        else:
            r=3.5 if op else 2.9;a.part(a.ell(ex,ey,r,r-.2),GR[1],[(a.ell(ex,ey,r-1,r-1.1),'#fff6dc'),(a.ell(ex+({'look':-.9}.get(st,.5))*face,ey,.95 if op else 1.15,.95 if op else 1.15),'#120818')])
            if not op: a.line([(ex-3,ey-2.6),(ex+3,ey-2)],L)      # the flat, cross brow every gull has
        if not op: q=X([(17.6,2.4)])[0];coin(a,q[0]+(0 if face>0 else 0),q[1]+1.4,0,5)
    a.tf=o
    if st=='shock': coin(a,x+24,y-6,1,5)
def pile(a,x0,x1,y,h,seed=3):
    """a heap of coins along the bottom: flat ones with a milled edge, a few on their side"""
    import random;R_=random.Random(seed);C=[]
    for row in range(int(h//6)+2):
        for x in range(int(x0)-6,int(x1)+10,15): C.append((round(x+(row%2)*7.5+R_.uniform(-1.4,1.4)),round(y-h+row*6+R_.uniform(-1.2,1.2)),R_.random()))
    for x,yy,r in C:
        if r<.86:
            m=a.ell(x,yy+2.4,7.6,3.9)|a.ell(x,yy+1.2,7.6,3.9)|a.ell(x,yy,7.6,3.6);a.part(m,G[1],[(m&(np.mgrid[0:a.h,0:a.w][1]>x+3),G[0])],ol=L)
            for i in range(-6,7,3): a.put(G[0],(x+i,int(yy+4+(1 if abs(i)<4 else 0))))
            a.part(a.ell(x,yy,7.6,3.6),G[3],[(a.ell(x+.6,yy+.5,7.2,3.4),G[2]),(a.ell(x,yy,5,2.1),G[1]),(a.ell(x+.5,yy+.5,4.6,1.8),G[3] if r<.4 else G[2])],ol=None)
            a.line([(x-5,yy-2.4),(x-2,yy-3.2),(x+1,yy-3.4)],G[4],on=a.ell(x,yy,7.6,3.6))
        else: coin(a,x,yy,1,6)
def iou():
    """44x40, the slip he pins over what you took while you owe him: see through round it"""
    a=Art(44,40);slip(a,2,2);return a
def loan():
    """24x24, what lies in the loan's window: three stacks of coins"""
    a=Art(24,24)
    for x,y,n in((6.6,18.4,3),(17,18,5),(11.6,21.6,2)):
        a.part([(x-5,y-n*2.4,1),(x+5,y-n*2.4,1),(x+5,y),(x+3,y+1.6),(x-3,y+1.6),(x-5,y)],G[2],[([(x+1.4,0,1),(x+6,0,1),(x+6,24,1),(x+1.4,24,1)],G[1]),([(x-6,0,1),(x-3.4,0,1),(x-3.4,24,1),(x-6,24,1)],G[3])])
        for k in range(n): a.line([(x-4.6,y-k*2.4),(x-2.4,y+1-k*2.4),(x+2.4,y+1-k*2.4),(x+4.4,y-k*2.4)],G[0])
        a.part(a.ell(x,y-n*2.4,5,2.2),G[3],[(a.ell(x+.4,y-n*2.4+.3,3,1.1),G[2])],ol=L);a.put(G[4],(int(x-3),int(y-n*2.4-.6)))
    return a
TK=(([62,52],[176,50]),([18,140],[112,138]))     # the collection: the plaque with your coins, the window with your item
def plaque(a,x,y,debt=0):
    """72x28, brass round a dark plate, a coin on the left. The number goes to the right of it. debt: under nothing"""
    g=['#5a1020','#98263a','#d8443c','#ff8a6a','#ffd0b0'] if debt else G
    for q in(x+10,x+60): a.part([(q,y-7,1),(q+3,y-7,1),(q+3,y+1,1),(q,y+1,1)],G[1],ol=L);a.put(G[3],(q,y-6))
    a.part([(x-1,y,1),(x,y-1,1),(x+72,y-1,1),(x+73,y,1),(x+73,y+28,1),(x+72,y+29,1),(x,y+29,1),(x-1,y+28,1)],g[1],[([(x-2,y-2,1),(x+75,y-2,1),(x+75,y,1),(x,y,1),(x,y+30,1),(x-2,y+30,1)],g[3])])
    a.part([(x+2,y+2,1),(x+70,y+2,1),(x+70,y+26,1),(x+2,y+26,1)],'#1c0812' if not debt else '#3a0410',[([(x+2,y+2,1),(x+70,y+2,1),(x+70,y+4,1),(x+2,y+4,1)],'#10040c' if not debt else '#240208'),([(x+2,y+23,1),(x+70,y+23,1),(x+70,y+26,1),(x+2,y+26,1)],'#2e0c1c' if not debt else '#5a1020')],ol=L)
    for q in((x+1,y+1),(x+70,y+1),(x+1,y+26),(x+70,y+26)): a.put(g[4],q)
    coin(a,x+15,y+14.5,0,8)
    if debt:
        for d in(-1,0,1): a.line([(x+6,y+21+d),(x+24,y+8+d)],L if d else '#ff5a4a',smooth=False)
def claw(a,x,y,fy,s=1):
    """his hand from over the lid, down into the window. x: the middle, y: how far down the fingers come"""
    q=limb(a,x+34,fy-26,x+9,y-22,13,11);a.part(q,S[2],[(limb(a,x+27,fy-28,x+3,y-24,7,5),S[3]),(limb(a,x+42,fy-20,x+17,y-17,6,5),S[1])])
    for k in(0,9): a.line([(x+22+k,fy-30),(x+2+k,y-22)],S[4] if not k else S[1],on=q)
    a.part([(x-8,y-25,1),(x+17,y-29,1),(x+20,y-20,1),(x-6,y-16,1)],K[2],[([(x+8,y-30,1),(x+22,y-30,1),(x+22,y-15,1),(x+9,y-15,1)],K[1])]);a.put(G[2],(int(x-3),int(y-20)),(int(x-2),int(y-20)));a.put(G[3],(int(x-3),int(y-21)))
    a.zoom(1.9,x-61,y-196);near_hand(a);a.zoom()
def closeup(up=0,m='rest',e='rest',chosen=None,gone=None,iou=0,rem='',fw=0,take=0,debt=0,grab=None):
    a=Art(161,306) if up else Art(270,144);w,h=a.w,a.h;fy=108 if up else 40
    ox,oy=(-58,-52) if up else (-4,-119)
    a.g[:,:]='#1b1430';a.part([(0,0,1),(w,0,1),(w,fy-34,1),(w/2,fy-40),(0,fy-30,1)],'#231a3c',ol=None)
    a.zoom(2,ox,oy);tail(a) if 0 else None;coat(a);head(a,rot=-3,m=m,e=e,fw=fw);a.zoom()
    x0,x1=(8,153) if up else (10,260)
    # gold light from below on his chin
    if fy>40: pass
    # the lid's edge, then the velvet
    a.part([(-3,fy,1),(w+3,fy,1),(w+3,h+3,1),(-3,h+3,1)],W[2],[([(-3,fy,1),(w+3,fy,1),(w+3,fy+2,1),(-3,fy+2,1)],W[3]),([(w-9,fy+2,1),(w+3,fy+2,1),(w+3,h+3,1),(w-9,h+3,1)],W[1])])
    v=a.part([(x0+3,fy+8,1),(x1-3,fy+8,1),(x1,h+3,1),(x0,h+3,1)],V[2]);quilt(a,v,fy+8,16)
    a.part([(x0,fy+8,1),(x1,fy+8,1),(x1,fy+12,1),(x0+6,fy+12.6,1),(x0+4,h+3,1),(x0,h+3,1)],V[0],ol=None,cut=~v);a.part([(x1-9,fy+12,1),(x1,fy+12,1),(x1,h+3,1),(x1-9,h+3,1)],V[1],ol=None,cut=~v)
    # brass corners and rivets on the leather
    for x_,s in((-1,1),(w+1,-1)):
        c=a.part([(x_,fy-1,1),(x_+s*17,fy-1,1),(x_+s*14,fy+6,1),(x_+s*8,fy+9,1),(x_+s*7,fy+22,1),(x_,fy+24,1)],G[2],[([(x_,fy-2,1),(x_+s*18,fy-2,1),(x_+s*18,fy+1.4,1),(x_,fy+1.4,1)],G[3]),([(x_,fy+17,1),(x_+s*9,fy+17,1),(x_+s*9,fy+25,1),(x_,fy+25,1)],G[1])])
    # coins along the bottom, the gull in them
    pile(a,0,w,h+2,22 if not up else 30,5)
    rx,ry=RM[up];zrem(a,rx,ry-6,rem)
    pile(a,rx-16,rx+18,h+4,14 if not up else 18,9)
    # windows
    if take:
        plaque(a,*TK[up][0],debt);window(a,*TK[up][1],0,0)
        if gone:       # what his claws left
            X,Y=TK[up][1]
            for i,(p,q,l) in enumerate(((3,-5,44),(12,-8,50),(21,-4,42))):
                c=a.part([(X+p+4,Y+q,1),(X+p+6.4,Y+q+8),(X+p+4.4,Y+q+20),(X+p-1,Y+q+32),(X+p-7,Y+q+l,1),(X+p-4,Y+q+30),(X+p,Y+q+18),(X+p+2,Y+q+8)],'#12040e',ol=V[0])
                a.line([(X+p+7,Y+q+8),(X+p+5,Y+q+20),(X+p,Y+q+32),(X+p-5.6,Y+q+l-2)],'#f08a6c' if 0 else V[3])
    else:
     for i,(x,y) in enumerate(PL[up]): window(a,x,y,1 if chosen==i else 2 if gone==i else 0)
    # his chin over the edge
    f=Art(w,h);f.zoom(2,ox,oy);head(f,rot=-3,m=m,e=e,fw=fw);k=f.g!=None;k[:fy-4]=0;k[fy+(9 if up else 7):]=0;k[:,:40 if up else 90]=0;k[:,w-26 if up else 200:]=0;a.g[k]=f.g[k]
    # hands over the edge
    for hx in((-34,95) if up else (-24,204) if take else (-52,208)):
        if grab is not None and hx>0: continue
        a.zoom(1.9,hx,fy-181-(4 if up and not take else 0));near_hand(a);a.zoom()
    if grab is not None and grab<900: X,Y=TK[up][1];claw(a,X+14,Y+grab,fy)
    return a
if __name__=='__main__':
    img(closeup(0,chosen=2),5).save('cs.png');img(closeup(1,chosen=0,gone=4),4).save('cu.png')
