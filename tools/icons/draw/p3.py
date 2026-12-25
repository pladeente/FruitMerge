from kit import *
from hand import half
# The pun list, 3 of 3
def shoe(x,y,r,f=1):p([(x-1.6,y-3),(x+1.4,y-3),(x+1.8,y-1.6),(x+4.4*f,y-.4),(x+4.4*f,y+1.6),(x-1.8,y+1.6)],r,'h')
I('phil') # a philosopher, of stone: laurel and sandals
l('8.4,15 8.4,20',2,'nE');l('15.4,15 15.4,20',2,'nE')
for x in(5,13):b(x,20,6,2,'nE','h');s(x,21,'NNNNNN');s(x+2,18,'NN')
p('3.4,15 4,9 7,5 12,4 17,5 20.4,9 21,15 18,17 6,17','LDds' if 0 else 'IDds','f')
p('4,9 7,5 12,4 17,5 14,9 8,10.6','s','f',0);p('3.4,15 4,9 8,10.6 9,16.9 6,16.9','d','f',0);p('8,10.6 14,9 16,14 14.6,16.9 9,16.9','D','f',0) if 0 else p('8,10.6 14,9 16,14 14.6,16.9 9,16.9','d','f',0);p('14,9 17,5 20.4,9 21,15 18,16.9 14.6,16.9 16,14','D','f',0)
p('18,16.9 21,15 20.6,12 17.6,14.4 15,16.9','I','f',0);l('8.4,11 9.4,14 8.6,16',1,'D',o=0);l('8.4,10.6 13.6,9.2',1,'w',o=0)
s(11,13,'DD/.D')
for a in((5,13.4,1.6,9.4,3.6),(4.6,10.6,3.4,5.4,3.6),(6.6,7.6,8.6,2.4,3.6),(19,13.4,22.4,9.4,3.6),(19.4,10.6,20.6,5.4,3.6),(17.4,7.6,15.4,2.4,3.6)):leaf(*a)
I('sharp') # William Tell's apple
b(4,13,3,2,'nE','v');p('.8,10 4.6,10 6,13 6,15 4.6,18 .8,18 3,14','bbx' if 0 else 'XBbx','v');s(3,13,'EEE/nnn')
apple(12.4,14.8,6.4);leaf(12.8,8,18,2.4,4.4)
b(18,13,2,2,'nE','v');p('19,9.6 23.4,14 19,18.4','LUuS','v')
I('fondue') # a cherry going for a swim
p('2,14 22,14 20.6,19 17,21.6 7,21.6 3.4,19','XBbx','h');b(6,21,12,2,'IDd','h')
e(12,14,10.6,3,'Yya','v');s(4,16,'yyy');s(5,17,'yy/yy/yY');s(8,17,'yy');s(14,17,'yyyy/yyY/yY')
l('12.4,4 13.6,1.4',1.2,'jG');leaf(13.6,2,19.6,2,3,rib=0)
cherry(12,7,4.8)
e(12,11.4,7.6,2.6,'w','f');s(5,10,'rr/rr/rr');s(17,10,'rr/rR/RR');s(10,11,'rrrr/rrrr/RRRR');s(7,13,'sss');s(14,13,'sss')
I('allin') # the piggy bank goes all in
for x,y,a,c in((2,20,'r','R'),(4,17,'b','B'),(3,14,'g','G')):b(x,y,17,2,a,'f');s(x,y,f'w{a}{a}{a}ww{a}{a}{a}{a}ww{a}{a}{c}{c}s');s(x,y+1,f's{a}{a}{a}ss{a}{a}{a}{c}ss{c}{c}{c}{c}d')
s(3,0,'''.....kkkkkk......./....kkaYYYkk.kkk../..kkAAkkkkppkAmk../.kAAwppppppppkpmk./kkAwpppppppppppkk./kmAppppppppkwpkAmk/kkAppppppppkkpkpZk/.kApppppppppppkAmk/.kppppppppppppmkk./.kmppppppppppmmk../..kmmmmmmmmmmmk.../...kApmkkkApmk..../...kpmmkkkpmmk..../...kkkkkkkkkkk....''')
I('scrub') # bath night
l('6.4,4 7.4,1.6 9.6,1.4',1.2,'jG');cherry(6.6,7,3.8)
straw(17,8,4.2);s(14,3,'...kk../.kkgGkk/kgggGGk/.kgkGk.')
e(12,3.4,1.7,1.7,'xw')
p('3,13 21,13 20,18.6 17,21 7,21 4,18.6','XBbx','h')
b(5,20,3,3,'fYya','h');b(16,20,3,3,'fYya','h')
b(1,14,22,2,'usSw','h')
for x,y,r in((3,12.4,2),(20.8,12.4,2),(7,12,2.4),(16.6,12,2.4),(11.8,11,3)):e(x,y,r,r,'xw','o')
s(8,17,'ww/w')
I('can') # two more drops
l('19,9 22,9.6 22,16 19,17.6',2,'jG',c=1)
l('12,17 9,14 5,6',2.6,'jGgl');p('1.4,6.6 6,2.6 8,5 3.6,9','fYya','d')
p('10,8 19,8 20.6,21 8.6,21','jGgl','h');l('11,7 12,2.4 17,2.4 18.4,7',2,'Ggl',c=1);b(9,7,11,2,'Ggl','h')
b(8,20,13,2,'jGgl','h');s(10,12,'yyyyyyyyyY');s(10,13,'YYYYYYYYYf')
for y in(12,18):s(1,y-1,'.kk./kxbk/kbbk/kbBk/.kk.')
I('marathon') # 42 km
l('9,16 6.4,18.6',1.8,'nE');l('15,16 17,19.6',1.8,'nE')
p('3,15.6 7,16.6 7.4,19.4 4.6,22.8 1.2,20.4','HRrh','d');p('15,18.6 18.4,18.6 22.8,20.6 22.8,22.8 15,22.8','HRrh','h');s(15,22,'wwwwwww')
e(12,10,9,7.8,'fMoO','o');leaf(12,2.6,17.6,1.2,3,rib=0)
s(5,5,'wwwwwwwwwwssss/rrrrrrrrrrrRRR')
b(8,8,9,7,'w','f',0);s(8,14,'sssssssss');s(16,8,'s/s/s/s/s/s')
s(9,9,'k.k.kkk/k.k...k/kkk.kkk/..k.k../..k.kkk')
save('p3.json')
