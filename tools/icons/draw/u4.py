from kit import *
from kit import _in,_sh
# Upgrades again, batch 4
I('scoop')   # not a flavour anyone asked for
l('14.6,13 21,20.4',3.8,'HRrh');p('2.4,10 17.6,10 16,16 12.6,18.6 7.4,18.6 4,16','LUuS','h')
p('3,10 3.4,5.6 6.6,2 12,1.6 16,4.4 17.4,10','IDds','o');b(2,9,16,2,'LUuS','h');l('9,4 10.4,6.4 9,8',1,'I',o=0)
I('mglass')  # a small cherry, a big one
l('15.6,15.6 21,21',4,'KNne');e(9.8,9.8,8.8,8.8,'fYya');e(9.8,9.8,6.8,6.8,'Bbx','f');m=_in(lambda X,Y:math.hypot(X-9.8,Y-9.8)<=6.6);lay(m,lambda x,y:'x',0)
e(9.4,11.6,4.4,4.2,'HRrh');l('9.6,8 11.4,3.6',1.2,'G');s(5,5,'.ww/w')
I('lay')     # not till payday
b(2,8,20,14,'KNneE','h');b(1,6,22,4,'KNneE','h');b(10,6,4,16,'HRr','h',0);b(2,15,20,2,'r','f',0)
p('12,5.6 9,1.4 4,1 3.4,4.6 8,6','HRrh','d');p('12,5.6 15,1.4 20,1 20.6,4.6 16,6','HRr','d');b(10,4,4,3,'HRrh','h')
l('13,9 16,12',1,'C',o=0);p('14,14.4 16,12.4 22.6,12.4 22.6,18.6 16,18.6 14,16.6','Ccw','d');s(15,15,'k');s(17,14,'nnnn/..../nnn')
I('shed')    # one pot still outside
b(3,10,18,12,'KNne','h');[b(x,10,1,12,'K','f',0) for x in(6,10,14,18)]
b(5,13,7,9,'jGg','h');s(10,17,'y')
p('12,1 23,9 21,11.4 3,11.4 1,9','HRrh','h');l('4,9 11.6,3.4',1,'h',o=0)
b(15,18,6,4,'fMoO','h');b(14,17,8,2,'fMoO','h');leaf(18,17,14.6,12,3.6,rib=0);leaf(18,17,21.6,12.4,3.6,rib=0)
I('alman')   # what to plant and when
p('4,2 21,2 21,22 4,22','usS','h');p('2,1 19,1 19,20 2,20','JjGg','d');b(2,1,3,19,'Jj','h')
e(12,8.6,3.4,3.4,'fYya')
for a in range(0,360,45):l([(12+4.8*math.cos(math.radians(a)),8.6+4.8*math.sin(math.radians(a))),(12+5.6*math.cos(math.radians(a)),8.6+5.6*math.sin(math.radians(a)))],1,'y',o=0)
b(7,16,10,2,'a','f');b(15,18,3,5,'HRr','h')
I('cook')    # it is not meant to wobble
b(4,9,16,13,'HRrh','h');b(1,11,3,4,'LUu','h');b(20,11,3,4,'LUu','h')
p('3,9.6 5,6.6 19,6.6 21,9.6','LUuS','h');b(3,8,18,2,'LUuS','h');b(10,3,4,4,'0ID','h')
l('17,6 17,3.6',1.4,'LU');b(16,2,3,2,'LuS','h')
e(12,15.6,4.4,4.2,'usSw','d');l('12,16 14.4,13.4',1.4,'r',o=0);s(9,15,'k');s(11,12,'k')
I('wind')    # a pinwheel, off again
l('12,12 12,23',1.8,'KNne')
for a,c in((0,'HRrh'),(90,'fYya'),(180,'XBbx'),(270,'jGgl')):
    q=math.radians(a);R_=lambda u,v:(12+u*math.cos(q)-v*math.sin(q),11+u*math.sin(q)+v*math.cos(q));p([R_(0,0),R_(0,-10),R_(6,-9.4),R_(8,-5),R_(4,-3.6)],c,'d')
e(12,11,1.9,1.9,'fYya')
I('late')    # the others are long finished
for d in(-1,1):
    l([(12+d*2,19),(12+d*4.6,12.4),(12+d*8.4,12.6)],1.4,'NnE'[:2],c=1);e(12+d*8.6,15.4,2.2,2.8,'KNne')
l('12,19 12,8',2,'jG')
p('6.4,2 9,4 12,1 15,4 17.6,2 18,7.4 15.4,10.4 12,11.2 8.6,10.4 6,7.4','ZmpA','o');l('9,4.4 10,7.4',1,'m',o=0);l('15,4.4 14,7.4',1,'Z',o=0)
p('6.6,18.6 17.4,18.6 16,22.7 8,22.7','XBbx','h');b(5,17,14,2,'XBbx','h')
I('spare')   # break glass, or do not
p('6,6.4 18,6.4 21,10 21,20 19,22 5,22 3,20 3,10','Bbxw','h');b(7,4,10,3,'bxw','h');b(6,1,12,4,'KNneE','h')
p('12,19.4 5.8,13.4 5.8,10.6 8,8.8 10.4,9 12,10.8 13.6,9 16,8.8 18.2,10.6 18.2,13.4','HRrh','o')
I('well')    # one coin on its way down
b(4,8,2,7,'KNn','h');b(18,8,2,7,'KNn','h');p('12,1 22.6,7 21,9 3,9 1.4,7','HRrh','h')
b(11,9,2,2,'n','f',0);e(12,13,2.2,2.2,'fYya') if 0 else None
b(3,16,18,6,'IDds','h');b(2,14,20,3,'IDds','h')
for t in('8,18 8,20','15,18 15,20','4,20 20,20'):l(t,1,'I',o=0)
e(12,11.6,2.6,2.6,'fYya')
I('rim')     # higher sides, more fruit
b(3,11,18,11,'Bbxw','h');cherry(8,18.4,3.2);e(15.4,18.4,3.2,3.2,'fYya');e(11.8,14.4,3,3,'WVPv')
b(4,4,16,7,'fYya','h');b(2,2,20,3,'fYya','h');b(2,9,20,3,'fYya','h');[s(x,6,'f/f/f') for x in(8,12,16)]
save('u4.json')
