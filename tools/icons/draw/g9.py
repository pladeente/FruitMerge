from kit import *
# 30 Dec, the hybrids' own fusions, first six (DESIGN.md "The twelve hybrids"). Puns only where the name gives one: the spirit in the level is a ghost, the new leaf is turning
# Stunt Double: a stunt rider's helmet and its double behind it
I('stunt')
p('12,2 16,.8 20.4,2.2 22.8,6 22.8,13 20.6,15 13,15','XBbx','o');b(18,6,5,5,'zXB','h')
p('2,9 4,5.4 7.4,2.8 12.6,2.8 16,5.4 18,9 18.6,13 18.2,19.6 16.4,22.6 4,22.6 1.8,19.6 1.4,13','dsww','o')
p('6.4,2 13.4,2 14,12 6,12','Rrh','h',on=1,o=0);b(7,19,6,4,'Rrh','h',on=1,o=0)
s(7,4,'..yy../yyyyyy/.yyyy./.y..y.')
b(3,11,14,7,'zXBb','h');s(5,12,'...ww/..ww./.ww..')
# Spirit Level: the bubble in its glass is a ghost
I('slevel')
b(1,5,22,14,'fYya','v');b(1,5,2,14,'0ID','h');b(21,5,2,14,'0ID','h')
p('6.6,8 17.4,8 18.6,9.4 18.6,14.6 17.4,16 6.6,16 5.4,14.6 5.4,9.4','jgla','v')
s(7,8,'j/j/j/j/j/j/j/j');s(16,8,'j/j/j/j/j/j/j/j')
p('9.4,16 9.4,10.4 10.6,9 13.4,9 14.6,10.4 14.6,16','vsww','d')
s(10,11,'k..k/k..k');s(11,14,'kk')
s(4,6,'ww')
# Trail Mix: an open paper bag, full to the top
I('tmix')
blob([(6,8,3.4),(17.6,8,3.4),(12,8,4)],'KNn')
e(17.4,4.8,3,4,'KNne',rot=20);s(16,3,'.e/e./e./e.');e(11.4,3.6,2.4,2.4,'HRrh')
e(4.6,8.4,2.8,2.8,'neE');e(7.6,5.2,2.6,2.6,'neE',o=2);s(4,7,'E..n/..n.');s(7,4,'E.n')
e(10.4,8.8,2.5,2.3,'WVP');s(10,8,'W.V');e(14.6,9.2,2.4,2.4,'XBbx');e(19.8,9.6,2.4,2.2,'WVP')
p('2.6,11 5,12.6 7.6,11 10,12.6 12.4,11 14.8,12.6 17.4,11 19.6,12.6 21.6,11 20.4,23.2 3.8,23.2','NneE','h')
b(4,16,16,4,'jgl','v',o=0);s(6,16,'....w...../...www..../..wwwww.w./.wwwwwwwww')
# Rock Candy: sugar crystals on a stick
I('rcandy')
l('3,21.4 10,14.4',2.2,'nEcw')
for x,y,r,c in((9,14.6,3.6,'ZmpA'),(13.6,14.6,3.6,'ZmpA'),(9.6,10,3.6,'ZmpA'),(18,10.4,3.6,'ZmpA'),(13.8,5.4,3.8,'ZmpA'),(18.8,5,3.8,'ZmpA'),(13.8,10,4.2,'mpAw')):p([(x,y-r),(x+r,y),(x,y+r),(x-r,y)],c,'d')
for x,y in((13,7),(17,3),(9,8),(12,4),(8,13)):s(x,y,'w/ww'[0:4])
# Opera House: the curtain is up on its chandelier
I('ophouse')
b(3,5,18,15,'zW','v')
s(11,7,'Yy/yY/Yy/yy/yy/YY/.Y')
s(6,10,'w.w......w.w/y.y......y.y/y.y......y.y/yyyy....yyyy/.YYYYYYYYYY./..x..x..x..x/..b..b..b..b')
p('3,5 7,5 6,10 4.6,14 6,20 3,20','HRrh','h');p('17,5 21,5 21,20 18,20 19.4,14 18,10','HRr','h')
b(4,14,2,1,'y','f',o=0);b(18,14,2,1,'y','f',o=0)
p('3,4 21,4 21,6.4 18,8 15,6.4 12,8 9,6.4 6,8 3,6.4','HRrh','v')
b(1,5,3,15,'dsw','h');b(20,5,3,15,'Dds','h')
p('1,5 1,3.4 12,.8 23,3.4 23,5','fYya','h')
b(1,19,22,4,'NneE','v')
# New Leaf: green at the stalk, red at the tips
I('nleaf')
l('12,17 12.4,23',1.6,'KN')
P='12,.6 14.2,5 17.4,3.4 17.2,7.6 22.8,7 20.8,10.6 23,13 17.6,15.6 18,18.4 12,17.4 6,18.4 6.4,15.6 1,13 3.2,10.6 1.2,7 6.8,7.6 6.6,3.4 9.8,5'
p(P,'HRrh','d')
p('12,5.4 14,8 17,7.4 18.4,10.4 19.6,12.6 16,14.6 15,18.4 9,18.4 8,14.6 4.4,12.6 5.6,10.4 7,7.4 10,8','YYya','d',on=1,o=0)
p(P,'HRrh','d',on=1,o=0) if 0 else None
e(12,14.6,4.6,4.2,'jGgl','d',on=1,o=0)
s(12,5,'N/N/N/N/N/N/N/N/N/N/N/N');s(8,10,'N../.N./..N');s(14,10,'..N/.N./N..');s(6,9,'NN');s(17,9,'NN')
