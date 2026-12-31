"""Brushes for the rare Fellas: every shape is laid down afresh for each frame, from its own points, lit from the upper left in flat bands.
A ramp is a string of palette letters, dark to light."""
from kit import *
from math import sin,cos,pi,sqrt,hypot,radians,floor,asin,atan2
def put(f,C,ln=1):
    if ln:
        for x,y in C:
            for a,b in((1,0),(-1,0),(0,1),(0,-1)):
                if (x+a,y+b) in f.m and (x+a,y+b) not in C: f.m[x+a,y+b]=K
    for q,c in C.items(): f.m[q]=f.col(c)
    return C
TH={2:(.3,),3:(.12,.74),4:(-.02,.3,.86),5:(-.12,.16,.74,.93)}
def ell(f,cx,cy,rx,ry,ramp,rot=0,ln=1,tex=None,th=None,top=None,bot=None):
    """a round thing. tex(u,v,level) may change the level, or give a letter"""
    th=th or TH[len(ramp)];c,s=cos(radians(rot)),sin(radians(rot));R=int(max(rx,ry))+2;C={}
    for y in range(int(cy)-R,int(cy)+R+1):
        for x in range(int(cx)-R,int(cx)+R+1):
            if top is not None and y<top or bot is not None and y>bot: continue
            dx,dy=x-cx,y-cy;u=(dx*c+dy*s)/rx;v=(-dx*s+dy*c)/ry;d=u*u+v*v
            if d>1: continue
            nz=sqrt(1-d);nx,ny=u*c-v*s,u*s+v*c
            li=-.5*nx-.62*ny+.6*nz;L=sum(li>t for t in th)
            if tex: L=tex(u,v,L)
            C[x,y]=L if isinstance(L,str) else ramp[max(0,min(len(ramp)-1,L))]
    return put(f,C,ln)
def smooth(p,closed=1,n=8):
    o=[];m=len(p)
    for i in range(m if closed else m-1):
        a,b,c,d=(p[(i-1)%m],p[i],p[(i+1)%m],p[(i+2)%m]) if closed else (p[max(0,i-1)],p[i],p[i+1],p[min(m-1,i+2)])
        for k in range(n):
            t=k/n;o.append(tuple(.5*((2*b[j])+(-a[j]+c[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(-a[j]+3*b[j]-3*c[j]+d[j])*t**3) for j in(0,1)))
    if not closed: o.append(p[-1])
    return o
def inside(p,x,y):
    r=False;j=len(p)-1
    for i in range(len(p)):
        (a,b),(c,d)=p[i],p[j]
        if (b>y)!=(d>y) and x<(c-a)*(y-b)/(d-b)+a: r=not r
        j=i
    return r
def blob(f,pts,ramp,ln=1,round=1,hi=1,lo=2,tex=None):
    """any flat shape: the lightest shade along the edge that faces the light, the dark ones along the far edge"""
    p=smooth(pts) if round else pts
    xs=[a for a,_ in p];ys=[b for _,b in p];S={(x,y) for y in range(int(min(ys))-1,int(max(ys))+2) for x in range(int(min(xs))-1,int(max(xs))+2) if inside(p,x+.01,y+.01)}
    n=len(ramp);C={}
    def far(x,y,dx,dy,m):
        for k in range(1,m+1):
            if (floor(x+dx*k+.5),floor(y+dy*k+.5)) not in S: return k
        return m+1
    for x,y in S:
        a=far(x,y,-.7,-.7,hi+2);b=far(x,y,.7,.7,lo+2)
        if b<=lo*.5+.5: L=0
        elif b<=lo+(.5 if n>3 else 0): L=1
        elif a<=hi: L=n-1
        elif a<=hi+1 and n>3: L=n-2
        else: L=n//2
        if tex: L=tex(x,y,L)
        C[x,y]=L if isinstance(L,str) else ramp[max(0,min(n-1,L))]
    return put(f,C,ln)
def tube(f,pts,w0,w1,ramp,ln=1,tex=None,curve=1):
    """an arm, a tail, a tentacle: thick w0 to w1. Gives back its middle line as (x,y,dx,dy,w,t)"""
    p=smooth(pts,0,10) if curve and len(pts)>2 else [(pts[0][0]+(pts[-1][0]-pts[0][0])*i/20,pts[0][1]+(pts[-1][1]-pts[0][1])*i/20) for i in range(21)]
    n=len(p);th=TH[len(ramp)];B={};M=[]
    for i,(a,b) in enumerate(p):
        t=i/(n-1);w=w0+(w1-w0)*t;q=p[min(n-1,i+1)];r=p[max(0,i-1)];h=hypot(q[0]-r[0],q[1]-r[1]) or 1;M.append((a,b,(q[0]-r[0])/h,(q[1]-r[1])/h,w,t))
        for y in range(int(b-w)-1,int(b+w)+2):
            for x in range(int(a-w)-1,int(a+w)+2):
                d=hypot(x-a,y-b)
                if d<=w and (d/w<B.get((x,y),(9,))[0]): B[x,y]=(d/w,(x-a)/w,(y-b)/w,t)
    C={}
    for q,(d,nx,ny,t) in B.items():
        nz=sqrt(max(0,1-d*d));li=-.5*nx-.62*ny+.6*nz;L=sum(li>v for v in th)
        if tex: L=tex(t,nx,ny,L,q)
        C[q]=L if isinstance(L,str) else ramp[max(0,min(len(ramp)-1,L))]
    put(f,C,ln);return M
def stroke(f,pts,c,curve=1,only=1):
    """a thin line of one colour, on what is there"""
    p=smooth(pts,0,12) if curve and len(pts)>2 else [(pts[0][0]+(pts[-1][0]-pts[0][0])*i/40,pts[0][1]+(pts[-1][1]-pts[0][1])*i/40) for i in range(41)]
    for x,y in p:
        q=(floor(x+.5),floor(y+.5))
        if not only or f.m.get(q,K)!=K: f.m[q]=f.col(c)
def leaf(f,x0,y0,x1,y1,w,ramp,bend=0,rib=1,ln=1):
    """from its foot to its tip, w wide, bend pushes the middle sideways"""
    dx,dy=x1-x0,y1-y0;n=hypot(dx,dy);ux,uy=dx/n,dy/n;px,py=-uy,ux
    def at(t,s): b=bend*4*t*(1-t);return(x0+dx*t+px*(b+s),y0+dy*t+py*(b+s))
    L=[at(0,-w*.3),at(.3,-w*.5),at(.62,-w*.42),at(1,0),at(.62,w*.42),at(.3,w*.5),at(0,w*.3)]
    L=smooth(L[:4],0,6)+smooth(L[3:],0,6);r=blob(f,L,ramp,ln,round=0,hi=1,lo=1)
    if rib: stroke(f,[at(.08,0),at(.45,0),at(.8,0)],ramp[0] if len(ramp)<4 else ramp[1])
    return r
def star(f,x,y,n,a,b,ln=1):
    C={(x,y):b}
    for k in range(1,n+1):
        for u,v in((1,0),(-1,0),(0,1),(0,-1)): C[x+u*k,y+v*k]=a
    if n>2:
        for u,v in((1,1),(-1,1),(1,-1),(-1,-1)): C[x+u,y+v]=a
    put(f,C,ln)
