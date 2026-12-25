from kit import *
from hand import half
# Puns, batch 2, 4 of 4
I('citblast') # a lemon that blasts off
p('9,16 15,16 14.6,19 12,23 9.4,19','RoyY'[:0]+'oya','v');p('5,10 9,10 9,18 3.4,18.6 3.4,14','HRrh','h');p('19,10 15,10 15,18 20.6,18.6 20.6,14','HRrh','h')
p('12,.6 13.4,3 16.6,6 17.4,10.6 15.6,15 12,17.4 8.4,15 6.6,10.6 7.4,6 10.6,3','fYya','o')
e(12,9,2.7,2.7,'XBbx','o');s(4,20,'k')if 0 else None
s(9,14,'f.f') if 0 else None
I('aval') # an avo-lanche
p('1,9 23,19 23,22.8 1,22.8','usSw'[::1],'d')
e(4,7.6,2.2,2.2,'usSw');e(21,12,2,2,'usSw')
p('12.4,1.4 15.6,2 17,6 19,10.4 17.4,15.4 13,17.4 8.4,15.6 6.6,11 8.4,6.4 10,2.6','jGG','o');p('12.6,3 14.6,3.4 15.8,7 17.4,10.8 16.2,14.4 13,16 9.6,14.6 8.2,11 9.8,7 11,3.8','gla','o',0)
e(12.8,11.2,3,3,'KNne','o')
l('5,12.4 6,14.4 20,20.4',1.7,'HRr')
I('gfin') # a grand finale
star(5,5,4.6,1.5,'HRrh','f',n=8,o=0) if 0 else None
for x,y,c,q in((5,5,'r','h'),(12,3,'y','a'),(18.6,6,'b','x')):
    x,y=int(x),int(y)
    s(x-3,y-3,f'...{c}.../.{c}.{c}.{c}./..{q}{q}{q}../{c}{c}{q}w{q}{c}{c}/..{q}{q}{q}../.{c}.{c}.{c}./...{c}...') if y>3 else s(x-3,0,f'...{c}.../.{c}.{c}.{c}./..{q}{q}{q}../{c}{c}{q}w{q}{c}{c}/..{q}{q}{q}../.{c}.{c}.{c}./...{c}...')
b(3,18,2,5,'0I','h');b(19,18,2,5,'0I','h');b(11,18,2,4,'0I','h')
b(1,12,22,6,'0ID','h');b(2,14,14,3,'w','f',0)
for x in(4,6,10,12,14):s(x,14,'k/k')
s(2,16,'s'*14)
I('amph') # an amphibian theatre
half('''kkkkkkkkkkkk krRrrRrrRrrR kRrrRrrRrrRr kkRkkRkkRkkR krRrkkkk0000 krRrkgllkk00 krrRkgwwkgkk kRrRkgkkkggg krRkkggggggg krRkgggggggg kRrkgkgggggg krRkgGkkkkkk krRkkgGGGGGG krk00kkgllll krk0kkggcccc krk0kgggcccc krk0kGgkcccc krk0kGgkcccc krkkkGgkcccc kkkgggGkkkkk kEEkkkkkEEEE knnnnnnnnnnn kNNNNNNNNNNN kkkkkkkkkkkk''',{'g':'G','G':'j','r':'R','R':'H','l':'g'},17)
I('sk_juice') # juice, boxing
l('12,5 12,2 15.6,2',1.8,'HRr')
l('9,15 4.6,12',2.4,'MoO');l('15,15 19.4,11',2.4,'MoO')
p('8,5 16,5 17,8 17,20 7,20 7,8','MoOa','h');b(7,8,10,1,'M','f',0);e(12,13.4,3.4,3.4,'w','f',0);e(12,13.6,2.4,2.4,'fMoO','o',0);s(12,10,'gG')
b(8,20,3,3,'KNn','h');b(13,20,3,3,'KNn','h')
e(3.8,9.4,3.2,3.6,'HRrh');e(20,7.4,3.2,3.6,'HRrh');s(2,13,'www') if 0 else None
b(3,13,3,1,'w','f');b(18,11,3,1,'w','f')
save('q4.json')
