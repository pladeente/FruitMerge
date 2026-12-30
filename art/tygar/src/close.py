"""The close-ups: down in his open case, sideways 270x144 and upright 161x306, 12 spare cells every side.
Three windows in the velvet: 0 the loan, 1 what you hand over, 2 what he hands you. The remora sits in the coins bottom left"""
from tygar import *
PL=([[64,50],[149,50],[211,50]],[[66,124],[28,170],[105,170]])
RM=([44,132],[40,292])          # the remora: where its chin meets the coins
IOU=([101,52],[108,124])        # the slip he pins up while you owe him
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
    """the remora, big: grey, a white band, the sucker on its head and a coin stuck to it. x, y: where the coins hide it"""
    d={'low':9,'duck':17,'up':-3}.get(st,0);o=sub(a,0,0,0,0,d);sh=st in('shock','up')
    b=a.part([(x-9,y+20,1),(x-10,y-4),(x-12,y-12),(x-9,y-17,1),(x+9,y-17,1),(x+14,y-13),(x+16,y-8.6,1),(x+12,y-7),(x+17,y-5.4,1),(x+12,y-1.6),(x+9,y+4),(x+9,y+20,1)],'#6e6290',
      [([(x-14,y-18,1),(x-3,y-18,1),(x-7,y-10),(x-6,y+20,1),(x-14,y+20,1)],'#a89cc4'),([(x+5,y-6,1),(x+18,y-6,1),(x+18,y,1),(x+10,y+20,1),(x+4,y+20,1),(x+3,y)],'#d8d0e4'),([(x+8,y-1,1),(x+18,y-4,1),(x+12,y+20,1),(x+7,y+20,1)],'#a89cc4')])
    a.part([(x-13,y-8.4,1),(x+1,y-9),(x+9,y-9.4),(x+17,y-9,1),(x+16,y-7,1),(x+6,y-6.6),(x-2,y-6),(x-13,y-5,1)],'#fbf8f0',ol=None,cut=~b)
    a.line([(x+3,y-6.6),(x+9,y-6.4),(x+16,y-7.6)],L,on=b)
    # eye
    if st=='blink': a.line([(x+3,y-12),(x+6,y-10.8),(x+9,y-12)],L)
    else:
        a.part(a.ell(x+6,y-12,3.4 if sh else 2.9,3.4 if sh else 2.7),'#fff6dc',ol=L);k={'look':1.6,'left':-1.4}.get(st,.4);a.part(a.ell(x+6+k,y-12,1.3 if sh else 1.7,1.3 if sh else 1.8),'#120818',ol=None);a.put('#ffffff',(int(x+5.4+k),int(y-13.4)))
    # the sucker: a pad with slats
    s=a.part([(x-11,y-17,1),(x-9,y-21.4),(x+8,y-21.6),(x+11,y-17,1)],'#dcc8d8',[([(x+4,y-23,1),(x+13,y-23,1),(x+13,y-16,1),(x+4,y-16,1)],'#b8a0b8')])
    for i in range(-8,10,3): a.line([(x+i,y-20.4),(x+i,y-18)],'#7a6080',on=s,smooth=False)
    a.tf=o;h=-9 if st=='up' else 0;coin(a,x-.5,y-27.4+d+h,1 if st=='up' else 0,6.4)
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
def loan():
    """24x24, what lies in the loan's window: three stacks of coins"""
    a=Art(24,24)
    for x,y,n in((6.6,18.4,3),(17,18,5),(11.6,21.6,2)):
        a.part([(x-5,y-n*2.4,1),(x+5,y-n*2.4,1),(x+5,y),(x+3,y+1.6),(x-3,y+1.6),(x-5,y)],G[2],[([(x+1.4,0,1),(x+6,0,1),(x+6,24,1),(x+1.4,24,1)],G[1]),([(x-6,0,1),(x-3.4,0,1),(x-3.4,24,1),(x-6,24,1)],G[3])])
        for k in range(n): a.line([(x-4.6,y-k*2.4),(x-2.4,y+1-k*2.4),(x+2.4,y+1-k*2.4),(x+4.4,y-k*2.4)],G[0])
        a.part(a.ell(x,y-n*2.4,5,2.2),G[3],[(a.ell(x+.4,y-n*2.4+.3,3,1.1),G[2])],ol=L);a.put(G[4],(int(x-3),int(y-n*2.4-.6)))
    return a
def closeup(up=0,m='rest',e='rest',chosen=None,gone=None,iou=0,rem='',fw=0):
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
    # coins along the bottom, the remora in them
    pile(a,0,w,h+2,22 if not up else 30,5)
    rx,ry=RM[up];zrem(a,rx,ry-6,rem)
    pile(a,rx-16,rx+18,h+4,14 if not up else 18,9)
    # windows
    for i,(x,y) in enumerate(PL[up]): window(a,x,y,1 if chosen==i else 2 if gone==i else 0,i!=1,i==1)
    X,Y=PL[up][1];X2=PL[up][2][0];arrows(a,(X+29+X2)/2-9,Y+5,up)
    if iou: slip(a,*IOU[up])
    # his chin over the edge
    f=Art(w,h);f.zoom(2,ox,oy);head(f,rot=-3,m=m,e=e,fw=fw);k=f.g!=None;k[:fy-4]=0;k[fy+(9 if up else 7):]=0;k[:,:40 if up else 90]=0;k[:,w-26 if up else 200:]=0;a.g[k]=f.g[k]
    # hands over the edge
    for hx in((-34,95) if up else (-24,204)):
        a.zoom(1.9,hx,fy-181);near_hand(a);a.zoom()
    return a
if __name__=='__main__':
    img(closeup(0),5).save('cs.png');img(closeup(1,chosen=2,iou=1),4).save('cu.png')
