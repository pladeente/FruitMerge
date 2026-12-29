from kit import *
# 29 Dec, the first four charms for the variants (task "Build the 16"): each is the shape its splash plays in the jar (splash.js)
def full(t):s(0,0,t.strip('\n').replace('\n','/'))
# Smash Hit: a red mallet coming down on glass, two splinters flying
I('smash')
p('12,8 23,18.4 20.4,21 10,10.6','KNnE','d')
p('9,1 16,8 8,16 1,9',RED,'d')
p('11.4,3.4 13.6,5.6 5.6,13.6 3.4,11.4','R','f',on=1)
p('10,2 11.8,3.8 3.8,11.8 2,10',RED,'d',on=1)
for a in((9.2,1.4),(12.4,4.6)):
    x,y=a;p(f'{x},{y} {x+2.1},{y+2.1} {x+2.1-8.2},{y+2.1+8.2} {x-8.2},{y+8.2}','Yya','d',on=1)
p('1.2,16.4 6.8,19.4 3.2,23','Bbxw','d')
p('9,18 14,17.4 12,23','Bbxw','d')
# High Flyer: a balloon with wings
I('flyer')
full('''
........kkkkkkkk........
.kk...kkihhhrrrrkk...kk.
kwwk.kiihhrrrrrrrrk.kwSk
kwwwkkihwwrrrrrrrrkkwwSk
kwwwwkhhwwrrrrrrrRkwwwSk
kSwwwkhhwrrrrrrrrRkwwwsk
.kwwwkhrrrrrrrrrRRkwwSk.
.kSwwkrrrrrrrrrrRRkwwsk.
..kwwkrrrrrrrrrRRRkwSk..
..kSwwkrrrrrrrRRRkwSsk..
...kSwkrrrrrrRRRRkSsk...
....kkSkrrrRRRRRkskk....
......kkkrRRRRHkkk......
.........kRRRHk.........
..........kRHk..........
.........kkrRkk.........
.........krRRHk.........
..........kkkk..........
..........kck...........
.........kck............
.........kck............
..........kck...........
..........kck...........
...........k............''')
# Double Bubble: a big gum bubble and a second one blown out of it, thin skin, light coming through
def bub(x,y,r):
    e(x,y,r,r,'ZmpA')
    e(x+.4,y+.5,r-1.7,r-1.7,'pA','d',on=1)
I('dbub')
bub(17.2,6.6,5.6)
bub(9,14.6,7.8)
s(3,10,'..ww/.ww./ww../w...')
s(12,20,'.w/w.')
s(14,3,'ww/w.')
# Cactus Garden: a bowl with a tall cactus and a round one in flower
I('cactus')
l('7.6,16 7.6,3',4.4,'JGgl')
l('3,6.6 3,10.6 6,10.6',2.2,'JGgl',o=2)
l('12,4.8 12,8 9.6,8',2,'JGgl',o=2)
e(17,13,4.6,4.6,'JGgl')
s(15,5,'.kkk./kpmpk/kmymk/kpmpk/.kkk.')
s(7,4,'w');s(7,8,'w');s(8,12,'w');s(15,12,'w');s(18,11,'w');s(17,14,'w');s(20,13,'w')
b(2,16,20,3,'MoOa','b')
p('3.4,19 20.6,19 18.6,23 5.4,23','fMoO','h')
