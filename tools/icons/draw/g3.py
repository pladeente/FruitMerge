from kit import *
# 29 Dec, the first four charms for the variants (task "Build the 16"): each is the shape its splash plays in the jar (splash.js)
def full(t):s(0,0,t.strip('\n').replace('\n','/'))
# Smash Hit: a red mallet coming down on glass, splinters flying
I('smash')
p('12.4,9.4 23,19.4 20.4,22 9.8,12','KNnE','d')
p('8.6,.8 16.2,8.4 8.4,16.2 .8,8.6','HRrh','d')
p('8.6,.8 10.4,2.6 2.6,10.4 .8,8.6','nEcw','d',on=1)
p('14.4,6.6 16.2,8.4 8.4,16.2 6.6,14.4','nEc','d',on=1)
s(0,15,'kk....../kwkk..../kxwbkk../.kxbbbkk/.kxbBkk./..kBk.../..kk....')
s(9,17,'....kk/..kkwk/kkwxbk/kxbBk./.kkBk./...k..')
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
    e(x+.4,y+.4,r-1.9,r-1.9,'mpA','d',on=1)
I('dbub')
bub(17,6.8,5.7)
bub(9,14.6,7.8)
s(3,10,'..www/.ww../ww.../w....')
s(12,18,'..w/.w./w..')
s(13,4,'.ww/ww./w..')
# Cactus Garden: a bowl with a tall cactus and a round one in flower
I('cactus')
l('7.6,16 7.6,3',4.4,'JGgl')
l('3,6.6 3,10.6 6,10.6',2.2,'JGgl',o=2)
l('12,4.8 12,8 9.6,8',2,'JGgl',o=2)
e(17,13,4.6,4.6,'JGgl')
s(14,3,'..kkk../.kApAk./kApmppk/kpmympk/kppmpZk/.kpZmk./..kkk..')
s(7,4,'w');s(7,8,'w');s(8,12,'w');s(15,12,'w');s(18,11,'w');s(17,14,'w');s(20,13,'w')
b(2,16,20,3,'MoOa','b')
p('3.4,19 20.6,19 18.6,23 5.4,23','fMoO','h')
