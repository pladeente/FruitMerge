from kit import *
# 30 Dec, batch 5 of the user's 64 ideas (DESIGN.md "Batch 5 of the 64 ideas"). Puns only where the name gives one: Odd Couple is two hats that do not match, Low Profile hides under a cardboard box
# Herbarium: a pressed flower in an old open book
I('herb')
p('1.4,6 11.6,8 22.6,6 22.6,20.6 11.8,23 1.4,20.6','HRr','h')
p('2.6,3.4 7,2.4 11.8,5 11.8,20.8 7,18.8 2.6,19.4','nCcw','h');p('12,5 16.8,2.4 21.4,3.4 21.4,19.4 16.8,18.8 12,20.8','nCcc','h')
s(6,8,'..g/..g/..g/.gg/..g/..g/..j');s(4,11,'gl/.g');s(8,13,'.lg/.g');
for x,y in((7,4),(5,6),(9,6),(6,8),(8,8)):s(x,y,'mp/mm')
s(7,6,'YY/YY')
s(16,6,'..gl/.gll/ggl./gjg./.j../j...');s(14,14,'nnnnnn/....../nnnn')
# Odd Couple: a top hat and a bobble cap
I('couple')
p('1,18.4 23,18.4 23,21 20.6,23.2 3.4,23.2 1,21','WVPv','h')
p('5.4,9 18.6,9 18,19.6 6,19.6','WVPv','h');b(6,15,12,3,'fYya','h',o=0)
p('5.4,8.4 6.6,4.4 9.6,2.4 14.4,2.4 17.4,4.4 18.6,8.4','HRrh','h');s(9,4,'R/R/R/R');s(12,3,'R/R/R/R/R');s(15,4,'R/R/R/R')
b(4,8,16,4,'dsww','h');s(5,9,'d.d.d.d.d.d.d./.d.d.d.d.d.d.d')
e(12,2.6,2.6,2.4,'dsww')
# Parasitic: a tick that has had enough
I('para')
for a in('9,17 4,17.4 1.8,22.4','11,18 8,20 7.4,23','14.6,18 15.4,20.4 14.6,23','17,16.6 20.4,18.6 21,22.8'):l(a,1.5,'KNn')
e(9.8,10,9,8.6,'HRrhi');s(6,4,'www/ww');s(8,7,'R/R/R/R/R/R/R');s(12,7,'R/R/R/R/R/R')
e(18,13.4,4,3.8,'KNne');p('20.6,14.6 23.4,16.4 21.4,17.6 19.6,16.6','eE','h')
e(18.4,11.6,2,2.2,'ww');s(18,11,'kk/kk')
# Breeder's Licence: the card, a photo on it, stamped
I('breeder')
p('1,1.4 23,1.4 23,18.6 1,18.6','nCcw','d');b(2,3,20,3,'XBb','h',o=0)
b(3,8,8,8,'bx','h');e(7,12.4,2.9,2.8,'MoOa');s(6,8,'jgl/.j')
for x,y,c in((13,8,'HRr'),(18,8,'MoO'),(13,13,'jgG')):e(x+1.5,y+1.5,2,2,c)
p('14.4,18.6 18,19.6 17,23.6 15.6,22.4 13.6,23.2','XBb','h');p('18.6,19.6 22,18.6 23,23.2 21,22.4 19.8,23.6','XBb','h')
e(18.4,16.4,4.4,4.4,'fYya');s(17,15,'.F./FaF/.F.')
# Practice Makes Perfect: a tally on the blackboard
I('practice')
l('6,17 3.6,22.6',2,'Nne');l('18,17 20.4,22.6',2,'Nne')
b(1,2,22,17,'NneE','h');b(3,4,18,12,'Jj','d',on=1,o=0)
for x in(6,9,12,15):b(x,6,1,8,'w','f',o=0)
s(4,12,'aa/a');s(6,11,'aa');s(8,10,'aa');s(10,9,'aa');s(12,8,'aa');s(14,7,'aa');s(16,6,'aa')
b(3,17,18,2,'neE','h',o=0);s(5,16,'www');s(15,16,'rrr')
# Elbow Grease: a rubber glove on a spanner, sleeve rolled up
I('elbow')
p('4,1.4 6.6,1 6.6,5 9.6,5 9.6,1 12.2,1.4 13.6,5 12,8.8 10.4,9.8 10.4,22.6 5.8,22.6 5.8,9.8 4.2,8.8 2.6,5','LUuSw','h')
p('14,15 19.4,13.6 23.2,18 23.2,23.2 17,23.2','XBbx','d');p('13,14.6 16,11.8 20.2,15.4 17,19.4','Bbx','d')
p('10.6,10.4 15,11 17,14.4 14.6,18.4 11,18.4','fYya','d')
for y in(10,12,14,16):b(3,y,9,3,'fYya','h')
# Window Shopping: a shop window, a cake in it
I('window')
b(2,8,20,15,'WVPv','h');b(4,9,16,11,'Bbx','d',on=1,o=0);s(5,11,'...w/..w/.w/w')
b(6,18,12,2,'nCcc','h');b(8,14,8,4,'ZmpA','h');s(9,15,'a.a.a.');b(10,11,4,3,'nCcw','h');s(11,9,'kk/rh')
for i in range(5):p(f'{1+i*4.4},4 {5.4+i*4.4},4 {5.4+i*4.4},8.6 {3.2+i*4.4},10.4 {1+i*4.4},8.6','HRrh' if i%2==0 else 'Ccww','v')
b(1,1,22,3,'fYya','h')
# Beckoning Cat: the lucky cat, its paw up
I('beckon')
p('4.6,23.2 4,17 7,13.6 15.4,13.6 18.4,17 17.8,23.2','fYya','h')
l('16.4,16.4 19.6,11.4 19.8,6',3.6,'fYya');e(20,5,2.9,2.9,'fYya');s(19,5,'f.f')
p('3.4,7.6 3.6,.8 8.6,3.6','fYya','h');p('13.4,3.6 17.6,.8 17.8,7.6','fYya','h');s(5,3,'m/mm');s(15,3,'.m/mm')
e(10.6,8.4,7.6,6,'fYya')
s(5,7,'.kk./k..k');s(12,7,'.kk./k..k');s(9,9,'.mm./.kk./k..k')
p('5,13.6 16.2,13.6 16,16 5.2,16','HRrh','h');e(10.6,16,1.9,1.9,'uSw')
e(10.8,20.2,2.8,3.4,'Yya');s(10,18,'RR/../RR/../RR');e(6.4,22,2.8,1.8,'fYya');e(15.4,22,2.8,1.8,'fYya')
# Shopping List: ticked off
I('slist')
b(3,3,18,20,'KNne','h');b(5,5,14,17,'nCcw','h',on=0)
b(8,1,8,4,'LUuS','h');
for y in(7,12,17):
    s(7,y,'....g/g..g/.gg');b(13,y+1,4,1,'d','f',o=0)
s(16,20,'.nn/nn')
# Low Profile: something is hiding under this box
I('lowp')
p('1,7 5,2 22.8,2 19,7','neE','h');p('19,7 23,2 23,18 19,22.8','KNn','v')
b(1,7,18,16,'NneE','h');b(13,7,3,16,'eEc','h',o=0)
b(3,11,9,6,'kk','f');s(4,12,'www.www/wwk.wwk/wwk.wwk/www.www')
s(14,18,'.N.N/NNNN/.N.N')