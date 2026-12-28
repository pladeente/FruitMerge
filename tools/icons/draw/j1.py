# the Regular's junk (28 Dec 2026): one thong, an empty pie tin, a stubby holder, a bent fork, one footy sock
from kit import *
from kit import _in,_sh
def sole(cx,cy,g=0):
    """a foot seen from above, toes up and to the right"""
    c,q=math.cos(math.radians(38)),math.sin(math.radians(38))
    def f(x,y):
        a=(x-cx)*c+(y-cy)*q;b=-(x-cx)*q+(y-cy)*c      # b runs from the toes (-) to the heel (+)
        if b<-1: return (a/(5.4+g))**2+((b+3.4)/(6.8+g))**2<=1 
        if b<6: return abs(a-.2)<=4.0+g+(.9*(-(b-3.4)/4.4)**2 if b<3 else .3)
        return ((a-.2)/(4.2+g))**2+((b-6)/(4.2+g))**2<=1
    return f
I('us_thong')
lay(_in(sole(12.6,13.2)),_sh('d','zXB',_in(sole(12.6,13.2))))                     # the edge of the foam
m=_in(sole(11.6,11.6));lay(m,_sh('d','BbxS',m))
l('14.8,6.6 14.2,10.4 16.6,15.4',2.2,'HRrh');l('14.6,6.8 11.4,10 6.2,11.4',2.2,'HRrh');s(14,5,'hr/rr')
I('us_tin')
p('.8,9.6 23.2,9.6 20.4,17.4 17.6,20.6 12,21.6 6.4,20.6 3.6,17.4','LUuS','h')                 # the fluted side
for x in(5,8,11,14,17,20): l([(x+(x-12)*.12,13),(x-(x-12)*.12,21)],.9,'L',on=1)
for x in(6,9): l([(x+(x-12)*.12,13),(x-(x-12)*.12,21)],.9,'S',on=1)
e(12,9.6,11.2,6,'LUuSw','d');e(12,9.8,8.8,4.2,'LUu','v',0);e(12,10.8,7.6,3,'UuS','v',0)          # the rim, then down into it
p('7.4,10.6 11,9.4 14.6,10 16.4,11.2 12.6,12.6 9.4,12.4','HRr','d',0);s(10,10,'hh');s(5,10,'E/e');s(16,9,'EE/en/.N');s(13,13,'ee');s(8,8,'E')
I('us_stub')
p('4,4.6 20,4.6 18.8,20 5.2,20','JjGgl','h');e(12,20,6.8,2.4,'JjGgl','h',2);
p('4.2,9 19.8,9 19.4,14.6 4.6,14.6','fYya','h',0)
e(12,4.6,8,3.2,'GGg','v');e(12,5,6.4,2,'0I','v',0);s(6,3,'ll/l')
l('17.4,8.4 17,20.6',1,'J',o=0)
for y in(10,13): s(17,y,'f')
I('us_fork')
# front on, long thin tines on a narrow neck: the right one bent right out, the handle with a kink
l('10,13 10,17 8.4,19.4 9.6,22',2.6,'LUuS')
p('3.6,9 14.4,9 13.6,12 11.2,14.4 6.8,14.4 4.4,12','LUuS','d')
l('4.6,1.6 4.6,10',1.7,'UuS',o=2);l('9,1.6 9,10',1.7,'UuS',o=2);l('19,3.6 15.4,4.4 13.4,6.6 13.2,10',1.7,'UuS',o=2)
s(4,2,'w/w/w');s(8,2,'w/w/w');s(6,11,'ww')
I('us_sock')
p('9.6,1.4 20,1.4 19.2,12 17.6,16.6 11.6,21.8 5.8,22 3.2,18.6 4.8,15.4 9.4,12.6','HRrh','d')
for t in('9.6,4.4 20,4.4 20,6.8 9.6,6.8','9.6,9.4 19.6,9.4 19.2,11.8 9.4,11.8'): p(t,'usSw','h',0,1)
s(5,17,'.kk/k00k/k00k/.kk')                                                              # the big toe went through here
s(4,16,'h');s(8,16,'h');s(8,21,'R')
