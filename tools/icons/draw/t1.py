from kit import *
from kit import _in,_sh,_rank,seal
# Tools again, batch 1
I('shake')   # a milkshake, cream, cherry and straw
l('15,9 18.6,1.6',2,'HRr');p('5,9 19,9 17,21 7,21','Zmp','h');b(6,20,12,3,'usS','h')
blob('8,9.4,3.6 16,9.4,3.6 12,7,4','dsSw');cherry(10.6,3.6,2.6);b(4,10,16,2,'xw','f') if 0 else None;s(8,13,'w/w/w')
I('whirl')   # a twister with somebody's lunch in it
for y,x,r,h in((20.6,10.6,2.2,2),(17,12.4,4.2,2.4),(12.6,11,6.4,2.8),(7.6,12.6,8.6,3),(3.8,12,11,3)):e(x,y,r,h,'XBbx','h')
e(12,3.6,7.6,1.5,'z','f',0);cherry(5.6,16.4,2.7);l('6,14 7,12.6',1,'G',o=0)
I('rumble')  # a jackhammer through the floor
b(3,1,18,3,'LUuS','h');b(3,1,4,3,'HRr','h',0);b(17,1,4,3,'HR','h',0);b(8,4,8,8,'fYya','h');b(8,7,8,1,'f','f',0);b(9,12,6,2,'LUu','h');p('10,14 14,14 14,18 12,22.6 10,18','LUuS','h')
p('1,18 5,17.4 9,14.4 10.4,18 9,20 11.4,23 1,23','IDds','d');p('23,18 19,17.4 15,14.4 13.6,18 15,20 12.8,23 23,23','IDd','d')
l('4,20 7,19',1,'I',o=0);l('17,19 20,21',1,'I',o=0)
I('twin')    # two plums, one pram
l('19,13 22.4,8.4',1.6,'IDd')
for x in(6.6,14.4):
    l([(x,4),(x+.6,.8)],1.4,'nN');e(x,7.6,3.8,4.9,'WVPv')
p('1.4,11 19.6,11 18.4,16 15,18.4 6,18.4 2.6,16','XBbx','d');b(2,11,17,2,'cw','v',0)
for x in(5.6,15.4):e(x,20,2.8,2.8,'0ID','d');e(x,20,1,1,'S','f',0)
I('blend')   # the smallest go in, a smoothie comes out
l('17,6.4 21.4,6.4 21.4,13 16.6,13.6',1.8,'LUu');p('5,4 18,4 16,16 7,16','bxw','h');p('5.8,10.4 17.2,10.4 16,15.4 7,15.4','Zmp','h',0)
cherry(8.8,8.4,2.4);cherry(13.6,9,2.4);b(5,1,13,3,'0ID','h');p('7,16 16,16 19,23 4,23','HRrh','h');e(11.5,19.6,1.9,1.7,'uSw','o')
I('sample')  # one small scoop, one small spoon
l('15,11 20.6,2.4',2.4,'nEc');e(11,9.6,7.6,6.6,'Zmp');s(6,12,'m.m')if 0 else None
p('2.6,12 19.4,12 17,23 5,23','usSw','h');b(2,11,18,2,'sw','h');p('4.4,16 17.8,16 17.2,19 5,19','Rr','h',0)
I('lodestar') # a star that is a magnet at every point
star(12,12.8,12,5.4,'HRrh')
for k in range(5):
    a=math.radians(-90+72*k);m=_in(lambda X,Y:math.hypot(X-12-12*math.cos(a),Y-12.8-12*math.sin(a))<=4.6)&{(x,y) for x in range(24) for y in range(24) if G[y][x] not in'.k'};lay(m,lambda x,y:'S' if x+y<21 else 'u',0)
s(9,10,'.w/ww')
I('rewind')  # a tape, and the pencil every tape needs
b(1,5,22,16,'XBbx','h');p('3,7 21,7 21,16 3,16','cw','v',0);b(3,7,18,2,'r','f',0);b(4,10,16,5,'I','f',0)
for x in(7.5,16.5):e(x,12.5,2.6,2.6,'w','f',0);e(x,12.5,1,1,'k','f',0)
p('7,21 8.4,18 15.6,18 17,21','LUu','h')
l('17.6,10.6 21.6,2.6',2.8,'fYya');s(16,11,'EE/kE')
I('ddown')   # two chips on it, cherry side up
def chip(x,y,R,rm,ink_):
    e(x,y,R,R,rm,'d')
    for k in range(6):
        a=math.radians(60*k+30);m=_in(lambda X,Y:R*.66<=math.hypot(X-x,Y-y)<=R and abs((math.atan2(Y-y,X-x)-a+math.pi)%(2*math.pi)-math.pi)<.24);lay(m,lambda X,Y:'w' if X+Y<x+y+3 else 's',0)
chip(8.4,8.4,7.6,'zXBb','X');chip(15,15,8,'HRrh','R');e(15,15,4.4,4.4,'cw','d');e(15,16.2,2.5,2.4,'Rrh','d',0);l('15,14 16.6,11.6',1,'G',o=0)
I('sieve')   # the cherries never stood a chance
l('17,12 22.8,4.6',2.4,'KNneE');cherry(7.6,8,3.3);cherry(13.4,7.4,3.3)
p('1,10.6 19.6,10.6 18,17 14,20.6 10.4,21.6 6.6,20.6 2.6,17','LUuS','o');b(1,10,19,2,'uSw','h')
for y in range(13,21,2):
    for x in range(3+(y//2)%2*1,18,3):
        if G[y][x] not in'.k':G[y][x]='L'
I('anchor')  # holding, on a short rope
l('14,3.4 18,2 21,4.4 20.4,7.6',2,'nEc',c=1)
l('3.4,14 5,18.6 12,21.6 19,18.6 20.6,14',3.2,'XBbx',c=1);p('.8,16 3.4,10 7.2,14.6','Bb','d');p('23.2,16 20.6,10 16.8,14.6','XB','d')
b(10,7,4,15,'XBbx','h');b(5,8,14,3,'XBbx','h');b(11,7,2,12,'Bb','h',0);ring(12,4,3.4,1.3,'XBbx')
I('petrify') # half of it noticed
P='12,7 16,5 20.6,7.6 21.6,13 19,19.6 14.8,22.8 12,21.8 9.2,22.8 5,19.6 2.4,13 3.4,7.6 8,5'
p(P,'HRrhi','o');m=_in(lambda X,Y:inpoly(pts(P))(X,Y) and X>12+1.4*(1 if int(Y)%4<2 else -1));lay(m,_sh('d','IDds',m),0)
l('12,8 12.6,2.4',1.8,'KN');leaf(12.8,4.4,20.6,1.6,4,'IDds')
for x,y,t in((16,9,'II/.I/.II'),(18,16,'I./II'),(14,18,'I/I')):s(x,y,t)
save('t1.json')
