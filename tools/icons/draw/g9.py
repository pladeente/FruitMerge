from kit import *
from kit import _in,_sh,math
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
e(12,14.6,4.6,4.2,'jGgl','d',on=1,o=0)
s(12,5,'N/N/N/N/N/N/N/N/N/N/N/N');s(8,10,'N../.N./..N');s(14,10,'..N/.N./N..');s(6,9,'NN');s(17,9,'NN')
# ---- the last six
# One Basket: a hot air balloon, all its eggs in the one basket
I('obask')
e(12,7.4,9.4,7,'HRrh');e(12,7.4,6,7,'fYya',on=1);e(12,7.4,2.4,7.2,'HRrh',on=1)
p('6.4,12 17.6,12 14.4,15.4 9.6,15.4','HRr','h',o=2)
l('8.4,14.6 8.4,18',1,'K',o=0);l('15.4,14.6 15.4,18',1,'K',o=0)
e(10.4,17.6,1.9,2.4,'CcCw');e(13.6,17.6,1.9,2.4,'XBbx')
p('6.8,18 17.2,18 16,23.2 8,23.2','NneE','h');b(7,18,10,1,'E','f',o=0)
for x,y in((9,20),(12,20),(15,20),(10,21),(13,21),(9,22),(12,22)):s(x,y,'N')
# Egg Hunt: a painted egg hidden in the grass
I('ehunt')
def egg(x,y):
    v=(y-11.6)/(10.8 if y<11.6 else 9.6);w=8.4 if y>11.6 else 8.4*(1-.12*((11.6-y)/10.8));return abs(v)<1 and abs(x-12)<=w*math.sqrt(1-v*v)
m=_in(egg);lay(m,_sh('o','ZmpA',m))
for x in range(24):
    y=9+(0,1,2,1)[x%4]
    if G[y][x] not in '.k':G[y][x]='w';G[y+1][x]='w' if G[y+1][x] not in '.k' else G[y+1][x]
for y,c in((5,'y'),(13,'t'),(14,'q')):
    for x in range(24):
        if G[y][x] not in '.k':G[y][x]=c
b(2,20,20,3,'jG','v')
for x,y,q in((1,12.6,2.4),(21.4,13,18.8),(5,14,6.4),(17.6,13.4,16.6),(9,16,9.6),(13.6,15.6,13)):p([(x,y),(q+2,23),(q-1.6,23)],'jGgl','h')
# Horse Chestnut: a conker in its split green case
I('hchest')
p('12,.6 14,3 17.4,1.6 18,4.8 21.8,5 20.8,8.6 23.4,11.4 21,14 22.4,17.8 18.8,18.6 17.6,22.4 14.2,20.8 12,23.4 9.6,20.8 6.2,22.4 5.2,18.6 1.6,17.8 3,14 .6,11.4 3.2,8.6 2.2,5 6,4.8 6.6,1.6 10,3','jGgl','o')
e(12,12,8,7.6,'Ccw','o',o=0,on=1)
e(12.2,12.4,6.4,6.2,'KHFMo')
p('8.4,8 12,6.4 15.6,8 14.6,9.6 9.6,9.6','neE','h',on=1,o=0)
s(8,11,'aa/a')
# Grenadine: a pomegranate cut open, its syrup dripping
I('grena')
p('9,4.4 8,.8 10.6,2.6 12,.6 13.4,2.6 16,.8 15,4.4','HRrh','h')
e(12,12,10.4,8.6,'HRrh');e(12,12.4,8.2,6.4,'Ccww',on=1)
for x,y in((6,9),(9,8),(12,8),(15,9),(5,12),(8,11),(11,11),(14,12),(17,12),(6,15),(9,14),(12,14),(15,15),(10,17),(13,17)):s(x,y,'hr/rR')
l('7,19 7,22.4',2.4,'HRr',o=2);l('12,20 12,21.4',2.4,'HRr',o=2);l('17,18.4 17,21.8',2.4,'HRr',o=2)
# On the Fence: a berry sat on a barbed wire fence
I('ofence')
b(2,10,5,13,'NneE','h');b(17,10,5,13,'NneE','h')
for y in(13,18):
    s(7,y-1,'kkkkkkkkkk/SuSuSuSuSu/kkkkkkkkkk');s(2,y,'wSSuL');s(17,y,'wSSuL')
    for x in((9,14) if y<15 else (8,12)):s(x-1,y-2,'.kk./kwSk/.uu./kSwk/.kk.')
cherry(4.6,6,4.2);l('5,2.6 7.6,.9',1,'g',o=2)
# Cheese Board: a mousetrap for a cheese board
I('cboard')
b(1,16,22,6,'KNne','v');b(1,16,22,2,'neE','h')
l('4,16 4,3.6 20,3.6 20,16',2,'LuSw')
p('6.6,15 17.4,6.6 18,15','fYya','h');e(14.6,10.4,1.4,1.4,'fY','f',o=0);e(11,13,1.1,1.1,'fY','f',o=0);e(16,13.2,1,1,'fY','f',o=0)
b(2,14,4,4,'LUuS','h');b(18,14,4,4,'LUuS','h');s(3,14,'k.k/k.k/k.k/k.k'.replace('.','S'));s(19,14,'kSk/kSk/kSk/kSk')
s(5,20,'NN');s(14,20,'NNN')
