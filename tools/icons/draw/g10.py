from kit import *
from kit import _in,_sh,math
# 30 Dec, batch 6 of the user's ideas (DESIGN.md "Batch 6 of the 64 ideas"), first five
# Rainy Day Fund: an umbrella kept over the savings
I('rainy')
l('12,9 12,17',1.8,'NnE')
for x,ys in((5.4,(20.4,17.6)),(18.6,(20.4,)),(12,(20.4,17.6,14.8))):
    for y in ys:b(int(x-3.4),int(y),7,3,'fYya','b');b(int(x-3.4)+1,int(y),4,1,'a','f',on=1,o=0)
D='1,11.4 1.8,7 5.6,3.2 12,1.4 18.4,3.2 22.2,7 23,11.4 20,10 17,11.6 14.6,10 9.4,10 7,11.6 4,10'
p(D,'XBbx','h')
p('12,1.4 15.4,5 16.6,11.6 14.6,10 9.4,10 7.4,11.6 8.6,5','sSww','h',on=1,o=0)
p('18.4,3.2 22.2,7 23,11.4 20.4,10 20,7','DdsS','h',on=1,o=0);p('5.6,3.2 1.8,7 1,11.4 3.6,10 4,7','Sww','h',on=1,o=0)
s(11,0,'kk/NE')
# Antiques Fair: a porcelain vase with its price tag
I('antique')
p('6.6,1 14.6,1 14,3.4 12.8,5 13,7.4 17.2,10.4 18.4,14.4 17,18.8 14.2,21 14.6,23 6.6,23 7,21 4.2,18.8 2.8,14.4 4,10.4 8.2,7.4 8.4,5 7.2,3.4','xSww','o')
b(7,2,7,1,'B','f',on=1,o=0);b(2,9,17,1,'B','f',on=1,o=0);b(2,19,17,1,'B','f',on=1,o=0)
s(4,11,'..BB.BB/.BbbBbbB/.BbBbBbB/..BbbbB/...BbB/....B')
l('12.4,5.6 17,8 18,12',1,'n',o=0)
p('14,14.6 17,11.4 19.6,11.4 22.6,14.6 22.6,22 14,22','NEcCw','h');s(17,13,'kk');s(16,16,'nnnnn/...../nnn../...../nnnn')
# First Pancake: it missed the pan and hangs over the side
I('pancake')
l('17,16 21.6,21.4',3.4,'KNne')
e(13.6,9.6,9.4,9,'IDds');e(13.6,9.6,7.2,6.8,'0I','v',on=1)
P=[(1.6,14.4),(2.6,10.8),(6,8.8),(9.8,9),(12.8,11),(14,14.4),(12.8,18.4),(13,21),(10.8,21.2),(8.6,21.2),(6.6,22.8),(4.8,21.4),(3,19)]
p(P,'NfnO','d')
p([(7.8+(x-7.8)*.76,15+(y-15)*.76) for x,y in P],'OEa','d',on=1,o=0)
p('4.4,13.6 8,11.2 11.4,14 7.4,16.8','f','f',on=1,o=0);p('5.4,13.6 8,11.9 10.4,14 7.6,15.8','YyaC','d',on=1,o=0)
s(5,18,'n');s(9,18,'n.n')
# Lemonade: a full jug, ice and a slice of lemon
I('lemonade')
p('16,5.6 22.6,5.6 22.6,17.4 16,17.4 16,14.6 19.6,14.6 19.6,8.4 16,8.4','XBbx','h')
p('1.4,1.6 5,3.4 17,3.4 16.6,9 17.8,20 16.4,22.8 4.6,22.8 3.2,20 4.4,9','Bbxw','h')
p('5,8 16,8 17,20 15.6,22 5.4,22 4,20','MYyya','h',on=1,o=0)
s(5,7,'aaaaaaaaaaa')
e(10.5,14.5,5.4,5.4,'Y','f',on=1,o=0);s(6,10,'..aaaaa../.ayyayya./aayyayyaa/ayaayaaya/ayyyayyya/ayaayaaya/aayyayyaa/.ayyayya./..aaaaa..')
s(4,9,'w/w/w')
# Golden Delicious: a golden apple with a bite out of it
I('gdel')
p('12,6 14.6,4.6 18.6,4.8 21.8,7.6 22.2,12.4 20,18.2 16.4,22 14,22.2 12,21.2 10,22.2 7.6,22 4,18.2 1.8,12.4 2.2,7.6 5.4,4.8 9.4,4.6','FfYya','o')
for y in range(24):
    for x in range(24):
        d=min(math.hypot(x+.5-21,y+.5-8.8)-3.7,math.hypot(x+.5-20.8,y+.5-14)-3.4)
        if d<0:G[y][x]='.'
        elif d<1.6 and G[y][x] not in '.k':G[y][x]='C' if d>.8 else 'c'
