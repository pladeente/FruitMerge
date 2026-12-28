"""The close-ups: looking down into the esky, sideways 270x144 and upright 161x306, 12 spare cells every side"""
from poses import *
import random
ID=['#14263c','#2c4a6c','#4f7698','#86b2cc','#c2e2ee','#f0fbff']   # deep ice to frost
CB={0:['#1b3350','#2c4a6c','#3f6488','#5d86a6','#86b2cc'],1:['#22405f','#3f6488','#5d86a6','#86b2cc','#c2e2ee'],2:['#2c4a6c','#4f7698','#86b2cc','#c2e2ee','#f0fbff']}
def cube(a,x,y,w,h,t,fl=0,lean=.34):
    """one lump of ice: a lit top, a front, a dark side, a glint. t: how much light, fl: turned the other way"""
    c=CB[t];X=lambda P:[((x+w-(p[0]-x)) if fl else p[0],)+tuple(p[1:]) for p in P];q=.5+(lean-.34)*.6
    m=a.part(X([(x,y+h*lean,1),(x+w*lean,y,1),(x+w,y+h*.2,1),(x+w*.94,y+h*.84,1),(x+w*.56,y+h,1),(x+w*.06,y+h*.86,1)]),c[2],[(X([(x-1,y+h*lean,1),(x+w*lean,y-1,1),(x+w+1,y+h*.18,1),(x+w*.58,y+h*q,1)]),c[3]),(X([(x+w*.58,y+h*q,1),(x+w+1,y+h*.2,1),(x+w+1,y+h+1,1),(x+w*.55,y+h+1,1)]),c[1] if not fl else c[2]),(X([(x-1,y+h*lean,1),(x+w*.58,y+h*q,1),(x+w*.56,y+h+1,1),(x-1,y+h+1,1)]),c[2] if not fl else c[1])],ol=c[0])
    if w>13: a.line(X([(x+w*.24,y+h*(lean-.02)),(x+w*.4,y+h*(lean+.03))]),c[4],on=m,smooth=False)
def ice(a,m,x0,y0,x1,y1,seed=7):
    """lumps of every size, thrown in: the far ones first"""
    keep=a.g.copy();rnd=random.Random(seed);a.g[m]='#14263c';Q=[]
    y=y0-2
    while y<y1+4:
        x=x0-12+rnd.random()*8
        while x<x1+2:
            w=rnd.choice((10,13,15,17,20,22));h=w*(.72+rnd.random()*.2);Q.append((y+rnd.random()*8,x,w,h,0 if rnd.random()<.72 else 1,rnd.random()<.45,.26+rnd.random()*.2));x+=w*(.86+rnd.random()*.2)
        y+=9
    for y,x,w,h,t,f,l in sorted(Q): cube(a,x,y,w,h,t,f,l)
    a.g[~m]=keep[~m]
def well(a,x,y,st=''):
    """a 28x28 hollow in the ice, an icon of 24 sits 2 in; st: chosen, or gone (it left its mark in the frost)"""
    m=np.zeros((a.h,a.w),bool);m[y:y+28,x:x+28]=1
    for i,j in((0,0),(27,0),(0,27),(27,27),(1,0),(0,1),(26,0),(27,1),(0,26),(1,27),(26,27),(27,26)): m[y+j,x+i]=0
    r1=grow(m)&~m;r2=grow(grow(m)|m)&~grow(m)&~m
    a.g[r2]='#f2bd2c' if st=='chosen' else ID[5];a.g[r1]='#7a4210' if st=='chosen' else ID[2]
    if st=='chosen': r3=grow(grow(grow(m)))&~grow(grow(m));a.g[r3]='#7a4210'
    a.g[m]=ID[0]
    a.part(m,ID[0],[(a.mask([(x,y+24,1),(x+8,y+22,1),(x+20,y+24,1),(x+28,y+21,1),(x+28,y+28,1),(x,y+28,1)]),'#1f3a58'),(a.mask([(x,y,1),(x+28,y,1),(x+28,y+2,1),(x+2,y+2,1),(x+2,y+28,1),(x,y+28,1)]),'#0c1828')],ol=None)
    if st=='gone':
        a.part(a.ell(x+14,y+23,8,2.6)&m,ID[2],[(a.ell(x+13,y+22.4,5,1.2),ID[4])],ol=None)
        for q in([(x+7,y+5),(x+7,y+9)],[(x+20,y+4),(x+20,y+11)]): a.line(q,ID[3],smooth=False)
        a.put(ID[4],(x+7,y+10),(x+20,y+12),(x+13,y+15))
def tape(a,x,y):
    """masking tape under each, his own handwriting"""
    m=a.part([(x+1,y+1,1),(x+27,y,1),(x+26,y+2,1),(x+27.4,y+4,1),(x+26.4,y+8,1),(x+.6,y+9,1),(x+2,y+6,1),(x,y+4,1)],'#ecd4ba',[([(x,y,1),(x+28,y-1,1),(x+28,y+1.6,1),(x,y+2.6,1)],'#fff3df'),([(x,y+8,1),(x+28,y+6.6,1),(x+28,y+10,1),(x,y+10,1)],'#c8a592')])
    for i,l in enumerate(("aaa.a..aa.a..","aa.a.aaa..a.a","aaa.a..aa..aa","aaa.a..aa..aa") if 0 else ("aaa","a..","aa.","a..","a.."),0): pass
    G_={'F':["aaa","a..","aa.","a..","a.."],'R':["aa.","a.a","aa.","a.a","a.a"],'E':["aaa","a..","aa.","a..","aaa"]}
    for i,k in enumerate("FREE"): a.stamp_raw(x+6+i*4+(i>1),y+2+(i%2),G_[k],{'a':'#b02a2a'})
