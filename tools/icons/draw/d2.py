from kit import *
from kit import _in,_sh
# Batch 11, second part (26 Dec 2026)
I('wshop') # tools hung on the board over a bench
b(2,1,20,14,'nEe','v');s(3,2,'N');s(20,2,'N');s(3,12,'N');s(20,12,'N')
l('7,12 7,5',2,'HRr');b(4,3,6,3,'LUuS','h')
p('13.4,3 19.6,3 19.6,4.6 17.8,12.6 15.2,12.6 13.4,4.6','uSw','h') if 0 else None
e(16,5,3.2,3,'LUuSw');b(15,2,2,3,'e','f',0);s(14,2,'k..k/k..k/k..k');s(15,5,'kk')
b(15,8,3,5,'LUuS','h');s(16,11,'k')
b(1,14,22,3,'KNneE','v')
b(3,17,4,6,'KNne','h');b(17,17,4,6,'KNne','h');b(8,17,8,4,'KNn','v');s(11,18,'yy')
I('play') # a slide with cherries on the way down
b(1,8,2,15,'HRr','h');b(7,8,2,15,'HRr','h')
for y in(12,17):b(3,y,4,2,'fYy','v')
l('8,8.4 12,9.6 15.4,15 18,20.4 22.6,21',4.4,'XBbx',1,0,1)
b(1,6,9,3,'fYya','v')
l('15.4,9.6 17.4,5 19.6,11.6',1.1,'G',1,0,1);leaf(17.4,4.8,22,3.6,2.6,rib=0)
e(14,10.4,2.4,2.4,'HRrh');e(18.6,13.2,2.5,2.5,'HRrh')
I('blight') # an apple gone to stone from one side
apple(12,13.8,8.9,'HRrh',0)
m={(x,y) for x in range(24) for y in range(24) if G[y][x] not in 'k.' and x>=[12,12,13,13,11,11,12,14,14,12,11,11,13,13,11,12,13,13,12,12,11,11,12,12][y]}
f=_sh('o','0IDds',m)
for x,y in m:G[y][x]=f(x+.5,y+.5)
for y in range(24):
    L=[x for x in range(24) if (x,y) in m]
    if L:G[y][L[0]]='k'
s(16,9,'k/.k/kk/k');s(18,15,'kk/.k/..k');s(15,17,'k/.k')
l('12,8 12.6,2',2.2,'KNn')
I('jar_terra') # a flowering cactus on sand
p('5,6 19,6 22,9 22,20 20,22.6 4,22.6 2,20 2,9','bxw','h');b(6,5,12,2,'bxw','h',0);b(5,1,14,4,'Ttq','h')
l('12,19 12,11.4',4.6,'jGgl')
l('10,15.6 6.6,15.6 6.4,11.6',2.6,'jGgl',2,0,1);l('14,14.6 17.4,14.6 17.6,10.6',2.6,'jGg',2,0,1)
for x,y in((11,11),(13,13),(11,15),(13,17)):G[y][x]='l' if x==11 else 'j'
bloom(12,7.6,2.4,'ZmpA') if 0 else None
for x,y in[(x,y) for x in range(24) for y in range(24) if G[y][x] in 'bxw' and any(0<=x+u<24 and 0<=y+v<24 and G[y+v][x+u] in 'jGgl' for u,v in((1,0),(-1,0),(0,1),(0,-1)))]:G[y][x]='k'
p('8.6,6.6 10.4,7.4 12,6 13.6,7.4 15.4,6.6 14.6,10 9.4,10','ZmpA','d')
b(3,18,18,4,'neE','v');s(4,20,'n..n');s(16,20,'n.n')
save('d2.json')
