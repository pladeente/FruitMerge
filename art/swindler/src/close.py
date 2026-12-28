"""The close-ups: down on his table, sideways 270x144 and upright 161x306, 12 spare cells every side. The cups, paws, babies and signs are pictures of their own: the game moves them"""
from poses import *
WD=['#33202a','#5c3a30','#7a4e38','#94663f','#b27e50','#c89460','#dcae7c']
def closeup(up=0,m='rest',e='rest',**hd):
    a=Art(161,306) if up else Art(270,144);w,h=a.w,a.h
    fy,ox,oy=(108,-54,-32) if up else (40,3,-97)
    a.g[:,:]='#1b1430';a.part([(0,0,1),(w,0,1),(w,fy-34,1),(w/2,fy-40),(0,fy-30,1)],'#231a3c',ol=None)
    a.zoom(2,ox,oy);body(a);head(a,rot=-3,m=m,e=e,**hd);a.zoom()
    # the table: the back edge, planks that run away from us, wear
    M=a.mask;t=M([(-3,fy,1),(w+3,fy,1),(w+3,h+3,1),(-3,h+3,1)]);a.g[t]=WD[4];cx=w/2
    n=5 if up else 9;X=lambda i,y:cx+(i-n/2)*(w*1.02/n)*(1+(y-fy)/(h-fy)*(.42 if up else .3))
    for i in range(-2,n+2):
        c=[WD[4],WD[3],WD[5],WD[4],WD[3]][(i*3)%5]
        a.part([(X(i,fy),fy,1),(X(i+1,fy),fy,1),(X(i+1,h+3),h+3,1),(X(i,h+3),h+3,1)],c,ol=None,cut=~t)
        a.line([(X(i,fy)+1,fy),(X(i,h+3)+1,h+3)],WD[5] if c!=WD[5] else WD[6],on=t,smooth=False)
        a.line([(X(i,fy),fy),(X(i,h+3),h+3)],WD[1],on=t,smooth=False)
    import random;R_=random.Random(5)
    for k in range(46 if up else 60):
        i=R_.randrange(-1,n+1);y=fy+12+R_.random()*(h-fy-20);f=.18+R_.random()*.64;l=5+R_.random()*16
        a.line([(X(i+f,y),y),(X(i+f,y+l),y+l)],WD[2] if R_.random()<.5 else WD[3],on=t,smooth=False)
    for i,y in((1,h-34),(n-2,fy+26),(n//2,h-14)):
        x=X(i+.5,y);a.part(a.ell(x,y,3.4,4.6),WD[2],[(a.ell(x,y,1.8,2.8),WD[1])],ol=None)
    # a ring a cup left, a burn
    for q in((w*.78,h-20 if up else fy+30,13,8.6),(w*.2,fy+34 if up else h-26,12,8)):
        r=a.ell(*q)&~a.ell(q[0],q[1],q[2]-1.6,q[3]-1.6)&t;y,x=np.nonzero(r);a.g[y,x]=WD[3];z=(x*7+y*3)%11<3;a.g[y[z],x[z]]=WD[4]
    a.part([(-3,fy-2,1),(w+3,fy-2,1),(w+3,fy+5,1),(-3,fy+5,1)],WD[5],[([(-3,fy-2,1),(w+3,fy-2,1),(w+3,fy,1),(-3,fy,1)],WD[6]),([(-3,fy+3,1),(w+3,fy+3,1),(w+3,fy+6,1),(-3,fy+6,1)],WD[3])])
    # his chin and the carrot hang over the edge
    f=Art(w,h);f.zoom(2,ox,oy);head(f,rot=-3,m=m,e=e,**hd);v=f.g!=None;v[:fy-3]=0;v[fy+(11 if up else 9):]=0;a.g[v]=f.g[v]
    return a
def small(w,h,fn):
    a=Art(w,h);fn(a);return a
def zcup(a):
    a.zoom(2.2,20,34);cup(a,0,0);a.zoom()
    a.line([(5,33.2),(12,35),(20,35.4),(28,35),(35,33.2)],K[0]) if 0 else None
def stack(a):
    """the three cups in one another"""
    a.zoom(2.2,20,56)
    for i in(0,1,2): cup(a,0,-i*4)
    a.zoom()
TP=['#ecd4ba','#fff3df','#c8a592']
LT={'S':["aaa","a..","aaa","..a","aaa"],'L':["a..","a..","a..","a..","aaa"],'O':["aaa","a.a","a.a","a.a","aaa"],'W':["a.a","a.a","aaa","aaa","a.a"],'Q':["aaa","a.a","a.a","aaa","..a"],'U':["a.a","a.a","a.a","a.a","aaa"],'I':["a","a","a","a","a"],'C':["aaa","a..","a..","a..","aaa"],'K':["a.a","a.a","aa.","a.a","a.a"],'B':["aa.","a.a","aa.","a.a","aa."],'R':["aa.","a.a","aa.","a.a","a.a"]}
def sign(word):
    def fn(a):
        a.part([(1.4,2,1),(27,1,1),(26,3,1),(27.6,5,1),(26.6,10,1),(1,11,1),(2.2,8,1),(1,5,1)],TP[0],[([(1,1,1),(28,0,1),(28,2.6,1),(1,3.6,1)],TP[1]),([(1,9.6,1),(28,8.4,1),(28,12,1),(1,12,1)],TP[2])])
        w=sum(len(LT[c][0])+1 for c in word)-1;x=14-w//2
        for i,c in enumerate(word): a.stamp_raw(x,3+(i%2),LT[c],{'a':'#b02a2a'});x+=len(LT[c][0])+1
    return fn
def zbaby(kind):
    """the baby, bigger: front on, one ear up and one down (0), blinking (1), both ears up and scared (2)"""
    def fn(a):
        a.zoom(1.45,21,40);x=y=0
        a.part([(x-2,y-9,1),(x-7,y-11),(x-11,y-17),(x-12.4,y-23),(x-10,y-25.4),(x-6.6,y-23),(x-3.4,y-17),(x-.6,y-11,1)],Y[2],[([(x-2,y-9,1),(x-8,y-10,1),(x-14,y-18,1),(x-13,y-27,1),(x-10,y-25,1),(x-9.6,y-18)],Y[3]),([(x-7,y-26,1),(x-2,y-20,1),(x+1,y-9,1),(x-3,y-10),(x-5.6,y-19)],Y[1])])
        a.part([(x-3.6,y-9.6,1),(x-7.4,y-13),(x-9.8,y-18.4),(x-9.8,y-22.4,1),(x-7,y-19),(x-4.4,y-14)],I[3],[([(x-8,y-22,1),(x-4,y-16,1),(x-2,y-9,1),(x-5,y-12),(x-8,y-18)],I[2])],ol=None)
        if kind==2:
            a.part([(2,-9,1),(7,-11),(11,-17),(12.4,-23),(10,-25.4),(6.6,-23),(3.4,-17),(.6,-11,1)],Y[2],[([(6,-26,1),(2,-20,1),(-1,-9,1),(3,-10),(5.4,-18)],Y[3]),([(12,-25,1),(14,-22,1),(8,-9,1),(4,-9,1),(10,-17)],Y[1])])
            a.part([(3.6,-9.6,1),(7.4,-13),(9.8,-18.4),(9.8,-22.4,1),(7,-19),(4.4,-14)],I[2],[([(8,-22,1),(4,-16,1),(2,-9,1),(5,-12),(8,-18)],I[1])],ol=None)
        else: a.part([(x+3,y-11,1),(x+8,y-12.6),(x+13,y-10.6),(x+16,y-6),(x+15,y-3.6,1),(x+11.4,y-5.4),(x+7,y-6.6,1)],Y[1],[([(x+3,y-13,1),(x+12,y-13,1),(x+17,y-7,1),(x+13,y-8.6),(x+8,y-10,1)],Y[2])])
        b=a.part([(x-7,y,1),(x-8.4,y-3),(x-7.4,y-7.8),(x-4,y-11),(x+1,y-12),(x+6,y-10.4),(x+8.4,y-6),(x+8.6,y-2),(x+7,y,1)],Y[2],[([(x-10,y-13,1),(x,y-13,1),(x-3,y-8.6),(x-5.4,y+2,1),(x-10,y+2,1)],Y[3]),([(x+6,y-12,1),(x+10,y-12,1),(x+10,y+2,1),(x+4,y+2,1),(x+6.4,y-4)],Y[1])])
        a.zoom()
        ey={0:[".LLL.....LLL.","LgkkL...LgkkL","LkkkL...LkkkL","LkkgL...LkkgL",".LLL.....LLL."],1:[".............","............." ,"LL.LL...LL.LL",".LLL.....LLL.","............."],2:[".LLL.....LLL.","LwwwL...LwwwL","LwkwL...LwkwL","LwwwL...LwwwL",".LLL.....LLL."]}[kind]
        a.stamp_raw(14,27,ey,{'L':L,'g':'#ffffff','k':'#120818','w':'#ffffff'})
        a.stamp_raw(14,32,["....wwnnww...","...wwwnnwww..","..wwwwLLwwww.","...wwLWWLww..","......WWL...."] if kind!=2 else ["....wwnnww...","...wwwnnwww..","..wwwwLLwwww.","...wwLRRLww..",".....LRRL...."],{'L':L,'n':N[2],'w':Y[3],'W':'#ffffff','R':R[0]})
        a.stamp_raw(12,32,["pp","pp"],{'p':I[3]});a.stamp_raw(27,32,["pp","pp"],{'p':I[3]})
    return fn
def zpaw(near):
    """a paw on top of a cup, its cuff behind it. The game draws the sleeve up to it"""
    def fn(a):
        a.zoom(1.7,-39 if near else -143,-134)
        if near: paw_near(a,0)
        else: paw_far_top(a,0)
        a.zoom()
    return fn
def mat(st):
    """a paper napkin a charm lies on, 30x30"""
    def fn(a):
        a.part([(1.6,2,1),(28.4,1.4,1),(29,28,1),(2,28.6,1)],'#ecd4ba' if not st else '#f2bd2c',[([(1,1,1),(29,1,1),(29,3,1),(4,4,1),(4,29,1),(1,29,1)],'#fff3df' if not st else '#ffe680'),([(26,3,1),(30,1,1),(30,30,1),(2,30,1),(4,26,1),(26,26,1)],'#c8a592' if not st else '#c8860f')])
        a.part([(4.4,5,1),(25.6,4.6,1),(26,25.6,1),(4.6,26,1)],'#5c3a48',[([(4,4,1),(27,4,1),(27,6.4,1),(6.4,6.6,1),(6.4,27,1),(4,27,1)],'#40283a')],ol=None)
    return fn
def shadow(a):
    m=a.ell(20,5,19,4.4);y,x=np.nonzero(m);z=(x+y)%2==0;a.g[y[z],x[z]]=WD[1];m=a.ell(20,5,17,3.4);a.g[m]=WD[1]
SP={'cup':(40,37,zcup),'stack':(40,59,stack),'sign0':(29,13,sign('SLOW')),'sign1':(29,13,sign('QUICK')),'sign2':(29,13,sign('BLUR')),
'baby0':(48,42,zbaby(0)),'baby1':(48,42,zbaby(1)),'baby2':(48,42,zbaby(2)),'pawl':(48,34,zpaw(1)),'pawr':(48,34,zpaw(0)),'mat':(30,30,mat(0)),'matc':(30,30,mat(1)),'shade':(40,10,shadow)}
if __name__=='__main__':
    D='/tmp/claude-0/s/835132922996/scratchpad/'
    img(closeup(0),5).save(D+'cs.png');img(closeup(1),4).save(D+'cu.png')
    S=Image.new('RGB',(1500,620),'#b27e50');x=y=5;mh=0
    for k,(w,h,f) in SP.items():
        i=img(small(w,h,f),6,'#b27e50')
        if x+i.size[0]>1500: x=5;y+=mh+5;mh=0
        S.paste(i,(x,y));ImageDraw.Draw(S).rectangle([x,y,x+i.size[0],y+i.size[1]],outline='#fff');x+=i.size[0]+5;mh=max(mh,i.size[1])
    S.save(D+'sp.png')