def closeup(up=0,mouth='grin',eye='rest',st=('','',''),ib='up'):
    a=Art(161,306) if up else Art(270,144);w,h=a.w,a.h;M=a.mask
    fy,ox,oy=(108,-54,-32) if up else (40,3,-97)     # the back rim, where the face goes
    PL=((28,128),(105,128),(66,174)) if up else ((46,50),(121,50),(196,50))
    a.g[:,:]='#1b1430';a.part([(0,0,1),(w,0,1),(w,fy-34,1),(w/2,fy-40),(0,fy-30,1)],'#231a3c',ol=None)
    # him: body, then his face twice the size
    a.zoom(2,ox,oy);body(a);arms=lambda:None
    a.part([(37,68),(26,70),(12,78),(-12,96,1),(-12,120,1),(40,120,1),(46,76,1)],F[2],[([(40,66,1),(26,68),(8,79),(-14,96,1),(-14,104,1),(8,88),(26,78),(42,74,1)],F[3])])
    a.part([(92,68),(104,70),(118,78),(142,96,1),(142,120,1),(90,120,1),(88,76,1)],F[2],[([(90,66,1),(104,68),(120,78),(120,82),(104,75),(90,73,1)],F[3]),([(94,88,1),(110,84),(144,104,1),(144,122,1),(90,122,1)],F[1])])
    head(a,mouth,eye,rot=5);a.zoom()
    # the esky: lining, the ice, its rim
    m=M([(0,fy+8,1),(w,fy+8,1),(w,h,1),(0,h,1)]);a.g[m]=W[0]
    a.part([(0,fy+8,1),(w,fy+8,1),(w,fy+13,1),(0,fy+13,1)],'#6e5e7e',ol=None)
    e=10 if up else 15;q=M([(e,fy+16,1),(w-e,fy+16,1),(w-e+4,h,1),(e-4,h,1)])
    a.part([(0,fy+4,1),(e-2,fy+14,1),(e-6,h,1),(0,h,1)],W[1],[([(0,fy+4,1),(5,fy+8,1),(2,h,1),(0,h,1)],W[2])],ol=None);a.part([(w,fy+4,1),(w-e+2,fy+14,1),(w-e+6,h,1),(w,h,1)],'#7c6a8c',ol=None)
    ice(a,q,e,fy+16,w-e,h);a.g[grow(q)&~q&m]=ID[0]
    a.part([(-3,fy,1),(w+3,fy,1),(w+3,fy+8,1),(-3,fy+8,1)],W[1],[([(-3,fy,1),(w+3,fy,1),(w+3,fy+3,1),(-3,fy+3,1)],W[2]),([(-3,fy+6,1),(w+3,fy+6,1),(w+3,fy+9,1),(-3,fy+9,1)],W[0]),([(w*.8,fy+3,1),(w+3,fy+3,1),(w+3,fy+9,1),(w*.8,fy+9,1)],W[0])])
    # his chin rests over the rim, his paws hold it
    f=Art(w,h);f.zoom(2,ox,oy);head(f,mouth,eye,rot=5);v=f.g!=None;v[:fy-2]=0;a.g[v]=f.g[v]
    for x,s in((19 if up else 26,0),(w-19 if up else w-26,1)):
        a.zoom(2,x-13*2,fy-9-6*2);paw(a,13,8,[(8,9.4,6.6,15),(13,10,12.8,16.4),(18,9.4,19,15)] if 1 else 0,1+(1-s),2,2.5,8,5.4);a.zoom()
    for i,(x,y) in enumerate(PL):
        well(a,x,y,st[i]);
        if st[i]!='gone': tape(a,x,y+31)
    # the ibis, up to its neck in the ice
    if ib!='duck':
        bx,by=(26,268) if up else (29,107);K=1.6;keep=a.g.copy()
        o=dict(up=dict(look=-14),blink=dict(look=-14,eye=0),look=dict(look=-34),chip=dict(look=-30,bite=1),chip2=dict(look=-36,bite=1,eye=0),shock=dict(look=-46),low=dict(look=-24,dy=17))[ib];dy=o.pop('dy',0)
        a.zoom(K,bx,by+dy);ibis(a,0,0,1,**o);a.zoom()
        x,y=bx+1,by+dy-4
        if 'eye' in o: a.line([(x,y+3),(x+3,y+4),(x+5,y+3)],IB[3])
        elif ib!='low':
            a.stamp_raw(x,y,[".LLLL.","LrrrrL","LrgkrL","LrkkrL","LrrrrL",".LLLL."] if ib!='shock' else ["LLLLLL","LwwwwL","LwgkwL","LwkkwL","LwwwwL","LLLLLL"],{'L':IB[0],'r':'#b0483a','k':'#120818','g':'#ffffff','w':'#ffe9d0'})
    y=(289 if up else 130)
    if ib!='duck': z=a.g!=keep;z[:y+3]=0;a.g[z]=keep[z]
    for i,(x,w_,t) in enumerate(((16,15,1),(28,19,0),(43,15,1))): cube(a,x-(5 if up else 0),y+(i%2)*2-1,w_,15,t,i==1)
    return a
if __name__=='__main__':
    import sys
    D='/tmp/claude-0/s/835132922996/scratchpad/'
    img(closeup(0),5).save(D+'cs.png');img(closeup(1),4).save(D+'cu.png')
