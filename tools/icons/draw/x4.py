from kit import *
from kit import _in,_sh
from x3 import disc
# Fusions again, batch 4
I('still')   # not a ripple
e(12,16.6,10.8,6,'XBbx','d');e(12,16.6,10.8,6,'XBbx','d',0) if 0 else None
e(6.4,18.6,4,2.2,'jGgl','d');e(18,16,3.4,1.8,'jGg','d')
for a in(-70,70,-38,38,0):
    q=math.radians(a);R_=lambda u,v:(12.4+u*math.cos(q)-v*math.sin(q),14.6+u*math.sin(q)+v*math.cos(q));p([R_(-1.4,0),R_(-2.6,-5),R_(0,-11),R_(2.6,-5),R_(1.4,0)],'ZmpA','d')
s(8,21,'xxxxx')
I('ivy')     # it was a wall, once
b(2,1,20,22,'R','f')
for y in range(1,23):
    for x in range(2,22):
        o=(y//5%2)*4;c=(x+o)%8
        if y%5==0 or c==1:G[y][x]='H'
        elif y%5==1 or c==2:G[y][x]='r'
l('6,22.6 8,17 14,13 13,8 18,2',1.6,'jG',c=1)
for t in('8,17.4 1.4,14.4','12,15 20.4,19','13.4,9.4 4.6,7.4','14.6,6 22.4,6.6','15.6,4.4 9.4,1.6'):leaf(*pts(t)[0],*pts(t)[1],6)
I('marm')    # thick cut
p('5,6 19,6 21,9.6 21,20 19,22.6 5,22.6 3,20 3,9.6','MoOa','h')
b(4,1,16,5,'HRrh','h')
for y in range(1,6):
    for x in range(4,20):
        if (x//2+y//2)%2 and G[y][x]!='k':G[y][x]='w'
b(5,10,14,10,'Ccw','h');e(12,15,4.4,4.2,'oO','d');e(12,15,3.2,3,'C','f',0)
for a in range(0,360,60):l([(12+1.6*math.cos(math.radians(a)),15+1.6*math.sin(math.radians(a))),(12+2.6*math.cos(math.radians(a)),15+2.6*math.sin(math.radians(a)))],1.4,'o',o=0)
I('jam')     # right to the edges
p('3,4.6 5,2 10,1.4 12,2 14,1.4 19,2 21,4.6 20.6,8 19.6,9.4 19.6,22 4.4,22 4.4,9.4 3.4,8','KNneE','d')
p('5.6,5 8,3.8 16,3.8 18.6,5 18,8.4 17.4,20 6.6,20 6,8.4','Cc','d',0)
p('7.4,7 10,5.4 15,5.8 17,8 16.4,13 17,17 13.4,18.4 11,17.6 8,18.4 7,15 8,11','HRrh','o')
for x,y in((10,10),(13,8),(14,13),(10,14),(13,16)):s(x,y,'H')
I('mill')    # grinding through the harvest
p('8,9 16,9 18.6,22.6 5.4,22.6','Ccw','h') if 0 else p('8,9 16,9 18.6,22.6 5.4,22.6','nECcw','h')
p('12,2.4 17,9.4 7,9.4','HRrh','h');b(10,17,4,6,'KNn','h')
for a in(45,135,225,315):
    q=math.radians(a);R_=lambda u,v:(12+u*math.cos(q)-v*math.sin(q),9.6+u*math.sin(q)+v*math.cos(q));p([R_(2.4,-.4),R_(11.4,-.4),R_(11.4,3.4),R_(3.4,3.4)],'usSw','d');l([R_(1,0),R_(11.6,0)],1.2,'N',o=0)
apple(12,10,2.9,stem=0);s(12,6,'G')
I('zen')     # raked every morning
b(1,2,22,20,'KNneE','d');b(4,5,16,14,'C','f')
for R in(4.6,6.6,8.6,10.6,12.6,14.6):
    m=_in(lambda x,y:abs(math.hypot(x-9,y-10)-R)<=.5);[G[y].__setitem__(x,'c') for x,y in m if G[y][x]=='C']
e(9,10,3.4,3,'IDds');e(16.4,15.6,2.2,1.9,'IDds') ;s(7,7,'gg') if 0 else None
I('alpha')
p('5,9 4,2 8.6,5 12,1 15.4,5 20,2 19,9','fYya','h');s(11,6,'rr/rr');s(7,7,'b');s(16,7,'b')
for x,y,rx,ry in((3.8,14.4,2.6,2.8),(20.2,14.4,2.6,2.8),(9,11.4,2.5,2.4),(15,11.4,2.5,2.4)):e(x,y,rx,ry,'KNne')
p('12,14 16,15.6 18.4,19.4 17,22.6 13.6,22 10.4,22 7,22.6 5.6,19.4 8,15.6','KNne','o')
I('feast')   # do start without them
p('10,6 9,1 12,3 14.6,1 14,6','jGgl','h');e(12,9.4,4.4,5,'fYya');[l(t,1,'Y',o=0) for t in('9.4,8 14.6,12','9.4,11.4 13,13.8','14.6,7 9.6,11.4')]
for x,y in((3.4,15),(6.6,15),(5,12.4),(5,17.4)):e(x,y,2,2,'WVPv')
e(19,14.6,3.6,3.6,'MoOa');p('7,17.6 17.4,17.6 16,12.6 12,11.4 8.6,12.6','HRrh','o') if 0 else apple(12.4,15.6,3.6)
b(1,18,22,2,'usSw','h');p('5,20 19,20 16,22.6 8,22.6','LUuS','h')
I('hcomb')
for x,y,c in((12,4.6,'fYya'),(5.6,8.3,'fYya'),(18.4,8.3,'fYya'),(5.6,15.7,'fYya'),(18.4,15.7,'fYya'),(12,19.4,'fYya'),(12,12,'MoOa')):
    p([(x+4.3*math.cos(math.radians(60*k)),y+3.7*math.sin(math.radians(60*k))) for k in range(6)],c,'d');s(int(x)-2,int(y)-2,'.w/w' if c[0]=='M' else '.a/a')
I('cluster') # they come as a bunch
l('12,7 12,3 15,1.6 19,3',1.6,'nE',c=1);star(20,4,3,1.4,'oya',n=6)
for x,y in((6.4,10.6),(16.6,11.4),(11.6,17.4)):e(x,y,5.2,5.2,'0IDd');s(int(x)-3,int(y)-3,'.ww/w')
I('fdeck')   # all of them, and a wild one
for a,c in((-21,'usSw'),(21,'usSw'),(0,'sw')):
    q=math.radians(a);R_=lambda u,v:(12+u*math.cos(q)-v*math.sin(q),24.4+u*math.sin(q)+v*math.cos(q));p([R_(-4.6,-22.4),R_(4.6,-22.4),R_(4.6,-5),R_(-4.6,-5)],c,'d')
    if a:x,y=R_(-1.6 if a<0 else 1.6,-19.4);e(x,y,1.3,1.3,'r' if a<0 else 'B','f',0)
for t,c in(('12,4 12,11 8,11','r'),('12,4 16,11 12,11','y'),('8,11 12,11 12,18','b'),('12,11 16,11 12,18','g')):p(t,c,'f',0)
save('x4.json')
