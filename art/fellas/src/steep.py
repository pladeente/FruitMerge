from kit import *
P=dict(f='#fff1d2',g='#e4c89c',h='#ac8468',p='#5a2830',q='#8e4a28',r='#c07a34',s='#d9a878',t='#e0404a',u='#8e1f48',x='#ff9a7c')
CX,GY=15.5,25;NAME='steep';SIZE=(40,40);HOLD=[(0,8),(1,1),(0,5),(2,8),(0,4),(3,4),(4,10),(3,1)]
TAG=['.xxt.','xt.tu','ttttu','ttttu','tttuu','uuuuu']
def string(f,pts):
    for x,y in pts: f.m[x,y]=f.P['f']
def path(*p):
    o=[]
    for (a,b),(c,d) in zip(p,p[1:]):
        n=max(abs(c-a),abs(d-b));o+=[(round(a+(c-a)*i/n),round(b+(d-b)*i/n)) for i in range(n+1)]
    return o
def frames():
    Z=lambda:F(*SIZE,P);o=[]
    # 1 standing: arms crossed at the world, his string hangs over his shoulder with the tag on it
    f=Z();string(f,path((15,9),(15,7),(17,5),(21,5),(23,7),(24,12)));f.st(22,13,TAG,1)
    f.st(9,9,[
    '...ffffffgg...',
    '...fffKKffg...',
    '..gggggggghh..',
    '..ffffffffgg..',
    '.ffffffffffgg.',
    '.fKKffffffKKg.',
    '.ffKKffffKKgg.',
    '.ffWKffffWKgg.',
    '.ffWKffffWKgg.',
    '.ffffKKKKffgg.',
    '.rrrKrrrrKqqq.',
    '.rrqrrrqrrqqp.',
    '.rqrrqrrqqqpp.',
    '.gqqqqqqqpppg.',
    '.fggggggggghh.',
    '...hh....hh...'],1,n=14);o.append(f.line())
    # 2 blink: a slow, tired one
    f=Z();string(f,path((15,9),(15,7),(17,5),(21,5),(23,7),(24,12)));f.st(22,13,TAG,1)
    f.st(9,9,[
    '...ffffffgg...',
    '...fffKKffg...',
    '..gggggggghh..',
    '..ffffffffgg..',
    '.ffffffffffgg.',
    '.fffffffffggg.',
    '.fKKffffffKKg.',
    '.ffKKffffKKgg.',
    '.ffKKffffKKgg.',
    '.ffffKKKKffgg.',
    '.rrrKrrrrKqqq.',
    '.rrqrrrqrrqqp.',
    '.rqrrqrrqqqpp.',
    '.gqqqqqqqpppg.',
    '.fggggggggghh.',
    '...hh....hh...'],1,n=14);o.append(f.line())
    # 3 leans left and gives you a look
    f=Z();string(f,path((13,9),(13,7),(15,5),(20,5),(23,8),(24,14)));f.st(22,15,TAG,1)
    f.st(8,9,[
    '..ffffffgg.....',
    '..fffKKffg.....',
    '.gggggggghh....',
    '.ffffffffgg....',
    'ffffffffffgg...',
    'KKffffffKKgg...',
    'ffKKfffKKKfgg..',
    '.fKWfffKWffgg..',
    '.fKWfffKWffgg..',
    '.fffffffffffgg.',
    '.rrKKKKrrrqqqq.',
    '..rqrrrqrrqqqp.',
    '..qrrqrrqqqqpp.',
    '..gqqqqqqqpppg.',
    '..fggggggggghh.',
    '....hh....hh...'],1,n=15);o.append(f.line())
    # 4 ready: squats, winds the string up tight in his fists
    f=Z();string(f,path((15,12),(15,3)));string(f,path((16,3),(16,1)));f.st(13,-5,TAG,1)
    f.st(8,12,[
    '....ffffffgg....',
    '....fffKKffg....',
    '...gggggggghh...',
    '..KKffffffKKgg..',
    '.fffKKffKKffgg..',
    '.fffWKffWKfffgg.',
    '.ffffffffffffgg.',
    'rrrrKKKKKKrrqqqq',
    'rrrKrrrrrrKrqqqp',
    'rqrrrqrrqrrqqqpp',
    '.gqqqqqqqqqpppg.',
    '.fgggggggggghhh.',
    '...hh......hh...'],1,n=16)
    f.st(12,8,['.ff.','ffgg','fggh','.hh.'],1);f.st(16,5,['.fg','ffg','fgh','.h.'],1)
    f.st(9,11,['..f','.ff','fg.'],1);f.st(20,8,['g..','gg.','.gg','.hg','..h'],1);o.append(f.line())
    # 5 the trick: swings right round on it, legs out, and still not amused
    f=Z();string(f,path((22,-3),(18,5)));f.st(21,-9,TAG,1)
    f.st(1,4,[
    '...............ffg....',
    '............ffffKfgg..',
    '...........gfffKfffgg.',
    '..........fggfffffgh..',
    '........fffffgggggh...',
    '......KKfffffffggg....',
    '.....ffKKffffKKfgg....',
    '...fffffWKfffKKKfgg...',
    '..rrfffWWKffKfWKKgg...',
    '.rrrrffffffffWWKfgg...',
    '.rqrrrffKKKKffffffg...',
    '..rrqrrKfffKKfffgg....',
    '..qrrrrrrffffKffgg....',
    '..gqqrqrrrrrffffgh....',
    '...gqqqqrrqrrrqgh.....',
    '....gggqqqqqqqqph.....',
    '.......gggqqqppp......',
    '..........gghhh.......'],1,n=22)
    f.st(-3,15,['..hh.','.hhhg','hhh..','.h...'],1);f.st(1,19,['...hh','.hhh.','hhh..','.h...'],1)
    # the way he came round, in three strokes
    f.st(25,11,['..ff','..ff','.fff','.fg.','fgg.','gg..'],0);f.st(14,21,['......ff','....fffg','.ffffgg.','fggg....'],0)
    o.append(f.line());return fit(o,CX,GY)
