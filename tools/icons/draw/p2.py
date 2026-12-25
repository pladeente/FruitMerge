from kit import *
from hand import half
# The pun list, 2 of 3
I('fuse') # a slow fuse
p('1,22.6 3,20 15,19 17,15 17,9 22.8,9 22.8,16 20,21 17,22.6','jGgl','h')
l('18,9 17,5.6',1,'g');l('21.6,9 22,5.6',1,'g');s(16,4,'wk');s(21,4,'wk');s(20,13,'k');s(21,14,'k')
e(9.4,13.6,7.6,7,'KNne','o')
l('9.4,13.4 10.6,12 12,13.6 10.6,16 7.6,16 6,13.4 7.4,10 11,9.2 14.4,11.6',1,'k',o=0,c=1)
l('6,8 4.6,6',1.8,'n');star(4.6,4,3.9,1.8,'oya','d',n=4);s(4,3,'ww/ww')
I('gdig') # a gold digger: pearls, and the ring she dug up
half('''........kkkk ......kkssdd .....ksssddd ....kssddddd ...ksssddddd ...kssdkkddd ..kssdkwkddd ..kssdkkkdkA ..kshhdddkpp ..ksdddddddk ..kssddkrrkr ..kwsddddkrr ..kkwkdddddd ..kdkwkwkwkk ..kddkkkkkkw kkkkkkkkkkkk kppmkddkkkkk kppmknnnnkkk kppmknnnnkkk kppmknnnnnkk kkkknnnnnnkk knnnnNnnnnkk kNnnnnnnnnkk .kkkkkkkkkkk''',{'s':'D','A':'p','p':'m','n':'N','N':'K'})
s(7,15,'..kkkkkk../.kxwxxbbBk/..kxxbbBk./...kxbBk../...kkBkk../..kyyyYYk./.kyykkkYYk/.kyk...kYk/.kyykkkYYk'.replace('kyk...kYk','kykNNNkYk')) if 0 else s(8,15,'.kkkkkk./kxwxbbBk/.kxbbBk./..kbBk../.kyyYYk./kykNNkYk/kyykkYYk/.kyyYYk.')
I('cluster') # a bunch of bombs
L=[(6,9.4),(12,9),(18,9.4),(9,14.4),(15,14.4),(12,19.4)]
l('12,8 12,4 15,2.6',1.8,'nE')
for x,y in L:e(x,y,3.5,3.5,'0IDd','o');s(int(x)-2,int(y)-2,'s')
leaf(11,5,3,2.6,5);star(18.6,3.2,3.9,1.7,'oya','d',n=4);s(18,2,'ww/ww')
I('clean') # spring clean
l('12,1 12,6',2.6,'KNne')
for i in range(3):l([(8,6+i*2.6),(16,7.2+i*2.6)],1.9,'LuS')
p('8,14 16,14 17,16.6 7,16.6','HRrh','h');p('7,16 17,16 20.6,22.8 3.4,22.8','fYya','h')
for x,h in((7,4),(9,5),(12,5),(15,5),(17,4)):s(x,22-h+1,'/'.join('f'*h))
I('hardy') # a hardy plant, wrapped up for the frost
for q in(0,1):
    X=lambda x:23.99-x if q else x
    l([(X(8),12.4),(X(3.4),11.4),(X(3.2),5.6)],3.5,'jGgl')
p('7,18 7,6 8.6,3.4 15.4,3.4 17,6 17,18','jGgl','h')
for x,y in((9,6),(13,5),(3,6),(20,7),(3,9),(20,10),(9,14)):s(x,y,'c')
p('8.4,4 7.4,1.4 10,2.2 12,0.6 14,2.2 16.6,1.4 15.6,4','ZmpA','h')
pot(12,17,14,6)
b(6,9,12,3,'HRrh','h');b(13,11,4,7,'HRrh','h');s(8,9,'w/w/w');s(11,9,'w/w/w');s(16,9,'s/s');s(13,13,'wwws');s(13,15,'wwws');s(13,17,'rwrR')
I('alpha') # the alpha: a kitten in a lion's mane
blob('7,5,3.6 12,3.6,3.4 17,5,3.6 20,9,3.4 20.4,14,3.2 18,18.6,3.4 12,20,3.4 6,18.6,3.4 3.6,14,3.2 4,9,3.4 12,12,8','fMoO')
for t in('12,1 12,3','5,3 7,5.4','19,3 17,5.4','1.6,9 4,10','22.4,9 20,10','2,17 5,16','22,17 19,16','8,22 9.4,19','16,22 14.6,19'):l(t,1,'f',o=0)
for q in(0,1):
    for y,r in enumerate('.kk....  kpSk...  kppSkkk  kpSSSSS  kSSSSSS  kSwkSSS  kSkkSSS  kSkkSSm  kpSSSSS  kSSSSkS  .kSSSSk  .kkSSSS  ...kkkk'.split()):
        for x,c in enumerate(r):
            if c!='.':G[y+5][18-x if q else 5+x]=('u' if c=='S' and q and x<3+(y>8) else c)
s(15,10,'wk')
save('p2.json')
