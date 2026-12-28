import math,numpy as np,json
from s2 import *
def rec(L,R,B,items,seed=3,n=1500):
    r=np.random.default_rng(seed);P=[];T=[]
    for k,(rad,nm) in enumerate(items):P.append([r.uniform(L+rad,R-rad),B-200-k*22.0,0,0,rad,nm])
    dt=.12
    for step in range(n):
        T.append([(p[0],p[1],p[3]) for p in P])
        for p in P:p[3]+=2.2*dt*6;p[0]+=p[2]*dt;p[1]+=p[3]*dt
        for _ in range(8):
            for i in range(len(P)):
                a=P[i]
                for j in range(i):
                    b=P[j];dx=a[0]-b[0];dy=a[1]-b[1];o=a[4]+b[4]
                    if dx*dx+dy*dy>=o*o:continue
                    d=math.hypot(dx,dy) or .01;o-=d
                    if o>0:
                        ma,mb=a[4]**2,b[4]**2;f=mb/(ma+mb);nx,ny=dx/d,dy/d
                        a[0]+=nx*o*f*.6;a[1]+=ny*o*f*.6;b[0]-=nx*o*(1-f)*.6;b[1]-=ny*o*(1-f)*.6
                        rv=(a[2]-b[2])*nx+(a[3]-b[3])*ny
                        if rv<0:a[2]-=nx*rv*f;a[3]-=ny*rv*f;b[2]+=nx*rv*(1-f);b[3]+=ny*rv*(1-f)
                if a[0]<L+a[4]:a[0]=L+a[4];a[2]*=-.1
                if a[0]>R-a[4]:a[0]=R-a[4];a[2]*=-.1
                if a[1]>B-a[4]:a[1]=B-a[4];a[3]=0;a[2]*=.8
        for p in P:p[2]*=.98;p[3]*=.985
    T.append([(p[0],p[1],p[3]) for p in P]);return T
AR=[12,16,20,24,28,34,38,44,46,52,60]
import re
src=open('s2.py').read();LSU,LSS=[eval(x) for x in re.search(r"LS=(\[.*?\]) if not side else (\[.*?\])",src).groups()]
def go(side):
    JX0,JX1,JB=(258,406,176) if side else (26,180,374);LS=LSS if side else LSU
    it=[((AR[l]/2-.4) if type(l) is int else 12.4,l) for l in LS]
    return [[a,b] for a,b in it],rec(JX0+4,JX1-4,JB-4,it)
if __name__=='__main__':
    import sys
    s=int(sys.argv[1]);it,T=go(s);json.dump([it,T],open(f'traj{s}.json','w'))
    F=T[-1]
    for k in range(0,1500,50):
        d=max(math.hypot(a[0]-b[0],a[1]-b[1]) for a,b in zip(T[k],F))
        if k<500 or k%250==0:print(k,round(d,1),end=' | ')
    print(len(it))
