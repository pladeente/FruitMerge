from kit import *
from kit import _in,_sh,seal
I('sleight') # the first one, the cherry tucked under the lifted cup (the user)
p('2.6,8.4 11,8.4 13,22.4 .8,22.4','HRrh','h');b(2,20,11,3,'fYya','h');s(4,8,'HHHHHH');e(17.6,19.6,3.7,3.4,'HRrhi');s(16,18,'w')
p('13.4,1.4 22.4,4 20.6,17 9.6,13.6','HRrh','d');l('10,13.4 20.4,16.8',2.2,'fYya')
I('shatter') # a rock hatches a fruit, half the shell still on its head
rows('''
........kkkkkkk.........
......kkssssddkkk.......
.....kssssdddddDDk......
....ksswwddddddDDDk.....
....kssddddddddDDDk.....
....ksdddddddddDDDk.kkk.
....kddkdddkdddkDDkkgllk
.....kkrkdkrkdkrkkkggggk
.....khirkrrrkrrrRkGGGk.
.....khiirrrrrrrrRRkkk..
.....khirrrrrrrrrRRk....
.....khrrrrrrrrrrRRk....
..kk.krrrrrrrrrrRRRk.kk.
.kskkkrrrkrrrkrrRRkkkDk.
.kssdkrrkdkrkdkRRkDDDDk.
.kssddkkdddkdddkkDDDDIk.
.kswwddddddddddddDDDIIk.
.kswdddddddddddddDDDIIk.
.kssdddddddddddddDDDIIk.
..ksddddddddddddDDDIIk..
..kddddddddddddDDDDIIk..
...kkdddddddddDDDDIkk...
.....kkkkDDDDDIkkkk.....
.........kkkkkk.........
''')
I('bowls')   # a pet bowl with a melon far too big for it
p('5,15 19,15 21,22.8 3,22.8','zXB','h')
e(12,9.6,10.6,8.8,'jGgl')
for t in('6.4,3 3.6,10 6,16.6','10.4,1.4 9,10 10.4,18','15.4,1.6 16,10 14.6,18','19,4 20.6,10 18.6,16'):l(t,1.6,'j',on=1,c=1)
s(11,19,'w....w/wwwwww/w....w'.replace('....','wwww') if 0 else 'ww..ww')if 0 else None
b(5,16,14,3,'XBb','h');s(9,20,'w....w/.wwww./w....w')
I('whistle') # a green whistle with the caterpillar's feelers
l('12.6,8 10.4,2.8',1.4,'jG');l('17.4,8 19.6,2.8',1.4,'jG');e(10,2.6,2,2,'HRrh');e(20,2.6,2,2,'HRrh')
b(1,7,13,6,'jGgl','v');e(15,15,8,7.8,'jGgl');p('2,8 14,8 14,12 2,12','gl','v',0);p('8,6.6 13.4,6.6 10.6,11 8,11','0','f')
e(15.4,15.6,3.4,3.3,'0','f');e(15.8,16.2,2.2,2.1,'oOa','o',0);s(3,8,'ww')
I('mulch')   # a spade in rich soil and the worm that lives in it
b(17,7,3,12,'NnE','h')
s(14,0,'.kkkkkkk./khhrrrrRk/khkkkkkRk/khk...kRk/khrk.krRk/.khrkrRk./..khrRk../..kkkkk..')
p('1,23 3.4,17 7.6,12.6 12,11.6 17,13 20.6,17.4 23,23','KNne','d')
l('5.8,15 5.4,9.4 8.4,6.4 11,8.8',3.4,'ZmpA',c=1);s(10,7,'k')
s(13,15,'EE/.E');s(6,19,'EE');s(16,19,'YY');s(10,18,'gg/.g')
I('trade')   # a rusty old banger, coughing smoke
p('8,11 10.4,4.4 18.4,4.4 21,11','XBbx','d');p('10.4,10.4 11.6,6.2 13.6,6.2 13.6,10.4','x','f',0);p('15.4,10.4 15.4,6.2 17.4,6.2 18.8,10.4','x','f',0)
p('5,12 7.4,10.4 21.4,10.4 23,13 23,18.6 5,18.6','XBbx','v')
for x in(9.4,18.6):e(x,18.8,3.2,3.2,'0ID','d');e(x,18.8,1.3,1.3,'S','f',0)
s(20,13,'yy/yy');s(5,13,'rr');s(12,14,'fff/ffff/.ff');s(19,10,'f')if 0 else None;s(7,14,'ff')
e(3,17.4,2.2,2.1,'dsS');e(2.4,12.4,1.6,1.5,'dsS')
save('redo2.json')
