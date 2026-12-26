from kit import *
from kit import _in,_sh
# Batch 7 (26 Dec): the user's faults. The bag shows how many items it holds and grows with them; a shark for the frenzy; a goose in one piece; a black hole that is one
def num(x,y,t):
    C={(x+i,y+j) for j,r in enumerate(t.split('/')) for i,c in enumerate(r) if c!='.'}
    for a,b_ in C:
        for i in(-1,0,1):
            for j in(-1,0,1):
                if (a+i,b_+j) not in C:G[b_+j][a+i]='k'
    for a,b_ in C:G[b_][a]='C' if (a+1,b_) not in C and (a-1,b_) in C else 'w'
def sack(top,mid,w,neck):
    c=12;n=round(neck);b(c-n-1,top,2*n+2,3,'KNneE','h')
    for x in(c-n-1,c+n):G[top-1][x]='k'
    for x in(c-1,c):G[top][x]='k'
    b(c-n,top+3,2*n,2,'fYya','h')
    p([(c-neck+.6,top+5),(c+neck-.6,top+5),(c+w*.78,mid-2),(c+w,mid+2),(c+w*.92,21),(c+w*.74,22.8),(c-w*.74,22.8),(c-w*.92,21),(c-w,mid+2),(c-w*.78,mid-2)],'KNneE','o')
    b(c-n,top+3,2*n,2,'fYya','h')
I('bag1');sack(7,16.4,7.4,3);num(10,14,'.ww./www./.ww./.ww./.ww./.ww./wwww'.replace('/.ww./.ww./.ww./.ww./','/.ww./.ww./.ww./.ww./'))
I('bag2');sack(4,14.6,9.2,3);num(9,13,'.wwww./ww..ww/....ww/..www./.ww.../ww..../wwwwww')
I('bag3');sack(1,13,11,4);num(8,11,'.wwwwww./ww....ww/......ww/......ww/..wwww../......ww/......ww/ww....ww/.wwwwww.')
I('bag4') # no room left: the fruit is coming out of the top
apple(8.2,4.4,3.4,GOLD,0);apple(15.8,4.4,3.4,'jGgl',0);apple(12,4,3.8)
p([(5,9),(19,9),(22.4,13),(23,18),(21.6,21.4),(18.6,22.8),(5.4,22.8),(2.4,21.4),(1,18),(1.6,13)],'KNneE','o')
b(6,7,12,2,'fYya','h')
num(8,12,'...www./..wwww./.ww.ww./ww..ww./ww..ww./wwwwwww/wwwwwww/....ww./....ww.')
I('frenzy') # a shark in the fruit
p('10.4,5 15,0.8 16.6,6.4','XBb','d')
p('1,7.6 5,4.8 10.4,3.4 15.6,5 19.4,8.6 23.4,3.6 22,11 23.4,18 19,14 15,18.6 9,20.8 4,20 1.4,17.4 6,15 8,12 6,10 1.4,10','zXBb','d')
p('3.4,18.6 9.6,16 12,12.6 14,13 17.4,13.4 14.4,17.6 8.6,19.8 4.4,19.2','sw','v',0)
p('1,10.4 10,10.4 11.4,12.6 8.6,16 1.6,17.4','H','f')
for x in(2,4,6,8):s(x,10,'w/w')
for x,y in((3,16),(5,15),(7,14)):s(x,y,'w/w')
apple(3.2,13.6,2.5)
s(8,6,'wk/kk');s(13,8,'k.k/k.k/k.k')
I('goose') # one goose, all gold
m=_in(lambda x,y:((x-13.4)/7.6)**2+((y-13.6)/5)**2<=1 or ((x-6.6)/3.1)**2+((y-4.4)/2.9)**2<=1 or inpoly(pts('17,11 23.2,7.6 21.8,15 17,17'))(x,y) or inpoly(pts('5,5 9,5 9,9.4 11.4,12 8,16.6 6,13 5.2,9'))(x,y))
lay(m,_sh('d','fYya',m));p('4.4,3.6 0.8,5.4 4.6,6.6','Mo','v');s(6,3,'wk/kk')
p('10.6,11.6 19.4,11 18.6,14.6 15,16.4 11.6,15','fYy','v')
l('12.4,18.6 12.4,21.6',1,'o');l('16.4,18.6 16.4,21.6',1,'o');s(10,21,'ooo');s(14,21,'ooo')
e(4.6,19.2,3.4,3.7,'fYya')
I('sing') # a black hole, with its lunch going round
m=_in(lambda x,y:math.hypot(x-12,y-12)<=11.2)
def f(x,y):
    r=math.hypot(x-12,y-12);q=(math.degrees(math.atan2(y-12,x-12))/180+r*.15)%1
    if r<4:return '0'
    if r<5.3:return 'a'
    if q<.42:return 'y' if r<7.4 else 'o' if r<9.6 else 'M'
    return 'P' if r<7 else 'V' if r<9.6 else 'W'
lay(m,f);cherry(18.6,5.6,2.4)
save('y1.json')