l('12,7 11.4,1.4',1.8,'KN')
p('12.6,4 14,1.2 18.4,.8 16.6,3.8','jGgl','d')
# ---- the last five
# Technically a Berry: a blueberry, cut open, is an orange
I('techb')
e(12,13,10.4,9.8,'WzXBb')
e(12,14.4,7.8,7.2,'c','f',on=1,o=0);e(12,14.4,6.8,6.2,'O','f',on=1,o=0)
for a in range(0,360,45):
    x,y=12+7*math.cos(math.radians(a+22)),14.4+6.4*math.sin(math.radians(a+22));l([(12,14.4),(x,y)],1,'c',on=1,o=0)
e(12,14.4,1.4,1.3,'c','f',on=1,o=0)
p('6.4,1.4 9,3.4 12,.8 15,3.4 17.6,1.4 17,6 12,7.4 7,6','WzXB','d')
s(4,8,'.w/w./w.')
# Underdog: the smallest fruit on the top step
I('under')
b(1,16,8,7,'XBbx','h');b(1,16,8,1,'x','f',on=1,o=0);b(15,18,8,5,'nMoO','h');b(15,18,8,1,'a','f',on=1,o=0);b(7,12,10,11,'HRrh','h')
b(8,12,8,2,'Yya','h',on=1,o=0)
s(9,16,'..y/yyyyy/.yyy/.y.y')
cherry(12,8.4,3.4);l('12,5.4 14.6,1.4',1.4,'gl')
# Stepladder: a cherry half way up
I('ladder')
l('16,3 21.4,22',2,'LuS');l('8,3 2.6,22',2,'LuS')
for y,w in((19,8),(15,7.2),(11,6.4),(7,5.6)):b(int(12-w),y,int(w*2),2,'fMoO','h')
l('8.4,4 4.8,22.4',2.6,'nMoO');l('15.6,4 19.2,22.4',2.6,'nMoO')
b(6,1,12,4,'LuSw','h')
# Upside-Down Cake: stand and all
I('cake')
b(10,3,4,5,'LUuSw','h');p('5,1 19,1 17,3.4 7,3.4','LUuSw','h')
p('3,7 21,7 23,10 1,10','LUuSw','h')
p('3,10 21,10 21,18.6 3,18.6','NneE','h')
b(3,13,18,1,'w','f',on=1,o=0)
b(3,15,18,4,'fYya','h',on=1,o=0);s(3,14,'YYY..YYYY..YYYY..Y')
for x in(6.4,12,17.6):e(x,20,2.4,2.6,'HRrh')
# Musical Chairs: the note got the seat
I('chairs')
b(4,17,3,6,'KNne','h');b(16,17,3,6,'KNne','h')
b(3,3,3,13,'KNne','h')
b(3,15,17,3,'NneE','v');b(4,12,15,4,'HRrh','v')
e(10,9,3.2,2.5,'fYya','o',rot=-20);l('12.2,9 12.2,1.6',1.8,'fYy');p('12.6,.8 17,3.4 19,7 17.6,9.4 16,6.4 12.6,5','fYya','h')
